import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";
import KolkataSection from "@/components/KolkataSection/KolkataSection";
import TeamSection from "@/components/TeamSection/TeamSection";
import ServicesSection from "@/components/ServicesSection/ServicesSection";
import ContactSection from "@/components/ContactSection/ContactSection";
import FaqSection from "@/components/FaqSection/FaqSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <div id="process">
        <Features />
      </div>
      <KolkataSection />
      <TeamSection />
      <ServicesSection />
      <ContactSection />
      <FaqSection />

      <footer className="footer">
        <p>&copy; 2026 Altiva. Beyond the event horizon.</p>
      </footer>
    </main>
  );
}
