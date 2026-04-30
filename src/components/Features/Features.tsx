"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Features.css";

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════════
   ANIMATED SVG CARD ILLUSTRATIONS
   Each card has a unique animated SVG with CSS keyframes
   ═══════════════════════════════════════════════════════ */

/* Card 1: Smart Routing — looping connection paths */
const SmartRoutingAnim = () => (
  <svg className="card-anim" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Source node */}
    <rect className="anim-node anim-node-1" x="20" y="50" width="44" height="44" rx="10" stroke="#583a78" strokeWidth="1.5" fill="rgba(88, 58, 120, 0.05)" />
    <circle className="anim-dot-pulse" cx="42" cy="72" r="6" fill="#583a78" opacity="0.7" />

    {/* Paths */}
    <g>
      {/* Dashed background paths (The Network) */}
      <path d="M64 72 H130" stroke="#583a78" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.15" />
      
      {/* Main branches */}
      <path d="M164 65 Q200 40 240 40" stroke="#583a78" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.15" />
      <path d="M164 80 Q200 105 240 105" stroke="#583a78" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.15" />

      {/* NEW Additional Dotted Branches (No solid fill) */}
      <path d="M164 72 Q200 15 240 15" stroke="#583a78" strokeWidth="1" strokeDasharray="3 3" opacity="0.1" />
      <path d="M164 72 Q200 125 240 125" stroke="#583a78" strokeWidth="1" strokeDasharray="3 3" opacity="0.1" />
      <path d="M164 72 Q210 72 245 72" stroke="#583a78" strokeWidth="1" strokeDasharray="3 3" opacity="0.1" />

      {/* Solid drawing paths (looped) */}
      <path className="anim-solid-path anim-solid-path-1" d="M64 72 H130" stroke="#583a78" strokeWidth="1.5" strokeLinecap="round" />
      <path className="anim-solid-path anim-solid-path-2" d="M164 65 Q200 40 240 40" stroke="#583a78" strokeWidth="1.5" strokeLinecap="round" />
      <path className="anim-solid-path anim-solid-path-3" d="M164 80 Q200 105 240 105" stroke="#583a78" strokeWidth="1.5" strokeLinecap="round" />
    </g>

    {/* Junction node — filled with purple, Search Icon */}
    <rect className="anim-node anim-node-2" x="130" y="55" width="34" height="34" rx="8" fill="#583a78" />
    <foreignObject x="139" y="64" width="16" height="16">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <i className="bi bi-search" style={{ color: "white", fontSize: "12px", fontWeight: "bold" }}></i>
      </div>
    </foreignObject>

    {/* Destination nodes */}
    <circle className="anim-node anim-node-3" cx="255" cy="40" r="16" stroke="#583a78" strokeWidth="1.5" fill="rgba(88, 58, 120, 0.04)" />
    <circle className="anim-dest-dot" cx="255" cy="40" r="5" fill="#583a78" opacity="0.6" />

    <circle className="anim-node anim-node-4" cx="255" cy="105" r="16" stroke="#583a78" strokeWidth="1.5" fill="rgba(88, 58, 120, 0.04)" />
    <circle className="anim-dest-dot-2" cx="255" cy="105" r="5" fill="#583a78" opacity="0.3" />
    
    {/* Extra destination dots for new branches */}
    <circle className="anim-node" cx="255" cy="15" r="8" stroke="#583a78" strokeWidth="1" opacity="0.1" />
    <circle className="anim-node" cx="255" cy="125" r="8" stroke="#583a78" strokeWidth="1" opacity="0.1" />
    <circle className="anim-node" cx="260" cy="72" r="8" stroke="#583a78" strokeWidth="1" opacity="0.1" />
  </svg>
);

/* Card 2: Multi-Touch Cadence — looping step sequence */
const MultiTouchAnim = () => (
  <svg className="card-anim" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Step indicators */}
    {[40, 110, 180, 250].map((x, i) => (
      <g key={i} className={`anim-cadence-step anim-cadence-step-${i + 1}`}>
        <circle className="anim-step-circle" cx={x} cy="60" r="18" fill="#583a78" />
        <path d={`M${x - 5} 60 L${x - 1} 64 L${x + 6} 56`} stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="anim-step-check" />
      </g>
    ))}

    {/* Connecting lines between steps */}
    {[68, 138, 208].map((x, i) => (
      <line key={i} className={`anim-cadence-connect anim-cadence-connect-${i + 1}`} x1={x} y1="60" x2={x + 24} y2="60" stroke="#583a78" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.2" />
    ))}

    {/* Progress bar below */}
    <rect x="30" y="100" width="260" height="4" rx="2" fill="rgba(88, 58, 120, 0.08)" />
    <rect className="anim-cadence-progress" x="30" y="100" width="0" height="4" rx="2" fill="#583a78" opacity="0.5" />

    {/* Labels */}
    <g className="anim-cadence-labels">
      <text x="40" y="125" fill="#583a78" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.5">Plan</text>
      <text x="107" y="125" fill="#583a78" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.5">Design</text>
      <text x="173" y="125" fill="#583a78" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.5">Debug</text>
      <text x="240" y="125" fill="#583a78" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.5">Production</text>
    </g>
  </svg>
);

/* Card 3: Speed to Lead — timer with lightning bolt and speed lines */
const SpeedToLeadAnim = () => (
  <svg className="card-anim" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background Speed Lines (Scattered) */}
    <g className="anim-speed-lines" opacity="0.3">
      {/* Top Left */}
      <line x1="30" y1="30" x2="70" y2="30" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="45" x2="90" y2="45" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />

      {/* Bottom Left */}
      <line x1="40" y1="100" x2="80" y2="100" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />
      <line x1="60" y1="115" x2="100" y2="115" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />

      {/* Top Right */}
      <line x1="260" y1="35" x2="300" y2="35" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />
      <line x1="280" y1="50" x2="310" y2="50" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />

      {/* Bottom Right */}
      <line x1="270" y1="105" x2="310" y2="105" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />
      <line x1="250" y1="120" x2="290" y2="120" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />
    </g>

    {/* Timer Circle */}
    <g className="anim-timer-container">
      {/* Outer static circle */}
      <circle cx="160" cy="70" r="50" stroke="rgba(88, 58, 120, 0.1)" strokeWidth="4" />

      {/* Progress ring */}
      <circle className="anim-progress-ring" cx="160" cy="70" r="50" stroke="#583a78" strokeWidth="4" strokeLinecap="round" strokeDasharray="314" strokeDashoffset="314" />

      {/* Timer text */}
      <text x="160" y="78" textAnchor="middle" className="anim-timer-val" fill="#583a78" fontSize="22" fontWeight="700" fontFamily="DM Sans, sans-serif">&lt;60s</text>
    </g>

    {/* Lightning Bolt Element */}
    <g className="anim-bolt-box">
      <circle cx="240" cy="70" r="22" fill="rgba(88, 58, 120, 0.06)" stroke="rgba(88, 58, 120, 0.1)" strokeWidth="1" />
      <foreignObject x="228" y="58" width="24" height="24">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-lightning-charge-fill" style={{ color: "#583a78", fontSize: "20px" }}></i>
        </div>
      </foreignObject>
    </g>
  </svg>
);

/* Card 4: Auto Booking — looping calendar with checkmark */
const AutoBookingAnim = () => (
  <svg className="card-anim" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <mask id="card4-grid-mask">
        <rect x="0" y="0" width="320" height="140" fill="url(#card4-fade-grad)" />
      </mask>
      <radialGradient id="card4-fade-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="95%" stopColor="white" stopOpacity="1" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Background Grid */}
    <g mask="url(#card4-grid-mask)" opacity="0.6">
      {[...Array(9)].map((_, i) => (
        <line key={`v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="140" stroke="#666666" strokeWidth="0.5" strokeDasharray="2 4" />
      ))}
      {[...Array(5)].map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 40} x2="320" y2={i * 40} stroke="#666666" strokeWidth="0.5" strokeDasharray="2 4" />
      ))}
    </g>

    {/* Calendar frame */}
    <rect className="anim-calendar-base" x="90" y="15" width="140" height="110" rx="10" stroke="#583a78" strokeWidth="1.5" fill="rgba(88, 58, 120, 0.02)" />
    <line className="anim-calendar-line" x1="90" y1="40" x2="230" y2="40" stroke="#583a78" strokeWidth="1" opacity="0.2" />

    {/* Calendar pins */}
    <line className="anim-calendar-pin" x1="125" y1="10" x2="125" y2="22" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />
    <line className="anim-calendar-pin" x1="195" y1="10" x2="195" y2="22" stroke="#583a78" strokeWidth="2" strokeLinecap="round" />

    {/* Booking confirmation overlay — filled purple, white check */}
    <g className="anim-booking-overlay">
      <circle className="anim-booking-circle" cx="160" cy="77" r="18" fill="#583a78" />
      <foreignObject x="150" y="67" width="20" height="20" className="anim-booking-check">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-check-lg" style={{ color: "white", fontSize: "16px", fontWeight: "bold" }}></i>
        </div>
      </foreignObject>
    </g>

    {/* Time indicator */}
    <g className="anim-booking-time">
      <rect x="240" y="55" width="60" height="24" rx="12" fill="rgba(88, 58, 120, 0.08)" stroke="#583a78" strokeWidth="1" />
      <text x="252" y="71" fill="#583a78" fontSize="9" fontFamily="DM Sans, sans-serif" fontWeight="500">10:30 AM</text>
    </g>
  </svg>
);

/* Card 5: Reporting & Insights — looping bar chart */
const RevenueAnalyticsAnim = () => (
  <svg className="card-anim" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Baseline axis */}
    <line x1="35" y1="115" x2="285" y2="115" stroke="rgba(88, 58, 120, 0.2)" strokeWidth="1" />

    {/* Subtle grey dotted markers */}
    <line x1="35" y1="85" x2="285" y2="85" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2 4" />
    <line x1="35" y1="55" x2="285" y2="55" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2 4" />
    <line x1="35" y1="25" x2="285" y2="25" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2 4" />

    {/* Weekly bars with labels */}
    {[
      { x: 45, h: 35, label: "W1" },
      { x: 90, h: 50, label: "W2" },
      { x: 135, h: 42, label: "W3" },
      { x: 180, h: 65, label: "W4" },
      { x: 225, h: 80, label: "W5" },
    ].map((bar, i) => (
      <g key={i}>
        <rect className={`anim-rpt-bar anim-rpt-bar-${i + 1}`} x={bar.x} y={115 - bar.h} width="30" height={bar.h} rx="5" fill="#583a78" fillOpacity={0.6 + (i * 0.1)} stroke="#583a78" strokeWidth="1" />
        <text x={bar.x + 7} y="128" fill="#583a78" fontSize="7" fontFamily="DM Sans, sans-serif" fontWeight="600">{bar.label}</text>
      </g>
    ))}
  </svg>
);

/* Card 6: Strategy Creation — smooth growth curve */
const StrategyCreationAnim = () => (
  <svg className="card-anim" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="curve-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#583a78" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#583a78" stopOpacity="0" />
      </linearGradient>
      <mask id="curve-mask">
        <rect className="anim-curve-mask-rect" x="0" y="0" width="0" height="140" fill="white" />
      </mask>
    </defs>

    {/* Background horizontal lines */}
    <g opacity="0.1">
      <line x1="0" y1="20" x2="320" y2="20" stroke="#583a78" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="50" x2="320" y2="50" stroke="#583a78" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="80" x2="320" y2="80" stroke="#583a78" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="110" x2="320" y2="110" stroke="#583a78" strokeWidth="1" strokeDasharray="4 4" />
    </g>

    {/* Area fill */}
    <path
      d="M0 80 Q40 50 80 70 T160 90 T240 50 T280 20 L280 140 L0 140 Z"
      fill="url(#curve-grad)"
      mask="url(#curve-mask)"
    />

    {/* Main Curve */}
    <path
      className="anim-growth-path"
      d="M0 80 Q40 50 80 70 T160 90 T240 50 T280 20"
      stroke="#583a78"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />

    {/* End point circle */}
    <g className="anim-growth-point">
      <circle cx="280" cy="20" r="8" fill="white" stroke="#583a78" strokeWidth="3" />
      <circle cx="280" cy="20" r="4" fill="#583a78" />
    </g>
  </svg>
);

/* ═══════════════════════════════════════════════════════ */

const featureCards = [
  {
    anim: <SmartRoutingAnim />,
    title: "Audit & Analysis",
    description:
      "We review your website, ads, and social media to map out exactly where you're losing growth and money. Nothing is assumed, everything is measured.",
  },
  {
    anim: <MultiTouchAnim />,
    title: "Execution & Optimisation",
    description:
      "Campaigns go live. We test, iterate, and improve continuously using data and AI-powered insights. Nothing is set-and-forget.",
  },
  {
    anim: <SpeedToLeadAnim />,
    title: "Speed to Lead",
    description:
      "Contact new leads within 60 seconds and prioritize inventory automatically — work the pipeline faster than any human team.",
  },
  {
    anim: <AutoBookingAnim />,
    title: "Auto Booking",
    description:
      "If no rep is available, we book directly on your calendar with timezone checks and instant invites — no back-and-forth.",
  },
  {
    anim: <RevenueAnalyticsAnim />,
    title: "Reporting & Insights",
    description:
      "Easy-to-understand reports every week and month; what worked, what didn't, and the next move. No jargon, no hiding behind numbers.",
  },
  {
    anim: <StrategyCreationAnim />,
    title: "Strategy Creation",
    description:
      "A clear, prioritised plan; what to do, when to do it, and what outcome each action is driving toward. You see the full plan before work begins.",
  },
];

const Features = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Animate subtitle
      gsap.fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Animate cards with stagger + trigger in-card animations
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".feature-card");
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            onStart: function () {
              cards.forEach((card, i) => {
                setTimeout(() => {
                  card.classList.add("is-visible");
                }, i * 120);
              });
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="features-section" ref={sectionRef}>
      <div className="features-container">
        {/* Badge */}
        <div className="features-badge">How it Works</div>

        {/* Heading */}
        <h2 className="features-heading" ref={headingRef}>
          Our Process<span className="features-heading-accent">: Result Focused</span>
        </h2>

        {/* Subtitle */}
        <p className="features-subtitle" ref={subtitleRef}>
          No complicated onboarding, no fluff.
          <br />
          A clean system that gets to work immediately.
        </p>

        {/* Card Grid */}
        <div className="features-card-grid" ref={cardsRef}>
          {featureCards.map((card, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-card-anim-area">
                {card.anim}
              </div>
              <h3 className="feature-card-title">{card.title}</h3>
              <p className="feature-card-desc">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
