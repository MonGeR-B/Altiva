"use client";

import { useState, type FormEvent } from "react";
import { getSupabaseClient, type LeadInsertPayload } from "@/lib/supabase";
import "./ContactSection.css";

const SERVICE_OPTIONS = [
  "SEO & Local Google Visibility",
  "Google & Meta Performance Ads",
  "AI Automation & Lead Workflows",
  "Automated Booking & CRM Setup",
  "Complete Growth Strategy",
  "Website Design & Conversion",
  "Other",
] as const;

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  serviceInterest: string;
  otherDetails: string;
  message: string;
  website: string; // honeypot
};

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  businessName: "",
  serviceInterest: "",
  otherDetails: "",
  message: "",
  website: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const ContactSection = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const isOther = form.serviceInterest === "Other";

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot check — silently treat obvious bot fills as success
    if (form.website.trim().length > 0) {
      setStatus("success");
      return;
    }

    const fullName = form.fullName.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const businessName = form.businessName.trim();
    const serviceInterest = form.serviceInterest.trim();
    const otherDetails = form.otherDetails.trim();
    const message = form.message.trim();

    if (!fullName || fullName.length > 120) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || phone.length > 25) {
      setErrorMsg("Please enter a valid phone number.");
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address or leave it blank.");
      return;
    }

    if (!serviceInterest) {
      setErrorMsg("Please choose how we can help you.");
      return;
    }

    if (isOther && !otherDetails) {
      setErrorMsg("Please briefly specify what you need help with.");
      return;
    }

    const payload: LeadInsertPayload = {
      full_name: fullName,
      phone,
      email: email || null,
      business_name: businessName || null,
      service_interest: serviceInterest,
      other_details: isOther ? otherDetails : null,
      message: message || null,
      source_page: typeof window !== "undefined" ? window.location.pathname : "/",
      status: "new",
    };

    try {
      setStatus("submitting");
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("leads").insert([payload]);

      if (error) {
        console.error("Supabase lead insert failed:", error);
        setStatus("error");
        setErrorMsg(
          "We couldn't submit your enquiry right now. Please try again in a moment."
        );
        return;
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      console.error("Contact form submission error:", err);
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your enquiry."
      );
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Left column — editorial heading & reassurance */}
        <div className="contact-intro">
          <span className="contact-badge">START A CONVERSATION</span>
          <h2 className="contact-heading">
            Let&apos;s Build Your{" "}
            <span className="contact-heading-accent">Growth System.</span>
          </h2>
          <p className="contact-subcopy">
            Share a few quick details about your business and what you want to
            achieve. Our team will reach out with a clear, practical next step —
            no generic pitch deck.
          </p>

          <ul className="contact-highlights">
            <li>
              <span className="contact-check" aria-hidden="true">
                <i className="bi bi-check-lg" />
              </span>
              <span>Callback or WhatsApp follow-up within 24 hours</span>
            </li>
            <li>
              <span className="contact-check" aria-hidden="true">
                <i className="bi bi-check-lg" />
              </span>
              <span>Tailored around Kolkata markets &amp; customer intent</span>
            </li>
            <li>
              <span className="contact-check" aria-hidden="true">
                <i className="bi bi-check-lg" />
              </span>
              <span>SEO, performance ads &amp; AI automation under one roof</span>
            </li>
          </ul>
        </div>

        {/* Right column — crisp rounded white form card */}
        <div className="contact-card">
          {status === "success" ? (
            <div className="contact-success" role="status" aria-live="polite">
              <div className="contact-success-orb" aria-hidden="true">
                <i className="bi bi-check-lg" />
              </div>
              <h3 className="contact-success-title">Enquiry Received</h3>
              <p className="contact-success-copy">
                Thank you for reaching out to ALTIVA. We&apos;ve saved your details
                and will get back to you shortly.
              </p>
              <button
                type="button"
                className="contact-reset-btn"
                onClick={() => setStatus("idle")}
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Hidden honeypot for spam bots */}
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>

              <div className="contact-row">
                <div className="contact-field">
                  <label htmlFor="contact-full-name" className="contact-label">
                    Full Name <span className="contact-req">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="full_name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="e.g. Aarav Sen"
                    className="contact-input"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone" className="contact-label">
                    Phone Number <span className="contact-req">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={25}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className="contact-input"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-field">
                  <label htmlFor="contact-email" className="contact-label">
                    Email Address <span className="contact-opt">(Optional)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    maxLength={160}
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="contact-input"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-business" className="contact-label">
                    Business Name <span className="contact-opt">(Optional)</span>
                  </label>
                  <input
                    id="contact-business"
                    name="business_name"
                    type="text"
                    maxLength={120}
                    autoComplete="organization"
                    placeholder="Your clinic or company"
                    className="contact-input"
                    value={form.businessName}
                    onChange={(e) => updateField("businessName", e.target.value)}
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service" className="contact-label">
                  How can we help you? <span className="contact-req">*</span>
                </label>
                <div className="contact-select-wrap">
                  <select
                    id="contact-service"
                    name="service_interest"
                    required
                    className={`contact-input contact-select ${
                      form.serviceInterest ? "has-value" : ""
                    }`}
                    value={form.serviceInterest}
                    onChange={(e) => updateField("serviceInterest", e.target.value)}
                  >
                    <option value="" disabled>
                      Select a service or reason
                    </option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option === "Other" ? "Other (specify below)" : option}
                      </option>
                    ))}
                  </select>
                  <i
                    className="bi bi-chevron-down contact-select-chevron"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {isOther && (
                <div className="contact-field contact-field--reveal">
                  <label htmlFor="contact-other" className="contact-label">
                    Please specify <span className="contact-req">*</span>
                  </label>
                  <input
                    id="contact-other"
                    name="other_details"
                    type="text"
                    required
                    maxLength={300}
                    placeholder="Tell us what you're looking for"
                    className="contact-input"
                    value={form.otherDetails}
                    onChange={(e) => updateField("otherDetails", e.target.value)}
                  />
                </div>
              )}

              <div className="contact-field">
                <label htmlFor="contact-message" className="contact-label">
                  Goals or Details <span className="contact-opt">(Optional)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  maxLength={1500}
                  placeholder="Share your target audience, timeline, or current challenges..."
                  className="contact-input contact-textarea"
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                />
              </div>

              {errorMsg && (
                <p className="contact-error" role="alert">
                  <i className="bi bi-exclamation-circle" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </p>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={status === "submitting"}
              >
                <span>
                  {status === "submitting" ? "Sending..." : "Book Your Strategy Call"}
                </span>
                {status !== "submitting" && (
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                )}
              </button>

              <p className="contact-privacy">
                Your details are kept private and used only to respond to your enquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
