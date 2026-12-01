import { useState } from "react";
import { motion } from "motion/react";
import { profile } from "../data/profile";
import SectionHeading from "../components/SectionHeading";

const links = [
    { label: "GitHub", value: "@Snowden199x", href: profile.github },
    { label: "LinkedIn", value: "Patrick John Goco", href: profile.linkedin },
    {
        label: "Email",
        value: profile.email,
        // Opens a new Gmail compose window with the recipient and subject filled in
        href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=Hello%20Patrick`,
    },
];

export default function Contact() {
    const [copied, setCopied] = useState(false);

    // Copy email to clipboard and reset the label after 2 seconds
    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section
            id="contact"
            className="mx-auto max-w-6xl scroll-mt-16 border-t border-border px-5 pt-24 pb-10"
        >
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <SectionHeading
                    label="Contact"
                    title="Let's build something together."
                    className="max-w-4xl text-4xl font-semibold tracking-tight md:text-7xl"
                />

                <ul className="mt-12 border-t border-border">
                    {links.map((l) => (
                        <li key={l.label} className="border-b border-border">
                            <a
                                href={l.href}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-accent"
                            >
                                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                                    {l.label}
                                </span>
                                <span className="flex items-center gap-3 text-lg md:text-2xl">
                                    <span className="break-all text-right">{l.value}</span>
                                    <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                                        ↗
                                    </span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>

                <button
                    onClick={copyEmail}
                    className="mt-8 rounded-full border border-border px-5 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                    {copied ? "Copied!" : "Copy email"}
                </button>
            </motion.div>

            <footer className="mt-24 flex flex-col items-center justify-center gap-3 border-t border-border pt-8 text-center font-mono text-xs uppercase tracking-widest text-muted sm:flex-row sm:gap-6">
                <span>© {new Date().getFullYear()} Patrick Goco</span>
                <span>Designed &amp; built with care</span>
                <a href="#top" className="transition-colors hover:text-accent">Back to top ↑</a>
            </footer>
        </section>
    );
}
