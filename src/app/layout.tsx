import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree, Instrument_Serif, Luckiest_Guy, Bungee_Spice, DM_Sans } from "next/font/google";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { cn } from "@/lib/utils";
import PillNav from "@/components/PillNav/PillNav";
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
const NAV_LOGO_URL = "https://ik.imagekit.io/M0nger/ALTIVA%20Solutions%20Logo.png";

export const metadata: Metadata = {
  title: "Altiva",
  description: "Accelerating digital performance with strategy, automation, and AI.",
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
      <body className="min-h-full flex flex-col bg-black">
        <PillNav
          logo={NAV_LOGO_URL}
          logoAlt="Altiva Solutions Logo"
          items={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '#about' },
            { label: 'Services', href: '#services' },
            { label: 'Contact', href: '#contact' }
          ]}
          pillColor="#000000" // Black reveal on hover
          pillTextColor="#000000" // Black text by default on white navbar
          hoveredPillTextColor="#ffffff" // White text when pill is active/hovered
          baseColor="#000000"
        />
        <main className="grow">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  );
}
