import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { stack } from "../data/stack";

export default function Stack() {
  const [active, setActive] = useState(stack[0].id);
  const current = stack.find((s) => s.id === active);

  return (
    <section id="stack" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-24">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        Stack
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
        Tools I work with.
      </h2>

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
            className={`relative px-4 py-3 text-sm transition-colors ${
              active === s.id ? "text-text" : "text-muted hover:text-text"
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
              className="rounded-xl border border-border p-5 transition-colors hover:border-accent"
            >
              <p className="font-medium">{item.name}</p>
              {item.note && (
                <p className="mt-1 text-sm text-muted">{item.note}</p>
              )}
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </section>
  );
}