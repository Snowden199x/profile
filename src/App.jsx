import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import Lenis from "lenis";
import { setLenis } from "./lib/lenis";
import Marquee from "./components/Marquee";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import RouteProgress from "./components/RouteProgress";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Stack from "./sections/Stack";
import Contact from "./sections/Contact";

// Show the intro once per browser session, skip it for reduced motion
function shouldShowLoader() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return !sessionStorage.getItem("intro-seen");
  } catch {
    return true;
  }
}

export default function App() {
  const [loading, setLoading] = useState(shouldShowLoader);

  useEffect(() => {
    try {
      document.documentElement.dataset.theme = localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch { document.documentElement.dataset.theme = "dark"; }
  }, []);

  const finishLoading = useCallback(() => {
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      // Storage unavailable, the intro will just show again next visit
    }
    setLoading(false);
  }, []);

  // Lock page scroll while the loader is visible
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  // Smooth scroll (disabled when user prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis();
    setLenis(lenis);
    let id;
    const raf = (time) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onDone={finishLoading} />}
      </AnimatePresence>

      <Analytics />
      {/* Content mounts when the curtain starts lifting, so Hero animates in */}
      {!loading && (
        <>
          <Navbar />
          <RouteProgress />
          <main className="pt-16">
            <Hero />
            <Marquee />
            <About />
            <Projects />
            <Stack />
            <Contact />
          </main>
        </>
      )}
    </>
  );
}
