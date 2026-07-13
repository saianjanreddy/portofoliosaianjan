import { useState, type FormEvent } from "react";
import { Section } from "./Section";
import { Github, Linkedin, Mail, Send, MapPin } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something great"
      description="I'm always open to internships, collaborations, and exciting software engineering opportunities. Feel free to connect."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <a
            href="mailto:hello@example.com"
            className="card-tilt glass flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground glow-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
              <div className="font-display text-base font-semibold text-foreground">
                hello@example.com
              </div>
            </div>
          </a>
          <a href="#" className="card-tilt glass flex items-center gap-4 rounded-2xl p-5">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground glow-primary">
              <Linkedin className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                LinkedIn
              </div>
              <div className="font-display text-base font-semibold text-foreground">
                /in/saia-anjana-reddy
              </div>
            </div>
          </a>
          <a href="#" className="card-tilt glass flex items-center gap-4 rounded-2xl p-5">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground glow-primary">
              <Github className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">GitHub</div>
              <div className="font-display text-base font-semibold text-foreground">
                @saia-anjana
              </div>
            </div>
          </a>
          <div className="glass rounded-2xl p-5 flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 text-cyan-glow">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Based in</div>
              <div className="font-display text-base font-semibold text-foreground">India</div>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass-strong rounded-3xl p-6 sm:p-8 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@example.com" />
          </div>
          <Field label="Subject" name="subject" placeholder="What's this about?" />
          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Say hello..."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-electric/60 focus:bg-white/[0.07] focus:ring-3 focus:ring-electric/20"
            />
          </div>
          <button
            type="submit"
            className="btn-premium inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            {sent ? "Message sent ✓" : (
              <>
                Send message <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-electric/60 focus:bg-white/[0.07] focus:ring-3 focus:ring-electric/20"
      />
    </div>
  );
}
