import { useState } from "react";
import { lenis } from "../lib/lenis";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(() => localStorage.getItem("portfolio-theme") === "light");

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next ? "light" : "dark");
  };

  const navigate = (event, href) => {
    const matches = [...document.querySelectorAll(href)];
    const target = matches.find((element) => element.getClientRects().length) || matches[0];
    if (!target) return;
    event.preventDefault();
    setOpen(false);
    const destination = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);
    document.documentElement.classList.add("is-navigating");
    window.setTimeout(() => {
      if (lenis) lenis.scrollTo(destination, { immediate: true });
      else window.scrollTo({ top: destination, behavior: "instant" });
      window.requestAnimationFrame(() => window.setTimeout(() => document.documentElement.classList.remove("is-navigating"), 30));
    }, 160);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-5">
        <a href="#top" onClick={(event) => navigate(event, "#top")} className="font-mono text-sm tracking-widest">
          <img src="/logo.png" alt="PJG" className="h-9 w-9 object-contain" />
        </a>

        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(event) => navigate(event, l.href)}
                className="text-sm text-muted transition-colors hover:text-text"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
        <button onClick={toggleTheme} aria-label="Toggle color theme" className="rounded-full border border-border px-2.5 py-2 text-sm text-muted hover:text-text sm:px-3">{light ? "☾" : "☼"}</button>
        <a
          href="#contact"
          onClick={(event) => navigate(event, "#contact")}
          className="hidden rounded-full border border-accent px-4 py-2 text-sm text-accent transition-colors hover:bg-accent hover:text-bg sm:inline-block"
        >
          Let's talk
        </a>
        </div>

        <button
          className="shrink-0 whitespace-nowrap rounded-full border border-border px-3 py-2 font-mono text-xs md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-4 border-t border-border px-5 py-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(event) => navigate(event, l.href)}
                className="text-muted hover:text-text"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
