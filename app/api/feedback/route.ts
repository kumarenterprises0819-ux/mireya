import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

/**
 * Saves a feedback submission. Stored in the `feedback` table when Supabase is configured
 * (see supabase/add-feedback.sql); otherwise it's logged so the form still works in demo mode.
 */
export async function POST(req: Request) {
  try {
    const { answers, page } = (await req.json()) as { answers?: Record<string, string>; page?: string };
    if (!answers || typeof answers !== "object") return NextResponse.json({ error: "Bad request" }, { status: 400 });
    const row = {
      rating: answers.rating ? Number(answers.rating) : null,
      reason: answers.reason ?? null,
      completed: answers.done ?? null,
      why: answers.why ?? null,
      more: answers.more ?? null,
      name: answers.name ?? null,
      email: answers.email ?? null,
      page: page ?? null,
    };
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { error } = await supabaseAdmin().from("feedback").insert(row);
      if (error) throw error;
    } else {
      console.log("feedback (not stored, Supabase not configured)", row);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("feedback", err);
    return NextResponse.json({ ok: true }); // never block the thank-you screen
  }
}
