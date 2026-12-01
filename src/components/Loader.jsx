import { useEffect, useState } from "react";
import { motion } from "motion/react";

const facts = [
  "Vendo connects buyers, sellers, couriers, and admins in one platform.",
  "PockiTrack replaces paper petty cash for student organizations.",
  "This site is built, tested, and deployed with GitHub Actions and Docker.",
];

export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const [fact] = useState(
    () => facts[Math.floor(Math.random() * facts.length)],
  );

  // Count from 0 to 100, then tell the parent to remove the loader
  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let frame;
    let timeout;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(progress * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        timeout = setTimeout(onDone, 400);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-6 md:p-10"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.3em] text-muted">
        <span>
          PJG<span className="text-accent">.</span>
        </span>
        <span>Portfolio {new Date().getFullYear()}</span>
      </div>

      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          Loading the journey
        </p>
        <p className="mt-4 text-[28vw] leading-none font-semibold tracking-tighter tabular-nums md:text-[18vw]">
          {count}
          <span className="text-[8vw] text-muted md:text-[4vw]">%</span>
        </p>
        <div className="mt-6 h-px w-full bg-border">
          <div className="h-px bg-accent" style={{ width: `${count}%` }} />
        </div>
      </div>

      <div className="max-w-md">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
          Did you know
        </p>
        <p className="mt-2 text-sm text-muted">{fact}</p>
      </div>
    </motion.div>
  );
}