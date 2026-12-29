"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Features.css";

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════════
   ANIMATED SVG CARD ILLUSTRATIONS
   Shared smooth crystal-lime glassmorphic defs matching hero CTAs
   ═══════════════════════════════════════════════════════ */

const GlassDefs = ({ prefix }: { prefix: string }) => (
  <defs>
    {/* Main crystal-lime glass fill (mirrors .hero-nav-cta gradient) */}
    <linearGradient id={`${prefix}-glass-fill`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#e6ff7a" />
      <stop offset="52%" stopColor="#bbf412" />
      <stop offset="100%" stopColor="#86c600" />
    </linearGradient>

    {/* Inactive frosted pale-lime glass fill */}
    <linearGradient id={`${prefix}-glass-soft`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#f2ffbf" stopOpacity="0.82" />
      <stop offset="55%" stopColor="#d2f862" stopOpacity="0.52" />
      <stop offset="100%" stopColor="#a8e01c" stopOpacity="0.34" />
    </linearGradient>

    {/* Translucent frosted glass layer for stacked cards */}
    <linearGradient id={`${prefix}-glass-stack`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#e5ff80" stopOpacity="0.55" />
      <stop offset="55%" stopColor="#bdf426" stopOpacity="0.30" />
      <stop offset="100%" stopColor="#8cc800" stopOpacity="0.18" />
    </linearGradient>

    {/* Smooth top glossy white highlight glaze (mirrors button ::after) */}
    <linearGradient id={`${prefix}-glass-glaze`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
      <stop offset="48%" stopColor="#ffffff" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
    </linearGradient>

    {/* Soft luminous aura halo */}
    <radialGradient id={`${prefix}-glass-halo`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#c6ff00" stopOpacity="0.38" />
      <stop offset="60%" stopColor="#a6e600" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#c6ff00" stopOpacity="0" />
    </radialGradient>

    {/* Soft lime glass elevation shadow */}
    <filter id={`${prefix}-glass-shadow`} x="-35%" y="-35%" width="170%" height="180%">
      <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#6aa200" floodOpacity="0.28" />
    </filter>
  </defs>
);

/* Card 1: Smart Routing — Branching network animation */
const SmartRoutingAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <GlassDefs prefix="audit" />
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
      <path className="anim-active-route" d="M0 70 L130 70 V40 H210 V60 H280" stroke="#629900" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Static Junction Markers (Background) */}
      <circle cx="130" cy="70" r="5" fill="rgba(148, 214, 0, 0.16)" />
      <circle cx="130" cy="40" r="5" fill="rgba(148, 214, 0, 0.16)" />
      <circle cx="210" cy="40" r="5" fill="rgba(148, 214, 0, 0.16)" />
      <circle cx="210" cy="60" r="5" fill="rgba(148, 214, 0, 0.16)" />

      {/* Active High-Contrast Dots (Revealed as traveler passes) */}
      <circle className="anim-route-dot-1" cx="130" cy="70" r="5" fill="url(#audit-glass-fill)" stroke="#5c9200" strokeWidth="1" />
      <circle className="anim-route-dot-2" cx="130" cy="40" r="5" fill="url(#audit-glass-fill)" stroke="#5c9200" strokeWidth="1" />
      <circle className="anim-route-dot-3" cx="210" cy="40" r="5" fill="url(#audit-glass-fill)" stroke="#5c9200" strokeWidth="1" />
      <circle className="anim-route-dot-4" cx="210" cy="60" r="5" fill="url(#audit-glass-fill)" stroke="#5c9200" strokeWidth="1" />
    </g>

    {/* Traveling Crystal-Lime Glass Orb (Search Icon for Audit) */}
    <g className="anim-routing-traveler">
      <circle cx="0" cy="0" r="30" fill="url(#audit-glass-halo)" className="anim-traveler-halo" />
      <circle cx="0" cy="0" r="19" fill="url(#audit-glass-fill)" stroke="rgba(90, 140, 0, 0.55)" strokeWidth="1.2" filter="url(#audit-glass-shadow)" />
      <circle cx="0" cy="0" r="16.5" fill="none" stroke="rgba(255, 255, 255, 0.52)" strokeWidth="1" />
      <ellipse cx="0" cy="-6" rx="12" ry="7.5" fill="url(#audit-glass-glaze)" />
      <foreignObject x="-22" y="-22" width="44" height="44">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-search" style={{ color: "#111a04", fontSize: "19px" }}></i>
        </div>
      </foreignObject>
    </g>

    {/* Destination Crystal-Lime Glass Orb (Chart Icon for Analysis) */}
    <g className="anim-route-dest">
      <circle cx="295" cy="60" r="30" fill="url(#audit-glass-halo)" />
      <circle cx="295" cy="60" r="19" fill="url(#audit-glass-fill)" stroke="rgba(90, 140, 0, 0.55)" strokeWidth="1.2" filter="url(#audit-glass-shadow)" />
      <circle cx="295" cy="60" r="16.5" fill="none" stroke="rgba(255, 255, 255, 0.52)" strokeWidth="1" />
      <ellipse cx="295" cy="54" rx="12" ry="7.5" fill="url(#audit-glass-glaze)" />
      <foreignObject x="273" y="38" width="44" height="44">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-bar-chart-fill" style={{ color: "#111a04", fontSize: "20px" }}></i>
        </div>
      </foreignObject>
    </g>
  </svg>
);

/* Card 2: Multi-Touch Cadence — looping step sequence */
const MultiTouchAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <GlassDefs prefix="cadence" />
    {/* Step indicators (Crystal-lime glass orbs) */}
    {[50, 150, 250, 350].map((x, i) => {
      const icons = ['bi-check-lg', 'bi-check-lg', 'bi-check-lg', 'bi-check-lg'];
      return (
        <g key={i} className={`anim-cadence-step anim-cadence-step-${i + 1}`}>
          <circle className="anim-step-bg" cx={x} cy="60" r="25" fill="url(#cadence-glass-halo)" />
          <circle className="anim-step-circle" cx={x} cy="60" r="15" fill="url(#cadence-glass-soft)" stroke="rgba(98, 148, 0, 0.45)" strokeWidth="1.1" filter="url(#cadence-glass-shadow)" />
          <circle cx={x} cy="60" r="12.8" fill="none" stroke="rgba(255, 255, 255, 0.55)" strokeWidth="0.9" pointerEvents="none" />
          <ellipse cx={x} cy="55" rx="9.5" ry="5.5" fill="url(#cadence-glass-glaze)" pointerEvents="none" />
          <foreignObject x={x - 10} y={50} width="20" height="20" className="anim-step-icon-container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0 }} className="anim-step-icon-inner">
              <i className={`bi ${icons[i]}`} style={{ color: "#111a04", fontSize: "13px" }}></i>
            </div>
          </foreignObject>
        </g>
      );
    })}

    {/* Connecting lines between steps - Darker dotted lines */}
    {[74, 174, 274].map((x, i) => (
      <line key={i} className={`anim-cadence-connect anim-cadence-connect-${i + 1}`} x1={x} y1="60" x2={x + 52} y2="60" stroke="#629900" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.45" />
    ))}

    {/* Progress bar below (sleek crystal-lime glass track) */}
    <rect x="50" y="99" width="300" height="6" rx="3" fill="rgba(148, 214, 0, 0.16)" stroke="rgba(124, 184, 0, 0.2)" strokeWidth="0.8" />
    <rect className="anim-cadence-progress" x="50" y="99" width="300" height="6" rx="3" fill="url(#cadence-glass-fill)" />

    {/* Labels */}
    <g className="anim-cadence-labels">
      <text x="50" y="125" fill="#4c7800" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.85">Plan</text>
      <text x="150" y="125" fill="#4c7800" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.85">Design</text>
      <text x="250" y="125" fill="#4c7800" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.85">Debug</text>
      <text x="350" y="125" fill="#4c7800" fontSize="8" fontFamily="DM Sans, sans-serif" opacity="0.85">Production</text>
    </g>
  </svg>
);

/* Card 3: Speed to Lead — glassmorphic lime orb with lightning bolt and speed lines */
const SpeedToLeadAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <GlassDefs prefix="speed" />
    <g className="anim-bolt-box">
      {/* Dynamic Speed Trails (color matched to #629900) */}
      <line className="anim-trailing-line" x1="100" y1="50" x2="150" y2="50" stroke="#629900" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <line className="anim-trailing-line" x1="120" y1="65" x2="160" y2="65" stroke="#629900" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line className="anim-trailing-line" x1="80" y1="75" x2="140" y2="75" stroke="#629900" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <line className="anim-trailing-line" x1="110" y1="90" x2="155" y2="90" stroke="#629900" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <line className="anim-trailing-line" x1="130" y1="40" x2="165" y2="40" stroke="#629900" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line className="anim-trailing-line" x1="95" y1="105" x2="145" y2="105" stroke="#629900" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Crystal-lime Glass Orb & Crisp Dark Bolt */}
      <circle cx="200" cy="70" r="48" fill="url(#speed-glass-halo)" />
      <circle cx="200" cy="70" r="35" fill="url(#speed-glass-fill)" stroke="rgba(90, 140, 0, 0.5)" strokeWidth="1.5" filter="url(#speed-glass-shadow)" />
      <circle cx="200" cy="70" r="31.5" fill="none" stroke="rgba(255, 255, 255, 0.52)" strokeWidth="1.2" />
      <ellipse cx="200" cy="56" rx="23" ry="13.5" fill="url(#speed-glass-glaze)" />
      <foreignObject x="175" y="45" width="50" height="50">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <i className="bi bi-lightning-charge-fill" style={{ color: "#111a04", fontSize: "34px" }}></i>
        </div>
      </foreignObject>
    </g>
  </svg>
);

/* Card 4: Auto Booking — Frosted crystal-lime stacked notifications */
const AutoBookingAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <GlassDefs prefix="booking" />
    {/* Frosted Glass Notification Stack Pile */}
    <rect className="anim-card-pile anim-card-pile-1" x="70" y="15" width="260" height="30" rx="10" fill="url(#booking-glass-stack)" stroke="rgba(124, 184, 0, 0.32)" strokeWidth="1" />
    <rect className="anim-card-pile anim-card-pile-2" x="60" y="25" width="280" height="35" rx="11" fill="url(#booking-glass-stack)" stroke="rgba(124, 184, 0, 0.36)" strokeWidth="1" />
    <rect className="anim-card-pile anim-card-pile-3" x="50" y="35" width="300" height="40" rx="12" fill="url(#booking-glass-stack)" stroke="rgba(124, 184, 0, 0.40)" strokeWidth="1" />
    <rect className="anim-card-pile anim-card-pile-4" x="40" y="45" width="320" height="50" rx="12" fill="url(#booking-glass-stack)" stroke="rgba(124, 184, 0, 0.42)" strokeWidth="1" />

    {/* Primary Final Notification Card */}
    <g className="anim-booking-card-final">
      <rect x="30" y="55" width="340" height="65" rx="14" fill="white" stroke="rgba(124, 184, 0, 0.34)" strokeWidth="1.2" filter="url(#booking-glass-shadow)" />
      <rect x="33" y="58" width="334" height="24" rx="11" fill="url(#booking-glass-glaze)" pointerEvents="none" />

      {/* Animated Content Group */}
      <g className="anim-booking-content-final">
        {/* Crystal-lime Glass Calendar Badge */}
        <g className="anim-booking-icon-group">
          <circle cx="70" cy="87" r="28" fill="url(#booking-glass-halo)" />
          <circle cx="70" cy="87" r="21" fill="url(#booking-glass-fill)" stroke="rgba(90, 140, 0, 0.5)" strokeWidth="1.2" filter="url(#booking-glass-shadow)" />
          <circle cx="70" cy="87" r="18.2" fill="none" stroke="rgba(255, 255, 255, 0.52)" strokeWidth="1" />
          <ellipse cx="70" cy="80" rx="13" ry="8" fill="url(#booking-glass-glaze)" />
          <foreignObject x="58" y="75" width="24" height="24">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <i className="bi bi-calendar-check-fill" style={{ color: "#111a04", fontSize: "18px" }}></i>
            </div>
          </foreignObject>
        </g>

        {/* Notification Text */}
        <foreignObject x="110" y="73" width="240" height="40">
          <div style={{
            fontFamily: 'var(--font-dm-sans), "DM Sans", sans-serif',
            fontSize: '14px',
            fontWeight: '600',
            color: '#111315',
            lineHeight: '1.3'
          }}>
            The meeting is scheduled <br /> for 6 p.m.
          </div>
        </foreignObject>
      </g>
    </g>
  </svg>
);

/* Card 5: Reporting & Insights — crystal-lime glass bar chart */
const RevenueAnalyticsAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <GlassDefs prefix="rpt" />
    {/* Background horizontal lines (50px Gap) */}
    <g opacity="0.3">
      <line x1="0" y1="20" x2="400" y2="20" stroke="#629900" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="70" x2="400" y2="70" stroke="#629900" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="120" x2="400" y2="120" stroke="#629900" strokeWidth="1" strokeDasharray="4 4" />
    </g>

    {/* Weekly crystal-lime glass pill bars with glossy top sheen */}
    {[
      { x: 30, h: 45, label: "W1" },
      { x: 105, h: 60, label: "W2" },
      { x: 180, h: 52, label: "W3" },
      { x: 255, h: 75, label: "W4" },
      { x: 330, h: 90, label: "W5" },
    ].map((bar, i) => (
      <g key={i}>
        <g className={`anim-rpt-bar anim-rpt-bar-${i + 1}`} filter="url(#rpt-glass-shadow)">
          <rect
            x={bar.x}
            y={120 - bar.h}
            width="40"
            height={bar.h}
            rx="10"
            fill="url(#rpt-glass-fill)"
            fillOpacity={0.76 + i * 0.06}
            stroke="rgba(88, 138, 0, 0.5)"
            strokeWidth="1.1"
          />
          <rect
            x={bar.x + 2.5}
            y={120 - bar.h + 2.5}
            width="35"
            height={Math.max(12, bar.h * 0.42)}
            rx="7.5"
            fill="url(#rpt-glass-glaze)"
            pointerEvents="none"
          />
          <rect
            x={bar.x + 2.5}
            y={120 - bar.h + 2.5}
            width="35"
            height={bar.h - 5}
            rx="7.5"
            fill="none"
            stroke="rgba(255, 255, 255, 0.46)"
            strokeWidth="0.9"
            pointerEvents="none"
          />
        </g>
        <text x={bar.x + 12} y="133" fill="#4c7800" fontSize="7" fontFamily="DM Sans, sans-serif" fontWeight="700">{bar.label}</text>
      </g>
    ))}
  </svg>
);

/* Card 6: Strategy Creation — smooth growth curve + crystal-lime glass node */
const StrategyCreationAnim = () => (
  <svg className="card-anim" viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <GlassDefs prefix="strat" />
    <defs>
      <linearGradient id="curve-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#c6ff00" stopOpacity="0.42" />
        <stop offset="55%" stopColor="#94d600" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#94d600" stopOpacity="0" />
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
      <line x1="0" y1="20" x2="400" y2="20" stroke="#629900" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="70" x2="400" y2="70" stroke="#629900" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="0" y1="120" x2="400" y2="120" stroke="#629900" strokeWidth="1" strokeDasharray="4 4" />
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
      stroke="#629900"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <g className="anim-strategy-tooltip">
      <rect x="270" y="15" width="120" height="95" rx="12" fill="white" stroke="rgba(124, 184, 0, 0.34)" strokeWidth="1.2" filter="url(#strat-glass-shadow)" />
      <rect x="273" y="18" width="114" height="28" rx="9" fill="url(#strat-glass-glaze)" pointerEvents="none" />
      <foreignObject x="280" y="25" width="100" height="80">
        <div style={{ fontFamily: 'var(--font-dm-sans), sans-serif', fontSize: '11px', lineHeight: '1.6' }}>
          <div style={{ color: '#6B7280' }}>Calls: <strong style={{ color: '#111315' }}>128</strong></div>
          <div style={{ color: '#6B7280' }}>Leads: <strong style={{ color: '#111315' }}>28</strong></div>
          <div style={{ color: '#6B7280' }}>Pickup rate: <strong style={{ color: '#111315' }}>39%</strong></div>
          <div style={{ color: '#6B7280' }}>Efficiency: <strong style={{ color: '#111315' }}>67%</strong></div>
        </div>
      </foreignObject>
    </g>

    {/* Crystal-Lime Glass Endpoint Node */}
    <g className="anim-growth-point">
      <circle cx="0" cy="0" r="16" fill="url(#strat-glass-halo)" />
      <circle cx="0" cy="0" r="9.5" fill="url(#strat-glass-fill)" stroke="rgba(88, 138, 0, 0.55)" strokeWidth="1.3" filter="url(#strat-glass-shadow)" />
      <circle cx="0" cy="0" r="7.5" fill="none" stroke="rgba(255, 255, 255, 0.55)" strokeWidth="0.9" />
      <ellipse cx="0" cy="-2.8" rx="5.5" ry="3" fill="url(#strat-glass-glaze)" />
    </g>
  </svg>
);

/* ═══════════════════════════════════════════════════════ */

const featureCards = [
  {
    number: "01",
    anim: <SmartRoutingAnim />,
    title: "Audit & Analysis",
    description:
      "We analyse your website, search visibility, advertising channels and existing customer acquisition process. We identify opportunities, uncover inefficiencies and establish a clear direction for growth.",
  },
  {
    number: "02",
    anim: <MultiTouchAnim />,
    title: "Execution & Optimisation",
    description:
      "From SEO strategy to Google and Meta advertising, we build and optimise campaigns around your business objectives. Every decision is guided by performance data and customer intent.",
  },
  {
    number: "03",
    anim: <SpeedToLeadAnim />,
    title: "Speed to Lead",
    description:
      "Every enquiry matters. We create intelligent lead-response workflows that capture, qualify and route incoming enquiries, helping businesses respond while customer interest is high.",
  },
  {
    number: "04",
    anim: <AutoBookingAnim />,
    title: "Automated Booking",
    description:
      "Turn conversations into appointments. We connect enquiry channels with booking systems, confirmations and follow-up workflows to simplify the customer journey.",
  },
  {
    number: "05",
    anim: <StrategyCreationAnim />,
    title: "Revenue Analytics",
    description:
      "Understand what drives your growth. Track marketing performance, acquisition costs, enquiries and conversions through structured analytics and reporting.",
  },
  {
    number: "06",
    anim: <RevenueAnalyticsAnim />,
    title: "Strategy Creation",
    description:
      "No random marketing activities. We develop a prioritised growth roadmap outlining what needs to happen, when it should happen and how success will be measured.",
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
        <div className="features-badge">HOW IT WORKS</div>

        {/* Heading */}
        <h2 className="features-heading" ref={headingRef}>
          Our Process<span className="features-heading-accent"> Result Focused.</span>
        </h2>

        {/* Subtitle */}
        <p className="features-subtitle" ref={subtitleRef}>
          No complicated onboarding. No unnecessary complexity.
          <br />
          A structured growth system combining strategy, marketing and automation to help your business move forward.
        </p>

        {/* Card Grid */}
        <div className="features-card-grid" ref={cardsRef}>
          {featureCards.map((card, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-card-anim-area">
                {card.anim}
              </div>
              <h3 className="feature-card-title">
                <span className="feature-card-num">{card.number}</span>
                <span>{card.title}</span>
              </h3>
              <p className="feature-card-desc">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
