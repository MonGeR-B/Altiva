import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree, Instrument_Serif, Luckiest_Guy, Bungee_Spice, DM_Sans } from "next/font/google";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";

const figtree = Figtree({ subsets: ['latin'], variable: '--font-sans' });

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif"
});

const luckiestGuy = Luckiest_Guy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-luckiest-guy"
});

const bungeeSpice = Bungee_Spice({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bungee-spice"
});

const dmSans = DM_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-dm-sans"
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const FAVICON_URL = "https://ik.imagekit.io/M0nger/Altiva/Logo%20Mark.png?tr=cm-extract,x-283,y-223,w-736,h-736:w-256,h-256";
const APPLE_ICON_URL = "https://ik.imagekit.io/M0nger/Altiva/Logo%20Mark.png?tr=cm-extract,x-283,y-223,w-736,h-736:w-180,h-180";

export const metadata: Metadata = {
  metadataBase: new URL("https://altiva.services"),

  title: {
    default: "Digital Marketing Agency in Kolkata | ALTIVA Solutions",
    template: "%s | ALTIVA Solutions",
  },

  description:
    "Looking for a digital marketing agency in Kolkata? ALTIVA delivers SEO, performance marketing, lead generation and AI automation to help businesses grow.",

  alternates: {
    canonical: "https://altiva.services/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    url: "https://altiva.services/",
    siteName: "ALTIVA Solutions",
    title: "ALTIVA Solutions | Digital Growth, SEO & AI Automation",
    description:
      "Smarter marketing. Better leads. Intelligent automation. Discover ALTIVA's digital growth systems.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ALTIVA Solutions - Digital Growth and AI Automation",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ALTIVA Solutions | Digital Growth",
    description:
      "SEO, performance marketing, lead generation and AI automation.",
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: [{ url: FAVICON_URL, type: "image/png", sizes: "256x256" }],
    shortcut: FAVICON_URL,
    apple: [{ url: APPLE_ICON_URL, sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", figtree.variable, instrumentSerif.variable, luckiestGuy.variable, bungeeSpice.variable, dmSans.variable)}
    >
      <body className="min-h-full flex flex-col bg-[#17191a]">
        <main className="grow">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  );
}
