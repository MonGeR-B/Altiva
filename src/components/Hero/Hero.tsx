"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import GradientBlinds from "../GradientBlinds/GradientBlinds";
import "./Hero.css";

/* ── Bootstrap Icons (voxr-style purple icons) ── */
const SparklesIcon = () => (
  <i className="bi bi-stars" style={{ color: "#AB00FF", fontSize: "20px" }}></i>
);

const CheckCircleIcon = () => (
  <i className="bi bi-check-circle-fill" style={{ color: "#AB00FF", fontSize: "20px" }}></i>
);

const RocketIcon = () => (
  <i className="bi bi-rocket-takeoff-fill" style={{ color: "#AB00FF", fontSize: "22px" }}></i>
);

const ArrowRightIcon = () => (
  <i className="bi bi-arrow-right" style={{ fontSize: "18px" }}></i>
);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Animate subtitle
    tl.fromTo(
      subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 1.4 }
    )
      // Animate CTA
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.5"
      );

    // Animate floating badges with stagger
    if (badgesRef.current) {
      const badges = badgesRef.current.querySelectorAll(".hero-floating-badge");
      tl.fromTo(
        badges,
        { scale: 0.5, opacity: 0, y: 30 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
        },
        "-=0.6"
      );
    }
  }, []);

  return (
    <section className="hero-container" ref={containerRef}>
      {/* Existing background — kept as-is */}
      <div className="hero-background" style={{ pointerEvents: "none" }}>
        <div style={{ width: "100%", height: "100%", position: "absolute" }}>
          <GradientBlinds
            gradientColors={["#AB00FF", "#9333ea"]}
            angle={180}
            noise={0.3}
            blindCount={12}
            blindMinWidth={50}
            spotlightRadius={0.5}
            spotlightSoftness={1}
            spotlightOpacity={1}
            mouseDampening={0.15}
            distortAmount={0}
            shineDirection="left"
            mixBlendMode="lighten"
          />
        </div>
      </div>

      <div className="hero-overlay"></div>

      {/* Voxr-style split layout */}
      <div className="hero-split">
        {/* Left: H1, subtitle, CTA — left-aligned, voxr H1 volume */}
        <div className="hero-left">
          <h1 className="hero-h1">
            <span className="hero-h1-white">Stop Chasing</span>
            <br />
            <span className="hero-h1-white">Leads. Start</span>
            <br />
            <span className="hero-h1-accent">Closing Them.</span>
          </h1>

          <p ref={subtitleRef} className="hero-subtitle">
            Grow your business with strategy, automation &amp; AI — not
            guesswork. We help brands increase visibility, generate quality leads
            and boost revenue using SEO, Social Media, Performance Marketing
            &amp; AI-powered optimisation.
          </p>

          <div ref={ctaRef} className="hero-cta-group">
            <a href="#contact" className="voxr-glass-button w-inline-block">
              <div className="voxr-button-inner">
                <div className="voxr-button-text">Book a Free Strategy Call</div>
                <div className="voxr-button-icon-circle">
                  <div className="voxr-button-arrow">
                    <i className="bi bi-arrow-right" style={{ fontSize: "1.2rem" }}></i>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Right: Floating glassmorphic badges with SVG icons */}
        <div className="hero-right" ref={badgesRef}>
          <div className="hero-floating-badge badge-1">
            <span className="badge-icon"><SparklesIcon /></span>
            <span>No long-term contracts</span>
          </div>
          <div className="hero-floating-badge badge-2">
            <span className="badge-icon"><CheckCircleIcon /></span>
            <span>Ad spend billed separately</span>
          </div>
          <div className="hero-floating-badge badge-3">
            <span className="badge-icon"><RocketIcon /></span>
            <span>Focused on results that matter</span>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
