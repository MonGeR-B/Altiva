"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import "./CouponSlotBooth.css";

interface ReelSymbol {
  id: string;
  label: string;
  tileBg: string;
  svg: ReactNode;
}

// Mid-century flat geometric casino symbols inspired by the retro mosaic palette
const SYMBOLS: ReelSymbol[] = [
  {
    id: "seven",
    label: "Lucky 7",
    tileBg: "#f7f0d4",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect width="80" height="80" fill="#f7f0d4" />
        {/* Thick geometric Lucky 7 with gold crown stripe */}
        <path
          d="M21 15h39v12L40.5 64H25l19.5-34.5H21V15z"
          fill="#bd3516"
          stroke="#151715"
          strokeWidth="3"
          strokeLinejoin="miter"
        />
        <rect x="21" y="15" width="39" height="5.5" fill="#f0a91c" />
      </svg>
    ),
  },
  {
    id: "crown",
    label: "Crown",
    tileBg: "#0f6e49",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect width="80" height="80" fill="#0f6e49" />
        <path
          d="M12 58V25l16 13.5L40 19l12 19.5L68 25v33H12z"
          fill="#f0a91c"
          stroke="#151715"
          strokeWidth="3"
          strokeLinejoin="miter"
        />
        <rect x="12" y="52.5" width="56" height="7" fill="#bd3516" />
        <circle cx="40" cy="44" r="3.5" fill="#f7f0d4" />
      </svg>
    ),
  },
  {
    id: "diamond",
    label: "Diamond",
    tileBg: "#f0a91c",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect width="80" height="80" fill="#f0a91c" />
        <polygon
          points="40,10 65,40 40,70 15,40"
          fill="#bd3516"
          stroke="#151715"
          strokeWidth="3"
        />
        <polygon points="40,25 51,40 40,55 29,40" fill="#f7f0d4" />
      </svg>
    ),
  },
  {
    id: "spade",
    label: "Spade",
    tileBg: "#f7f0d4",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect width="80" height="80" fill="#f7f0d4" />
        <path
          d="M40 12C27.5 26 15 35 15 46.5 15 54.5 21 60 28.5 60c4.5 0 8.3-1.9 10.7-5L35 68h10l-4.2-13c2.4 3.1 6.2 5 10.7 5C59 60 65 54.5 65 46.5 65 35 52.5 26 40 12z"
          fill="#151715"
        />
        <circle cx="30" cy="45" r="3.2" fill="#f0a91c" />
      </svg>
    ),
  },
  {
    id: "clover",
    label: "Clover",
    tileBg: "#f7f0d4",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect width="80" height="80" fill="#f7f0d4" />
        <circle cx="30" cy="29" r="12" fill="#0f6e49" />
        <circle cx="50" cy="29" r="12" fill="#0f6e49" />
        <circle cx="30" cy="46" r="12" fill="#0f6e49" />
        <circle cx="50" cy="46" r="12" fill="#0f6e49" />
        <rect x="37" y="48" width="6" height="20" rx="2.5" fill="#0f6e49" />
        <circle cx="40" cy="37.5" r="3.6" fill="#f0a91c" />
      </svg>
    ),
  },
  {
    id: "star",
    label: "Star",
    tileBg: "#bd3516",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <rect width="80" height="80" fill="#bd3516" />
        <path
          d="M40 9l7.8 23.2L71 40l-23.2 7.8L40 71l-7.8-23.2L9 40l23.2-7.8L40 9z"
          fill="#f7f0d4"
          stroke="#151715"
          strokeWidth="2.5"
        />
        <circle cx="40" cy="40" r="5.5" fill="#f0a91c" />
      </svg>
    ),
  },
];

// Winning symbol index on guaranteed first try (3x Lucky 7!)
const WIN_SYMBOL_INDEX = 0;
const SYMBOL_H = 122;
const CYCLES_PER_REEL = [4, 5, 7];
const SPIN_DURATIONS = [1150, 1600, 2050];
const STRIP_REPEATS = 9;

// Display defaults (authoritative coupon code & discount % are enforced on POST /api/coupons/claim)
const V1_COUPON_CODE = "ALTIVA15";
const V1_DISCOUNT_PERCENT = 15;
const V1_OFFER_LABEL = `${V1_DISCOUNT_PERCENT}% OFF`;

type BoothPhase = "idle" | "spinning" | "won" | "claimed";

const STRIP: ReelSymbol[] = Array.from({ length: STRIP_REPEATS }, () => SYMBOLS).flat();

const CouponSlotBooth = () => {
  const [phase, setPhase] = useState<BoothPhase>("idle");
  // Rest initially on Crown / 7 / Diamond trio
  const [reelOffsets, setReelOffsets] = useState<[number, number, number]>([
    SYMBOL_H * 1,
    SYMBOL_H * 0,
    SYMBOL_H * 2,
  ]);
  const [reelDurations, setReelDurations] = useState<[number, number, number]>([0, 0, 0]);
  const [hasSpunFirst, setHasSpunFirst] = useState(false);
  const [contact, setContact] = useState("");
  const [couponCode, setCouponCode] = useState(V1_COUPON_CODE);
  const [discountPercent, setDiscountPercent] = useState(V1_DISCOUNT_PERCENT);
  const [alreadyClaimed, setAlreadyClaimed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handlePlay = () => {
    if (phase === "spinning") return;
    setErrorMsg("");
    setCopied(false);

    // 100% guaranteed win on the first try (all 3 reels land on Lucky 7)
    const isFirstWin = !hasSpunFirst;
    const targets: [number, number, number] = isFirstWin
      ? [WIN_SYMBOL_INDEX, WIN_SYMBOL_INDEX, WIN_SYMBOL_INDEX]
      : [WIN_SYMBOL_INDEX, WIN_SYMBOL_INDEX, WIN_SYMBOL_INDEX];

    setReelDurations([0, 0, 0]);
    setReelOffsets([0, 0, 0]);
    setPhase("spinning");

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const nextOffsets: [number, number, number] = [
          (CYCLES_PER_REEL[0] * SYMBOLS.length + targets[0]) * SYMBOL_H,
          (CYCLES_PER_REEL[1] * SYMBOLS.length + targets[1]) * SYMBOL_H,
          (CYCLES_PER_REEL[2] * SYMBOLS.length + targets[2]) * SYMBOL_H,
        ];
        setReelDurations([SPIN_DURATIONS[0], SPIN_DURATIONS[1], SPIN_DURATIONS[2]]);
        setReelOffsets(nextOffsets);

        timerRef.current = window.setTimeout(() => {
          setHasSpunFirst(true);
          setPhase("won");
        }, Math.max(...SPIN_DURATIONS) + 90);
      });
    });
  };

  const handleClaim = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const val = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    const digits = val.replace(/\D/g, "");
    const isPhone = digits.length >= 7 && digits.length <= 15 && /^[+\d\s()-]+$/.test(val);

    if (!isEmail && !isPhone) {
      setErrorMsg("Enter a valid phone number or email.");
      return;
    }

    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/coupons/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact: val,
          sourcePage: window.location.pathname || "/",
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        alreadyClaimed?: boolean;
        couponCode?: string;
        discountPercent?: number;
        contact?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not save your coupon. Please try again.");
        return;
      }

      const issuedCode = data.couponCode || V1_COUPON_CODE;
      const issuedPercent = data.discountPercent ?? V1_DISCOUNT_PERCENT;
      const savedContact = data.contact || val;

      setCouponCode(issuedCode);
      setDiscountPercent(issuedPercent);
      setContact(savedContact);
      setAlreadyClaimed(Boolean(data.alreadyClaimed));

      try {
        window.localStorage.setItem(
          "altiva_coupon_v1",
          JSON.stringify({
            contact: savedContact,
            code: issuedCode,
            discountPercent: issuedPercent,
            claimedAt: Date.now(),
          })
        );
      } catch {
        // Ignore storage errors
      }

      setPhase("claimed");
    } catch {
      setErrorMsg("Network error while saving your coupon. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(couponCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`slot-booth slot-booth--${phase}`}
      aria-label="ALTIVA Discount Coupon Slot Machine"
    >
      {/* Band 1: Full-width Mid-Century Geometric Mosaic Crown */}
      <div className="slot-mosaic-header">
        <div className="slot-tile" aria-hidden="true">
          <svg viewBox="0 0 56 56" fill="none">
            <rect width="56" height="56" fill="#0f6e49" />
            <circle cx="28" cy="28" r="21" fill="#151715" />
            <circle cx="28" cy="28" r="18" stroke="#f7f0d4" strokeWidth="6" strokeDasharray="7.5 7.5" />
            <circle cx="28" cy="28" r="10.5" fill="#bd3516" />
            <circle cx="28" cy="28" r="5" fill="#f7f0d4" />
          </svg>
        </div>

        <div className="slot-tile" aria-hidden="true">
          <svg viewBox="0 0 56 56" fill="none">
            <rect width="56" height="56" fill="#f0a91c" />
            <path d="M9 40V18l10 10 9-14 9 14 10-10v22H9z" fill="#0f6e49" />
            <rect x="9" y="38" width="38" height="5" fill="#151715" />
          </svg>
        </div>

        <div className="slot-marquee">
          <span className="slot-marquee-777">
            {phase === "won" || phase === "claimed" ? "3×777" : "7 7 7"}
          </span>
        </div>

        <div className="slot-tile" aria-hidden="true">
          <svg viewBox="0 0 56 56" fill="none">
            <rect width="56" height="56" fill="#bd3516" />
            <rect
              x="12"
              y="12"
              width="32"
              height="32"
              rx="6"
              transform="rotate(-12 28 28)"
              fill="#f7f0d4"
              stroke="#151715"
              strokeWidth="2.5"
            />
            <circle cx="20" cy="21" r="2.8" fill="#151715" />
            <circle cx="28" cy="28" r="2.8" fill="#151715" />
            <circle cx="36" cy="35" r="2.8" fill="#151715" />
          </svg>
        </div>

        <div className="slot-tile" aria-hidden="true">
          <svg viewBox="0 0 56 56" fill="none">
            <rect width="56" height="56" fill="#151715" />
            <path d="M28 6l5.6 16.4L50 28l-16.4 5.6L28 50l-5.6-16.4L6 28l16.4-5.6L28 6z" fill="#f0a91c" />
          </svg>
        </div>
      </div>

      {/* Band 2: Retro Poster Hero Strip (Clover + Headline + Roulette Wheel) */}
      <div className="slot-hero-band">
        <div className="slot-hero-left" aria-hidden="true">
          <svg viewBox="0 0 76 86" fill="none" preserveAspectRatio="xMidYMid slice">
            <rect width="76" height="86" fill="#0f6e49" />
            <rect y="58" width="76" height="28" fill="#bd3516" />
            <circle cx="28" cy="22" r="9.5" fill="#f0a91c" />
            <circle cx="48" cy="22" r="9.5" fill="#f0a91c" />
            <circle cx="28" cy="38" r="9.5" fill="#f0a91c" />
            <circle cx="48" cy="38" r="9.5" fill="#f0a91c" />
            <rect x="35.5" y="38" width="5" height="16" rx="2" fill="#f0a91c" />
            <circle cx="38" cy="30" r="3" fill="#0f6e49" />
            {/* Bottom tiny cream spade-dot motif */}
            <circle cx="20" cy="72" r="5" fill="#f7f0d4" />
            <circle cx="38" cy="72" r="5" fill="#f7f0d4" />
            <circle cx="56" cy="72" r="5" fill="#f7f0d4" />
          </svg>
        </div>

        <div className="slot-hero-copy">
          <span className="slot-hero-kicker">
            {phase === "spinning"
              ? "GOOD LUCK!"
              : phase === "won"
              ? "3× LUCKY MATCH"
              : phase === "claimed"
              ? "READY TO REDEEM"
              : "ALTIVA ARCADE"}
          </span>
          <h4 className="slot-hero-title">
            {phase === "spinning"
              ? "Rolling Reels..."
              : phase === "won"
              ? `Jackpot · ${V1_OFFER_LABEL}`
              : phase === "claimed"
              ? "Coupon Unlocked"
              : "Spin for a Discount"}
          </h4>
          <span className="slot-hero-sub">
            {phase === "claimed"
              ? "Show code on your strategy call"
              : phase === "won"
              ? "Unlock your reward right below"
              : "First try wins instantly · up to 15% off"}
          </span>
        </div>

        <div className="slot-hero-right" aria-hidden="true">
          <svg viewBox="0 0 82 86" fill="none" preserveAspectRatio="xMidYMid slice">
            <rect width="82" height="86" fill="#0f6e49" />
            <circle cx="82" cy="43" r="46" fill="#f0a91c" stroke="#151715" strokeWidth="3" />
            <circle cx="82" cy="43" r="33" fill="#bd3516" stroke="#151715" strokeWidth="2.5" />
            <circle cx="82" cy="43" r="21" fill="#0f6e49" stroke="#f7f0d4" strokeWidth="3" strokeDasharray="6 5" />
            <circle cx="82" cy="43" r="10" fill="#f7f0d4" />
            {/* Roulette pointer */}
            <line x1="82" y1="43" x2="38" y2="26" stroke="#151715" strokeWidth="4" strokeLinecap="round" />
            <circle cx="38" cy="26" r="4.5" fill="#f7f0d4" stroke="#151715" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Band 3: Tall Dramatic Color-Blocked 3-Reel Stage */}
      <div className="slot-stage-row">
        <div className="slot-side-art" aria-hidden="true">
          <svg viewBox="0 0 32 122" fill="none" preserveAspectRatio="none">
            <rect width="32" height="41" fill="#bd3516" />
            <polygon points="16,7 26,20.5 16,34 6,20.5" fill="#f7f0d4" />
            <rect y="41" width="32" height="40" fill="#151715" />
            <path d="M16 48l3 9.5L28 61l-9 3.5L16 74l-3-9.5L4 61l9-3.5L16 48z" fill="#f0a91c" />
            <rect y="81" width="32" height="41" fill="#f0a91c" />
            <circle cx="16" cy="101.5" r="8.5" fill="#0f6e49" />
            <circle cx="16" cy="101.5" r="3.5" fill="#f7f0d4" />
          </svg>
        </div>

        <div className="slot-reels">
          {[0, 1, 2].map((reelIdx) => (
            <div key={reelIdx} className="slot-window">
              <div
                className="slot-strip"
                style={{
                  transform: `translate3d(0, -${reelOffsets[reelIdx]}px, 0)`,
                  transitionDuration: `${reelDurations[reelIdx]}ms`,
                }}
              >
                {STRIP.map((sym, sIdx) => (
                  <div
                    key={`${reelIdx}-${sIdx}`}
                    className="slot-symbol"
                    style={{ background: sym.tileBg }}
                  >
                    {sym.svg}
                  </div>
                ))}
              </div>
              <div className="slot-reel-frame" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="slot-side-art" aria-hidden="true">
          <svg viewBox="0 0 32 122" fill="none" preserveAspectRatio="none">
            <rect width="32" height="61" fill="#0f6e49" />
            <circle cx="32" cy="30.5" r="24" fill="#f0a91c" stroke="#151715" strokeWidth="2.5" />
            <circle cx="32" cy="30.5" r="14" fill="#bd3516" />
            <circle cx="32" cy="30.5" r="6" fill="#f7f0d4" />
            <rect y="61" width="32" height="61" fill="#bd3516" />
            <circle cx="16" cy="82" r="5" fill="#f7f0d4" />
            <circle cx="16" cy="102" r="5" fill="#f0a91c" />
          </svg>
        </div>
      </div>

      {/* Band 4: Full Action / Claim / Perforated Vintage Coupon Ticket Deck */}
      <div className="slot-deck">
        {phase === "idle" || phase === "spinning" ? (
          <div className="slot-controls">
            <button
              type="button"
              className="slot-play-btn"
              disabled={phase === "spinning"}
              onClick={handlePlay}
            >
              <span>{phase === "spinning" ? "SPINNING..." : "PLAY NOW"}</span>
              {phase !== "spinning" && (
                <svg className="slot-play-icon" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <polygon points="2,1 11,6 2,11" />
                </svg>
              )}
            </button>
            <div className="slot-hint-stack">
              <span className="slot-hint-main">100% WIN RATE</span>
              <span className="slot-hint-sub">On your first spin</span>
            </div>
          </div>
        ) : phase === "won" ? (
          <form className="slot-claim" onSubmit={handleClaim} noValidate>
            <p className="slot-win-line">
              <span className="slot-win-pill">JACKPOT</span>
              Enter phone or email for <strong>{V1_OFFER_LABEL}</strong>
            </p>
            <div className="slot-claim-row">
              <input
                type="text"
                className="slot-input"
                placeholder="Phone number or email"
                aria-label="Phone number or email to unlock coupon"
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
              />
              <button type="submit" className="slot-claim-btn" disabled={submitting}>
                {submitting ? "Saving..." : "Claim"}
              </button>
            </div>
            {errorMsg && <p className="slot-error">{errorMsg}</p>}
          </form>
        ) : (
          <div className="slot-unlocked" role="status" aria-live="polite">
            <div className="slot-ticket">
              <div className="slot-ticket-main">
                <span className="slot-ticket-label">{discountPercent}% OFF</span>
                <span className="slot-code">{couponCode}</span>
              </div>
              <button type="button" className="slot-copy-btn" onClick={handleCopy}>
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>
            <p className="slot-unlocked-note">
              {alreadyClaimed ? "Already saved for " : "Saved for "}
              <strong>{contact}</strong> — mention on your call.
            </p>
          </div>
        )}
      </div>

      {/* Subtle vintage checkered bottom trim */}
      <div className="slot-checker-trim" aria-hidden="true" />
    </div>
  );
};

export default CouponSlotBooth;
