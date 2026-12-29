"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

const LOGO_MARK_URL =
  "https://ik.imagekit.io/M0nger/Altiva/Logo%20Mark.png?tr=cm-extract,x-283,y-223,w-736,h-736:w-256,h-256";

const NAV_ITEMS = [
  { label: "Home", href: "#top", fallbackIds: ["top"] },
  { label: "About", href: "#about", fallbackIds: ["about"] },
  { label: "Services", href: "#services", fallbackIds: ["services"] },
  { label: "Contact", href: "#contact", fallbackIds: ["contact"] },
];

const Hero = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const h1AnchorRef = useRef<HTMLSpanElement>(null);
  const flyingH1Ref = useRef<HTMLDivElement>(null);
  const flyingDotRef = useRef<HTMLSpanElement>(null);
  const navBrandTopRef = useRef<HTMLSpanElement>(null);
  const navLogoRef = useRef<HTMLImageElement>(null);
  const navSubRef = useRef<HTMLSpanElement>(null);
  const lowerContentRef = useRef<HTMLDivElement>(null);
  const navPillsRef = useRef<HTMLElement>(null);
  const navLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileOpenRef = useRef(false);
  const [activeHref, setActiveHref] = useState<string>("#top");

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  // Update the sliding liquid-glass pill position strictly from scroll-spy active section
  useEffect(() => {
    const updatePill = () => {
      const container = navPillsRef.current;
      const el = navLinkRefs.current[activeHref];
      if (!container || !el) return;
      setPillStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
      });
    };

    updatePill();
    window.addEventListener("resize", updatePill);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updatePill);
    }
    return () => window.removeEventListener("resize", updatePill);
  }, [activeHref]);

  // Scroll-spy: smoothly highlights the current section as you scroll from Home → Services → Contact
  useEffect(() => {
    const onScroll = () => {
      const viewportBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (viewportBottom >= docHeight - 60) {
        setActiveHref("#contact");
        return;
      }

      const probeY = window.scrollY + window.innerHeight * 0.32;
      let matched = "#top";
      let bestTop = -Infinity;

      for (const item of NAV_ITEMS) {
        for (const id of item.fallbackIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (probeY >= top && top >= bestTop) {
            bestTop = top;
            matched = item.href;
          }
          break;
        }
      }

      setActiveHref(matched);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const anchorEl = h1AnchorRef.current;
    const flyingEl = flyingH1Ref.current;
    const dotEl = flyingDotRef.current;
    const targetTopEl = navBrandTopRef.current;
    const logoEl = navLogoRef.current;
    const subEl = navSubRef.current;
    const lowerEl = lowerContentRef.current;

    if (!heroEl || !anchorEl || !flyingEl || !dotEl || !targetTopEl || !logoEl || !subEl) {
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Clear tiny accidental scroll-restoration offsets (e.g. 8px on mobile reload)
    // so ALTIVA. always rests in its exact hero spot on reload until the user scrolls.
    if (window.scrollY > 0 && window.scrollY < 28) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    // Computes exact pixel transform from the hero wordmark anchor to the navbar grid cell
    const computeMetrics = () => {
      const aRect = anchorEl.getBoundingClientRect();
      const tRect = targetTopEl.getBoundingClientRect();
      const naturalX = aRect.left;
      const naturalY = aRect.top + window.scrollY;
      const scale = Math.max(0.08, tRect.height / Math.max(1, aRect.height));
      return { naturalX, naturalY, targetX: tRect.left, targetY: tRect.top, scale };
    };

    const syncFlyingPosition = () => {
      const m = computeMetrics();
      if (window.scrollY < 2) {
        gsap.set(flyingEl, {
          x: m.naturalX,
          y: m.naturalY,
          scale: 1,
        });
      }
      // Swap atomically: hide in-flow anchor and show positioned flying wordmark
      flyingEl.dataset.ready = "true";
      anchorEl.dataset.ready = "true";
    };

    // Scroll position where the dark Features rounded edge docks cleanly under the 76px navbar
    const getFeaturesScrollY = () => {
      const processEl = document.getElementById("process");
      if (!processEl) return Math.round(heroEl.offsetHeight);
      const featuresEl =
        (processEl.querySelector(".features-section") as HTMLElement | null) ?? processEl;
      const top = featuresEl.getBoundingClientRect().top + window.scrollY;
      return Math.max(200, Math.round(top - 48));
    };

    // Mobile & tablet only (<= 1024px): transition range from end of Kolkata wallet animation
    // to where the Contact section's rounded top border meets the 76px fixed navbar.
    const getContactSnapZone = () => {
      if (window.innerWidth > 1024) return null;
      const aboutEl = document.getElementById("about");
      const contactEl = document.getElementById("contact");
      if (!aboutEl || !contactEl) return null;
      const containerEl = aboutEl.querySelector<HTMLElement>(".kolkata-container");
      if (!containerEl) return null;

      const navH = 76;
      const maxScroll = Math.max(
        0,
        Math.round(document.documentElement.scrollHeight - window.innerHeight)
      );
      const aboutBottom = aboutEl.getBoundingClientRect().bottom + window.scrollY;
      const walletEndY = Math.round(aboutBottom - (navH + containerEl.offsetHeight));
      const rawContactY = Math.round(contactEl.getBoundingClientRect().top + window.scrollY - navH);
      const contactTargetY = Math.min(rawContactY, maxScroll);

      if (contactTargetY <= walletEndY + 12) return null;
      return { walletEndY, contactTargetY };
    };

    const isFormTarget = (target: EventTarget | null) => {
      const tag = (target as HTMLElement | null)?.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    };

    const ctx = gsap.context(() => {
      const startMetrics = computeMetrics();

      gsap.set(flyingEl, {
        x: startMetrics.naturalX,
        y: startMetrics.naturalY,
        scale: 1,
      });

      // Logo stays fixed & visible in the navbar on all screen sizes (only ALTIVA / SOLUTIONS animate)
      gsap.set(logoEl, { opacity: 1, scale: 1, rotate: 0 });

      if (prefersReduced) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: () => `+=${getFeaturesScrollY()}`,
          onUpdate: (self) => {
            const docked = self.progress > 0.5;
            const m = computeMetrics();
            gsap.set(flyingEl, {
              x: docked ? m.targetX : m.naturalX,
              y: docked ? m.targetY : m.naturalY,
              scale: docked ? m.scale : 1,
            });
            gsap.set(dotEl, { opacity: docked ? 0 : 1 });
            gsap.set(subEl, { opacity: docked ? 1 : 0, y: docked ? 0 : 6 });
            setIsScrolled(docked);
          },
        });
        return;
      }

      // Main scrubbed scroll choreography: strictly linear (ease: "none") so ALTIVA. stays 1:1 synced with scroll shift
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top",
          end: () => `+=${getFeaturesScrollY()}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => setIsScrolled(self.progress > 0.12),
        },
      });

      tl.fromTo(
        flyingEl,
        {
          x: () => computeMetrics().naturalX,
          y: () => computeMetrics().naturalY,
          scale: 1,
        },
        {
          x: () => computeMetrics().targetX,
          y: () => computeMetrics().targetY,
          scale: () => computeMetrics().scale,
          ease: "none",
          duration: 1,
        },
        0
      );

      // Fade out trailing period cleanly as it locks into the ALTIVA / SOLUTIONS header
      tl.fromTo(
        dotEl,
        { opacity: 1, scale: 1 },
        { opacity: 0, scale: 0.4, ease: "none", duration: 0.3 },
        0.55
      );

      // Reveal "SOLUTIONS" directly below "ALTIVA" as it arrives
      tl.fromTo(
        subEl,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, ease: "none", duration: 0.2 },
        0.8
      );

      if (lowerEl) {
        tl.to(
          lowerEl,
          { y: -36, opacity: 0.25, ease: "none", duration: 0.85 },
          0
        );
      }
    }, wrapperRef);

    // Unified smooth-scroll engine (Lenis) synced directly to GSAP's ticker
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.14,
      smoothWheel: !prefersReduced,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Responsive one-scroll snap with instant direction reversal (zero 2-3s freeze)
    let isSnapping = false;
    let ignoreSnapUntil = 0;
    let swallowDir: 1 | -1 | 0 = 0;
    let swallowUntil = 0;
    let swallowHardCap = 0;
    let touchStartY = 0;
    let touchMoved = false;
    let idleTimer: number | null = null;
    let lastScrollY = window.scrollY;
    let lastScrollDir: 1 | -1 | 0 = 0;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const cancelSnap = () => {
      isSnapping = false;
      swallowDir = 0;
      swallowUntil = 0;
      swallowHardCap = 0;
    };

    const snapTo = (targetY: number, dir: 1 | -1) => {
      if (isSnapping && swallowDir === dir) return;
      isSnapping = true;
      swallowDir = dir;
      const now = Date.now();
      const durationMs = prefersReduced ? 0 : 620;
      swallowUntil = now + durationMs + 180;
      swallowHardCap = now + durationMs + 280;
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }

      lenis.scrollTo(targetY, {
        immediate: prefersReduced,
        duration: durationMs / 1000,
        easing: easeInOutCubic,
        lock: true,
        force: true,
        onComplete: () => {
          isSnapping = false;
          // Brief capped tail to absorb same-direction inertia only
          swallowUntil = Math.min(swallowHardCap, Date.now() + 140);
          ScrollTrigger.update();
        },
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (mobileOpenRef.current || e.ctrlKey || Math.abs(e.deltaY) < 2) return;
      if (isFormTarget(e.target)) return;

      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const now = Date.now();

      // Reversing direction ALWAYS breaks the lock immediately (zero pause scrolling back)
      if (swallowDir !== 0 && dir !== swallowDir) {
        cancelSnap();
      } else if ((isSnapping || now < swallowUntil) && now < swallowHardCap) {
        e.preventDefault();
        e.stopPropagation();
        swallowUntil = Math.min(swallowHardCap, now + 110);
        return;
      } else {
        swallowDir = 0;
      }

      const targetY = getFeaturesScrollY();
      const sy = window.scrollY;

      if (sy < targetY - 6 && dir === 1) {
        e.preventDefault();
        e.stopPropagation();
        snapTo(targetY, 1);
        return;
      }
      if (sy <= targetY + 24 && sy > 6 && dir === -1) {
        e.preventDefault();
        e.stopPropagation();
        snapTo(0, -1);
        return;
      }

      // Mobile & tablet only (<= 1024px): snap cleanly from end of Kolkata wallet animation to Contact top
      if (dir === 1 && !isFormTarget(document.activeElement)) {
        const contactZone = getContactSnapZone();
        if (contactZone && sy >= contactZone.walletEndY - 4 && sy < contactZone.contactTargetY - 6) {
          e.preventDefault();
          e.stopPropagation();
          snapTo(contactZone.contactTargetY, 1);
        }
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchMoved = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (mobileOpenRef.current || e.touches.length !== 1) return;
      if (isFormTarget(e.target)) return;
      const delta = touchStartY - e.touches[0].clientY;
      if (Math.abs(delta) < 8) return;
      const dir: 1 | -1 = delta > 0 ? 1 : -1;

      if (isSnapping && dir === swallowDir) {
        e.preventDefault();
        return;
      }
      if (isSnapping && dir !== swallowDir) {
        cancelSnap();
      }
      if (touchMoved) return;

      const targetY = getFeaturesScrollY();
      const sy = window.scrollY;

      if (sy < targetY - 6 && dir === 1) {
        e.preventDefault();
        touchMoved = true;
        snapTo(targetY, 1);
        return;
      }
      if (sy <= targetY + 24 && sy > 6 && dir === -1) {
        e.preventDefault();
        touchMoved = true;
        snapTo(0, -1);
        return;
      }

      // Mobile & tablet only (<= 1024px): snap cleanly from end of Kolkata wallet animation to Contact top
      if (dir === 1 && !isFormTarget(document.activeElement)) {
        const contactZone = getContactSnapZone();
        if (contactZone && sy >= contactZone.walletEndY - 4 && sy < contactZone.contactTargetY - 6) {
          e.preventDefault();
          touchMoved = true;
          snapTo(contactZone.contactTargetY, 1);
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (mobileOpenRef.current) return;
      if (isFormTarget(e.target)) return;
      const targetY = getFeaturesScrollY();
      const sy = window.scrollY;

      const downKey = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey);
      const upKey = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey);

      if (downKey && sy < targetY - 6) {
        e.preventDefault();
        snapTo(targetY, 1);
        return;
      }
      if (upKey && sy <= targetY + 24 && sy > 6) {
        e.preventDefault();
        snapTo(0, -1);
        return;
      }

      if (downKey) {
        const contactZone = getContactSnapZone();
        if (contactZone && sy >= contactZone.walletEndY - 4 && sy < contactZone.contactTargetY - 6) {
          e.preventDefault();
          snapTo(contactZone.contactTargetY, 1);
        }
      }
    };

    // Safety net if a scrollbar drag or touch momentum coasts mid-transition
    const onScrollIdle = () => {
      const curY = window.scrollY;
      if (Math.abs(curY - lastScrollY) > 1) {
        lastScrollDir = curY > lastScrollY ? 1 : -1;
        lastScrollY = curY;
      }

      if (isSnapping || mobileOpenRef.current || Date.now() < ignoreSnapUntil) return;
      // Snap micro-scrolls back to 0 so ALTIVA. never lingers slightly off its ideal resting spot
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (isSnapping || lenis.isScrolling || Date.now() < ignoreSnapUntil) return;
        const targetY = getFeaturesScrollY();
        const cur = window.scrollY;
        if (cur > 2 && cur < targetY - 8) {
          const goDown = cur > targetY * 0.45;
          snapTo(goDown ? targetY : 0, goDown ? 1 : -1);
          return;
        }
        // Mobile & tablet only: if downward momentum settled past the wallet animation, dock Contact flush under navbar
        if (lastScrollDir === 1 && !isFormTarget(document.activeElement)) {
          const contactZone = getContactSnapZone();
          if (contactZone && cur >= contactZone.walletEndY + 2 && cur < contactZone.contactTargetY - 6) {
            snapTo(contactZone.contactTargetY, 1);
          }
        }
      }, 140);
    };

    const onHashChange = () => {
      ignoreSnapUntil = Date.now() + 900;
    };

    // Capture phase ensures hero snap intercepts wheel before Lenis processes it
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScrollIdle, { passive: true });
    window.addEventListener("hashchange", onHashChange);

    const resyncLayout = () => {
      lenis.resize();
      ScrollTrigger.refresh();
      syncFlyingPosition();
      ScrollTrigger.update();
    };

    // Initial atomic swap on mount (zero flash at 0,0)
    syncFlyingPosition();

    // Keep wordmark locked through font loads, image loads, and viewport resizes
    const ro = new ResizeObserver(() => {
      resyncLayout();
    });
    ro.observe(heroEl);
    ro.observe(anchorEl);
    ro.observe(targetTopEl);

    window.addEventListener("resize", resyncLayout);
    window.addEventListener("load", resyncLayout);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(resyncLayout);
    }

    return () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      ro.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScrollIdle);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", resyncLayout);
      window.removeEventListener("load", resyncLayout);
      delete flyingEl.dataset.ready;
      delete anchorEl.dataset.ready;
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapperRef}>
      {/* Sticky White Top Navbar (rounded bottom corners) */}
      <header className={`hero-navbar ${isScrolled ? "is-scrolled" : ""}`}>
        <a href="#top" className="hero-nav-brand" aria-label="Altiva Solutions Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={navLogoRef}
            src={LOGO_MARK_URL}
            alt="Altiva Logo Mark"
            className="hero-nav-logo"
          />
          <span ref={navBrandTopRef} className="hero-nav-brand-top">
            ALTIVA
          </span>
          <span ref={navSubRef} className="hero-nav-brand-sub">
            SOLUTIONS
          </span>
        </a>

        <nav
          className="hero-nav-pills"
          aria-label="Primary"
          ref={navPillsRef}
        >
          {/* Sliding refractive liquid-glass pill indicator (moves strictly on scroll) */}
          <span
            aria-hidden="true"
            className={`hero-nav-glass-pill ${pillStyle.ready ? "is-ready" : ""}`}
            style={{
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              width: `${pillStyle.width}px`,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const isTarget = activeHref === item.href;
            return (
              <a
                key={item.label}
                ref={(el) => {
                  navLinkRefs.current[item.href] = el;
                }}
                href={item.href}
                className={`hero-nav-link ${isTarget ? "is-active" : ""}`}
                onClick={() => setActiveHref(item.href)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hero-nav-actions">
          <a href="#contact" className="hero-nav-cta">
            <span>Book a Call</span>
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="hero-nav-mobile-btn"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <i className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <nav className="hero-nav-mobile-menu" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hero-nav-mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Decorative flying display wordmark (NOT an h1) — docks into navbar grid on scroll */}
      <div ref={flyingH1Ref} className="hero-flying-h1" aria-hidden="true">
        ALTIVA
        <span ref={flyingDotRef} className="hero-flying-dot">.</span>
      </div>

      {/* Bright Split-Tone Frosted Glass Hero */}
      <section className="hero-section" id="top" ref={heroRef}>
        {/* Animated blurred 3D-shaded floating orbs behind BOTH top and bottom sections */}
        <div className="hero-orbs-layer" aria-hidden="true">
          <span className="hero-orb hero-orb--1" />
          <span className="hero-orb hero-orb--2" />
          <span className="hero-orb hero-orb--3" />
          <span className="hero-orb hero-orb--4" />
          <span className="hero-orb hero-orb--5" />
          <span className="hero-orb hero-orb--6" />
          <span className="hero-orb hero-orb--7" />
          <span className="hero-orb hero-orb--8" />
          <span className="hero-orb hero-orb--9" />
          <span className="hero-orb hero-orb--10" />
          <span className="hero-orb hero-orb--11" />
          <span className="hero-orb hero-orb--12" />
        </div>

        {/* Upper frosted glass band with rounded bottom transition */}
        <div className="hero-white-band">
          <span ref={h1AnchorRef} className="hero-h1-anchor" aria-hidden="true">
            ALTIVA.
          </span>
        </div>

        {/* Lower frosted studio band — editorial split layout */}
        <div className="hero-lower" ref={lowerContentRef}>
          <div className="hero-lower-grid">
            {/* Left half: Eyebrow + large semantic H1 + dotted rule + microcopy */}
            <div className="hero-left-col">
              <p className="hero-eyebrow">
                <span className="hero-eyebrow-dot" aria-hidden="true" />
                DIGITAL GROWTH SYSTEMS · KOLKATA, INDIA
              </p>

              <h1 className="hero-semantic-h1">
                Digital Marketing That Turns Attention Into Customers.
              </h1>

              <div className="hero-microcopy-wrap">
                <div className="hero-dotted-rule" />
                <p className="hero-microcopy">
                  Built around measurable growth. Designed for what comes next.
                </p>
              </div>
            </div>

            {/* Right half: Worked With logos + Description */}
            <div className="hero-right-col">
              <div className="hero-clients">
                <span className="hero-clients-label">Worked With</span>
                <div className="hero-clients-row">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://ik.imagekit.io/M0nger/color-logo.png?updatedAt=1770980444663"
                    alt="Trebound"
                    className="hero-client-logo"
                  />
                  <span className="hero-client-divider" aria-hidden="true" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://ik.imagekit.io/M0nger/logo-1.png?updatedAt=1769614817574"
                    alt="Ambuja Neotia"
                    className="hero-client-logo"
                  />
                </div>
              </div>

              <p className="hero-description">
                ALTIVA is a digital growth agency serving businesses in Kolkata. We combine search engine optimisation, performance marketing and intelligent AI automation to help businesses attract qualified leads, improve conversions and grow with clarity.
              </p>
            </div>
          </div>

          {/* Centered CTA bridging both halves */}
          <div className="hero-cta-center">
            <a href="#contact" className="hero-secondary-cta">
              <span>Book a Strategy Call</span>
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
