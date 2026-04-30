import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />

      <footer className="footer">
        <p>&copy; 2026 RANKZYRO. Beyond the event horizon.</p>
      </footer>
    </main>
  );
}
