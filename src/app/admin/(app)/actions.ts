"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { getDb, schema } from "@/server/db/client";
import { requireAdmin } from "@/server/admin";
import { retryFailed } from "@/server/outbox";
import { importMembers } from "@/server/capture";
import { parseCsv } from "@/lib/csv";

const uuid = /^[0-9a-f-]{36}$/i;

export async function markReplied(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  if (!uuid.test(id)) return;
  const replied = formData.get("replied") === "1";
  const db = await getDb();
  await db.update(schema.messages).set({ status: replied ? "replied" : "new", repliedAt: replied ? sql`now()` : null }).where(eq(schema.messages.id, id));
  revalidatePath("/admin", "layout");
}

export async function retryDelivery(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  if (!uuid.test(id)) return;
  await retryFailed(id);
  revalidatePath("/admin/deliveries");
}

// Removes the person and everything linked to them (privacy requests).
// Their Kit subscriber must also be deleted in Kit; the page reminds Om.
export async function deletePerson(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  if (!uuid.test(id) || formData.get("confirm") !== "DELETE") return;
  const db = await getDb();
  const [p] = await db.delete(schema.people).where(eq(schema.people.id, id)).returning({ email: schema.people.email });
  // Emails already sent or waiting hold the address too.
  if (p) await db.delete(schema.outbox).where(sql`${p.email} IN (${schema.outbox.payload}->>'email', ${schema.outbox.payload}->>'to', ${schema.outbox.payload}->>'replyTo')`);
  revalidatePath("/admin", "layout");
  redirect("/admin/people?deleted=1");
}

// Reads a Skool member export (CSV) and links each member to a person by email.
export async function importSkool(formData: FormData) {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || !file.size || file.size > 5_000_000) redirect("/admin/members?error=file");
  const pick = (r: Record<string, string>, ...keys: string[]) => keys.map((k) => r[k]).find(Boolean) || "";
  const rows = parseCsv(await file.text())
    .map((r) => {
      const joined = new Date(pick(r, "joineddate", "joined date", "joined", "joined_at", "date joined"));
      return {
        email: pick(r, "email", "email address").toLowerCase(),
        name: pick(r, "name", "full name") || [pick(r, "firstname", "first name"), pick(r, "lastname", "last name")].filter(Boolean).join(" ") || null,
        plan: pick(r, "tier", "plan", "membership", "price") || null,
        joinedAt: Number.isNaN(joined.getTime()) ? null : joined,
      };
    })
    .filter((r) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(r.email));
  if (!rows.length) redirect("/admin/members?error=empty");
  const added = await importMembers(rows);
  revalidatePath("/admin", "layout");
  redirect(`/admin/members?rows=${rows.length}&added=${added}`);
}
