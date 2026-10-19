import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { email, source } = (await req.json()) as { email?: string; source?: string };
    const clean = (email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    }
    const { error } = await supabaseAdmin()
      .from("subscribers")
      .upsert({ email: clean, source: source ?? "site" }, { onConflict: "email", ignoreDuplicates: true });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("waitlist", err);
    return NextResponse.json({ error: "Could not save your email." }, { status: 500 });
  }
}
