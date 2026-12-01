import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "../data/profile";
import Counter from "../components/Counter";
import photo from "../assets/profile.jpeg";

const stats = [
  { value: 4, suffix: "", label: "Projects built" },
  { value: 20, suffix: "+", label: "Technologies used" },
];

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: title and info drift down at different speeds while scrolling
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const infoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="mx-auto max-w-6xl px-5 pt-10 pb-20 md:pt-16"
    >
      <div className="flex items-center justify-between font-mono text-sm uppercase tracking-[0.3em]">
        <span className="text-accent">Full Stack Developer</span>
        <span className="text-muted">Philippines</span>
      </div>

      <motion.h1
        style={{ y: titleY, opacity: fade }}
        className="mt-8 text-[clamp(4rem,17vw,17rem)] leading-[0.85] font-semibold tracking-tighter uppercase"
      >
        <span className="block overflow-hidden pb-[0.05em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            Patrick
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.05em]">
          <motion.span
            className="flex items-center gap-[0.15em]"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
          >
            {/* Photo sits inside the headline as a pill */}
            <span className="inline-block h-[0.72em] w-[1.3em] overflow-hidden rounded-full border border-border">
              <img
                src={photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top grayscale transition duration-500 hover:grayscale-0"
              />
            </span>
            Goco
          </motion.span>
        </span>
      </motion.h1>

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