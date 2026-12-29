import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";
import KolkataSection from "@/components/KolkataSection/KolkataSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <div id="process">
        <Features />
      </div>
      <KolkataSection />

      <footer className="footer" id="contact">
        <p>&copy; 2026 Altiva. Beyond the event horizon.</p>
      </footer>
    </main>
  );
}
