import { useEffect, useState, type FormEvent } from "react";
import { Section } from "./Section";
import { Award, FileBadge, Plus, Trash2, Upload, Trophy, Download } from "lucide-react";

type Cert = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  fileName?: string;
  fileData?: string; // data URL
};

type Achievement = {
  id: string;
  title: string;
  description: string;
  date: string;
};

function useLocal<T>(key: string, initial: T) {
  const [val, setVal] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setVal(JSON.parse(raw));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }, [key, val]);
  return [val, setVal] as const;
}

export function Certifications() {
  const [certs, setCerts] = useLocal<Cert[]>("portfolio.certs", []);
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    let fileData: string | undefined;
    let fileName: string | undefined;
    if (file) {
      fileName = file.name;
      fileData = await new Promise<string>((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(r.result as string);
        r.onerror = rej;
        r.readAsDataURL(file);
      });
    }
    setCerts([
      { id: crypto.randomUUID(), title, issuer, date, fileName, fileData },
      ...certs,
    ]);
    setTitle("");
    setIssuer("");
    setDate("");
    setFile(null);
    (document.getElementById("cert-file") as HTMLInputElement | null)?.value &&
      ((document.getElementById("cert-file") as HTMLInputElement).value = "");
  }

  function remove(id: string) {
    setCerts(certs.filter((c) => c.id !== id));
  }

  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Add certificates as you earn them"
      description="Upload proof and details for each certification. Everything stays on this device."
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Upload form */}
        <form
          onSubmit={onSubmit}
          className="glass-strong rounded-3xl p-6 sm:p-8 grid gap-4 h-fit"
        >
          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g. Meta Front-End Developer"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-electric/60 focus:ring-3 focus:ring-electric/20"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
                Issuer
              </label>
              <input
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="Coursera, NPTEL..."
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-electric/60 focus:ring-3 focus:ring-electric/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
                Date
              </label>
              <input
                value={date}
                onChange={(e) => setDate(e.target.value)}
                type="month"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none focus:border-electric/60 focus:ring-3 focus:ring-electric/20"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
              Certificate file (PDF / image)
            </label>
            <label
              htmlFor="cert-file"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-6 text-sm text-muted-foreground hover:border-electric/50 hover:text-foreground"
            >
              <Upload className="h-4 w-4" />
              {file ? file.name : "Click to upload a certificate"}
            </label>
            <input
              id="cert-file"
              type="file"
              accept="application/pdf,image/*"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </div>
          <button
            type="submit"
            className="btn-premium inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            <Plus className="h-4 w-4" /> Add certificate
          </button>
        </form>

        {/* List */}
        <div className="grid gap-4">
          {certs.length === 0 && (
            <div className="glass rounded-3xl p-10 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground glow-primary animate-pulse-glow">
                <FileBadge className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                No certificates yet — add your first one on the left.
              </p>
            </div>
          )}
          {certs.map((c) => (
            <div key={c.id} className="card-tilt glass rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground glow-primary">
                    <FileBadge className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-foreground truncate">
                      {c.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {[c.issuer, c.date].filter(Boolean).join(" · ") || "—"}
                    </p>
                    {c.fileData && (
                      <a
                        href={c.fileData}
                        download={c.fileName}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs text-cyan-glow hover:underline"
                      >
                        <Download className="h-3 w-3" /> {c.fileName}
                      </a>
                    )}
                  </div>
                </div>
                <button
                  aria-label="Remove certificate"
                  onClick={() => remove(c.id)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 text-muted-foreground hover:text-destructive hover:border-destructive/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Achievements() {
  const [items, setItems] = useLocal<Achievement[]>("portfolio.achievements", []);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setItems([
      { id: crypto.randomUUID(), title, description, date },
      ...items,
    ]);
    setTitle("");
    setDescription("");
    setDate("");
  }

  function remove(id: string) {
    setItems(items.filter((i) => i.id !== id));
  }

  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="Log milestones as they happen"
      description="Hackathons, awards, talks, open-source contributions — capture the details here."
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <form
          onSubmit={onSubmit}
          className="glass-strong rounded-3xl p-6 sm:p-8 grid gap-4 h-fit"
        >
          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g. 1st place — College Hackathon"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-electric/60 focus:ring-3 focus:ring-electric/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
              Details
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="A short description of what you did and why it mattered."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-electric/60 focus:ring-3 focus:ring-electric/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-muted-foreground">
              Date
            </label>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="month"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none focus:border-electric/60 focus:ring-3 focus:ring-electric/20"
            />
          </div>
          <button
            type="submit"
            className="btn-premium inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            <Plus className="h-4 w-4" /> Add achievement
          </button>
        </form>

        <div className="grid gap-4">
          {items.length === 0 && (
            <div className="glass rounded-3xl p-10 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground glow-primary animate-float">
                <Trophy className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                No achievements yet — your story starts with the first entry.
              </p>
            </div>
          )}
          {items.map((a) => (
            <div key={a.id} className="card-tilt glass rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground glow-primary">
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-display text-base font-semibold text-foreground">
                        {a.title}
                      </h3>
                      {a.date && (
                        <span className="rounded-full glass px-2 py-0.5 text-[10px] uppercase tracking-widest text-cyan-glow">
                          {a.date}
                        </span>
                      )}
                    </div>
                    {a.description && (
                      <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
                    )}
                  </div>
                </div>
                <button
                  aria-label="Remove achievement"
                  onClick={() => remove(a.id)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 text-muted-foreground hover:text-destructive hover:border-destructive/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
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
