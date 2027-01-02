import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type LeadInsertPayload = {
  full_name: string;
  phone: string;
  email?: string | null;
  business_name?: string | null;
  service_interest: string;
  other_details?: string | null;
  message?: string | null;
  source_page?: string;
  status?: "new";
};

export type CouponClaimInsertPayload = {
  contact_value: string;
  contact_type: "email" | "phone";
  coupon_code: string;
  discount_percent: number;
  source_section?: string;
  source_page?: string;
  status?: "issued";
};

let browserClient: SupabaseClient | null = null;

/**
 * Returns a memoised Supabase client configured with the public URL
 * and publishable (or legacy anon) key. Safe for browser inserts under RLS.
 */
export function getSupabaseClient(): SupabaseClient {
  if (browserClient) return browserClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Supabase is not configured. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env and restart the dev server."
    );
  }

  browserClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return browserClient;
}
