import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4">
        <div className="h-px w-40 bg-gradient-to-r from-transparent via-electric to-transparent shadow-[0_0_20px_oklch(0.72_0.2_245/0.5)]" />

        <a
          href="#hero"
          className="btn-premium inline-flex items-center gap-2 rounded-full glass-strong px-4 py-2 text-xs font-semibold text-foreground"
        >
          <ArrowUp className="h-3.5 w-3.5" /> Back to top
        </a>

        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "#", label: "GitHub" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-xl glass transition hover:text-cyan-glow hover:border-electric/40"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          © 2026 C. Saia Anjana Reddy · Crafted with care.
        </p>
      </div>
    </footer>
  );
}
