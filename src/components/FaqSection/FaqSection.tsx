"use client";

import { useState } from "react";
import "./FaqSection.css";

interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    index: "01",
    question: "WHAT DOES ALTIVA SOLUTIONS DO?",
    answer:
      "ALTIVA Solutions helps businesses improve their digital presence and customer acquisition through SEO, performance marketing, lead generation and AI-powered business automation.",
  },
  {
    index: "02",
    question: "DO YOU PROVIDE DIGITAL MARKETING SERVICES IN KOLKATA?",
    answer:
      "Yes. ALTIVA serves businesses in Kolkata looking to improve online visibility, attract relevant enquiries and build more effective digital growth systems.",
  },
  {
    index: "03",
    question: "WHAT SEO SERVICES DO YOU OFFER?",
    answer:
      "Our SEO approach includes keyword research, technical website optimisation, on-page SEO, content strategy, local search optimisation and performance monitoring.",
  },
  {
    index: "04",
    question: "CAN YOU HELP MY BUSINESS GENERATE MORE LEADS?",
    answer:
      "We build lead acquisition systems using search visibility, paid advertising, conversion-focused landing pages and structured enquiry management.",
  },
  {
    index: "05",
    question: "DO YOU PROVIDE AI AUTOMATION FOR BUSINESSES?",
    answer:
      "We help businesses streamline repetitive processes through AI-powered workflows, lead qualification, customer communication and system integrations.",
  },
  {
    index: "06",
    question: "HOW DO WE GET STARTED?",
    answer:
      "Start by booking a strategy call. We'll discuss your business, understand your current challenges and identify potential opportunities for improvement.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [dismissedIndex, setDismissedIndex] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    if (openIndex === idx) {
      setOpenIndex(null);
      setDismissedIndex(idx);
    } else {
      setOpenIndex(idx);
      setDismissedIndex(null);
    }
  };

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      {/* Structured data for Google FAQ rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <div className="faq-container">
        {/* Left sticky editorial header */}
        <div className="faq-intro">
          <p className="faq-eyebrow">
            <span className="faq-eyebrow-dot" aria-hidden="true" />
            FREQUENTLY ASKED
          </p>
          <h2 className="faq-heading" id="faq-heading">
            <span className="faq-heading-sans">Questions,</span>
            <span className="faq-heading-serif">answered clearly.</span>
          </h2>
          <p className="faq-subcopy">
            Everything you need to know about working with ALTIVA Solutions in
            Kolkata — hover or click any question to expand.
          </p>
          <a href="#contact" className="faq-cta-link">
            <span>Still have a question? Book a Call</span>
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </a>
        </div>

        {/* Right hover/click accordion list */}
        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const isDismissed = dismissedIndex === idx;
            const panelId = `faq-panel-${item.index}`;
            const triggerId = `faq-trigger-${item.index}`;

            return (
              <div
                key={item.index}
                className={`faq-item ${isOpen ? "is-open" : ""} ${
                  isDismissed ? "is-dismissed" : ""
                }`}
                onMouseLeave={() => {
                  if (dismissedIndex === idx) setDismissedIndex(null);
                }}
              >
                <button
                  id={triggerId}
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(idx)}
                >
                  <span className="faq-index">{item.index}</span>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <i className="bi bi-plus-lg" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
