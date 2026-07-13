import { Section } from "./Section";
import { BookOpen, Code2, Rocket, Target } from "lucide-react";

const stats = [
  { icon: BookOpen, label: "Years Learning", value: "2+" },
  { icon: Code2, label: "Technologies Exploring", value: "9" },
  { icon: Rocket, label: "Future Projects", value: "3+" },
  { icon: Target, label: "Career Goal", value: "SDE" },
];

const bullets = [
  "B.Tech Computer Science Engineering student passionate about software craftsmanship.",
  "Focused on Full Stack Development — from clean UI to reliable backend systems.",
  "Continuously learning modern technologies, patterns, and engineering best practices.",
  "Motivated to solve real-world problems with thoughtful, maintainable code.",
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Curious engineer in the making"
      description="A short intro to who I am, what I care about, and where I'm heading."
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-strong rounded-3xl p-8">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm <span className="text-foreground font-semibold">Saia Anjana Reddy</span>, a B.Tech
            CSE student learning to build software the right way. I care about details — clean
            architecture, thoughtful UI, and code that ages well.
          </p>
          <ul className="mt-6 grid gap-3">
            {bullets.map((b) => (
              <li key={b} className="flex gap-3 text-sm text-muted-foreground sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-primary" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="card-tilt glass rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary glow-primary text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <div className="font-display text-3xl font-bold text-gradient">{value}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
