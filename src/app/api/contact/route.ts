import type { NextRequest } from "next/server";
import { contactSchema } from "@/lib/forms";
import { captureContact } from "@/server/capture";
import { handleForm } from "@/server/handle-form";

export async function POST(req: NextRequest) {
  return handleForm(req, contactSchema, "contact", captureContact);
}
