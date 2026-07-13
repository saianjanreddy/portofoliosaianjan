import { Section } from "./Section";
import { GraduationCap, School, BookMarked } from "lucide-react";

const timeline = [
  {
    icon: GraduationCap,
    title: "Bachelor of Technology (B.Tech)",
    subtitle: "Computer Science Engineering",
    period: "Current Student",
    body: "Deep-diving into data structures, algorithms, systems, and modern web engineering while building side projects.",
  },
  {
    icon: School,
    title: "Higher Secondary",
    subtitle: "Science stream",
    period: "Completed",
    body: "Foundation in mathematics and computing that sparked a lasting curiosity for programming.",
  },
  {
    icon: BookMarked,
    title: "Continuous Learning",
    subtitle: "Self-taught tracks",
    period: "Ongoing",
    body: "Courses, docs, and hands-on projects across frontend, backend, and developer tooling.",
  },
];

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="A learning journey in motion"
      description="Formal studies paired with continuous self-driven exploration."
    >
      <div className="relative pl-6 sm:pl-10">
        <span
          aria-hidden
          className="absolute left-1.5 top-2 bottom-2 w-px bg-gradient-to-b from-electric via-cyan-glow to-soft-purple sm:left-3.5"
          style={{ boxShadow: "0 0 20px oklch(0.72 0.2 245 / 0.4)" }}
        />
        <ul className="grid gap-6">
          {timeline.map(({ icon: Icon, title, subtitle, period, body }, i) => (
            <li key={title} className="relative">
              <span
                aria-hidden
                className="absolute -left-6 top-6 grid h-6 w-6 place-items-center rounded-full bg-gradient-primary glow-primary sm:-left-10 sm:h-8 sm:w-8"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <Icon className="h-3 w-3 text-primary-foreground sm:h-4 sm:w-4" />
              </span>
              <div className="card-tilt glass rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                    {title}
                  </h3>
                  <span className="rounded-full glass px-3 py-1 text-[11px] uppercase tracking-widest text-cyan-glow">
                    {period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-electric">{subtitle}</p>
                <p className="mt-3 text-sm text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
