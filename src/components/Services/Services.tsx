"use client";

import React from "react";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { FiSmartphone, FiTrendingUp, FiZap } from "react-icons/fi";
import { HiOutlineCpuChip } from "react-icons/hi2";
import MagicBento, { BentoCardData } from "../MagicBento/MagicBento";
import "./Services.css";

const servicesCards: BentoCardData[] = [
  {
    icon: <HiOutlineMagnifyingGlass size={28} color="#F06000" />,
    title: "SEO",
    label: "Rank Higher",
    description:
      "Get found by the right audience and reduce dependency on paid ads with a long-term organic strategy built on data, not guesswork.",
    features: [
      "Website audit & strategy",
      "Keyword research & targeting",
      "On-page & technical optimisation",
      "Content planning & improvement",
      "Backlink building",
      "Local SEO optimisation",
    ],
    color: "#0a0500",
  },
  {
    icon: <FiSmartphone size={28} color="#F06000" />,
    title: "Social Media Marketing",
    label: "Build Brand",
    description:
      "Turn your social media into a strong, consistent channel for engagement, trust, and organic growth across platforms.",
    features: [
      "Content strategy & calendar",
      "Reels, posts & creative designs",
      "Instagram, Facebook & LinkedIn",
      "Audience engagement & growth",
      "Trend-based content",
      "Monthly insights & reporting",
    ],
    color: "#0a0500",
  },
  {
    icon: <FiTrendingUp size={28} color="#F06000" />,
    title: "Performance Marketing",
    label: "Get Leads & Sales",
    description:
      "Run campaigns laser-focused on results and ROI. Every rupee spent is tracked, tested, and optimised continuously.",
    features: [
      "Google Ads & Meta Ads",
      "Funnel-based campaign strategy",
      "A/B testing & optimisation",
      "Conversion tracking",
      "Retargeting campaigns",
      "Landing page suggestions",
    ],
    color: "#0a0500",
  },
  {
    icon: <HiOutlineCpuChip size={28} color="#F06000" />,
    title: "AI-Powered Marketing",
    label: "Smarter Growth",
    description:
      "Use cutting-edge AI tools to move faster, spend smarter, and outperform competitors who are still doing things manually.",
    features: [
      "AI-based ad optimisation",
      "Smart audience targeting",
      "Predictive performance insights",
      "Automated bidding strategies",
      "Creative testing using AI tools",
    ],
    color: "#0a0500",
  },
  {
    icon: <FiZap size={28} color="#F06000" />,
    title: "All-in-One Growth Plan",
    label: "Unified",
    description:
      "SEO + Ads + Social + AI working together. Your SEO supports your ads, social builds retargeting audiences, and AI optimises it all in real time.",
    features: [
      "SEO",
      "Performance Ads",
      "Social Media",
      "AI Optimisation",
    ],
    color: "#0a0500",
  },
];

const Services: React.FC = () => {
  return (
    <section className="services-section" id="services">
      {/* ─── Section Header ─── */}
      <div className="services-header">
        <span className="services-label">What We Do</span>
        <h2 className="services-headline">
          Four Growth Areas. One Goal{" "}
          <span className="services-headline-accent">Your Growth.</span>
        </h2>
        <p className="services-description">
          Every service is connected, data-informed, and optimised continuously so you&apos;re never flying blind.
        </p>
      </div>

      {/* ─── MagicBento Grid ─── */}
      <MagicBento
        cards={servicesCards}
        textAutoHide={false}
        enableStars
        enableSpotlight
        enableBorderGlow={true}
        enableTilt={false}
        enableMagnetism={false}
        clickEffect
        spotlightRadius={400}
        particleCount={12}
        glowColor="240, 96, 0"
        disableAnimations={false}
      />
    </section>
  );
};

export default Services;
