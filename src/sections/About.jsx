import { motion } from "motion/react";
import { profile } from "../data/profile";
import SectionHeading from "../components/SectionHeading";

const facts = [
  {
    label: "School",
    value: "Laguna State Polytechnic University, Sta. Cruz Campus",
  },
  { label: "Program", value: profile.school },
  { label: "Location", value: "Philippines" },
  { label: "Focus", value: "Full stack web and mobile" },
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-16 border-t border-border px-5 py-24"
    >
      <div className="mt-6 grid items-start gap-12 md:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionHeading
            label="About"
            title="Learning by building real systems."
            className="text-3xl font-semibold tracking-tight md:text-5xl"
          />
          <p className="mt-6 text-muted">
            I'm Patrick John, a 3rd year BSIT student passionate about
            technology and creativity. I keep improving through hands-on
            projects.
          </p>
          <p className="mt-4 text-muted">
            I build full stack projects with Laravel, Flutter, React, and
            Node.js, and I'm learning Docker and CI/CD by shipping them.
          </p>
          <p className="mt-4 text-muted">
            I enjoy taking an idea from an early sketch to a working product,
            then refining the details that make it clearer and easier to use.
            My goal is to keep growing as a developer while building practical
            tools that solve real problems.
          </p>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="divide-y divide-border rounded-2xl border border-border"
        >
          {facts.map((f) => (
            <div key={f.label} className="p-5">
              <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                {f.label}
              </dt>
              <dd className="mt-1">{f.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
