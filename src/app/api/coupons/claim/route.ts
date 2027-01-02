import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import type { CouponClaimInsertPayload } from "@/lib/supabase";

// Authoritative server-side offer config (never trust client-sent discount values)
const ACTIVE_COUPON_CODE = "ALTIVA15";
const ACTIVE_DISCOUNT_PERCENT = 15;
const SOURCE_SECTION = "conversion_slot";

interface ClaimRequestBody {
  contact?: unknown;
  sourcePage?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeContact(raw: string): { value: string; type: "email" | "phone" } | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 160) return null;

  if (EMAIL_REGEX.test(trimmed)) {
    return { value: trimmed.toLowerCase(), type: "email" };
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length >= 7 && digits.length <= 15 && /^[+\d\s()-]+$/.test(trimmed)) {
    return { value: trimmed, type: "phone" };
  }

  return null;
}

export async function POST(req: Request) {
  let body: ClaimRequestBody;
  try {
    body = (await req.json()) as ClaimRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (typeof body.contact !== "string") {
    return NextResponse.json(
      { ok: false, error: "Enter a valid phone number or email." },
      { status: 400 }
    );
  }

  const parsedContact = normalizeContact(body.contact);
  if (!parsedContact) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid phone number or email." },
      { status: 400 }
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { ok: false, error: "Supabase is not configured on the server." },
      { status: 503 }
    );
  }

  const sourcePage =
    typeof body.sourcePage === "string" && body.sourcePage.trim()
      ? body.sourcePage.trim().slice(0, 200)
      : "/";

  const supabase = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const payload: CouponClaimInsertPayload = {
    contact_value: parsedContact.value,
    contact_type: parsedContact.type,
    coupon_code: ACTIVE_COUPON_CODE,
    discount_percent: ACTIVE_DISCOUNT_PERCENT,
    source_section: SOURCE_SECTION,
    source_page: sourcePage,
    status: "issued",
  };

  // NOTE: Do NOT chain .select() because RLS intentionally blocks public SELECT on coupon_claims.
  const { error } = await supabase.from("coupon_claims").insert(payload);

  if (error) {
    // 23505 = unique_violation (same email/phone already claimed this code)
    if (error.code === "23505") {
      return NextResponse.json({
        ok: true,
        alreadyClaimed: true,
        couponCode: ACTIVE_COUPON_CODE,
        discountPercent: ACTIVE_DISCOUNT_PERCENT,
        contact: parsedContact.value,
      });
    }

    console.error("[POST /api/coupons/claim] Supabase insert error:", error.message);
    return NextResponse.json(
      { ok: false, error: "Could not save your coupon right now. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      alreadyClaimed: false,
      couponCode: ACTIVE_COUPON_CODE,
      discountPercent: ACTIVE_DISCOUNT_PERCENT,
      contact: parsedContact.value,
    },
    { status: 201 }
  );
}
