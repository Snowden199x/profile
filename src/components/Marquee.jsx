const words = [
  "React",
  "Laravel",
  "Flutter",
  "Node.js",
  "Docker",
  "PostgreSQL",
  "Tailwind",
  "Flask",
];

export default function Marquee() {
  const row = words.map((w) => (
    <span key={w} className="flex items-center gap-8 px-4">
      <span>{w}</span>
      <span className="text-accent">✦</span>
    </span>
  ));

  // The row is rendered twice so the loop restarts seamlessly
  return (
    <div className="overflow-hidden border-y border-border py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee whitespace-nowrap text-4xl font-semibold uppercase tracking-tight hover:[animation-play-state:paused] motion-reduce:animate-none md:text-6xl">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}