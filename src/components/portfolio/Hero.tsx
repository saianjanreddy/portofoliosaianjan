import { useEffect, useState } from "react";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import heroOrb from "@/assets/hero-orb.jpg";

const roles = [
  "Full Stack Developer",
  "Software Engineer",
  "Problem Solver",
  "Lifelong Learner",
  "Tech Enthusiast",
];

function useTypewriter(words: string[], typing = 80, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i];
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setI((i + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      },
      deleting ? typing / 2 : typing,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, typing, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-28 pb-16">
      {/* Aurora & particles */}
      <div aria-hidden className="absolute inset-0 bg-aurora animate-gradient" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {Array.from({ length: 26 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-cyan-glow"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              opacity: 0.6,
              animation: `particle-drift ${8 + (i % 6)}s ${i * 0.3}s ease-in-out infinite`,
              boxShadow: "0 0 8px oklch(0.85 0.15 200 / 0.8)",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-cyan-glow" />
            Available for internships & collaborations
          </span>

          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl">
            <span className="block text-foreground/90">Hi, I'm</span>
            <span className="block text-gradient animate-gradient">C. Saia Anjana Reddy</span>
          </h1>

          <p className="text-lg text-muted-foreground sm:text-xl">
            Aspiring Full Stack Developer &amp; Software Engineer
          </p>

          <div className="flex h-8 items-center gap-2 font-display text-lg text-electric sm:text-2xl">
            <span className="text-muted-foreground">I'm a</span>
            <span className="text-gradient">{typed}</span>
            <span className="animate-blink text-cyan-glow">|</span>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Building innovative software solutions through clean code, creativity, and continuous
            learning.
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn-premium inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              View Portfolio <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="btn-premium inline-flex items-center gap-2 rounded-xl glass-strong px-5 py-3 text-sm font-semibold text-foreground"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
            <a
              href="#resume"
              className="btn-premium inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-foreground hover:border-electric/50"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </div>
        </div>

        {/* Orb visual */}
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-30 blur-3xl animate-pulse-glow" />
          <div className="relative h-full w-full animate-float">
            <div className="absolute inset-0 rounded-3xl glass-strong overflow-hidden">
              <img
                src={heroOrb}
                alt="Futuristic holographic orb representing software craft"
                width={1536}
                height={1536}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            {/* Floating chips */}
            <div className="absolute -left-6 top-10 rounded-2xl glass px-3 py-2 text-xs font-semibold text-cyan-glow animate-float-slow">
              &lt;/&gt; clean code
            </div>
            <div
              className="absolute -right-4 bottom-16 rounded-2xl glass px-3 py-2 text-xs font-semibold text-electric animate-float-slow"
              style={{ animationDelay: "2s" }}
            >
              ✦ curious mind
            </div>
            <div
              className="absolute right-8 -top-2 rounded-2xl glass px-3 py-2 text-xs font-semibold text-soft-purple animate-float-slow"
              style={{ animationDelay: "4s" }}
            >
              ◈ B.Tech CSE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
