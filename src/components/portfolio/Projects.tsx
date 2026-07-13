import { Section } from "./Section";
import { Github, ExternalLink, Sparkles } from "lucide-react";

const projects = [
  {
    title: "Student Management System",
    description:
      "A CRUD platform to manage students, courses, and attendance with role-based access and clean dashboards.",
    stack: ["React", "Node.js", "SQL"],
    accent: "from-electric via-cyan-glow to-electric",
  },
  {
    title: "Personal Finance Tracker",
    description:
      "Track expenses, budgets, and savings goals with beautiful charts and monthly insights.",
    stack: ["React", "Node.js", "SQL"],
    accent: "from-soft-purple via-electric to-cyan-glow",
  },
  {
    title: "Task Management Application",
    description:
      "Kanban-style task manager with drag & drop, filters, and real-time updates for focused work.",
    stack: ["React", "JavaScript", "Node.js"],
    accent: "from-cyan-glow via-soft-purple to-electric",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Ideas in the pipeline"
      description="First projects on the way. Each one is a chance to practice engineering habits end-to-end."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="card-tilt glass group relative overflow-hidden rounded-3xl p-6"
          >
            {/* accent glow */}
            <div
              aria-hidden
              className={`absolute -inset-px rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40 bg-gradient-to-br ${p.accent}`}
            />
            <div className="relative flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 text-[11px] uppercase tracking-widest text-cyan-glow">
                  <Sparkles className="h-3 w-3" /> Coming soon
                </span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-glow shadow-[0_0_12px_currentColor]" />
              </div>

              <div
                className={`aspect-video rounded-2xl bg-gradient-to-br ${p.accent} opacity-70 relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(1_0_0/0.25),transparent_60%)]" />
                <div className="absolute inset-6 rounded-xl glass-strong grid place-items-center font-display text-lg font-bold text-foreground">
                  {p.title.split(" ")[0]}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  disabled
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-muted-foreground/60 cursor-not-allowed"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </button>
                <button
                  disabled
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-muted-foreground/60 cursor-not-allowed"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
