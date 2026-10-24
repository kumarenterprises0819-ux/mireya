"use client";

import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { create } from "zustand";

/** Browser Supabase client with session persistence (for customer sign-in). */
let browser: SupabaseClient | null = null;
export function supabaseBrowser() {
  if (!browser) {
    browser = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "", {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  }
  return browser;
}

export const AUTH_ENABLED = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

type AuthState = {
  user: User | null;
  ready: boolean;
  modal: boolean;
  openModal: () => void;
  closeModal: () => void;
  init: () => void;
  signOut: () => Promise<void>;
};

let initialised = false;

export const useAuth = create<AuthState>()((set) => ({
  user: null,
  ready: !AUTH_ENABLED,
  modal: false,
  openModal: () => set({ modal: true }),
  closeModal: () => set({ modal: false }),
  init: () => {
    if (initialised || !AUTH_ENABLED) return;
    initialised = true;
    const sb = supabaseBrowser();
    sb.auth.getSession().then(({ data }) => set({ user: data.session?.user ?? null, ready: true }));
    sb.auth.onAuthStateChange((_e, session) => set({ user: session?.user ?? null, ready: true }));
  },
  signOut: async () => {
    await supabaseBrowser().auth.signOut();
    set({ user: null });
  },
}));
