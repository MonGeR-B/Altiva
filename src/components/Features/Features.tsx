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

/* Card 1: Smart Routing — Branching network animation */
const SmartRoutingAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    {/* All possible dotted paths (Neutral Guide lines) */}
    <g stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="4 4">
      <line x1="0" y1="70" x2="130" y2="70" />
      <line x1="130" y1="40" x2="130" y2="100" />
      <line x1="130" y1="40" x2="210" y2="40" />
      <line x1="130" y1="100" x2="210" y2="100" />
      <line x1="210" y1="20" x2="210" y2="60" />
      <line x1="210" y1="80" x2="210" y2="120" />
      <line x1="210" y1="20" x2="290" y2="20" />
      <line x1="210" y1="60" x2="290" y2="60" />
      <line x1="210" y1="80" x2="290" y2="80" />
      <line x1="210" y1="120" x2="290" y2="120" />
    </g>

    {/* Neutral dots at all intersections */}
    <g fill="#E5E7EB">
      <circle cx="130" cy="40" r="3.5" />
      <circle cx="130" cy="100" r="3.5" />
      <circle cx="210" cy="20" r="3.5" />
      <circle cx="210" cy="60" r="3.5" />
      <circle cx="210" cy="80" r="3.5" />
      <circle cx="210" cy="120" r="3.5" />
      <circle cx="290" cy="20" r="3.5" />
      <circle cx="290" cy="80" r="3.5" />
      <circle cx="290" cy="120" r="3.5" />
    </g>

    {/* The Single Continuous 'Active' path (Following Image: UP then DOWN) */}
    <g className="anim-routing-path-group">
      <path className="anim-active-route" d="M0 70 L130 70 V40 H210 V60 H280" stroke="#7f34a4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Static Junction Markers (Background) */}
      <circle cx="130" cy="70" r="5" fill="rgba(127, 52, 164, 0.1)" />
      <circle cx="130" cy="40" r="5" fill="rgba(127, 52, 164, 0.1)" />
      <circle cx="210" cy="40" r="5" fill="rgba(127, 52, 164, 0.1)" />
      <circle cx="210" cy="60" r="5" fill="rgba(127, 52, 164, 0.1)" />

      {/* Active High-Contrast Dots (Revealed as traveler passes) */}
      <circle className="anim-route-dot-1" cx="130" cy="70" r="5" fill="#7f34a4" />
      <circle className="anim-route-dot-2" cx="130" cy="40" r="5" fill="#7f34a4" />
      <circle className="anim-route-dot-3" cx="210" cy="40" r="5" fill="#7f34a4" />
      <circle className="anim-route-dot-4" cx="210" cy="60" r="5" fill="#7f34a4" />
    </g>

    {/* Traveling Glowing Traveler (Search Icon for Audit) */}
    <g className="anim-routing-traveler">
      <circle cx="0" cy="0" r="28" fill="rgba(127, 52, 164, 0.12)" className="anim-traveler-halo" />
      <circle cx="0" cy="0" r="18" fill="#7f34a4" />
      <foreignObject x="-22" y="-22" width="44" height="44">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-search" style={{ color: "white", fontSize: "20px" }}></i>
        </div>
      </foreignObject>
    </g>

    {/* Destination Icon (Chart Icon for Analysis) */}
    <g className="anim-route-dest">
      <circle cx="295" cy="60" r="28" fill="rgba(127, 52, 164, 0.12)" />
      <circle cx="295" cy="60" r="18" fill="#7f34a4" />
      <foreignObject x="273" y="38" width="44" height="44">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-bar-chart-fill" style={{ color: "white", fontSize: "22px" }}></i>
        </div>
      </foreignObject>
    </g>
  </svg>
);

/* Card 2: Multi-Touch Cadence — looping step sequence */
const MultiTouchAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    {/* Step indicators (Double Layered) */}
    {[50, 150, 250, 350].map((x, i) => {
      const icons = ['bi-check-lg', 'bi-check-lg', 'bi-check-lg', 'bi-check-lg'];
      return (
        <g key={i} className={`anim-cadence-step anim-cadence-step-${i + 1}`}>
          <circle className="anim-step-bg" cx={x} cy="60" r="24" fill="rgba(127, 52, 164, 0.12)" />
          <circle className="anim-step-circle" cx={x} cy="60" r="14" fill="#7f34a4" />
          <foreignObject x={x - 10} y={50} width="20" height="20" className="anim-step-icon-container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0 }} className="anim-step-icon-inner">
              <i className={`bi ${icons[i]}`} style={{ color: "white", fontSize: "13px" }}></i>
            </div>
          </foreignObject>
        </g>
      );
    })}

    {/* Connecting lines between steps - Darker dotted lines */}
    {[74, 174, 274].map((x, i) => (
      <line key={i} className={`anim-cadence-connect anim-cadence-connect-${i + 1}`} x1={x} y1="60" x2={x + 52} y2="60" stroke="#7f34a4" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />
    ))}

    {/* Progress bar below */}
    <rect x="50" y="100" width="300" height="4" rx="2" fill="rgba(127, 52, 164, 0.1)" />
    <rect className="anim-cadence-progress" x="50" y="100" width="300" height="4" rx="2" fill="#7f34a4" opacity="0.6" />

    {/* Labels */}
    <g className="anim-cadence-labels">
      <text x="50" y="125" fill="#7f34a4" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.7">Plan</text>
      <text x="150" y="125" fill="#7f34a4" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.7">Design</text>
      <text x="250" y="125" fill="#7f34a4" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.7">Debug</text>
      <text x="350" y="125" fill="#7f34a4" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.7">Production</text>
    </g>
  </svg>
);

/* Card 3: Speed to Lead — timer with lightning bolt and speed lines */
const SpeedToLeadAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <g className="anim-bolt-box">
      {/* Dynamic Speed Trails (color matched to #7f34a4) */}
      <line className="anim-trailing-line" x1="100" y1="50" x2="150" y2="50" stroke="#7f34a4" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <line className="anim-trailing-line" x1="120" y1="65" x2="160" y2="65" stroke="#7f34a4" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line className="anim-trailing-line" x1="80" y1="75" x2="140" y2="75" stroke="#7f34a4" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <line className="anim-trailing-line" x1="110" y1="90" x2="155" y2="90" stroke="#7f34a4" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <line className="anim-trailing-line" x1="130" y1="40" x2="165" y2="40" stroke="#7f34a4" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line className="anim-trailing-line" x1="95" y1="105" x2="145" y2="105" stroke="#7f34a4" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Main Circle and Icon (Reference Match) */}
      <circle cx="200" cy="70" r="35" fill="rgba(127, 52, 164, 0.08)" />
      <foreignObject x="175" y="45" width="50" height="50">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-lightning-charge-fill" style={{ color: "#7f34a4", fontSize: "40px" }}></i>
        </div>
      </foreignObject>
    </g>
  </svg>
);

/* Card 4: Auto Booking — Piling stacked notifications */
const AutoBookingAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    {/* Notification Stack Pile (Transparent layers piling up) */}
    <rect className="anim-card-pile anim-card-pile-1" x="70" y="15" width="260" height="30" rx="8" fill="rgba(127, 52, 164, 0.15)" />
    <rect className="anim-card-pile anim-card-pile-2" x="60" y="25" width="280" height="35" rx="10" fill="rgba(127, 52, 164, 0.15)" />
    <rect className="anim-card-pile anim-card-pile-3" x="50" y="35" width="300" height="40" rx="12" fill="rgba(127, 52, 164, 0.15)" />
    <rect className="anim-card-pile anim-card-pile-4" x="40" y="45" width="320" height="50" rx="12" fill="rgba(127, 52, 164, 0.15)" />
    
    {/* Primary Final Notification Card */}
    <g className="anim-booking-card-final">
      <rect x="30" y="55" width="340" height="65" rx="12" fill="white" stroke="#E5E7EB" strokeWidth="1" />
      
      {/* Animated Content Group */}
      <g className="anim-booking-content-final">
        {/* Icon Section (Double Layered) */}
        <g className="anim-booking-icon-group">
          <circle cx="70" cy="87" r="24" fill="rgba(127, 52, 164, 0.1)" />
          <foreignObject x="60" y="77" width="20" height="20">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <i className="bi bi-calendar-check-fill" style={{ color: "#7f34a4", fontSize: "20px" }}></i>
            </div>
          </foreignObject>
        </g>
        
        {/* Notification Text */}
        <foreignObject x="110" y="73" width="240" height="40">
          <div style={{ 
            fontFamily: 'var(--font-dm-sans), "DM Sans", sans-serif', 
            fontSize: '14px', 
            fontWeight: '600', 
            color: '#0b040d',
            lineHeight: '1.3'
          }}>
            The meeting is scheduled <br /> for 6 p.m.
          </div>
        </foreignObject>
      </g>
    </g>
  </svg>
);

/* Card 5: Reporting & Insights — looping bar chart */
const RevenueAnalyticsAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    {/* Background horizontal lines (50px Gap) */}
    <g opacity="0.3">
      <line x1="0" y1="20" x2="400" y2="20" stroke="#7f34a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="70" x2="400" y2="70" stroke="#7f34a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="120" x2="400" y2="120" stroke="#7f34a4" strokeWidth="1" strokeDasharray="4 4" />
    </g>

    {/* Weekly bars with labels (Sitting on y=120) */}
    {[
      { x: 30, h: 45, label: "W1" },
      { x: 105, h: 60, label: "W2" },
      { x: 180, h: 52, label: "W3" },
      { x: 255, h: 75, label: "W4" },
      { x: 330, h: 90, label: "W5" },
    ].map((bar, i) => (
      <g key={i}>
        <rect className={`anim-rpt-bar anim-rpt-bar-${i + 1}`} x={bar.x} y={120 - bar.h} width="40" height={bar.h} rx="5" fill="#7f34a4" fillOpacity={0.6 + (i * 0.1)} stroke="#7f34a4" strokeWidth="1" />
        <text x={bar.x + 12} y="133" fill="#7f34a4" fontSize="7" fontFamily="DM Sans, sans-serif" fontWeight="600">{bar.label}</text>
      </g>
    ))}
  </svg>
);

/* Card 6: Strategy Creation — smooth growth curve */
const StrategyCreationAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="curve-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7f34a4" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#7f34a4" stopOpacity="0" />
      </linearGradient>
      <mask id="curve-mask">
        <path 
          className="anim-curve-mask-path"
          d="M0 100 Q60 60 120 80 T275 20" 
          stroke="white" 
          strokeWidth="250" 
          strokeLinecap="round"
          fill="none"
        />
      </mask>
    </defs>

    {/* Background horizontal lines (50px Gap) */}
    <g opacity="0.3">
      <line x1="0" y1="20" x2="400" y2="20" stroke="#7f34a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="70" x2="400" y2="70" stroke="#7f34a4" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="120" x2="400" y2="120" stroke="#7f34a4" strokeWidth="1" strokeDasharray="4 4" />
    </g>

    {/* Area fill (Ends at 275) */}
    <path
      d="M0 100 Q60 60 120 80 T275 20 L275 140 L0 140 Z"
      fill="url(#curve-grad)"
      mask="url(#curve-mask)"
    />

    {/* Main path (Ends at 275) */}
    <path
      className="anim-strategy-curve"
      mask="url(#curve-mask)"
      d="M0 100 Q60 60 120 80 T275 20"
      stroke="#7f34a4"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <g className="anim-strategy-tooltip">
      <rect x="270" y="15" width="120" height="95" rx="10" fill="white" stroke="#E5E7EB" strokeWidth="1" />
      <foreignObject x="280" y="25" width="100" height="80">
        <div style={{ fontFamily: 'var(--font-dm-sans), sans-serif', fontSize: '11px', lineHeight: '1.6' }}>
          <div style={{ color: '#6B7280' }}>Calls: <strong style={{ color: '#0b040d' }}>128</strong></div>
          <div style={{ color: '#6B7280' }}>Leads: <strong style={{ color: '#0b040d' }}>28</strong></div>
          <div style={{ color: '#6B7280' }}>Pickup rate: <strong style={{ color: '#0b040d' }}>39%</strong></div>
          <div style={{ color: '#6B7280' }}>Efficiency: <strong style={{ color: '#0b040d' }}>67%</strong></div>
        </div>
      </foreignObject>
    </g>

    {/* End point circle (Moved here to be on top of tooltip) */}
    <g className="anim-growth-point">
      <circle cx="0" cy="0" r="14" fill="rgba(127, 52, 164, 0.08)" />
      <circle cx="0" cy="0" r="8" fill="white" stroke="#7f34a4" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="4" fill="#7f34a4" />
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
    anim: <StrategyCreationAnim />,
    title: "Revenue Analytics",
    description:
      "Track CPL, pickup rates by segment, convo-to-meeting conversion, and pipeline created. All measured in real-time.",
  },
  {
    anim: <RevenueAnalyticsAnim />,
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
