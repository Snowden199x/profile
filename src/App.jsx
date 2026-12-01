import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";

export default function App() {
  // Smooth scroll (disabled when user prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis();
    let id;
    const raf = (time) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Projects />
        {/* Temporary placeholders, replaced one section per branch */}
        {["about", "stack", "contact"].map((id) => (
          <section
            key={id}
            id={id}
            className="flex h-screen items-center justify-center border-t border-border font-mono text-muted"
          >
            {id}
          </section>
        ))}
      </main>
    </>
  );
}