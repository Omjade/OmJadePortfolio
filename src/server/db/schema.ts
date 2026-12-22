import { boolean, pgTable, uuid, text, timestamp, integer, jsonb, uniqueIndex, index } from "drizzle-orm/pg-core";

// One person per email. Everything else hangs off a person.
export const people = pgTable("people", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  firstSource: text("first_source"),
  firstPage: text("first_page"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    personId: uuid("person_id").notNull().references(() => people.id, { onDelete: "cascade" }),
    list: text("list").notNull(), // weekly, daily-brief, course-7-days, store-drops, links
    status: text("status").notNull().default("active"), // active, unsubscribed, bounced
    source: text("source"),
    page: text("page"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("subscriptions_person_list").on(t.personId, t.list)],
);

export const messages = pgTable(
  "messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    personId: uuid("person_id").notNull().references(() => people.id, { onDelete: "cascade" }),
    topic: text("topic").notNull(),
    body: text("body").notNull(),
    org: text("org"),
    link: text("link"),
    page: text("page"),
    source: text("source"),
    status: text("status").notNull().default("new"), // new, replied
    dedupeKey: text("dedupe_key").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    repliedAt: timestamp("replied_at", { withTimezone: true }),
  },
  (t) => [index("messages_status").on(t.status)],
);

export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  personId: uuid("person_id").notNull().references(() => people.id, { onDelete: "cascade" }),
  externalId: text("external_id").notNull().unique(),
  eventType: text("event_type"),
  startsAt: timestamp("starts_at", { withTimezone: true }),
  status: text("status").notNull().default("booked"),
  page: text("page"),
  raw: jsonb("raw"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const sales = pgTable("sales", {
  id: uuid("id").primaryKey().defaultRandom(),
  personId: uuid("person_id").notNull().references(() => people.id, { onDelete: "cascade" }),
  externalId: text("external_id").notNull().unique(),
  product: text("product").notNull(),
  amountCents: integer("amount_cents").notNull(),
  currency: text("currency").notNull().default("USD"),
  status: text("status").notNull().default("paid"),
  raw: jsonb("raw"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const members = pgTable("members", {
  id: uuid("id").primaryKey().defaultRandom(),
  personId: uuid("person_id").notNull().unique().references(() => people.id, { onDelete: "cascade" }),
  plan: text("plan"),
  status: text("status").notNull().default("active"),
  joinedAt: timestamp("joined_at", { withTimezone: true }),
  importedAt: timestamp("imported_at", { withTimezone: true }).notNull().defaultNow(),
});

export const events = pgTable(
  "events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    personId: uuid("person_id").references(() => people.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(), // signup, contact, booking, sale, unsubscribe, bounce, member
    detail: text("detail"),
    source: text("source"),
    page: text("page"),
    utm: jsonb("utm"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("events_created").on(t.createdAt), index("events_person").on(t.personId)],
);

// Anonymous visit statistics: no person, visitor ID or IP address (src/lib/visit.ts).
export const visits = pgTable(
  "visits",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    kind: text("kind").notNull().default("view"), // view, click
    path: text("path").notNull(),
    area: text("area").notNull(), // main, blog, labs, community, store
    entry: boolean("entry").notNull().default(false), // first page of a visit
    channel: text("channel"),
    referrer: text("referrer"),
    campaign: text("campaign"),
    country: text("country"),
    device: text("device"),
    target: text("target"), // outside site that was clicked
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("visits_created").on(t.createdAt)],
);

export const consents = pgTable("consents", {
  id: uuid("id").primaryKey().defaultRandom(),
  personId: uuid("person_id").notNull().references(() => people.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(),
  text: text("text").notNull(),
  page: text("page"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// Deliveries to Kit and Resend wait here and are retried until they succeed.
export const outbox = pgTable(
  "outbox",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    kind: text("kind").notNull(), // kit.subscribe, mail.notify, mail.confirm, mail.alert, mail.summary
    payload: jsonb("payload").notNull(),
    status: text("status").notNull().default("pending"), // pending, sent, skipped, failed
    attempts: integer("attempts").notNull().default(0),
    nextAttemptAt: timestamp("next_attempt_at", { withTimezone: true }).notNull().defaultNow(),
    lastError: text("last_error"),
    dedupeKey: text("dedupe_key").unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    sentAt: timestamp("sent_at", { withTimezone: true }),
  },
  (t) => [index("outbox_due").on(t.status, t.nextAttemptAt)],
);

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull().defaultNow(),
});
