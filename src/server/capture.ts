import "server-only";
import { createHash } from "node:crypto";
import { sql } from "drizzle-orm";
import { getDb, schema } from "./db/client";
import { enqueue } from "./outbox";
import { consentText, type ContactInput, type SubscribeInput } from "@/lib/forms";
import { contactDetails, type DetailKey } from "@/lib/rules";
import { site } from "@/lib/site";
import { brandOf, brands, firstLine, hello, replyLink } from "./integrations/mail-template";

const { people, subscriptions, messages, events, consents, sales, bookings, members } = schema;

const topicLabel: Record<string, string> = {
  brand: "Brand partnership",
  "ai-project": "AI project",
  speaking: "Speaking or podcast",
  collab: "Collaboration",
  help: "Community or store help",
  other: "Just saying hi",
};

const listLabel: Record<string, string> = {
  weekly: "Weekly email and starter kit",
  "daily-brief": "Daily AI brief",
  "course-7-days": "AI in 7 Days course",
  "store-drops": "New product alerts",
  links: "Free resources",
};
const formName = (source: string) => source.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
const nowInIndia = () => new Date().toLocaleString("en-GB", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const cameFrom = (utm: unknown) => (utm && typeof utm === "object" ? Object.entries(utm).filter(([k, v]) => k !== "first_page" && k !== "came_from" && typeof v === "string" && v).map(([, v]) => v).join(" / ") : "");
const arrivalRows = (utm?: Record<string, string>): [string, string][] => [["First page of the visit", utm?.first_page ?? ""], ["Came from", utm?.came_from ?? ""]];

const kitIntro = "Thanks for signing up. Here is your free AI starter kit: free courses, tools, prompts and a plan for your first week.\n\nStart with one thing today. If you get stuck, reply to this email. I read every one.";
const kitWhy = "You got this email because you asked for it on omjade.com. If that wasn't you, please ignore it.";

const listWelcome: Record<string, string> = {
  weekly: "You're in. Check your inbox for the free AI starter kit.",
  "daily-brief": "You're in. The next daily brief lands in your inbox.",
  "course-7-days": "You're in. Lesson 1 of AI in 7 Days is on its way.",
  "store-drops": "Done. You'll get one email when something new is released.",
  links: "You're in. Check your inbox for the free resources.",
};

// Saves a signup first, then queues delivery to Kit. Same email twice = same person, new interest added.
export async function captureSignup(input: SubscribeInput) {
  const db = await getDb();
  const queued: string[] = [];
  await db.transaction(async (tx) => {
    const [person] = await tx
      .insert(people)
      .values({ email: input.email, name: input.name || null, firstSource: input.source, firstPage: input.page })
      .onConflictDoUpdate({ target: people.email, set: { updatedAt: sql`now()`, name: sql`coalesce(${people.name}, excluded.name)` } })
      .returning({ id: people.id, name: people.name });
    const name = person.name ?? undefined; // typed now, or known from an earlier form
    await tx
      .insert(subscriptions)
      .values({ personId: person.id, list: input.list, status: "active", source: input.source, page: input.page })
      .onConflictDoUpdate({ target: [subscriptions.personId, subscriptions.list], set: { status: "active", updatedAt: sql`now()` } });
    await tx.insert(events).values({ personId: person.id, kind: "signup", detail: input.list, source: input.source, page: input.page, utm: input.utm ?? null });
    await tx.insert(consents).values({ personId: person.id, kind: input.list, text: consentText[input.list], page: input.page });
    const id = await enqueue(tx, "kit.subscribe", { email: input.email, name, list: input.list, source: input.source });
    if (id) queued.push(id);
    // Tell Om once per person and list, however often they fill in the form.
    const note = await enqueue(tx, "mail.notify", {
      subject: `New signup: ${input.email}`,
      text: `${name ? `${name} ` : ""}<${input.email}> joined your email list.\n\nList: ${input.list}\nForm: ${input.source}\nPage: ${input.page}\n\nSee everyone: ${site.productionUrl}/admin/people`,
      view: {
        brand: brandOf(input.source, input.page),
        tag: "New signup",
        title: name || input.email,
        rows: [["Email", input.email], ["Name", name ?? ""], ["Signed up for", listLabel[input.list] ?? input.list], ["Form", formName(input.source)], ["Page", input.page], ...arrivalRows(input.utm), ["Campaign", cameFrom(input.utm)], ["Time", `${nowInIndia()} (India)`]],
        button: { label: "Open in your admin", url: `${site.productionUrl}/admin/people` },
      },
      replyTo: input.email,
    }, `signup-${input.list}-${input.email}`);
    if (note) queued.push(note);
    if (input.list === "weekly" || input.list === "links") {
      const kit = await enqueue(tx, "mail.confirm", {
        to: input.email,
        subject: "Your free AI starter kit",
        text: `${hello(name)}\n\n${kitIntro}\n\n${site.productionUrl}/starter-kit\n\nOm Jade\n${site.productionUrl}\n\n${kitWhy}`,
        view: { brand: "om", title: "Your free AI starter kit", intro: `${hello(name)}\n\n${kitIntro}`, button: { label: "Open the starter kit", url: `${site.productionUrl}/starter-kit` }, why: kitWhy },
      }, `starter-kit-${input.email}-${new Date().toISOString().slice(0, 10)}`);
      if (kit) queued.push(kit);
    }
  });
  return { message: listWelcome[input.list] ?? "You're in.", queued };
}

// Saves a contact message first, then queues an alert to Om and a confirmation to the sender.
// The same message sent twice within 10 minutes is stored once.
export async function captureContact(raw: ContactInput) {
  // The Labs forms ask a few extra questions. They are kept with the message, one per line.
  const details = (Object.keys(contactDetails) as DetailKey[]).filter((k) => raw[k]).map((k) => `${contactDetails[k]}: ${raw[k]}`);
  const input = details.length ? { ...raw, message: `${raw.message}\n\n${details.join("\n")}` } : raw;
  const db = await getDb();
  const window = Math.floor(Date.now() / 600_000);
  const dedupeKey = createHash("sha256").update(`${input.email}|${input.topic}|${input.message}|${window}`).digest("hex");
  const queued: string[] = [];
  let duplicate = false;
  await db.transaction(async (tx) => {
    const [person] = await tx
      .insert(people)
      .values({ email: input.email, name: input.name, firstSource: input.source, firstPage: input.page })
      .onConflictDoUpdate({ target: people.email, set: { updatedAt: sql`now()`, name: sql`coalesce(${people.name}, excluded.name)` } })
      .returning({ id: people.id });
    const inserted = await tx
      .insert(messages)
      .values({ personId: person.id, topic: input.topic, body: input.message, org: input.org || null, link: input.link || null, page: input.page, source: input.source, dedupeKey })
      .onConflictDoNothing({ target: messages.dedupeKey })
      .returning({ id: messages.id });
    if (!inserted.length) {
      duplicate = true;
      return;
    }
    await tx.insert(events).values({ personId: person.id, kind: "contact", detail: input.topic, source: input.source, page: input.page, utm: input.utm ?? null });
    await tx.insert(consents).values({ personId: person.id, kind: "contact", text: consentText.contact, page: input.page });
    const label = topicLabel[input.topic] ?? input.topic;
    const brand = brandOf(input.source, input.page);
    const a = await enqueue(tx, "mail.notify", {
      subject: brand === "labs" ? `New agency request from ${input.name}` : `New message: ${label} from ${input.name}`,
      text: `${input.name} <${input.email}>\nTopic: ${label}${input.org ? `\nCompany or channel: ${input.org}` : ""}${input.link ? `\nLink: ${input.link}` : ""}\nPage: ${input.page}\n\n${input.message}\n\nReply directly to this email. Mark it replied in ${site.productionUrl}/admin/messages.`,
      view: {
        brand,
        tag: brand === "labs" ? "New project request" : `New message: ${label}`,
        title: input.name,
        rows: [["Name", input.name], ["Email", input.email], ["Topic", label], ["Company or channel", input.org ?? ""], ["Link", input.link ?? ""], ...(Object.keys(contactDetails) as DetailKey[]).map((k): [string, string] => [contactDetails[k], raw[k] ?? ""]), ["Form", formName(input.source)], ["Page", input.page], ...arrivalRows(input.utm), ["Campaign", cameFrom(input.utm)], ["Time", `${nowInIndia()} (India)`]],
        message: raw.message,
        button: { label: `Reply to ${input.name}`, url: replyLink(input.email, input.name, brand) },
        link: { label: "Open in your admin and mark it replied", url: `${site.productionUrl}/admin/messages` },
      },
      replyTo: input.email,
    }, `notify-${dedupeKey}`);
    // What was typed is not repeated here: otherwise anyone could use the form to send adverts to strangers.
    const thanks = brand === "labs"
      ? "Thanks for telling us about your project. We read every request and reply within two working days with our first thoughts and a time to talk.\n\nWant to add something? Just reply to this email."
      : "Thanks for writing. I read every message myself and reply within two working days.\n\nWant to add something? Just reply to this email.";
    const contactWhy = "You got this email because this address was used in a form on omjade.com. If that wasn't you, please ignore it.";
    const b = await enqueue(tx, "mail.confirm", {
      to: input.email,
      subject: brand === "labs" ? "We got your request" : "Got your message",
      text: `${hello(input.name)}\n\n${thanks}\n\n${brands[brand].name}\n${site.productionUrl}\n\n${contactWhy}`,
      view: { brand, title: brand === "labs" ? "We got your request" : "Got your message", intro: `${hello(input.name)}\n\n${thanks}`, why: contactWhy },
    }, `confirm-${dedupeKey}`);
    for (const id of [a, b]) if (id) queued.push(id);
  });
  return { message: `${firstLine(input.name)} Your message is in, and ${brandOf(input.source, input.page) === "labs" ? "we" : "I"}'ll reply within two working days.`, queued, duplicate };
}

type Tx = Parameters<Parameters<Awaited<ReturnType<typeof getDb>>["transaction"]>[0]>[0];
async function upsertPerson(tx: Tx, email: string, name: string | null, source: string) {
  const [p] = await tx
    .insert(people)
    .values({ email, name, firstSource: source })
    .onConflictDoUpdate({ target: people.email, set: { updatedAt: sql`now()`, name: sql`coalesce(${people.name}, excluded.name)` } })
    .returning({ id: people.id });
  return p.id;
}

// Gumroad sale or refund. The same sale sent twice is stored once.
export async function captureSale(s: { id: string; email: string; name: string | null; product: string; cents: number; currency: string; status: string; raw: unknown }) {
  const db = await getDb();
  await db.transaction(async (tx) => {
    const personId = await upsertPerson(tx, s.email, s.name, "gumroad");
    const existing = await tx.select({ id: sales.id }).from(sales).where(sql`${sales.externalId} = ${s.id}`);
    await tx
      .insert(sales)
      .values({ personId, externalId: s.id, product: s.product, amountCents: s.cents, currency: s.currency, status: s.status, raw: s.raw })
      .onConflictDoUpdate({ target: sales.externalId, set: { status: s.status, raw: s.raw } });
    if (!existing.length || s.status !== "paid") await tx.insert(events).values({ personId, kind: s.status === "paid" ? "sale" : s.status, detail: s.product, source: "gumroad" });
  });
}

// Cal.com booking: created, moved or cancelled.
export async function captureBooking(b: { id: string; email: string; name: string | null; type: string | null; startsAt: Date | null; status: string; raw: unknown }) {
  const db = await getDb();
  await db.transaction(async (tx) => {
    const personId = await upsertPerson(tx, b.email, b.name, "labs-audit");
    await tx
      .insert(bookings)
      .values({ personId, externalId: b.id, eventType: b.type, startsAt: b.startsAt, status: b.status, raw: b.raw })
      .onConflictDoUpdate({ target: bookings.externalId, set: { status: b.status, startsAt: b.startsAt, raw: b.raw } });
    await tx.insert(events).values({ personId, kind: "booking", detail: b.status, source: "calcom" });
  });
}

// Skool member list, imported by Om from a CSV export.
export async function importMembers(rows: { email: string; name: string | null; plan: string | null; joinedAt: Date | null }[]) {
  const db = await getDb();
  let added = 0;
  for (const r of rows) {
    await db.transaction(async (tx) => {
      const personId = await upsertPerson(tx, r.email, r.name, "skool");
      const [m] = await tx
        .insert(members)
        .values({ personId, plan: r.plan, joinedAt: r.joinedAt })
        .onConflictDoUpdate({ target: members.personId, set: { plan: r.plan, status: "active", importedAt: sql`now()` } })
        .returning({ isNew: sql<boolean>`(xmax = 0)` });
      if (m?.isNew) {
        added++;
        await tx.insert(events).values({ personId, kind: "member", detail: r.plan, source: "skool" });
      }
    });
  }
  return added;
}
