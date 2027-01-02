"use client";

import "./ServicesSection.css";

interface ServiceFolderItem {
  index: string;
  tab: string;
  title: string;
  keyword: string;
  url: string;
  description: string;
  color: string;
  pixels: Array<[number, number]>; // [col, row] on a 5x5 mosaic grid
}

const SERVICE_FOLDERS: ServiceFolderItem[] = [
  {
    index: "01",
    tab: "SEO",
    title: "SEO & Local Search",
    keyword: "SEO services Kolkata",
    url: "/services/seo",
    description:
      "Rank higher on Google with tailored SEO services Kolkata businesses rely on — combining technical audits, local maps optimisation and intent-led content.",
    color: "#c6ff00",
    pixels: [
      [2, 0],
      [1, 1], [2, 1], [3, 1],
      [0, 2], [1, 2], [2, 2], [3, 2], [4, 2],
      [2, 3], [3, 3],
      [1, 4], [2, 4],
    ],
  },
  {
    index: "02",
    tab: "Ads",
    title: "Performance Marketing",
    keyword: "Performance marketing Kolkata",
    url: "/services/performance-marketing",
    description:
      "Precision Google & Meta campaigns engineered for performance marketing Kolkata brands use to convert ad spend into predictable revenue.",
    color: "#111315",
    pixels: [
      [0, 0], [3, 0], [4, 0],
      [0, 1], [1, 1], [3, 1],
      [1, 2], [2, 2],
      [2, 3], [3, 3],
      [0, 4], [2, 4],
    ],
  },
  {
    index: "03",
    tab: "AI",
    title: "AI Automation",
    keyword: "AI automation Kolkata",
    url: "/services/ai-automation",
    description:
      "Intelligent workflows powered by AI automation Kolkata teams adopt to respond in seconds, qualify enquiries and automate follow-ups 24/7.",
    color: "#9ca1a6",
    pixels: [
      [1, 0], [2, 0],
      [0, 1], [2, 1], [3, 1],
      [1, 2], [3, 2], [4, 2],
      [0, 3], [2, 3],
      [1, 4], [3, 4],
    ],
  },
  {
    index: "04",
    tab: "Leads",
    title: "Lead Generation",
    keyword: "Lead generation Kolkata",
    url: "/services/lead-generation",
    description:
      "High-intent funnels and multi-channel lead generation Kolkata clinics, institutes and service brands count on to book qualified calls consistently.",
    color: "#6ba300",
    pixels: [
      [0, 0], [1, 0], [2, 0], [4, 0],
      [1, 1], [3, 1],
      [2, 2], [3, 2],
      [1, 3], [2, 3], [4, 3],
      [2, 4],
    ],
  },
];

const PixelGlyph = ({
  pixels,
  color,
}: {
  pixels: Array<[number, number]>;
  color: string;
}) => (
  <svg
    className="service-pixel-icon"
    viewBox="0 0 50 50"
    width="50"
    height="50"
    aria-hidden="true"
  >
    {pixels.map(([col, row], i) => (
      <rect
        key={i}
        x={col * 10}
        y={row * 10}
        width="10"
        height="10"
        fill={color}
      />
    ))}
  </svg>
);

const ServicesSection = () => {
  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <div className="services-container">
        {/* ─── Top Editorial Split Block (echoing reference top manifesto + lime glass cube) ─── */}
        <div className="services-hero-grid">
          <div className="services-hero-left">
            <h2 className="services-statement" id="services-heading">
              <span className="services-statement-dark">
                Propelling Kolkata businesses into new growth frontiers
              </span>{" "}
              <span className="services-statement-muted">
                through search, ads and intelligent AI automation.
              </span>
            </h2>
            <p className="services-caption">
              ALTIVA is a digital growth agency built to connect discovery,
              acquisition and conversion into one measurable system.
            </p>
          </div>

          <div className="services-hero-mid">
            <p>
              We combine search engine optimisation, performance advertising and
              intelligent automation to solve the core acquisition challenges
              facing ambitious businesses across Kolkata.
            </p>
            <p>
              Every engagement is structured around transparent reporting,
              faster lead response and scalable systems that turn attention into
              qualified customers.
            </p>
          </div>

          <div className="services-visual-card" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/services-cube-art.jpg"
              alt=""
              className="services-visual-img"
              loading="lazy"
            />
          </div>
        </div>

        {/* Crisp subtle section rule */}
        <div className="services-divider" aria-hidden="true" />

        {/* ─── Lower Intro Row (matching reference sub-heading + dark sharp CTA button) ─── */}
        <div className="services-subhead-row">
          <h3 className="services-subhead">
            Our Core
            <br />
            Growth Services
          </h3>

          <div className="services-subhead-side">
            <p>
              Four focused growth capabilities engineered to work independently
              or together as your complete acquisition engine.
            </p>
            <a href="#contact" className="services-method-btn">
              <span>Book a Strategy Call</span>
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* ─── 4 Glassmorphic Folder-Shaped Service Cards (click redirects cleanly to #contact CTA) ─── */}
        <div className="services-folders-stage">
          {/* Soft ambient lime & cool-slate light pools behind the frosted glass folders */}
          <div className="services-folders-ambient" aria-hidden="true">
            <span className="services-glow services-glow--1" />
            <span className="services-glow services-glow--2" />
            <span className="services-glow services-glow--3" />
          </div>

          <div className="services-folders-grid">
            {SERVICE_FOLDERS.map((service) => (
              <a
                key={service.index}
                href="#contact"
                data-service-url={service.url}
                data-service-keyword={service.keyword}
                className={`service-folder service-folder--${service.index}`}
                aria-label={`${service.title} — ${service.keyword}. Go to contact form.`}
              >
                {/* Raised left tab with sloped diagonal folder shoulder (pure SVG cap) */}
                <div className="service-folder-top">
                  <div className="service-folder-tab">
                    <span className="service-folder-tab-label">{service.tab}</span>
                  </div>
                  <svg
                    className="service-folder-slope"
                    viewBox="0 0 36 34"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0,0 C14,0 20,34 36,34 L0,34 Z" fill="currentColor" />
                  </svg>
                  <div className="service-folder-notch" aria-hidden="true" />
                </div>

                {/* Frosted textured glass folder body */}
                <div className="service-folder-body">
                  {/* Subtle frosted micro-grain & diagonal optical sheen layers */}
                  <div className="service-folder-grain" aria-hidden="true" />
                  <div className="service-folder-tint" aria-hidden="true" />
                  <div className="service-folder-sheen" aria-hidden="true" />

                  <div className="service-folder-inner">
                    <div className="service-folder-glyph-row">
                      <span className="service-glyph-chip">
                        <PixelGlyph pixels={service.pixels} color={service.color} />
                      </span>
                    </div>

                    <div className="service-folder-rule" aria-hidden="true" />

                    <div className="service-folder-content">
                      <span className="service-folder-index">{service.index}</span>
                      <div className="service-folder-copy">
                        <h4 className="service-folder-title">{service.title}</h4>
                        <p className="service-folder-desc">{service.description}</p>
                        <span className="service-folder-cta">
                          <span>Get started</span>
                          <i className="bi bi-arrow-right" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
