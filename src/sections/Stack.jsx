import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { stack } from "../data/stack";
import SectionHeading from "../components/SectionHeading";

const iconNames = {
  "React": "react/react-original", "JavaScript": "javascript/javascript-original", "TypeScript": "typescript/typescript-original",
  "HTML5 / CSS3": "html5/html5-original", "Tailwind CSS": "tailwindcss/tailwindcss-original", "Vite": "vitejs/vitejs-original",
  "Node.js": "nodejs/nodejs-original", "Express.js": "express/express-original", "Laravel": "laravel/laravel-original", "PHP": "php/php-original", "Python": "python/python-original", "Flask": "flask/flask-original",
  "Flutter": "flutter/flutter-original", "Dart": "dart/dart-original", "React Native": "react/react-original",
  "PostgreSQL": "postgresql/postgresql-original", "MySQL": "mysql/mysql-original", "MariaDB": "mariadb/mariadb-original", "SQLite": "sqlite/sqlite-original", "Supabase": "supabase/supabase-original",
  "Docker": "docker/docker-original", "GitHub Actions": "githubactions/githubactions-original", "Azure": "azure/azure-original", "Cloudflare": "cloudflare/cloudflare-original", "Vercel": "vercel/vercel-original", "Linux": "linux/linux-original",
  "Git & GitHub": "github/github-original", "VS Code": "vscode/vscode-original", "DBeaver": "dbeaver/dbeaver-original", "Postman": "postman/postman-original", "Figma": "figma/figma-original", "Notion": "notion/notion-original",
};

const toolDescriptions = {
  React: "A JavaScript library for building interactive user interfaces from reusable components.",
  JavaScript: "A programming language that adds behavior and interactivity to websites and applications.",
  TypeScript: "JavaScript with static types that helps catch mistakes and makes larger codebases easier to maintain.",
  "HTML5 / CSS3": "HTML structures page content, while CSS controls its layout, colors, and visual presentation.",
  "Tailwind CSS": "A utility-first CSS framework for styling interfaces directly with reusable utility classes.",
  Vite: "A frontend development and build tool that serves code quickly during development and bundles it for release.",
  "Node.js": "A JavaScript runtime for running server-side code and building command-line tools.",
  "Express.js": "A lightweight Node.js framework for creating web servers and HTTP APIs.",
  Laravel: "A PHP framework for building web applications, APIs, authentication, and database-backed features.",
  PHP: "A server-side programming language commonly used to build dynamic websites and web applications.",
  Python: "A general-purpose programming language used for web development, automation, data work, and more.",
  Flask: "A small Python web framework for building web applications and APIs.",
  Flutter: "A UI toolkit for building apps for mobile, web, and desktop from one Dart codebase.",
  Dart: "The programming language used to build Flutter applications.",
  "React Native": "A framework for building native mobile apps with React and JavaScript.",
  PostgreSQL: "An open-source relational database for storing and querying structured application data.",
  MySQL: "A relational database used to store, organize, and query application data with SQL.",
  MariaDB: "An open-source relational database compatible with many MySQL tools and workflows.",
  SQLite: "A lightweight relational database stored in a local file, often used in apps and development.",
  Supabase: "A backend platform providing PostgreSQL databases, authentication, storage, and APIs.",
  Docker: "A container platform that packages applications and their dependencies so they run consistently.",
  "GitHub Actions": "A CI/CD automation service for running builds, checks, and deployment workflows from GitHub.",
  Azure: "Microsoft's cloud platform for hosting applications, virtual machines, databases, and other services.",
  Cloudflare: "A network platform offering DNS, traffic security, content delivery, and tunneling services.",
  Vercel: "A cloud platform for deploying websites and frontend applications.",
  Linux: "An open-source operating system used on servers, development machines, and embedded devices.",
  "Git & GitHub": "Git tracks changes in source code; GitHub hosts Git repositories and supports team collaboration.",
  "VS Code": "A code editor with extensions, debugging, and integrated tools for software development.",
  DBeaver: "A database client for browsing database structures and running SQL queries.",
  Postman: "A tool for sending HTTP requests and inspecting responses while developing and testing APIs.",
  Figma: "A collaborative design tool for creating interface layouts, prototypes, and design systems.",
  Notion: "A workspace for organizing notes, documents, tasks, and project information.",
};

function ToolIcon({ name }) {
  const icon = iconNames[name];
  return icon ? (
    <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`} alt="" aria-hidden="true" loading="lazy" className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110" />
  ) : (
    <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 font-mono text-sm font-semibold text-accent">{name.slice(0, 2).toUpperCase()}</span>
  );
}

export default function Stack() {
  const [active, setActive] = useState(stack[0].id);
  const [selectedTool, setSelectedTool] = useState(null);
  const current = stack.find((s) => s.id === active);

  useEffect(() => {
    if (!selectedTool) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setSelectedTool(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedTool]);

  return (
    <section id="stack" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-24">
      <SectionHeading
        label="Stack"
        title="Tools I work with."
        className="text-3xl font-semibold tracking-tight md:text-5xl"
      />

      {/* Category tabs with a sliding underline */}
      <div
        role="tablist"
        className="mt-10 flex flex-wrap gap-1 border-b border-border"
      >
        {stack.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={active === s.id}
            onClick={() => setActive(s.id)}
            className={`relative px-4 py-3 text-sm transition-colors ${active === s.id ? "text-text" : "text-muted hover:text-text"
              }`}
          >
            {s.label}
            <span className="ml-2 font-mono text-xs text-muted">
              {s.items.length}
            </span>
            {active === s.id && (
              <motion.span
                layoutId="stack-underline"
                className="absolute inset-x-0 -bottom-px h-px bg-accent"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={active}
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {current.items.map((item) => (
            <li
              key={item.name}
              className="list-none"
            >
              <button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); setSelectedTool(item); }} className="group flex w-full items-center gap-4 rounded-xl border border-border bg-transparent p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent">
                <ToolIcon name={item.name} />
                <span>
                  <span className="block font-medium">{item.name}</span>
                  {item.note && <span className="mt-1 block text-sm text-muted">{item.note}</span>}
                  <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-accent">Learn more ↗</span>
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>

      {createPortal(
      <AnimatePresence>
        {selectedTool && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-5 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { event.stopPropagation(); if (event.target === event.currentTarget) setSelectedTool(null); }}>
            <motion.div role="dialog" aria-modal="true" aria-labelledby="tool-modal-title" initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.97 }} transition={{ duration: 0.2 }} className="w-full max-w-md rounded-2xl border border-border bg-bg p-6 shadow-2xl md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4"><ToolIcon name={selectedTool.name} /><div><p className="font-mono text-xs uppercase tracking-widest text-muted">{current.label}</p><h3 id="tool-modal-title" className="mt-1 text-2xl font-semibold">{selectedTool.name}</h3></div></div>
                <button type="button" onClick={() => setSelectedTool(null)} aria-label="Close dialog" className="rounded-full border border-border px-3 py-1 text-muted hover:text-text">×</button>
              </div>
              <p className="mt-6 leading-relaxed text-muted">{toolDescriptions[selectedTool.name] || `${selectedTool.name} is a tool used in ${current.label.toLowerCase()} development.`}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      , document.body)}
    </section>
  );
}
