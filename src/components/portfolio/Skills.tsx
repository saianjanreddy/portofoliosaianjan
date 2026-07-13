import { Section } from "./Section";

const known = [
  { name: "C", level: 80 },
  { name: "Java", level: 75 },
];

const learning = [
  { name: "HTML", level: 85 },
  { name: "CSS", level: 78 },
  { name: "JavaScript", level: 65 },
  { name: "React", level: 55 },
  { name: "Node.js", level: 45 },
  { name: "SQL", level: 60 },
  { name: "Git", level: 70 },
  { name: "GitHub", level: 72 },
];

function Ring({ value }: { value: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
      <defs>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.5 0.22 265)" />
          <stop offset="50%" stopColor="oklch(0.72 0.2 245)" />
          <stop offset="100%" stopColor="oklch(0.85 0.15 200)" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r={r} stroke="oklch(1 0 0 / 0.08)" strokeWidth="5" fill="none" />
      <circle
        cx="32"
        cy="32"
        r={r}
        stroke="url(#ring-grad)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1s ease", filter: "drop-shadow(0 0 6px oklch(0.72 0.2 245 / 0.6))" }}
      />
    </svg>
  );
}

function SkillCard({ name, level }: { name: string; level: number }) {
  return (
    <div className="card-tilt glass group flex items-center gap-4 rounded-2xl p-4">
      <div className="relative shrink-0">
        <Ring value={level} />
        <span className="absolute inset-0 grid place-items-center font-display text-xs font-bold text-foreground">
          {level}%
        </span>
      </div>
      <div className="min-w-0">
        <div className="font-display text-base font-semibold text-foreground">{name}</div>
        <div className="text-xs text-muted-foreground">Proficiency</div>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="What I know & what I'm learning"
      description="A snapshot of the languages and tools I work with today, and the ones I'm actively growing into."
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-electric to-transparent" />
            <span className="font-display text-sm uppercase tracking-[0.3em] text-electric">
              Known
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-electric to-transparent" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {known.map((s) => (
              <SkillCard key={s.name} {...s} />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-glow to-transparent" />
            <span className="font-display text-sm uppercase tracking-[0.3em] text-cyan-glow">
              Currently Learning
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-glow to-transparent" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {learning.map((s) => (
              <SkillCard key={s.name} {...s} />
            ))}
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-14 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4">
          {[...known, ...learning, ...known, ...learning].map((s, i) => (
            <span
              key={i}
              className="glass rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground"
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
