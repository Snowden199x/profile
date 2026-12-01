import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { lenis } from "../lib/lenis";

const stops = [
  { id: "top", label: "Start" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export default function RouteProgress() {
  const [active, setActive] = useState("top");
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Use the visible element for sections rendered in mobile/desktop variants.
  useEffect(() => {
    const updateActive = () => {
      const midpoint = window.innerHeight * 0.5;
      let current = stops[0].id;
      for (const stop of stops) {
        const visible = [...document.querySelectorAll(`#${stop.id}`)].find((el) => el.getClientRects().length);
        if (visible && visible.getBoundingClientRect().top <= midpoint) current = stop.id;
      }
      setActive(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const goTo = (event, id) => {
    event.preventDefault();
    const targets = [...document.querySelectorAll(`#${id}`)];
    const target = targets.find((el) => el.getClientRects().length);
    if (!target) return;
    const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);
    setActive(id);
    document.documentElement.classList.add("is-navigating");
    window.setTimeout(() => {
      if (lenis) lenis.scrollTo(y, { immediate: true });
      else window.scrollTo({ top: y, behavior: "instant" });
      window.requestAnimationFrame(() => window.setTimeout(() => document.documentElement.classList.remove("is-navigating"), 30));
    }, 160);
  };

  return (
    <nav
      aria-label="Page progress"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 lg:block"
    >
      <div className="relative flex flex-col items-end gap-10">
        {/* Road track and the filled progress line */}
        <span className="absolute top-1.5 right-[5.5px] bottom-1.5 w-px bg-border" />
        <motion.span
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute top-1.5 right-[5.5px] bottom-1.5 w-px bg-accent"
        />

        {stops.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(event) => goTo(event, s.id)}
            className="group relative flex items-center gap-4"
          >
            <span
              className={`rounded-full bg-bg/80 px-2 py-0.5 font-mono text-base uppercase tracking-widest transition-all ${
                active === s.id
                  ? "text-accent opacity-100"
                  : "text-muted opacity-0 group-hover:opacity-100 2xl:opacity-100"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`relative z-10 h-3 w-3 rounded-full border-2 transition-colors ${
                active === s.id
                  ? "border-accent bg-accent"
                  : "border-muted bg-bg"
              }`}
            />
          </a>
        ))}
      </div>
    </nav>
  );
}
