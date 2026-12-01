import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

// Section label + heading where each word slides up from a mask
export default function SectionHeading({ label, title, className = "" }) {
  const words = title.split(" ");
  const headingRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const checkPosition = () => {
      const bounds = headingRef.current?.getBoundingClientRect();
      if (bounds && bounds.top < window.innerHeight * 0.9) setRevealed(true);
    };
    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition);
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, []);

  return (
    <div ref={headingRef}>
      <motion.p
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        className="font-mono text-sm uppercase tracking-[0.3em] text-accent"
      >
        {label}
      </motion.p>

      <h2 aria-label={title} className={`mt-4 flex flex-wrap gap-x-[0.25em] ${className}`}>
        {words.map((word, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.1em]"
          >
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={revealed ? { y: 0 } : { y: "110%" }}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  );
}
