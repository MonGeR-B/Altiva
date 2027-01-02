"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoloCard from "@/components/HoloCard/HoloCard";
import GlassIcons, { type GlassIconsItem } from "@/components/GlassIcons/GlassIcons";
import { DISCOVERY_TOOLS, SYSTEMS_TOOLS } from "@/components/GlassIcons/toolLogos";
import CouponSlotBooth from "@/components/CouponSlotBooth/CouponSlotBooth";
import "./KolkataSection.css";

gsap.registerPlugin(ScrollTrigger);
// Prevent iOS Safari / mobile Chrome dynamic URL bar height changes from triggering mid-scroll jumps
ScrollTrigger.config({ ignoreMobileResize: true });

interface StackCard {
  number: string;
  word: string;
  paragraphs: string[];
  colA: string[];
  colB: string[];
  hasCta?: boolean;
  holo?: {
    image: string;
    alt: string;
  };
  tools?: GlassIconsItem[];
}

const STACK_CARDS: StackCard[] = [
  {
    number: "01",
    word: "discovery",
    paragraphs: [
      "Kolkata businesses deserve more than disconnected marketing activities.",
      "Whether you're running a clinic, an educational institute, a professional service business or a growing company, your digital presence should do more than simply exist.",
    ],
    colA: ["Clinics & Healthcare", "Educational Institutes"],
    colB: ["Professional Services", "Growing Companies"],
    holo: {
      image: "/discovery-holo-card.png",
      alt: "Altiva Discovery Card",
    },
    tools: DISCOVERY_TOOLS,
  },
  {
    number: "02",
    word: "systems",
    paragraphs: [
      "ALTIVA brings together digital marketing, search engine optimisation, performance advertising and intelligent automation to create a more connected approach to business growth.",
    ],
    colA: ["Digital Marketing", "Search Engine Optimisation"],
    colB: ["Performance Advertising", "Intelligent Automation"],
    holo: {
      image: "/systems-holo-card.png",
      alt: "Altiva Systems Card",
    },
    tools: SYSTEMS_TOOLS,
  },
  {
    number: "03",
    word: "conversion",
    paragraphs: [
      "We focus on the complete customer journey — from helping potential customers discover your business on Google to creating better systems for capturing enquiries, managing follow-ups and converting opportunities.",
      "Our approach is built around your business objectives, your audience and the opportunities within your market.",
    ],
    colA: ["Google Discovery", "Enquiry Capture"],
    colB: ["Follow-Up Workflows", "Opportunity Conversion"],
    hasCta: true,
  },
];

const KolkataSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const containerEl = containerRef.current;
    const trackEl = trackRef.current;
    const stageEl = stageRef.current;
    if (!sectionEl || !containerEl || !trackEl || !stageEl) return;

    const card1 = stageEl.querySelector<HTMLElement>(".wallet-card--1");
    const card2 = stageEl.querySelector<HTMLElement>(".wallet-card--2");
    const card3 = stageEl.querySelector<HTMLElement>(".wallet-card--3");
    const pocket = stageEl.querySelector<HTMLElement>(".wallet-pocket");
    if (!card1 || !card2 || !card3 || !pocket) return;

    const measureCardH = (el: HTMLElement) => {
      const prevH = el.style.height;
      const prevB = el.style.bottom;
      const prevMinH = el.style.minHeight;
      el.style.height = "auto";
      el.style.bottom = "auto";
      el.style.minHeight = "0px";
      const h = el.offsetHeight;
      el.style.height = prevH;
      el.style.bottom = prevB;
      el.style.minHeight = prevMinH;
      return h;
    };

    const getWalletMetrics = () => {
      const w = window.innerWidth;
      if (w <= 640) {
        return {
          sectionPinTop: 76,
          topGap: 14,
          peek1: 58,
          peek2: 102,
          pocketRestH: 104,
          tabStep: 62,
          tabLift: 22,
          lipCradle: 32,
        };
      }
      return {
        sectionPinTop: 76,
        topGap: 18,
        peek1: 86,
        peek2: 154,
        pocketRestH: 100,
        tabStep: 78,
        tabLift: 26,
        lipCradle: 42,
      };
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mm = gsap.matchMedia();

    // ─── DESKTOP / LARGE SCREENS (> 1024px): Clean white rounded poster stack ───
    mm.add("(min-width: 1025px)", () => {
      const p1 = 82;
      const p2 = 164;
      const NAV_H = 76;
      const BOTTOM_GAP = 2; // Always preserve a crisp 2px lime gap at the bottom of the viewport
      const EDGE_GAP = 4;
      let currentPinTop = NAV_H;

      const computeDesktopPinTop = (deckH: number) => {
        const maxTopForBottomGap = window.innerHeight - BOTTOM_GAP - deckH;
        const availH = window.innerHeight - NAV_H;
        const ideal =
          availH <= deckH + EDGE_GAP * 2
            ? maxTopForBottomGap
            : NAV_H + Math.min(20, Math.max(EDGE_GAP, Math.round((availH - deckH) / 2)));
        return Math.round(Math.max(NAV_H - 6, Math.min(ideal, maxTopForBottomGap)));
      };

      sectionEl.style.height = "";
      containerEl.style.top = "";

      const sizeDesktop = () => {
        stageEl.style.setProperty("--peek-1", `${p1}px`);
        stageEl.style.setProperty("--peek-2", `${p2}px`);
        const h1 = measureCardH(card1);
        const h2 = measureCardH(card2) + p1;
        const h3 = measureCardH(card3) + p2;
        const deckH = Math.ceil(Math.max(h1, h2, h3));
        currentPinTop = computeDesktopPinTop(deckH);
        const scrollRun = Math.round(window.innerHeight * 1.28);
        stageEl.style.top = `${currentPinTop}px`;
        stageEl.style.height = `${deckH}px`;
        trackEl.style.height = `${deckH + scrollRun}px`;
        return deckH;
      };

      const card2StartY = () => {
        const h1 = measureCardH(card1);
        const slotEl = card1.querySelector<HTMLElement>(".kolkata-holo-slot");
        const holoBottom = slotEl ? slotEl.offsetTop + slotEl.offsetHeight : h1;
        // Start Card 02 ("systems") cleanly just below Card 01's holographic card border
        // Uses untransformed slot layout height so idle 3D tilt never causes measurement wobble
        const anchorY = Math.max(holoBottom, h1 - 24) + 14;
        return Math.max(0, Math.round(anchorY - p1));
      };

      const card3StartY = () => {
        const h2 = measureCardH(card2);
        const slotEl = card2.querySelector<HTMLElement>(".kolkata-holo-slot");
        const holoBottom = slotEl ? slotEl.offsetTop + slotEl.offsetHeight : h2;
        // Anchor directly below Card 02's holographic card border (avoid inflated bottom padding)
        const anchorY = p1 + holoBottom + 14;
        return Math.max(0, Math.round(anchorY - p2));
      };

      sizeDesktop();
      gsap.set([card1, card2, card3], { scale: 1, clearProps: "scale" });
      gsap.set(pocket, { clearProps: "transform" });
      gsap.set(card2, { y: card2StartY() });
      gsap.set(card3, { y: card3StartY() });

      if (prefersReduced) {
        trackEl.style.height = stageEl.style.height;
        gsap.set([card1, card2, card3], { y: 0 });
        return;
      }

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackEl,
          start: () => `top ${currentPinTop}px`,
          end: () => `bottom ${currentPinTop + stageEl.offsetHeight}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        card2,
        { y: () => card2StartY() },
        { y: 0, ease: "none", duration: 0.42 },
        0.04
      )
        .fromTo(
          card3,
          { y: () => card3StartY() },
          { y: 0, ease: "none", duration: 0.42 },
          0.5
        )
        .to({}, { duration: 0.08 });

      const onResize = () => {
        sizeDesktop();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(onResize);
      }
      return () => {
        window.removeEventListener("resize", onResize);
      };
    });

    // ─── MOBILE & TABLET (<= 1024px): Native GPU-composited sticky pin (zero JS lag/jump on iOS Safari) ───
    mm.add("(max-width: 1024px)", () => {
      let lastWidth = window.innerWidth;
      let cached = {
        sectionPinTop: 76,
        topGap: 14,
        peek1: 58,
        peek2: 102,
        pocketRestH: 104,
        tabStep: 62,
        tabLift: 22,
        lipCradle: 32,
        stageH: 600,
        c2RestY: 0,
        c3RestY: 0,
        c3MidY: 0,
      };

      // Clear any leftover inline positioning from previous modes so CSS position: sticky runs natively on GPU
      const clearContainerPinStyles = () => {
        containerEl.style.position = "";
        containerEl.style.top = "";
        containerEl.style.bottom = "";
        containerEl.style.left = "";
        containerEl.style.right = "";
        delete containerEl.dataset.pinMode;
      };

      const sizeWallet = () => {
        clearContainerPinStyles();
        const m = getWalletMetrics();
        stageEl.style.top = "0px";
        stageEl.style.setProperty("--top-gap", `${m.topGap}px`);
        stageEl.style.setProperty("--peek-1", `${m.peek1}px`);
        stageEl.style.setProperty("--peek-2", `${m.peek2}px`);
        stageEl.style.setProperty("--wallet-h", `${m.pocketRestH}px`);

        const h1 = measureCardH(card1);
        const h2 = measureCardH(card2);
        const h3 = measureCardH(card3);

        const minForCard1AndTabs = m.topGap + h1 + m.tabStep * 2 + m.pocketRestH + 10;
        const minForCard2AndTab = m.peek1 + h2 + m.tabStep + m.pocketRestH + 6;
        const minForCard3Unfolded = m.peek2 + h3 + m.lipCradle;

        const stageH = Math.ceil(
          Math.max(minForCard1AndTabs, minForCard2AndTab, minForCard3Unfolded)
        );
        const c2RestY = stageH - m.pocketRestH - m.tabStep * 2 - m.peek1;
        const c3RestY = stageH - m.pocketRestH - m.tabStep - m.peek2;
        const c3MidY = c3RestY - m.tabLift;

        stageEl.style.height = `${stageH}px`;
        trackEl.style.height = `${stageH}px`;

        const lockedH = containerEl.offsetHeight;
        // Use stable innerHeight capped safely against URL-bar expansion jumps on mobile Safari
        const stableVh = Math.min(window.innerHeight, 900);
        const scrollRun = Math.round(stableVh * 1.35);
        sectionEl.style.height = `${Math.ceil(lockedH + scrollRun)}px`;

        cached = { ...m, stageH, c2RestY, c3RestY, c3MidY };
        return cached;
      };

      const initial = sizeWallet();

      if (prefersReduced) {
        sectionEl.style.height = "";
        gsap.set([card1, card2, card3], { y: 0, scale: 1 });
        gsap.set(pocket, { y: initial.pocketRestH - initial.lipCradle });
        return;
      }

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Pure transform-only ScrollTrigger — zero DOM layout mutations or position toggles during scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: () => `top ${cached.sectionPinTop}px`,
          end: () => `bottom ${cached.sectionPinTop + containerEl.offsetHeight}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      gsap.set(card1, { y: 0, scale: 1, force3D: true });
      gsap.set(card2, { y: () => cached.c2RestY, scale: 0.96, force3D: true });
      gsap.set(card3, { y: () => cached.c3RestY, scale: 0.925, force3D: true });
      gsap.set(pocket, { y: 0, force3D: true });

      tl.fromTo(
        card2,
        { y: () => cached.c2RestY, scale: 0.96 },
        { y: 0, scale: 1, ease: "none", duration: 0.41 },
        0.05
      )
        .fromTo(
          card1,
          { scale: 1 },
          { scale: 0.972, ease: "none", duration: 0.41 },
          0.05
        )
        .fromTo(
          card3,
          { y: () => cached.c3RestY, scale: 0.925 },
          { y: () => cached.c3MidY, scale: 0.96, ease: "none", duration: 0.41 },
          0.05
        )
        .fromTo(
          card3,
          { y: () => cached.c3MidY, scale: 0.96 },
          { y: 0, scale: 1, ease: "none", duration: 0.4 },
          0.5
        )
        .fromTo(
          card2,
          { scale: 1 },
          { scale: 0.984, ease: "none", duration: 0.4 },
          0.5
        )
        .fromTo(
          card1,
          { scale: 0.972 },
          { scale: 0.956, ease: "none", duration: 0.4 },
          0.5
        )
        .fromTo(
          pocket,
          { y: 0 },
          {
            y: () => cached.pocketRestH - cached.lipCradle,
            ease: "none",
            duration: 0.4,
          },
          0.5
        )
        .to({}, { duration: 0.1 });

      const onResize = () => {
        const w = window.innerWidth;
        // Ignore mobile URL bar height-only resizes so Safari never jumps mid-scroll
        if (Math.abs(w - lastWidth) < 2) return;
        lastWidth = w;
        sizeWallet();
        ScrollTrigger.refresh();
      };
      const onFontsReady = () => {
        sizeWallet();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(onFontsReady);
      }
      return () => {
        sectionEl.style.height = "";
        clearContainerPinStyles();
        window.removeEventListener("resize", onResize);
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section className="kolkata-section" id="about" ref={sectionRef}>
      <div className="kolkata-container" ref={containerRef}>
        {/* Bold editorial lime header */}
        <div className="kolkata-header" ref={headingRef}>
          <p className="kolkata-eyebrow">
            <span className="kolkata-eyebrow-dot" aria-hidden="true" />
            ROOTED IN KOLKATA. BUILT FOR GROWTH.
          </p>
          <h2 className="kolkata-heading">
            Helping Kolkata Businesses Grow{" "}
            <br className="kolkata-mobile-break" />
            Beyond the Ordinary.
          </h2>
        </div>

        {/* Desktop (>1024px): clean white poster deck. Mobile/Tablet (<=1024px): physical wallet deck */}
        <div className="kolkata-pin-track" ref={trackRef}>
          <div className="wallet-stage" ref={stageRef}>
            <div className="wallet-back" aria-hidden="true" />

            {STACK_CARDS.map((card, idx) => (
              <article
                key={card.number}
                className={`wallet-card wallet-card--${idx + 1} ${card.holo ? "has-holo-layout" : ""
                  } ${card.hasCta ? "has-cta-layout" : ""}`}
              >
                <div className="wallet-card-main">
                  <div className="wallet-card-top">
                    <span className="wallet-card-index">{card.number}</span>
                    <h3 className="wallet-card-word">{card.word}</h3>
                  </div>

                  <div className="wallet-card-body">
                    <div className="wallet-card-copy">
                      {card.paragraphs.map((text, pIdx) => (
                        <p key={pIdx} className="wallet-card-para">
                          {text}
                        </p>
                      ))}

                      <div className="wallet-card-rule" />

                      <div className="wallet-card-cols">
                        <ul className="wallet-card-list">
                          {card.colA.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <ul className="wallet-card-list">
                          {card.colB.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {card.tools && (
                    <div className="kolkata-tools-showcase">
                      <span className="kolkata-tools-label">Tools &amp; Stack</span>
                      <GlassIcons
                        items={card.tools}
                        size={56}
                        gap={38}
                        columns={5}
                        roundness={0.6}
                        refraction={0.8}
                        bevel={0.6}
                        dispersion={0}
                        frost={0.2}
                        shine={0.85}
                        tint="#dfdfdf"
                        tintOpacity={0.2}
                        iconColor="#ffffff"
                        plate="tilt"
                        tilt={30}
                        spread={0.5}
                        hover="press"
                        parallax={1}
                        labels="hover"
                        intro
                        theme="light"
                      />
                    </div>
                  )}
                </div>

                {card.holo && (
                  <div className="kolkata-holo-slot">
                    <HoloCard
                      image={card.holo.image}
                      alt={card.holo.alt}
                      preset="bursts"
                      foilColor="#e2e6ec"
                      intensity={0.85}
                      scale={1}
                      edgeSparkle={0.8}
                      frame={4}
                      glare={0.5}
                      tiltMax={14}
                      hoverScale={1.04}
                      radius={14}
                      width={320}
                      idle
                      shadow
                    />
                  </div>
                )}

                {card.hasCta && (
                  <div className="kolkata-right-stack">
                    <div className="kolkata-cta-panel">
                      <span className="kolkata-cta-kicker">READY TO GROW</span>
                      <p className="kolkata-cta-note">
                        One connected strategy tailored for your.
                      </p>
                      <a href="#contact" className="kolkata-cta-btn">
                        <span>Build Your Growth Strategy</span>
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="kolkata-slot-wrap">
                      <CouponSlotBooth />
                    </div>
                  </div>
                )}
              </article>
            ))}

            {/* Front dark stitched wallet pocket (shown on mobile & tablet <= 1024px only) */}
            <div className="wallet-pocket" aria-hidden="true">
              <div className="wallet-pocket-lip">
                <svg
                  className="wallet-pocket-curve"
                  viewBox="0 0 1200 44"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,44 L0,22 Q0,0 24,0 L460,0 Q495,0 520,16 Q560,34 600,34 Q640,34 680,16 Q705,0 740,0 L1176,0 Q1200,0 1200,22 L1200,44 Z"
                    fill="url(#wallet-lip-grad)"
                  />
                  <path
                    d="M2,22 Q2,2 24,2 L460,2 Q495,2 520,18 Q560,36 600,36 Q640,36 680,18 Q705,2 740,2 L1176,2 Q1198,2 1198,22"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.5"
                  />
                  <defs>
                    <linearGradient id="wallet-lip-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#26292b" />
                      <stop offset="100%" stopColor="#191c1e" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="wallet-pocket-body">
                <div className="wallet-pocket-stitch">
                  <span className="wallet-brand">ALTIVA.</span>
                  <span className="wallet-meta">GROWTH DECK · 01–03</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KolkataSection;
