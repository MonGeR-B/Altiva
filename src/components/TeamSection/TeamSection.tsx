"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./TeamSection.css";

gsap.registerPlugin(ScrollTrigger);

interface TeamDiscipline {
  id: string;
  role: string;
  subtitle: string;
  image: string;
  alt: string;
  description: string;
}

const TEAM_DISCIPLINES: TeamDiscipline[] = [
  {
    id: "development",
    role: "Development",
    subtitle: "Engineering & AI Automation",
    image: "https://ik.imagekit.io/M0nger/Altiva/developer.png",
    alt: "Altiva Development lead portrait",
    description:
      "From high-converting Next.js websites to custom AI automation and intelligent lead-routing workflows, our engineering team builds fast, dependable systems engineered to scale with your business.",
  },
  {
    id: "operations",
    role: "Operations",
    subtitle: "Legal, Systems & Delivery",
    image: "https://ik.imagekit.io/M0nger/Altiva/Law.png",
    alt: "Altiva Operations lead portrait",
    description:
      "Structured onboarding, clear timelines, compliance and disciplined execution. We keep campaigns, automations and client workflows moving smoothly without friction or guesswork.",
  },
  {
    id: "marketing",
    role: "Marketing",
    subtitle: "Growth, SEO & Performance",
    image: "https://ik.imagekit.io/M0nger/Altiva/sales.png",
    alt: "Altiva Marketing lead portrait",
    description:
      "Turning search visibility, Google and Meta advertising and conversion strategy into qualified enquiries. Every decision is guided by audience intent and measurable revenue outcomes.",
  },
];

const TeamSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [openCardId, setOpenCardId] = useState<string | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headingEl = headingRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !headingEl || !trackEl) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".team-card");
      const portraits = gsap.utils.toArray<HTMLElement>(".team-card-portrait");
      const line1 = headingEl.querySelector<HTMLElement>(".team-heading-line--1");
      const line2 = headingEl.querySelector<HTMLElement>(".team-heading-line--2");
      const orbit = sectionEl.querySelector<HTMLElement>(".team-orbit-ring");

      // Reference-style horizontal wipe reveal on the two-line editorial headline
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

      // Staggered card rise + portraits drifting up smoothly from the base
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

  const focusCard = (idx: number) => {
    const clamped = (idx + TEAM_DISCIPLINES.length) % TEAM_DISCIPLINES.length;
    setActiveIndex(clamped);
    const trackEl = trackRef.current;
    if (!trackEl) return;

    if (trackEl.scrollWidth > trackEl.clientWidth + 4) {
      const card = trackEl.querySelectorAll<HTMLElement>(".team-card")[clamped];
      card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    } else if (window.innerWidth > 1024) {
      // Desktop only: arrows cycle open state. Tablet/mobile only open on explicit card click.
      const targetId = TEAM_DISCIPLINES[clamped].id;
      setOpenCardId((prev) => (prev === targetId ? null : targetId));
    }
  };

  const handleCardClick = (id: string, idx: number) => {
    setActiveIndex(idx);
    setOpenCardId((prev) => (prev === id ? null : id));
  };

  const progressWidthPct = 100 / TEAM_DISCIPLINES.length;

  return (
    <section className="team-section" id="team" ref={sectionRef}>
      {/* Subtle ambient lime aura + ultra-thin orbital circle echoing the reference */}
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
              const isOpen = openCardId === member.id;
              return (
                <article
                  key={member.id}
                  className={`team-card ${isOpen ? "is-open" : ""}`}
                  data-index={idx}
                  onMouseEnter={() => {
                    if (window.innerWidth > 1024) setActiveIndex(idx);
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth > 1024 && openCardId === member.id) {
                      setOpenCardId(null);
                    }
                  }}
                  onClick={() => handleCardClick(member.id, idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardClick(member.id, idx);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isOpen}
                  aria-label={`${member.role} — ${member.subtitle}`}
                >
                  {/* Studio radial lime halo behind the cutout portrait */}
                  <div className="team-card-glow" aria-hidden="true" />

                  {/* Background-removed monochrome portrait cutout */}
                  <div className="team-card-portrait-wrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image}
                      alt={member.alt}
                      className="team-card-portrait"
                      loading="lazy"
                    />
                  </div>

                  {/* Subtle bottom readability vignette at rest */}
                  <div className="team-card-vignette" aria-hidden="true" />

                  {/* Rising grid drawer (expands smoothly up on hover / tap) */}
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

        {/* Sleek bottom progress track echoing the reference video */}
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

