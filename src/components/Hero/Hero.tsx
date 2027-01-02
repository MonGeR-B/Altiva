"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);
// Prevent iOS Safari / mobile Chrome dynamic URL bar height changes from triggering mid-scroll jumps
ScrollTrigger.config({ ignoreMobileResize: true });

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
  const [descExpanded, setDescExpanded] = useState(false);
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
    const RELOAD_STORAGE_KEY = "altiva_last_scroll_y";

    // Detect page reload so a lingering URL hash (e.g. #contact from clicking "Book a Call")
    // never drags the user away from the section they were actually viewing when refreshing.
    const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const isPageReload = navEntries.length > 0 && navEntries[0].type === "reload";
    let savedReloadY: number | null = null;
    if (isPageReload) {
      try {
        const raw = window.sessionStorage.getItem(RELOAD_STORAGE_KEY);
        if (raw !== null) {
          const parsed = Number(raw);
          if (Number.isFinite(parsed) && parsed >= 0) savedReloadY = parsed;
        }
      } catch {
        // Ignore storage restrictions
      }
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      // Strip stale #contact / #about hash on reload so browser won't jump there automatically
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } else if (window.scrollY > 0 && window.scrollY < 28) {
      // Fresh load: clear tiny accidental scroll-restoration offsets so ALTIVA. stays in exact hero spot
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const persistScrollY = () => {
      try {
        window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(Math.round(window.scrollY)));
      } catch {
        // Ignore storage restrictions
      }
    };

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

    type SnapZone = { startY: number; wheelStartY: number; targetY: number };

    // Unified section snap calculator shared by both #team and #contact across all viewports.
    // Docks the target section's rounded top border cleanly at the bottom edge of the 76px fixed navbar.
    const getSectionSnapZones = (): { team: SnapZone | null; contact: SnapZone | null } => {
      const navH = 76;
      const maxScroll = Math.max(
        0,
        Math.round(document.documentElement.scrollHeight - window.innerHeight)
      );

      let team: SnapZone | null = null;
      let teamTargetY: number | null = null;
      let teamBottomY: number | null = null;

      const teamEl = document.getElementById("team");
      const aboutEl = document.getElementById("about");
      if (teamEl) {
        const teamRect = teamEl.getBoundingClientRect();
        const teamTop = Math.round(teamRect.top + window.scrollY);
        teamTargetY = Math.min(maxScroll, teamTop - navH);
        teamBottomY = Math.round(teamRect.bottom + window.scrollY);

        let kolkataEndY = Math.round(teamTop - window.innerHeight);
        if (aboutEl) {
          const aboutBottom = aboutEl.getBoundingClientRect().bottom + window.scrollY;
          const isMobileOrTablet = window.innerWidth <= 1024;
          const pinEl = isMobileOrTablet
            ? aboutEl.querySelector<HTMLElement>(".kolkata-container")
            : aboutEl.querySelector<HTMLElement>(".wallet-stage");
          const pinOffset = isMobileOrTablet
            ? 76
            : parseFloat(pinEl?.style.top || "") || 80;
          if (pinEl) {
            kolkataEndY = Math.round(aboutBottom - (pinOffset + pinEl.offsetHeight));
          }
        }

        // Wait until Kolkata's stacking/wallet animation finishes AND #team starts entering view
        const startY = Math.max(kolkataEndY + 8, Math.round(teamTop - window.innerHeight + 48));
        if (teamTargetY > startY + 12) {
          team = { startY, wheelStartY: startY, targetY: teamTargetY };
        }
      }

      let contact: SnapZone | null = null;
      const servicesEl = document.getElementById("services");
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        const rawContactY = Math.round(contactEl.getBoundingClientRect().top + window.scrollY - navH);
        const contactTargetY = Math.min(maxScroll, rawContactY);

        let startY: number | null = null;
        let wheelStartY: number | null = null;
        if (servicesEl) {
          // Wait until the user has scrolled through #services before snapping into #contact
          const servicesRect = servicesEl.getBoundingClientRect();
          const servicesTop = Math.round(servicesRect.top + window.scrollY);
          const servicesTargetY = Math.min(maxScroll, Math.max(0, servicesTop - navH));
          const servicesBottomY = Math.round(servicesRect.bottom + window.scrollY);
          const servicesBottomVisibleY = Math.round(servicesBottomY - window.innerHeight + 24);
          startY = Math.max(servicesTargetY + 6, servicesBottomVisibleY);
          wheelStartY = startY;
        } else if (teamTargetY !== null && teamBottomY !== null) {
          // Fallback if #services is absent
          const teamBottomVisibleY = Math.round(teamBottomY - window.innerHeight + 16);
          startY = Math.max(teamTargetY + 6, teamBottomVisibleY);
          wheelStartY = Math.max(teamTargetY - 2, teamBottomVisibleY);
        } else if (aboutEl) {
          const pinEl = aboutEl.querySelector<HTMLElement>(".kolkata-container, .wallet-stage");
          const pinOffset =
            window.innerWidth <= 1024 ? 76 : parseFloat(pinEl?.style.top || "") || 80;
          const aboutBottom = aboutEl.getBoundingClientRect().bottom + window.scrollY;
          startY = pinEl
            ? Math.round(aboutBottom - (pinOffset + pinEl.offsetHeight))
            : Math.round(rawContactY - window.innerHeight * 0.6);
          wheelStartY = startY;
        }

        if (startY !== null && wheelStartY !== null && contactTargetY > startY + 12) {
          contact = { startY, wheelStartY, targetY: contactTargetY };
        }
      }

      return { team, contact };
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

    // Gesture-aware one-scroll snap with inertia decay detection, momentum flush,
    // 1-gesture = max 1 stop, and instant 0ms direction reversal across all devices.
    const WHEEL_IDLE_RESET_MS = 160;
    const SWALLOW_MAX_MS = 2600;
    const NEW_FLICK_RATIO = 1.6;
    const NEW_FLICK_MIN_DELTA = 18;

    let isSnapping = false;
    let ignoreSnapUntil = 0;
    let swallowActive = false;
    let swallowDir: 1 | -1 | 0 = 0;
    let swallowMaxUntil = 0;
    let lastWheelTime = 0;
    let lastWheelAbs = 0;
    let swallowTimer: number | null = null;
    let touchStartY = 0;
    let touchMoved = false;
    let touchGestureConsumed = false;
    let touchActive = false;
    let idleTimer: number | null = null;
    let lastScrollY = window.scrollY;
    let lastScrollDir: 1 | -1 | 0 = 0;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const clearSwallow = () => {
      if (swallowTimer !== null) {
        window.clearTimeout(swallowTimer);
        swallowTimer = null;
      }
      swallowActive = false;
      swallowDir = 0;
      swallowMaxUntil = 0;
      lastWheelTime = 0;
      lastWheelAbs = 0;
      if (!touchActive) {
        touchGestureConsumed = false;
      }
    };

    const scheduleSwallowRelease = (delayMs = WHEEL_IDLE_RESET_MS) => {
      if (swallowTimer !== null) window.clearTimeout(swallowTimer);
      swallowTimer = window.setTimeout(() => {
        swallowTimer = null;
        if (!isSnapping) {
          clearSwallow();
        }
      }, delayMs);
    };

    const flushLenisTo = (y: number) => {
      // Resets Lenis's internal animatedScroll / targetScroll / velocity cleanly with zero drift
      lenis.scrollTo(y, { immediate: true, force: true });
      lastScrollY = y;
      lastScrollDir = 0;
      ScrollTrigger.update();
    };

    const cancelSnap = () => {
      const currentY = window.scrollY;
      isSnapping = false;
      clearSwallow();
      touchGestureConsumed = false;
      flushLenisTo(currentY);
    };

    const snapTo = (targetY: number, dir: 1 | -1) => {
      if (isSnapping && swallowDir === dir) return;
      isSnapping = true;
      swallowActive = true;
      swallowDir = dir;
      const now = Date.now();
      const durationMs = prefersReduced ? 0 : 620;
      swallowMaxUntil = now + durationMs + SWALLOW_MAX_MS;
      ignoreSnapUntil = now + durationMs + 220;
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }
      if (swallowTimer !== null) {
        window.clearTimeout(swallowTimer);
        swallowTimer = null;
      }

      // Immediately lock to current scroll before animating so stale momentum never stacks
      lenis.scrollTo(targetY, {
        immediate: prefersReduced,
        duration: durationMs / 1000,
        easing: easeInOutCubic,
        lock: true,
        force: true,
        onComplete: () => {
          isSnapping = false;
          // Flush any residual Lenis momentum and pin cleanly on the exact stop border
          flushLenisTo(targetY);
          ignoreSnapUntil = Date.now() + 240;
          lastWheelTime = Date.now();
          // Keep absorbing decaying same-gesture inertia until a real pause (160ms) or new flick
          scheduleSwallowRelease(WHEEL_IDLE_RESET_MS);
          if (!touchActive) {
            touchGestureConsumed = false;
          }
        },
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (mobileOpenRef.current || e.ctrlKey || Math.abs(e.deltaY) < 2) return;
      if (isFormTarget(e.target)) return;

      const abs = Math.abs(e.deltaY);
      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const now = Date.now();

      // Reversing direction ALWAYS breaks the lock immediately (0ms lag)
      if (swallowActive && swallowDir !== 0 && dir !== swallowDir) {
        cancelSnap();
      } else if (isSnapping && dir === swallowDir) {
        // Actively animating: absorb ALL extra same-direction scrolling so nothing queues or overshoots
        e.preventDefault();
        e.stopPropagation();
        lastWheelTime = now;
        lastWheelAbs = Math.max(lastWheelAbs * 0.85, abs);
        return;
      } else if (swallowActive && dir === swallowDir) {
        const gap = now - lastWheelTime;
        const timedOut = now >= swallowMaxUntil;
        const paused = lastWheelTime > 0 && gap >= WHEEL_IDLE_RESET_MS;
        const newFlick =
          lastWheelAbs > 0 &&
          abs >= Math.max(NEW_FLICK_MIN_DELTA, lastWheelAbs * NEW_FLICK_RATIO);

        if (!timedOut && !paused && !newFlick) {
          // Still inside the decaying inertia tail of the SAME flick — swallow cleanly
          e.preventDefault();
          e.stopPropagation();
          lastWheelTime = now;
          lastWheelAbs = Math.min(lastWheelAbs, abs);
          scheduleSwallowRelease(WHEEL_IDLE_RESET_MS);
          return;
        }
        // Real pause, safety cap, or clear new flick -> allow fresh gesture
        clearSwallow();
      }

      lastWheelTime = now;
      lastWheelAbs = abs;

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

      // Unified downward section snap for both #team ("Our Team") and #contact across all viewports
      if (dir === 1 && !isFormTarget(document.activeElement)) {
        const zones = getSectionSnapZones();
        if (zones.team && sy >= zones.team.wheelStartY && sy < zones.team.targetY - 6) {
          e.preventDefault();
          e.stopPropagation();
          snapTo(zones.team.targetY, 1);
          return;
        }
        if (zones.contact && sy >= zones.contact.wheelStartY && sy < zones.contact.targetY - 6) {
          e.preventDefault();
          e.stopPropagation();
          snapTo(zones.contact.targetY, 1);
        }
      }
    };

    // Cache snap zones on touchstart (zero getBoundingClientRect() layout thrash per touchmove frame on iOS Safari)
    let cachedTouchZones: { team: SnapZone | null; contact: SnapZone | null; featuresY: number } | null = null;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchActive = true;
      touchStartY = e.touches[0].clientY;
      touchMoved = false;
      cachedTouchZones = {
        ...getSectionSnapZones(),
        featuresY: getFeaturesScrollY(),
      };
      // Starting a brand-new touch after any previous snap finishes resets the gesture gate
      if (!isSnapping) {
        touchGestureConsumed = false;
      }
    };

    const onTouchEnd = () => {
      touchActive = false;
      touchMoved = false;
      cachedTouchZones = null;
      if (!isSnapping) {
        touchGestureConsumed = false;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (mobileOpenRef.current || e.touches.length !== 1) return;
      if (isFormTarget(e.target)) return;
      const delta = touchStartY - e.touches[0].clientY;
      if (Math.abs(delta) < 8) return;
      const dir: 1 | -1 = delta > 0 ? 1 : -1;

      // Reversing swipe direction breaks the active snap immediately
      if ((isSnapping || touchGestureConsumed) && swallowDir !== 0 && dir !== swallowDir) {
        cancelSnap();
      } else if ((isSnapping || touchGestureConsumed) && dir === swallowDir) {
        // Same swipe: enforce 1 gesture = max 1 stop (block extra push during/after animation)
        e.preventDefault();
        return;
      }
      if (touchMoved) return;

      const zones = cachedTouchZones ?? {
        ...getSectionSnapZones(),
        featuresY: getFeaturesScrollY(),
      };
      const targetY = zones.featuresY;
      const sy = window.scrollY;

      if (sy < targetY - 6 && dir === 1) {
        e.preventDefault();
        touchMoved = true;
        touchGestureConsumed = true;
        snapTo(targetY, 1);
        return;
      }
      if (sy <= targetY + 24 && sy > 6 && dir === -1) {
        e.preventDefault();
        touchMoved = true;
        touchGestureConsumed = true;
        snapTo(0, -1);
        return;
      }

      // Unified downward section snap for both #team ("Our Team") and #contact across all viewports
      if (dir === 1 && !isFormTarget(document.activeElement)) {
        if (zones.team && sy >= zones.team.wheelStartY && sy < zones.team.targetY - 6) {
          e.preventDefault();
          touchMoved = true;
          touchGestureConsumed = true;
          snapTo(zones.team.targetY, 1);
          return;
        }
        if (zones.contact && sy >= zones.contact.wheelStartY && sy < zones.contact.targetY - 6) {
          e.preventDefault();
          touchMoved = true;
          touchGestureConsumed = true;
          snapTo(zones.contact.targetY, 1);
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
      if (!downKey && !upKey) return;

      const dir: 1 | -1 = downKey ? 1 : -1;
      if (isSnapping && dir === swallowDir) {
        e.preventDefault();
        return;
      }
      if (isSnapping && dir !== swallowDir) {
        cancelSnap();
      }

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
        const zones = getSectionSnapZones();
        if (zones.team && sy >= zones.team.wheelStartY && sy < zones.team.targetY - 6) {
          e.preventDefault();
          snapTo(zones.team.targetY, 1);
          return;
        }
        if (zones.contact && sy >= zones.contact.wheelStartY && sy < zones.contact.targetY - 6) {
          e.preventDefault();
          snapTo(zones.contact.targetY, 1);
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

      if (isSnapping || swallowActive || mobileOpenRef.current || Date.now() < ignoreSnapUntil) {
        return;
      }
      // Snap micro-scrolls back to 0 so ALTIVA. never lingers slightly off its ideal resting spot
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (isSnapping || swallowActive || lenis.isScrolling || Date.now() < ignoreSnapUntil) {
          return;
        }
        const targetY = getFeaturesScrollY();
        const cur = window.scrollY;
        if (cur > 2 && cur < targetY - 8) {
          const goDown = cur > targetY * 0.45;
          snapTo(goDown ? targetY : 0, goDown ? 1 : -1);
          return;
        }
        if (lastScrollDir === 1 && !isFormTarget(document.activeElement)) {
          const zones = getSectionSnapZones();
          if (zones.team && cur >= zones.team.startY && cur < zones.team.targetY - 6) {
            snapTo(zones.team.targetY, 1);
            return;
          }
          if (zones.contact && cur >= zones.contact.startY && cur < zones.contact.targetY - 6) {
            snapTo(zones.contact.targetY, 1);
          }
        }
      }, 140);
    };

    // Track active scroll restoration so initial layout shifts never overwrite saved spot or trigger snaps
    let isRestoringReload = isPageReload && savedReloadY !== null;
    if (isRestoringReload) {
      ignoreSnapUntil = Date.now() + 1500;
    }

    const resolveReloadScrollY = (rawSavedY: number) => {
      const navH = 76;
      const maxScroll = Math.max(
        0,
        Math.round(document.documentElement.scrollHeight - window.innerHeight)
      );
      const clampedY = Math.max(0, Math.min(rawSavedY, maxScroll));
      if (clampedY < 28) return 0;

      // Measure each section's visible height in the viewport [navH, innerHeight] if scrolled to clampedY
      const sectionDefs: Array<{ id: string; el: HTMLElement | null; dockY: number }> = [
        { id: "top", el: heroEl, dockY: 0 },
        { id: "process", el: document.getElementById("process"), dockY: getFeaturesScrollY() },
        { id: "about", el: document.getElementById("about"), dockY: 0 },
        { id: "team", el: document.getElementById("team"), dockY: 0 },
        { id: "services", el: document.getElementById("services"), dockY: 0 },
        { id: "contact", el: document.getElementById("contact"), dockY: 0 },
      ];

      const vpTop = clampedY + navH;
      const vpBottom = clampedY + window.innerHeight;
      const vpH = Math.max(1, vpBottom - vpTop);

      const measured = sectionDefs
        .filter((s): s is { id: string; el: HTMLElement; dockY: number } => Boolean(s.el))
        .map((s, order) => {
          const rect = s.el.getBoundingClientRect();
          const top = Math.round(rect.top + window.scrollY);
          const bottom = Math.round(rect.bottom + window.scrollY);
          const dockY =
            s.id === "top"
              ? 0
              : s.id === "process"
              ? Math.min(maxScroll, getFeaturesScrollY())
              : Math.min(maxScroll, Math.max(0, top - navH));
          const overlap = Math.max(0, Math.min(bottom, vpBottom) - Math.max(top, vpTop));
          return { ...s, order, top, bottom, dockY, overlap };
        });

      const visible = measured.filter((s) => s.overlap > 0);
      if (visible.length === 0) return clampedY;
      if (visible.length === 1) return clampedY;

      // Two or more sections share the screen -> compare visible area (50-50 picks next section)
      const byArea = [...visible].sort((a, b) => b.overlap - a.overlap);
      const top1 = byArea[0];
      const top2 = byArea[1];

      // Deep inside a single tall section (small sliver peeking) -> keep exact scroll position
      if (top1.overlap >= vpH * 0.82 && (top1.id === "process" || top1.id === "about")) {
        return clampedY;
      }

      // Essentially 50-50 split between two sections -> dock at the NEXT section
      if (Math.abs(top1.overlap - top2.overlap) <= 28) {
        const nextSection = top1.order > top2.order ? top1 : top2;
        return nextSection.dockY;
      }

      // Otherwise dock at whichever section consumes more viewport area
      return top1.dockY;
    };

    const runReloadRestore = () => {
      if (!isRestoringReload || savedReloadY === null) return;
      isRestoringReload = false;
      lenis.resize();
      ScrollTrigger.refresh();
      const targetY = resolveReloadScrollY(savedReloadY);
      flushLenisTo(targetY);
      syncFlyingPosition();
      ScrollTrigger.update();
      persistScrollY();
      ignoreSnapUntil = Date.now() + 350;
    };

    const onScrollPersist = () => {
      if (!isRestoringReload) {
        persistScrollY();
      }
      onScrollIdle();
    };

    const onPageHide = () => {
      if (!isRestoringReload) {
        persistScrollY();
      }
    };

    const onHashChange = () => {
      ignoreSnapUntil = Date.now() + 900;
      clearSwallow();
    };

    // Capture phase ensures snap handlers intercept wheel & touch before Lenis / scroll containers
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScrollPersist, { passive: true });
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("beforeunload", onPageHide);
    window.addEventListener("hashchange", onHashChange);

    const resyncLayout = () => {
      lenis.resize();
      ScrollTrigger.refresh();
      syncFlyingPosition();
      ScrollTrigger.update();
    };

    // Initial atomic swap on mount (zero flash at 0,0)
    syncFlyingPosition();

    // Restore exact reload section after layout/fonts settle (fallback timer guarantees completion)
    let restoreTimer: number | null = null;
    if (isRestoringReload) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          restoreTimer = window.setTimeout(runReloadRestore, 60);
        });
      });
    }

    let lastLayoutWidth = window.innerWidth;
    const onWindowResize = () => {
      const w = window.innerWidth;
      // Ignore mobile URL bar height-only resizes so iOS Safari never jumps mid-scroll
      if (w <= 1024 && Math.abs(w - lastLayoutWidth) < 2) {
        lenis.resize();
        return;
      }
      lastLayoutWidth = w;
      resyncLayout();
    };

    // Keep wordmark locked through font loads, image loads, and real layout/width changes
    const ro = new ResizeObserver(() => {
      const w = window.innerWidth;
      // Allow hero height changes (e.g. "Read more" toggle) near top,
      // but block iOS Safari URL-bar vh jitter while scrolled deep into Kolkata/Team/Contact
      if (w <= 1024 && Math.abs(w - lastLayoutWidth) < 2 && window.scrollY > 360) {
        return;
      }
      resyncLayout();
    });
    ro.observe(heroEl);
    ro.observe(anchorEl);
    ro.observe(targetTopEl);

    window.addEventListener("resize", onWindowResize);
    window.addEventListener("load", resyncLayout);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        resyncLayout();
        if (isRestoringReload) runReloadRestore();
      });
    }

    return () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      if (swallowTimer !== null) window.clearTimeout(swallowTimer);
      if (restoreTimer !== null) window.clearTimeout(restoreTimer);
      ro.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove, { capture: true });
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScrollPersist);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("beforeunload", onPageHide);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onWindowResize);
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
                  Designed for what comes next.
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

              <p className={`hero-description ${descExpanded ? "is-expanded" : ""}`}>
                ALTIVA is a digital growth agency serving businesses in Kolkata
                <span className="hero-desc-more">
                  . We combine search engine optimisation, performance marketing and intelligent AI automation to help businesses attract qualified leads, improve conversions and grow with clarity.{" "}
                </span>
                <button
                  type="button"
                  className="hero-desc-toggle"
                  aria-expanded={descExpanded}
                  onClick={() => setDescExpanded((v) => !v)}
                >
                  {descExpanded ? "Read less" : "... Read more"}
                </button>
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
