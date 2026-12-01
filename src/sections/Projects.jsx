import { motion } from "motion/react";
import { projects } from "../data/projects";

// Load all screenshots from src/assets/projects at build time
const images = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

// Find an image by project slug, any extension
const getImage = (slug) =>
  Object.entries(images).find(([path]) => path.includes(`/${slug}.`))?.[1];

function ProjectCard({ project, index }) {
  const image = getImage(project.slug);
  const mainLink = project.links[0].href;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: "easeOut" }}
      className="group overflow-hidden rounded-2xl border border-border transition-colors hover:border-text"
    >
      {/* Clicking the image opens the first repo link */}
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
        <p className="font-mono text-xs text-muted">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-xl font-semibold">
          <a href={mainLink} target="_blank" rel="noreferrer">
            {project.title}
          </a>
        </h3>
        <p className="mt-3 text-sm text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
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
              className="text-sm text-accent hover:underline"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-16 px-5 py-24"
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        Projects
      </p>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
        Things I've built.
      </h2>

      <div className="mt-12 grid items-start gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}