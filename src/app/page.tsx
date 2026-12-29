import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";

export default function Home() {
  return (
    <main>
      <Hero />
      <div id="process">
        <Features />
      </div>

      <footer className="footer" id="contact">
        <p>&copy; 2026 Altiva. Beyond the event horizon.</p>
      </footer>
    </main>
  );
}
