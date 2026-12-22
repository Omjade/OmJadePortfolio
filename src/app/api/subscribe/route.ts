import type { NextRequest } from "next/server";
import { subscribeSchema } from "@/lib/forms";
import { captureSignup } from "@/server/capture";
import { handleForm } from "@/server/handle-form";

export async function POST(req: NextRequest) {
  return handleForm(req, subscribeSchema, "subscribe", captureSignup);
}
