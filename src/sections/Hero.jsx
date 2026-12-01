import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { profile } from "../data/profile";
import Counter from "../components/Counter";
import photo from "../assets/profile.jpeg";

// Staggered fade-up animation helper
const fadeUp = (i) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
});

const stats = [
  { value: 4, suffix: "", label: "Projects built" },
  { value: 9, suffix: "+", label: "Technologies used" },
];

// Photo frame that tilts toward the cursor
function TiltPhoto() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 150, damping: 15 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), spring);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="overflow-hidden rounded-2xl border border-border"
    >
      <img
        src={photo}
        alt={profile.name}
        className="aspect-[4/5] w-full object-cover object-top grayscale transition duration-500 hover:grayscale-0"
      />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-16 pb-24 md:pt-24">
      <div className="grid items-start gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p
            {...fadeUp(0)}
            className="font-mono text-xs uppercase tracking-[0.3em] text-accent"
          >
            Aspiring Full Stack Developer
          </motion.p>

          <motion.h1
            {...fadeUp(1)}
            className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            Hi, I'm Patrick. I build full stack web and mobile apps.
          </motion.h1>

          <motion.p {...fadeUp(2)} className="mt-6 max-w-xl text-muted">
            {profile.school} student building real systems with Laravel,
            Flutter, React, and Docker.
          </motion.p>

          <motion.div {...fadeUp(3)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              View projects
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-text"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-text"
            >
              LinkedIn
            </a>
          </motion.div>

          <motion.dl
            {...fadeUp(4)}
            className="mt-14 grid max-w-md grid-cols-2 items-start gap-6 border-t border-border pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-3xl font-semibold">
                  <Counter to={s.value} suffix={s.suffix} />
                </dt>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div {...fadeUp(2)}>
          <TiltPhoto />
        </motion.div>
      </div>
    </section>
  );
}