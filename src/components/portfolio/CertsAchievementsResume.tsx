import { Section } from "./Section";
import { Award, Trophy, FileBadge, Download } from "lucide-react";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Building the credential shelf"
      description="Certifications I earn along the journey will show up here."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="card-tilt glass relative flex min-h-52 flex-col items-center justify-center gap-3 rounded-3xl p-8 text-center"
          >
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary glow-primary text-primary-foreground animate-pulse-glow">
              <FileBadge className="h-6 w-6" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground">
              Reserved for a future certificate
            </h3>
            <p className="text-xs text-muted-foreground">
              Future certifications will be added here.
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="The story is just beginning"
      description="A space reserved for milestones, wins, and recognitions as they arrive."
    >
      <div className="glass-strong relative overflow-hidden rounded-3xl p-12 text-center">
        <div aria-hidden className="absolute inset-0 bg-aurora opacity-40" />
        <div className="relative mx-auto flex max-w-xl flex-col items-center gap-5">
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-primary blur-2xl opacity-40" />
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-primary text-primary-foreground animate-float">
              <Trophy className="h-9 w-9" />
            </div>
          </div>
          <h3 className="font-display text-2xl font-bold text-gradient">
            Achievements will land here soon
          </h3>
          <p className="text-sm text-muted-foreground">
            Achievements will be added as I continue my professional journey.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {["Hackathons", "Open source", "Internships", "Talks"].map((t) => (
              <span
                key={t}
                className="rounded-full glass px-3 py-1 text-[11px] uppercase tracking-widest text-muted-foreground"
              >
                <Award className="mr-1 inline h-3 w-3" /> {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title="Grab a copy of my resume"
      description="A concise overview of my education, skills, and interests — ready to download."
    >
      <div className="glass-strong relative overflow-hidden rounded-3xl p-10 md:p-14">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-primary opacity-30 blur-3xl" />
        <div aria-hidden className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-soft-purple opacity-20 blur-3xl" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              A one-page snapshot of who I am
            </h3>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              Education, skills, and the projects I'm building — everything in one clean PDF.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["B.Tech CSE", "Full Stack", "Clean Code", "Team Player"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-primary opacity-40 blur-2xl animate-pulse-glow" />
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="btn-premium relative flex flex-col items-center gap-3 rounded-3xl bg-gradient-primary px-10 py-8 text-primary-foreground"
            >
              <Download className="h-8 w-8" />
              <span className="font-display text-lg font-bold">Download Resume</span>
              <span className="text-[11px] uppercase tracking-widest opacity-80">PDF · 120 KB</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
