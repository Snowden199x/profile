import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "../data/profile";
import { lenis } from "../lib/lenis";
import Counter from "../components/Counter";
import photo from "../assets/images/profile.jpeg";
import wacky from "../assets/images/wacky.jpg";

const stats = [
  { value: 4, suffix: "", label: "Projects built" },
  { value: 20, suffix: "+", label: "Technologies used" },
];

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const ref = useRef(null);
  const photoRef = useRef(null);
  const [showWacky, setShowWacky] = useState(false);
  const [photoTilt, setPhotoTilt] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: title and info drift down at different speeds while scrolling
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const infoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const movePhotoWithPointer = (event) => {
    const bounds = photoRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const pointerX = (event.clientX - bounds.left) / bounds.width;
    const pointerY = (event.clientY - bounds.top) / bounds.height;
    // Positive rotateY sinks the edge under the pointer horizontally; rotateX
    // has the opposite sign convention vertically, so invert its pointer map.
    setPhotoTilt({ x: (pointerX - 0.5) * 22, y: (0.5 - pointerY) * 22 });
  };

  const goToProjects = (event) => {
    event.preventDefault();
    const sections = [...document.querySelectorAll("#projects")];
    const target = sections.find((section) => section.getClientRects().length);
    if (!target) return;
    const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      id="top"
      ref={ref}
      className="mx-auto max-w-6xl px-5 pt-10 pb-20 md:pt-16"
    >
      <div className="flex items-center justify-between font-mono text-sm uppercase tracking-[0.3em]">
        <span className="text-accent">Aspiring Full Stack Developer</span>
        <span className="text-muted">Philippines</span>
      </div>

      <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
        <motion.h1
          style={{ y: titleY, opacity: fade }}
          className="text-[clamp(4.5rem,13vw,12rem)] leading-[0.82] font-semibold tracking-tighter uppercase"
        >
          <span className="block overflow-hidden pb-[0.08em]"><motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease }}>Patrick</motion.span></span>
          <span className="block overflow-hidden pb-[0.08em]"><motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}>Goco</motion.span></span>
        </motion.h1>
        <motion.button
          type="button"
          aria-label={showWacky ? "Show portrait" : "Show surprise photo"}
          initial={{ opacity: 0, x: 60, rotate: 4, scale: 0.88 }}
          animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
          onMouseEnter={() => setShowWacky(true)}
          onMouseLeave={() => { setShowWacky(false); setPhotoTilt({ x: 0, y: 0 }); }}
          onPointerMove={movePhotoWithPointer}
          onPointerDown={(event) => { movePhotoWithPointer(event); setShowWacky(true); }}
          onPointerUp={(event) => { if (event.pointerType !== "mouse") setShowWacky(false); }}
          onClick={(event) => { if (event.pointerType === "mouse") setShowWacky((shown) => !shown); }}
          className="group relative mx-auto block w-full max-w-[25rem] cursor-pointer md:mx-0 md:-translate-x-10 md:justify-self-end lg:-translate-x-20"
        >
          <motion.span
            animate={{ y: [0, -8, 0], rotate: [0, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="portrait-portal relative z-0 block aspect-square"
          >
            <span
              ref={photoRef}
              style={{ transform: `perspective(700px) rotateX(${photoTilt.y}deg) rotateY(${photoTilt.x}deg) scale(${photoTilt.x || photoTilt.y ? 1.045 : 1})`, transformStyle: "preserve-3d" }}
              className="absolute inset-0 block overflow-hidden rounded-[2rem] border border-border shadow-2xl transition-transform duration-150 ease-out group-hover:shadow-accent/20"
            >
              <img src={photo} alt="Patrick Goco portrait" className="absolute inset-0 h-full w-full object-cover object-top grayscale transition duration-700" />
              <img src={wacky} alt="" aria-hidden="true" className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${showWacky ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
            </span>
          </motion.span>
          <span className="absolute bottom-4 right-4 rounded-full border border-border bg-bg/80 px-4 py-2 font-mono text-xs uppercase tracking-widest text-text backdrop-blur">{showWacky ? "Surprise!" : "Hover me"}</span>
        </motion.button>
      </div>

      <motion.div
        style={{ y: infoY }}
        className="mt-12 grid items-start gap-10 md:grid-cols-[1.2fr_1fr]"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="max-w-xl text-lg text-muted md:text-xl"
          >
            {profile.school} student building real systems with Laravel,
            Flutter, React, and Docker.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              onClick={goToProjects}
              className="rounded-full bg-accent px-7 py-3.5 font-medium text-bg transition-opacity hover:opacity-90"
            >
              View projects
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-7 py-3.5 transition-colors hover:border-text"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-7 py-3.5 transition-colors hover:border-text"
            >
              LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="grid grid-cols-2 items-start gap-6 border-t border-border pt-6"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-5xl font-semibold">
                <Counter to={s.value} suffix={s.suffix} />
              </dt>
              <dd className="mt-2 text-base text-muted">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
