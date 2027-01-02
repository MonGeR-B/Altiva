"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./TeamSection.css";

gsap.registerPlugin(ScrollTrigger);

interface SocialLink {
  platform: "portfolio" | "linkedin" | "github" | "instagram";
  label: string;
  href: string;
}

interface ExperienceItem {
  role: string;
  company: string;
  meta: string;
}

interface TeamDiscipline {
  id: string;
  role: string;
  subtitle: string;
  image: string;
  alt: string;
  description: string;
  name?: string;
  qualification?: string;
  experience?: ExperienceItem[];
  socials: SocialLink[];
}

const SocialLogo = ({ platform }: { platform: SocialLink["platform"] }) => {
  switch (platform) {
    case "linkedin":
      // Official LinkedIn "in" glyph
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "github":
      // Official GitHub mark
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "instagram":
      // Official Instagram glyph
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      );
    case "portfolio":
    default:
      // Crisp globe / portfolio website icon
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
  }
};

const TEAM_DISCIPLINES: TeamDiscipline[] = [
  {
    id: "development",
    role: "Development",
    subtitle: "Engineering & AI Automation",
    image: "https://ik.imagekit.io/M0nger/Altiva/developer.png",
    alt: "Baibhab Ghosh — Altiva Development lead portrait",
    description:
      "From high-converting Next.js websites to custom AI automation and intelligent lead-routing workflows, our engineering team builds fast, dependable systems engineered to scale with your business.",
    name: "Baibhab Ghosh",
    qualification: "B.Tech CSE (AI & ML)",
    experience: [
      { role: "Junior AI Developer", company: "Trebound", meta: "1 yr · Recent" },
      { role: "Metaverse Developer", company: "Aeonix", meta: "1 yr" },
    ],
    socials: [
      { platform: "portfolio", label: "Portfolio", href: "https://monger-b.vercel.app/" },
      { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/baibhab-ghosh-396348232/" },
      { platform: "github", label: "GitHub", href: "https://github.com/MonGeR-B" },
      { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/altiva.services/" },
    ],
  },
  {
    id: "operations",
    role: "Operations",
    subtitle: "Legal, Systems & Delivery",
    image: "https://ik.imagekit.io/M0nger/Altiva/Law.png",
    alt: "Altiva Operations lead portrait",
    description:
      "Structured onboarding, clear timelines, compliance and disciplined execution. We keep campaigns, automations and client workflows moving smoothly without friction or guesswork.",
    qualification: "B.A. LL.B. · St. Xavier's University",
    experience: [
      { role: "Associate", company: "Victor and Moses", meta: "Former" },
    ],
    socials: [
      { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/altiva.services/" },
    ],
  },
  {
    id: "marketing",
    role: "Marketing",
    subtitle: "Growth, SEO & Performance",
    image: "https://ik.imagekit.io/M0nger/Altiva/sales.png",
    alt: "Altiva Marketing lead portrait",
    description:
      "Turning search visibility, Google and Meta advertising and conversion strategy into qualified enquiries. Every decision is guided by audience intent and measurable revenue outcomes.",
    qualification: "B.Com (Accounting Hons)",
    experience: [
      { role: "Portfolio Manager", company: "Square Yards, Abu Dhabi", meta: "1 yr" },
      { role: "FOREX Operations", company: "Sujoy FOREX", meta: "1 yr" },
    ],
    socials: [
      { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/altiva.services/" },
    ],
  },
];

const PIXEL_COLS = 6;
const PIXEL_ROWS = 8; // 6 x 8 = 48 true square pixel tiles per 3:4 card

interface PixelTileSpec {
  id: number;
  r: number;
  c: number;
  bgX: string;
  bgY: string;
  axis: "x" | "y";
  dir: 1 | -1;
  dx: number;
  dy: number;
  dz: number;
  twist: number;
  jitter: number;
}

// Deterministic 48-tile (6×8) spec so SSR and client match with zero hydration mismatch
const PIXEL_TILES: PixelTileSpec[] = Array.from(
  { length: PIXEL_COLS * PIXEL_ROWS },
  (_, id) => {
    const r = Math.floor(id / PIXEL_COLS);
    const c = id % PIXEL_COLS;
    // Opposite-direction rotation across neighbors (alternating X & Y axes, +180° & -180°)
    const mode = (r * 7 + c * 13 + ((r + c) % 2)) % 4;
    const axis: "x" | "y" = mode < 2 ? "y" : "x";
    const dir: 1 | -1 = mode % 2 === 0 ? 1 : -1;
    // Outward 3D scatter vector biased slightly away from card center for explosive depth
    const nx = (c - (PIXEL_COLS - 1) / 2) / (PIXEL_COLS / 2);
    const ny = (r - (PIXEL_ROWS - 1) / 2) / (PIXEL_ROWS / 2);
    const dx = nx * 12 + (((r * 11 + c * 17) % 11) - 5) * 1.15;
    const dy = ny * 14 + (((r * 19 + c * 7) % 11) - 5) * 1.15;
    const dz = 38 + ((r * 5 + c * 9) % 52);
    const twist = (((r * 3 + c * 11) % 2 === 0 ? 1 : -1) * (5 + ((r * 7 + c * 3) % 9)));
    const jitter = ((r * 3 + c * 5) % 5) * 0.014;
    return {
      id,
      r,
      c,
      bgX: `${(c / (PIXEL_COLS - 1)) * 100}%`,
      bgY: `${(r / (PIXEL_ROWS - 1)) * 100}%`,
      axis,
      dir,
      dx,
      dy,
      dz,
      twist,
      jitter,
    };
  }
);

const TeamSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const flipTimelinesRef = useRef<Record<string, gsap.core.Timeline | undefined>>({});
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headingEl = headingRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !headingEl || !trackEl) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".team-card");
      const portraits = gsap.utils.toArray<HTMLElement>(
        ".team-card-face--front .team-card-portrait"
      );
      const line1 = headingEl.querySelector<HTMLElement>(".team-heading-line--1");
      const line2 = headingEl.querySelector<HTMLElement>(".team-heading-line--2");
      const orbit = sectionEl.querySelector<HTMLElement>(".team-orbit-ring");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });

      if (orbit) {
        tl.fromTo(
          orbit,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" },
          0
        );
      }

      tl.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
        },
        0.04
      );

      tl.fromTo(
        portraits,
        { y: 42, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.09,
          ease: "power3.out",
        },
        0.12
      );

      if (line1) {
        tl.fromTo(
          line1,
          { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            duration: 0.85,
            ease: "power2.inOut",
            clearProps: "clipPath",
          },
          0.18
        );
      }

      if (line2) {
        tl.fromTo(
          line2,
          { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            duration: 0.9,
            ease: "power2.inOut",
            clearProps: "clipPath",
          },
          0.34
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  // Sync progress bar when user swipes horizontally on mobile/tablet
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const onScroll = () => {
      if (trackEl.scrollWidth <= trackEl.clientWidth + 4) return;
      const cards = Array.from(trackEl.querySelectorAll<HTMLElement>(".team-card"));
      const center = trackEl.scrollLeft + trackEl.clientWidth / 2;
      let closest = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          closest = i;
        }
      });
      setActiveIndex(closest);
    };

    trackEl.addEventListener("scroll", onScroll, { passive: true });
    return () => trackEl.removeEventListener("scroll", onScroll);
  }, []);

  const runPixelFlip = (
    id: string,
    toBack: boolean,
    origin?: { clientX: number; clientY: number }
  ) => {
    const cardEl = cardRefs.current[id];
    if (!cardEl) {
      setFlippedCardId(toBack ? id : null);
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setFlippedCardId(toBack ? id : null);
      return;
    }

    const overlay = cardEl.querySelector<HTMLElement>(".team-pixel-overlay");
    const grid = cardEl.querySelector<HTMLElement>(".team-pixel-grid");
    const tiles = cardEl.querySelectorAll<HTMLElement>(".team-pixel-tile");
    if (!overlay || !grid || tiles.length === 0) {
      setFlippedCardId(toBack ? id : null);
      return;
    }

    flipTimelinesRef.current[id]?.kill();

    // Sync exact rendered card dimensions so portrait slices align 1:1 with zero shift
    const rect = cardEl.getBoundingClientRect();
    grid.style.setProperty("--card-w", `${rect.width}px`);
    grid.style.setProperty("--card-h", `${rect.height}px`);

    // Compute click-origin normalized grid coordinates for an organic shockwave ripple
    const originCol =
      origin && rect.width > 0
        ? Math.min(PIXEL_COLS - 1, Math.max(0, ((origin.clientX - rect.left) / rect.width) * (PIXEL_COLS - 1)))
        : (PIXEL_COLS - 1) / 2;
    const originRow =
      origin && rect.height > 0
        ? Math.min(PIXEL_ROWS - 1, Math.max(0, ((origin.clientY - rect.top) / rect.height) * (PIXEL_ROWS - 1)))
        : (PIXEL_ROWS - 1) / 2;

    const isCompact = window.innerWidth <= 1024;
    const scatterScale = isCompact ? 0.58 : 1;

    let maxEnd = 0;

    const tl = gsap.timeline({
      onComplete: () => {
        cardEl.dataset.flipping = "false";
        gsap.set(overlay, { autoAlpha: 0 });
        tiles.forEach((tile) => {
          const faces = tile.querySelectorAll<HTMLElement>(".team-pixel-face");
          gsap.set(faces, { clearProps: "borderRadius" });
          const glint = tile.querySelector<HTMLElement>(".team-pixel-glint");
          if (glint) gsap.set(glint, { opacity: 0 });
        });
        delete flipTimelinesRef.current[id];
      },
    });

    flipTimelinesRef.current[id] = tl;

    // Reset all 48 tiles cleanly onto the STARTING face (front portrait + text = 0°, back crystal = 180°)
    tiles.forEach((tile, i) => {
      const spec = PIXEL_TILES[i];
      if (!spec) return;
      const startAngle = toBack ? 0 : 180;
      gsap.set(tile, {
        x: 0,
        y: 0,
        z: 0,
        scale: 1,
        rotateZ: 0,
        rotateX: spec.axis === "x" ? startAngle : 0,
        rotateY: spec.axis === "y" ? startAngle : 0,
      });
      const glint = tile.querySelector<HTMLElement>(".team-pixel-glint");
      if (glint) gsap.set(glint, { opacity: 0 });
    });

    // Step 1: Instant seamless lock onto the 48 matching portrait/title/crystal slices
    gsap.set(overlay, { autoAlpha: 1 });
    cardEl.dataset.flipping = "true";
    setFlippedCardId((prev) => {
      if (toBack) return id;
      return prev === id ? null : prev;
    });

    // Step 2: Snappy click-origin shockwave ripple — zero dead pause before text appears
    tiles.forEach((tile, i) => {
      const spec = PIXEL_TILES[i];
      if (!spec) return;

      const dist = Math.hypot(spec.c - originCol, spec.r - originRow);
      const startTime = dist * 0.019 + spec.jitter * 0.55;
      const startAngle = toBack ? 0 : 180;
      const endAngle = startAngle + spec.dir * 180;
      const faces = tile.querySelectorAll<HTMLElement>(".team-pixel-face");
      const glint = tile.querySelector<HTMLElement>(".team-pixel-glint");

      // Crisp micro anticipation dip before bursting outward
      tl.to(
        tile,
        {
          scale: 0.93,
          z: -8,
          duration: 0.035,
          ease: "power2.in",
        },
        startTime
      );

      // Opposite-direction 180° rotation synced tightly with text handoff
      tl.to(
        tile,
        {
          rotateX: spec.axis === "x" ? endAngle : 0,
          rotateY: spec.axis === "y" ? endAngle : 0,
          duration: 0.42,
          ease: "power3.inOut",
        },
        startTime + 0.03
      );

      // Explosive 3D particle lift + micro Z-twist → snappy magnetic settle
      tl.to(
        tile,
        {
          x: spec.dx * scatterScale,
          y: spec.dy * scatterScale,
          z: spec.dz * scatterScale,
          scale: 0.78,
          rotateZ: spec.twist,
          duration: 0.18,
          ease: "power2.out",
        },
        startTime + 0.03
      ).to(
        tile,
        {
          x: 0,
          y: 0,
          z: 0,
          scale: 1,
          rotateZ: 0,
          duration: 0.24,
          ease: "back.out(1.22)",
        },
        startTime + 0.21
      );

      // Round square corners slightly while airborne so they read as machined 3D tiles
      tl.to(
        faces,
        { borderRadius: "4px", duration: 0.15, ease: "power2.out" },
        startTime + 0.03
      ).to(
        faces,
        { borderRadius: "0px", duration: 0.16, ease: "power2.inOut" },
        startTime + 0.26
      );

      // Specular light-catch glint flashing right across the mid-flip edge
      if (glint) {
        tl.to(
          glint,
          { opacity: 0.72, duration: 0.12, ease: "power2.out" },
          startTime + 0.13
        ).to(
          glint,
          { opacity: 0, duration: 0.18, ease: "power2.in" },
          startTime + 0.25
        );
      }

      const tileEnd = startTime + 0.46;
      if (tileEnd > maxEnd) maxEnd = tileEnd;
    });

    // Step 3: Cross-fade the crisp real HTML face (with text & links) IN early right as the tiles
    // settle — eliminates the noticeable 0.5s dead wait completely!
    const revealAt = Math.max(0.28, maxEnd - 0.24);
    tl.add(() => {
      cardEl.dataset.flipping = "false";
    }, revealAt);

    tl.to(
      overlay,
      { autoAlpha: 0, duration: 0.22, ease: "power2.out" },
      revealAt
    );
  };

  useEffect(() => {
    const timelines = flipTimelinesRef.current;
    return () => {
      Object.values(timelines).forEach((tl) => tl?.kill());
    };
  }, []);

  const focusCard = (idx: number) => {
    const clamped = (idx + TEAM_DISCIPLINES.length) % TEAM_DISCIPLINES.length;
    setActiveIndex(clamped);
    const trackEl = trackRef.current;
    if (!trackEl) return;

    if (trackEl.scrollWidth > trackEl.clientWidth + 4) {
      const card = trackEl.querySelectorAll<HTMLElement>(".team-card")[clamped];
      card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    } else if (window.innerWidth > 1024) {
      const targetId = TEAM_DISCIPLINES[clamped].id;
      runPixelFlip(targetId, flippedCardId !== targetId);
    }
  };

  const handleCardToggle = (
    id: string,
    idx: number,
    origin?: { clientX: number; clientY: number }
  ) => {
    setActiveIndex(idx);
    const isCurrentlyFlipped = flippedCardId === id;
    if (!isCurrentlyFlipped && flippedCardId && flippedCardId !== id) {
      runPixelFlip(flippedCardId, false);
    }
    runPixelFlip(id, !isCurrentlyFlipped, origin);
  };

  const progressWidthPct = 100 / TEAM_DISCIPLINES.length;

  return (
    <section className="team-section" id="team" ref={sectionRef}>
      <div className="team-ambient-glow" aria-hidden="true" />
      <div className="team-orbit-ring" aria-hidden="true" />

      <div className="team-container">
        <div className="team-header">
          <h2 className="team-heading" ref={headingRef}>
            <span className="team-heading-line team-heading-line--1">
              Built by specialists in
            </span>
            <span className="team-heading-line team-heading-line--2">
              every core discipline
            </span>
          </h2>
        </div>

        <div className="team-carousel-shell">
          <button
            type="button"
            className="team-nav-btn team-nav-btn--prev"
            aria-label="Previous team discipline"
            onClick={() => focusCard(activeIndex - 1)}
          >
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </button>

          <div className="team-grid" ref={trackRef}>
            {TEAM_DISCIPLINES.map((member, idx) => {
              const isFlipped = flippedCardId === member.id;
              return (
                <article
                  key={member.id}
                  ref={(el) => {
                    cardRefs.current[member.id] = el;
                  }}
                  className={`team-card ${isFlipped ? "is-flipped" : ""}`}
                  data-index={idx}
                  onMouseEnter={() => {
                    if (window.innerWidth > 1024) setActiveIndex(idx);
                  }}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) return;
                    handleCardToggle(member.id, idx, {
                      clientX: e.clientX,
                      clientY: e.clientY,
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardToggle(member.id, idx);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`${member.name || member.role} — ${member.subtitle}. Click to flip for details and links.`}
                >
                  <div className="team-card-inner">
                    {/* ─── FRONT FACE: Portrait + desktop hover drawer ─── */}
                    <div className="team-card-face team-card-face--front">
                      <div className="team-card-glow" aria-hidden="true" />

                      <span className="team-flip-hint" aria-hidden="true">
                        <i className="bi bi-arrow-repeat" />
                      </span>

                      <div className="team-card-portrait-wrap">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={member.image}
                          alt={member.alt}
                          className="team-card-portrait"
                          loading="eager"
                        />
                      </div>

                      <div className="team-card-vignette" aria-hidden="true" />

                      <div className="team-card-drawer">
                        <div className="team-drawer-bg" aria-hidden="true" />
                        <div className="team-drawer-content">
                          <div className="team-drawer-head">
                            <h3 className="team-card-role">{member.role}</h3>
                            <p className="team-card-subtitle">{member.subtitle}</p>
                          </div>
                          <p className="team-card-bio">{member.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* ─── BACK FACE: Crystal-lime qualifications, experience & official socials ─── */}
                    <div className="team-card-face team-card-face--back">
                      <div className="team-back-crystal-sheen" aria-hidden="true" />

                      <div className="team-back-top">
                        <div className="team-back-identity">
                          <span className="team-back-kicker">{member.role}</span>
                          <h3 className="team-back-name">{member.name || member.role}</h3>
                          {member.qualification && (
                            <p className="team-back-qual-line">{member.qualification}</p>
                          )}
                          <p className="team-back-subtitle">{member.subtitle}</p>
                        </div>
                        <span className="team-back-flip-btn" aria-hidden="true" title="Flip back">
                          <i className="bi bi-arrow-return-left" />
                        </span>
                      </div>

                      <div className="team-back-body">
                        {member.experience && member.experience.length > 0 ? (
                          <div className="team-back-block">
                            <span className="team-back-label">Experience</span>
                            <ul className="team-back-exp-list">
                              {member.experience.map((exp) => (
                                <li key={`${exp.company}-${exp.role}`} className="team-back-exp-item">
                                  <div className="team-back-exp-row">
                                    <strong>{exp.role}</strong>
                                    <span className="team-back-exp-meta">{exp.meta}</span>
                                  </div>
                                  <span className="team-back-exp-company">{exp.company}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : (
                          <div className="team-back-block">
                            <span className="team-back-label">Overview</span>
                            <p className="team-back-desc">{member.description}</p>
                          </div>
                        )}
                      </div>

                      {/* Highlighted Portfolio CTA + Official-logo Connect strip */}
                      <div className="team-back-footer">
                        {(() => {
                          const portfolio = member.socials.find((s) => s.platform === "portfolio");
                          if (!portfolio) return null;
                          return (
                            <a
                              href={portfolio.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="team-portfolio-cta"
                              aria-label={`View ${member.name || member.role}'s portfolio`}
                              onPointerDown={(e) => e.stopPropagation()}
                              onTouchStart={(e) => e.stopPropagation()}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span className="team-portfolio-cta-left">
                                <span className="team-portfolio-cta-icon">
                                  <SocialLogo platform="portfolio" />
                                </span>
                                <span>View Portfolio</span>
                              </span>
                              <i className="bi bi-arrow-up-right" aria-hidden="true" />
                            </a>
                          );
                        })()}

                        <div className="team-connect-row">
                          <span className="team-back-label">Connect</span>
                          <div className="team-back-socials">
                            {member.socials
                              .filter((social) => social.platform !== "portfolio")
                              .map((social) => (
                                <a
                                  key={social.platform}
                                  href={social.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={`team-social-link team-social-link--${social.platform}`}
                                  aria-label={`${social.label} — ${member.name || member.role}`}
                                  title={social.label}
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onTouchStart={(e) => e.stopPropagation()}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <SocialLogo platform={social.platform} />
                                </a>
                              ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 48-tile (6×8) 3D Square Pixel Flip Particle Overlay (pointer-events: none always) */}
                  <div className="team-pixel-overlay" aria-hidden="true">
                    <div className="team-pixel-grid">
                      {PIXEL_TILES.map((tile) => (
                        <div
                          key={tile.id}
                          className={`team-pixel-tile team-pixel-tile--${tile.axis} ${
                            tile.r === 0 && tile.c === 0
                              ? "is-corner-tl"
                              : tile.r === 0 && tile.c === PIXEL_COLS - 1
                              ? "is-corner-tr"
                              : tile.r === PIXEL_ROWS - 1 && tile.c === 0
                              ? "is-corner-bl"
                              : tile.r === PIXEL_ROWS - 1 && tile.c === PIXEL_COLS - 1
                              ? "is-corner-br"
                              : ""
                          }`}
                        >
                          <span className="team-pixel-face team-pixel-face--front">
                            <span
                              className="team-pixel-slice"
                              style={{
                                left: `calc(-${tile.c} * var(--card-w, 300px) / ${PIXEL_COLS})`,
                                top: `calc(-${tile.r} * var(--card-h, 405px) / ${PIXEL_ROWS})`,
                              }}
                            >
                              <span className="team-card-glow" />
                              <span className="team-card-portrait-wrap">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={member.image}
                                  alt=""
                                  className="team-card-portrait"
                                  draggable={false}
                                />
                              </span>
                              <span className="team-card-vignette" />
                              <span className="team-pixel-front-caption">
                                <span className="team-card-role">{member.role}</span>
                                <span className="team-card-subtitle">{member.subtitle}</span>
                              </span>
                            </span>
                            <span className="team-pixel-glint" />
                          </span>
                          <span
                            className="team-pixel-face team-pixel-face--back"
                            style={{ backgroundPosition: `${tile.bgX} ${tile.bgY}` }}
                          >
                            <span className="team-pixel-glint team-pixel-glint--lime" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="team-nav-btn team-nav-btn--next"
            aria-label="Next team discipline"
            onClick={() => focusCard(activeIndex + 1)}
          >
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </button>
        </div>

        <div className="team-progress" aria-hidden="true">
          <div className="team-progress-track">
            <div
              className="team-progress-bar"
              style={{
                width: `${progressWidthPct}%`,
                transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
