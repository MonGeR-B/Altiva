"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./KolkataSection.css";

gsap.registerPlugin(ScrollTrigger);

interface StackCard {
  number: string;
  word: string;
  paragraphs: string[];
  colA: string[];
  colB: string[];
  hasCta?: boolean;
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
  },
  {
    number: "02",
    word: "systems",
    paragraphs: [
      "ALTIVA brings together digital marketing, search engine optimisation, performance advertising and intelligent automation to create a more connected approach to business growth.",
    ],
    colA: ["Digital Marketing", "Search Engine Optimisation"],
    colB: ["Performance Advertising", "Intelligent Automation"],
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
  const headingRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const trackEl = trackRef.current;
    const deckEl = deckRef.current;
    if (!sectionEl || !trackEl || !deckEl) return;

    const card1 = deckEl.querySelector<HTMLElement>(".kolkata-card--1");
    const card2 = deckEl.querySelector<HTMLElement>(".kolkata-card--2");
    const card3 = deckEl.querySelector<HTMLElement>(".kolkata-card--3");
    if (!card1 || !card2 || !card3) return;

    const getMetrics = () => {
      const w = window.innerWidth;
      if (w <= 640) return { p1: 50, p2: 100, pinTop: 82 };
      if (w <= 900) return { p1: 72, p2: 144, pinTop: 88 };
      return { p1: 104, p2: 208, pinTop: 92 };
    };

    // Sizes both the white sticky deck and its outer scroll track cleanly (no GSAP pin-spacer!)
    const sizeDeck = () => {
      const { p1, p2, pinTop } = getMetrics();
      deckEl.style.setProperty("--peek-1", `${p1}px`);
      deckEl.style.setProperty("--peek-2", `${p2}px`);
      deckEl.style.top = `${pinTop}px`;

      // Measure natural un-transformed heights of each card
      const prev2 = card2.style.height;
      const prev3 = card3.style.height;
      card2.style.height = "auto";
      card3.style.height = "auto";
      const h1 = card1.scrollHeight;
      const h2 = card2.scrollHeight + p1;
      const h3 = card3.scrollHeight + p2;
      card2.style.height = prev2;
      card3.style.height = prev3;

      const deckH = Math.ceil(Math.max(h1, h2, h3));
      const scrollRun = Math.round(window.innerHeight * 1.45);
      deckEl.style.height = `${deckH}px`;
      trackEl.style.height = `${deckH + scrollRun}px`;
      return { deckH, pinTop };
    };

    sizeDeck();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      trackEl.style.height = deckEl.style.height;
      gsap.set([card2, card3], { y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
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

      // Scroll-scrubbed stacking strictly inside the sticky white deck shell.
      // Once Card 02 & Card 03 reach y: 0, ALL THREE cards stay locked together
      // and scroll away (up or down) as a single unified poster.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackEl,
          start: () => `top ${getMetrics().pinTop}px`,
          end: () => `bottom ${getMetrics().pinTop + deckEl.offsetHeight}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      const slideDist = () => deckEl.offsetHeight;

      tl.fromTo(
        card2,
        { y: () => slideDist() },
        { y: 0, ease: "none", duration: 0.42 },
        0.04
      )
        .fromTo(
          card3,
          { y: () => slideDist() },
          { y: 0, ease: "none", duration: 0.42 },
          0.5
        )
        // Brief locked hold so the stacked 3-card state stays put before the whole deck exits
        .to({}, { duration: 0.08 });
    }, sectionRef);

    const onResize = () => {
      sizeDeck();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onResize);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  return (
    <section className="kolkata-section" id="about" ref={sectionRef}>
      <div className="kolkata-container">
        {/* Bold editorial lime header matching reference inspiration */}
        <div className="kolkata-header" ref={headingRef}>
          <p className="kolkata-eyebrow">
            <span className="kolkata-eyebrow-dot" aria-hidden="true" />
            ROOTED IN KOLKATA. BUILT FOR GROWTH.
          </p>
          <h2 className="kolkata-heading">
            Helping Kolkata Businesses Grow Beyond the Ordinary.
          </h2>
        </div>

        {/* Dedicated scroll track holding ONE sticky rounded white deck shell */}
        <div className="kolkata-pin-track" ref={trackRef}>
          <div className="kolkata-deck-shell" ref={deckRef}>
            <div className="kolkata-stack">
              {STACK_CARDS.map((card, idx) => (
                <article
                  key={card.number}
                  className={`kolkata-card kolkata-card--${idx + 1}`}
                >
                  <div className="kolkata-card-inner">
                    {/* Top row: crisp index + monumental headline that peeks when stacked */}
                    <div className="kolkata-card-top">
                      <span className="kolkata-card-index">{card.number}</span>
                      <h3 className="kolkata-card-word">{card.word}</h3>
                    </div>

                    {/* Body content + bottom hairline + two-column breakdown (+ CTA panel on 03) */}
                    <div className={`kolkata-card-body ${card.hasCta ? "has-cta" : ""}`}>
                      <div className="kolkata-card-copy">
                        {card.paragraphs.map((text, pIdx) => (
                          <p key={pIdx} className="kolkata-card-para">
                            {text}
                          </p>
                        ))}

                        <div className="kolkata-card-rule" />

                        <div className="kolkata-card-cols">
                          <ul className="kolkata-card-list">
                            {card.colA.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <ul className="kolkata-card-list">
                            {card.colB.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {card.hasCta && (
                        <div className="kolkata-cta-panel">
                          <span className="kolkata-cta-kicker">READY TO GROW</span>
                          <p className="kolkata-cta-note">
                            One connected strategy tailored for your Kolkata market.
                          </p>
                          <a href="#contact" className="kolkata-cta-btn">
                            <span>Build Your Growth Strategy</span>
                            <i className="bi bi-arrow-right" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KolkataSection;
