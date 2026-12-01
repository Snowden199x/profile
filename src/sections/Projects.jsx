import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { projects } from "../data/projects";
import { lenis } from "../lib/lenis";
import SectionHeading from "../components/SectionHeading";

// Load all screenshots from src/assets/projects at build time
const images = import.meta.glob("../assets/images/projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

// Find an image by project slug, any extension
const getImage = (slug) =>
  Object.entries(images).find(([path]) => path.includes(`/${slug}.`))?.[1];

// Aligns the track start with the page container's left edge
const TRACK_PAD_LEFT = "max(1.25rem, calc((100vw - 100rem) / 2 + 1.25rem))";

const headingClass = "text-3xl font-semibold tracking-tight md:text-5xl";

function ProjectCard({ project, index, className = "" }) {
  const image = getImage(project.slug);
  const mainLink = project.links[0].href;

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-border transition-colors hover:border-text ${className}`}
    >
      <a
        href={mainLink}
        target="_blank"
        rel="noreferrer"
        className="block overflow-hidden border-b border-border"
      >
        {image ? (
          <img
            src={image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ objectPosition: project.imagePosition ?? "top" }}
          />
        ) : (
          <div className="flex aspect-[16/10] items-center justify-center font-mono text-sm text-muted">
            Screenshot coming soon
          </div>
        )}
      </a>

      <div className="p-6">
        <p className="font-mono text-sm text-muted">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-2xl font-semibold">
          <a href={mainLink} target="_blank" rel="noreferrer">
            {project.title}
          </a>
        </h3>
        <p className="mt-3 text-base text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border px-3 py-1 font-mono text-sm text-muted"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-5 border-t border-border pt-4">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="text-base text-accent hover:underline"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

// Scroll down and the cards travel sideways, buttons jump to each project
function ProjectsHorizontal() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [shift, setShift] = useState(0);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -shift]);

  // Measure how far the track must travel
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setShift(Math.max(trackRef.current.scrollWidth - window.innerWidth, 0));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Track which card is closest to the left edge
  useMotionValueEvent(x, "change", (latest) => {
    const kids = trackRef.current?.children;
    if (!kids?.length) return;
    const origin = kids[0].offsetLeft;
    let best = 0;
    let bestDist = Infinity;
    Array.from(kids).forEach((kid, i) => {
      const dist = Math.abs(kid.offsetLeft - origin + latest);
      if (dist < bestDist) {
        best = i;
        bestDist = dist;
      }
    });
    setActive(best);
  });

  // Scroll the page to the position where card i is aligned
  const goTo = (i) => {
    const section = sectionRef.current;
    const kids = trackRef.current?.children;
    if (!section || !kids?.[i] || !shift) return;
    setActive(i);
    const target = Math.min(kids[i].offsetLeft - kids[0].offsetLeft, shift);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const y =
      sectionTop + (target / shift) * (section.offsetHeight - window.innerHeight);
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative"
      style={{ height: `${projects.length * 78}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-4 overflow-hidden pt-16 pb-5">
        <div className="mx-auto w-full max-w-6xl px-5">
          <SectionHeading
            label="Projects"
            title="Things I've built."
            className={headingClass}
          />
        </div>

        <motion.div
          ref={trackRef}
          style={{ x, paddingLeft: TRACK_PAD_LEFT, paddingRight: "1.25rem" }}
          className="flex w-max items-start gap-6"
        >
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              className="w-[82vw] shrink-0 md:w-[44vw] lg:w-[34vw]"
            />
          ))}
        </motion.div>

        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="h-px w-full bg-border">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
              className="h-px bg-accent"
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {projects.map((p, i) => (
                <button
                  key={p.slug}
                  onClick={() => goTo(i)}
                  aria-current={active === i}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    active === i
                      ? "border-accent bg-accent/10 text-accent ring-1 ring-accent/30"
                      : "border-border text-muted hover:text-text"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {p.title}
                </button>
              ))}
            </div>
            <p className="font-mono text-sm text-muted">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Fallback for visitors who prefer reduced motion: a normal grid
function ProjectsStatic() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-16 px-5 py-16 md:py-24"
    >
      <SectionHeading
        label="Projects"
        title="Things I've built."
        className={headingClass}
      />
      <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-4 [scrollbar-width:none] md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} className="w-[86vw] shrink-0 snap-start md:w-auto md:shrink" />
        ))}
      </div>
    </section>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? <ProjectsStatic /> : <><div className="md:hidden"><ProjectsStatic /></div><div className="hidden md:block"><ProjectsHorizontal /></div></>;
}
