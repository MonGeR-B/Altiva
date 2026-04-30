import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree, Instrument_Serif, Luckiest_Guy, Bungee_Spice, DM_Sans } from "next/font/google";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { cn } from "@/lib/utils";
import PillNav from "@/components/PillNav/PillNav";
import CircularText from "@/components/CircularText/CircularText";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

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

export const metadata: Metadata = {
  title: "Rankzyro | Data-Driven Marketing",
  description: "Accelerating digital performance with strategy, automation, and AI.",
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
          logo="/logo.png"
          logoAlt="RankZyro Logo"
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
      </body>
    </html>
  );
}
