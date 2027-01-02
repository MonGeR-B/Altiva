import type { GlassIconsItem } from "./GlassIcons";

export const DISCOVERY_TOOLS: GlassIconsItem[] = [
  {
    id: "google",
    label: "Google SEO",
    color: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.35 11.1h-9.18v2.73h5.51c-.24 1.4-1.02 2.58-2.18 3.37v2.78h3.52c2.06-1.9 3.25-4.7 3.25-8.04 0-.58-.06-1.14-.17-1.68z" />
        <path d="M12.17 21c2.95 0 5.42-.98 7.23-2.64l-3.52-2.78c-.98.66-2.23 1.05-3.71 1.05-2.85 0-5.27-1.93-6.13-4.52H2.4v2.86A10.99 10.99 0 0 0 12.17 21z" />
        <path d="M6.04 12.11a6.6 6.6 0 0 1 0-4.22V5.03H2.4a11 11 0 0 0 0 9.94l3.64-2.86z" />
        <path d="M12.17 5.37c1.6 0 3.04.55 4.17 1.63l3.13-3.13C17.58 2.1 15.12 1 12.17 1A10.99 10.99 0 0 0 2.4 5.03l3.64 2.86c.86-2.59 3.28-4.52 6.13-4.52z" />
      </svg>
    ),
  },
  {
    id: "ga4",
    label: "Analytics",
    color: "linear-gradient(135deg, #f59e0b, #ea580c)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <rect x="15.5" y="3" width="4.5" height="18" rx="2.25" />
        <rect x="9.75" y="9.5" width="4.5" height="11.5" rx="2.25" />
        <circle cx="6" cy="18.75" r="2.25" />
      </svg>
    ),
  },
  {
    id: "meta",
    label: "Meta Ads",
    color: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 14.5c0-3.2 1.8-6 3.8-6 2.1 0 3.3 2.6 4.7 5.2 1.2 2.2 2.3 3.8 3.9 3.8 1.5 0 2.6-1.4 2.6-3.3 0-3.1-1.7-5.7-3.6-5.7-1.9 0-3.1 2.1-4.5 4.7-1.3 2.4-2.5 4.3-4.1 4.3-1.6 0-2.8-1.2-2.8-3z" />
      </svg>
    ),
  },
  {
    id: "figma",
    label: "Figma",
    color: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M9.5 2h2.5v5H9.5a2.5 2.5 0 1 1 0-5zM12 2h2.5a2.5 2.5 0 1 1 0 5H12V2zM9.5 9.5H12v5H9.5a2.5 2.5 0 1 1 0-5zM14.5 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM9.5 17H12v2.5a2.5 2.5 0 1 1-2.5-2.5z" />
      </svg>
    ),
  },
  {
    id: "notion",
    label: "Notion",
    color: "linear-gradient(135deg, #3f3f46, #18181b)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 4.5l11-.9 3 2.2V20l-12.5.8L4 18.6V5.5l1-1zm2.2 2.9v10.2l1.6-.1V10.1l4.8 7.2 1.9-.1V6.8l-1.6.1v7.1l-4.7-6.9-2 .3z" />
      </svg>
    ),
  },
];

export const SYSTEMS_TOOLS: GlassIconsItem[] = [
  {
    id: "nextjs",
    label: "Next.js",
    color: "linear-gradient(135deg, #27272a, #09090b)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.2 6h1.5v7.9H8.8V8zm2.3 0l6.6 9.3c-.4.3-.9.5-1.4.7L10.3 9.7V8h.8zm3.7 0h1.5v4.9l-1.5-2.1V8z" />
      </svg>
    ),
  },
  {
    id: "typescript",
    label: "TypeScript",
    color: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h15A1.5 1.5 0 0 1 21 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-15zm3.3 7h2.1V18h1.9v-6.5h2.1V9.9H6.3v1.6zm9.9-1.8c-1.8 0-3 1-3 2.4 0 1.4.9 2.1 2.4 2.6 1 .3 1.3.6 1.3 1.1 0 .5-.5.9-1.3.9-.9 0-1.7-.4-2.3-.9l-.7 1.5c.7.6 1.8 1 3 1 1.9 0 3.2-1 3.2-2.6 0-1.3-.8-2-2.4-2.5-1-.3-1.3-.6-1.3-1.1 0-.4.4-.8 1.1-.8.7 0 1.4.3 1.9.7l.6-1.5c-.6-.4-1.5-.8-2.5-.8z" />
      </svg>
    ),
  },
  {
    id: "openai",
    label: "OpenAI",
    color: "linear-gradient(135deg, #10b981, #047857)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a4.5 4.5 0 0 1 4.2 3 4.5 4.5 0 0 1 2.8 7.5A4.5 4.5 0 0 1 15 21a4.5 4.5 0 0 1-7.2-1.5A4.5 4.5 0 0 1 5 12a4.5 4.5 0 0 1 4-7.5A4.5 4.5 0 0 1 12 3z" />
        <polygon points="12,8.5 15,10.2 15,13.8 12,15.5 9,13.8 9,10.2" />
      </svg>
    ),
  },
  {
    id: "supabase",
    label: "Supabase",
    color: "linear-gradient(135deg, #34d399, #059669)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.6 21.1c-.5.7-1.6.3-1.6-.5v-7.1h7.6c1.2 0 1.9 1.4 1.1 2.3l-7.1 5.3zM10.4 2.9c.5-.7 1.6-.3 1.6.5v7.1H4.4c-1.2 0-1.9-1.4-1.1-2.3l7.1-5.3z" />
      </svg>
    ),
  },
  {
    id: "zapier",
    label: "Automation",
    color: "linear-gradient(135deg, #fb923c, #ea580c)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
        <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
      </svg>
    ),
  },
];

export const CONVERSION_TOOLS: GlassIconsItem[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    color: "linear-gradient(135deg, #25d366, #128c7e)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20.5l1.7-5.3A8.4 8.4 0 1 1 21 11.5z" />
        <path d="M9.4 8.8c.2-.3.5-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.2.7l-.5.5c.5.9 1.3 1.7 2.2 2.2l.5-.5c.2-.2.5-.3.7-.2l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .5-.3.7-.5.4-1.2.6-2 .4-1.9-.5-4.3-2.9-4.8-4.8-.2-.8 0-1.5.4-2z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "booking",
    label: "Auto Booking",
    color: "linear-gradient(135deg, #006bff, #0046b8)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4.5" width="18" height="16" rx="3" />
        <line x1="3" y1="9.5" x2="21" y2="9.5" />
        <line x1="8" y1="2.5" x2="8" y2="6.5" />
        <line x1="16" y1="2.5" x2="16" y2="6.5" />
        <path d="M9.2 15l2 2 3.8-4" />
      </svg>
    ),
  },
  {
    id: "crm",
    label: "CRM Pipeline",
    color: "linear-gradient(135deg, #ff7a59, #e14d2a)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="17" cy="6.5" r="2.5" />
        <circle cx="7" cy="17.5" r="2.5" />
        <circle cx="17" cy="17.5" r="2.5" />
        <circle cx="7" cy="6.5" r="1.5" fill="currentColor" />
        <line x1="14.6" y1="7.5" x2="9.4" y2="16.5" />
        <line x1="17" y1="9" x2="17" y2="15" />
        <line x1="8.4" y1="7.2" x2="15" y2="15.7" />
      </svg>
    ),
  },
  {
    id: "google-ads",
    label: "Google Ads",
    color: "linear-gradient(135deg, #34a853, #15803d)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.6 3.7a2.1 2.1 0 0 0-2.9.8L4.3 15.6a2.1 2.1 0 1 0 3.6 2.1l6.4-11.1a2.1 2.1 0 0 0-.7-2.9z" />
        <path d="M19.7 15.6L13.3 4.5a2.1 2.1 0 0 0-3.6 2.1l6.4 11.1a2.1 2.1 0 1 0 3.6-2.1z" opacity="0.72" />
        <circle cx="6.1" cy="16.7" r="2.1" />
      </svg>
    ),
  },
  {
    id: "revenue",
    label: "Revenue",
    color: "linear-gradient(135deg, #635bff, #4338ca)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 16.5 9.5 11 13.5 14.5 20 7.5" />
        <polyline points="15 7.5 20 7.5 20 12.5" />
      </svg>
    ),
  },
];
