import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Award, Check, Copy, ExternalLink, FileText, Github, GraduationCap, Mail, Phone, User, X } from "lucide-react";
import { Nav } from "@/components/portfolio/Nav";
import { ResumeModal } from "@/components/portfolio/ResumeModal";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { PortfolioDialog } from "@/components/portfolio/PortfolioDialog";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { achievements, certifications, education, experience, profile, projects, skills, socials, type Project } from "@/data/portfolio";

const TITLE = "Kintali Thrilochan | Software & Web Developer Portfolio";
const DESC = "Explore the portfolio of Kintali Thrilochan, a Computer Science Engineering student specializing in Python, Java, web development, and software projects.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Eyebrow({ children }: { children: string }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{children}</p>;
}
function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 font-display text-4xl font-semibold text-primary sm:text-5xl">{title}</h2>
      <div className="mt-4 h-px w-24 bg-accent" />
    </div>
  );
}
function Phrase({ text, className }: { text: string; className: string }) {
  return <div aria-hidden className={`deco-phrase absolute hidden md:block ${className}`}>{text}</div>;
}

function Index() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [filter, setFilter] = useState<"All Projects" | Project["category"]>("All Projects");
  const [detail, setDetail] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [photoOk, setPhotoOk] = useState(true);
  const shown = filter === "All Projects" ? projects : projects.filter((p) => p.category === filter);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked */ }
  };

  return (
    <>
      <div className={resumeOpen ? "print:hidden" : ""}>
        <div className="circuit-bg" aria-hidden />
        <div className="relative z-10" id="top">
          <Nav onResume={() => setResumeOpen(true)} />

          <main className="overflow-x-clip">
            {/* Hero */}
            <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
              <Phrase text="DREAM BIG. BUILD BIGGER." className="-left-4 -top-2 text-7xl" />
              <div>
                <Eyebrow>Computer Science & Engineering • B.Tech 2024–2028 • CGPA 8.3</Eyebrow>
                <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.95] text-primary sm:text-7xl">Kintali Thrilochan</h1>
                <p className="mt-4 text-xl font-medium text-accent">Software & Web Developer</p>
                <p className="mt-3 font-mono text-sm text-muted-foreground">Python • Java • JavaScript • HTML • CSS • Prompt Engineering</p>
                <p className="mt-6 max-w-xl leading-relaxed text-foreground/85">{profile.intro}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button onClick={() => setResumeOpen(true)} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"><FileText className="h-4 w-4" />View Resume</button>
                  <a href="#projects" className="rounded-md border border-primary px-5 py-3 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground">Explore Projects</a>
                  <a href="#contact" className="rounded-md border border-accent px-5 py-3 text-sm font-medium text-foreground transition hover:bg-accent/20">Get in Touch</a>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-primary"><Mail className="h-4 w-4" />{profile.email}</a>
                  <a href="tel:+917416757426" className="inline-flex items-center gap-1.5 hover:text-primary"><Phone className="h-4 w-4" />{profile.phone}</a>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} {...ext} className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs transition hover:border-primary hover:text-primary">{s.label}<ArrowUpRight className="h-3 w-3" /></a>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-sm">
                <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border border-accent/60" aria-hidden />
                <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-xl bg-secondary/50" aria-hidden />
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  {photoOk ? (
                    <img src="/profile.jpg" alt="Portrait of Kintali Thrilochan" className="h-full w-full object-cover" onError={() => setPhotoOk(false)} fetchPriority="high" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 bg-muted text-muted-foreground">
                      <User className="h-20 w-20 text-secondary" aria-hidden />
                      <span className="font-mono text-xs">Profile photo coming soon</span>
                    </div>
                  )}
                </div>
                <dl className="relative -mt-10 mx-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border text-xs shadow-soft">
                  {[["B.Tech CSE", "2024–2028"], ["CGPA", "8.3"], ["Programming", "Python, Java"], ["Interests", "Software & Web"]].map(([k, v]) => (
                    <div key={k} className="bg-card p-3"><dt className="font-mono uppercase tracking-wider text-muted-foreground">{k}</dt><dd className="mt-1 font-semibold text-primary">{v}</dd></div>
                  ))}
                </dl>
              </div>
            </section>

            {/* About */}
            <section id="about" className="relative mx-auto max-w-6xl px-5 py-20">
              <Phrase text="NEVER STOP LEARNING." className="right-0 top-6 text-6xl" />
              <SectionTitle eyebrow="01 / About" title="A curious builder" />
              <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
                <div className="space-y-4 text-lg leading-relaxed text-foreground/85">
                  <p>I'm a 3rd-year B.Tech Computer Science and Engineering student at <strong className="text-primary">Pragati Engineering College</strong> (CGPA 8.3), focused on software and web development.</p>
                  <p>I enjoy programming in Python and Java, building for the web with HTML, CSS and JavaScript, and breaking problems down until they become simple. Data structures, algorithms and emerging fields like quantum computing and large language models keep me learning every week.</p>
                  <p>My goal is to grow into a software engineer who ships practical, reliable products — and to contribute to meaningful technical projects along the way.</p>
                </div>
                <blockquote className="self-start rounded-lg border-l-2 border-accent bg-card p-6 font-display text-2xl italic leading-snug text-primary shadow-soft">
                  "Your direction is more important than your speed."
                </blockquote>
              </div>
            </section>

            {/* Projects */}
            <section id="projects" className="relative mx-auto max-w-6xl px-5 py-20">
              <Phrase text="TURN IDEAS INTO REALITY." className="right-0 top-8 text-6xl" />
              <SectionTitle eyebrow="02 / Projects" title="Selected work" />
              <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                {(["All Projects", "Python & Systems", "Games"] as const).map((c) => (
                  <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`rounded-full border px-4 py-1.5 text-sm transition ${filter === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>{c}</button>
                ))}
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {shown.map((p, i) => (
                  <article key={p.title} className="group flex flex-col rounded-lg border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-soft">
                    <div className="flex items-center justify-between font-mono text-xs text-muted-foreground"><span>{String(i + 1).padStart(2, "0")}</span><span className="text-accent">{p.category}</span></div>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-primary">{p.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">{p.description}</p>
                    {p.tech.length > 0 && <div className="mt-4 flex gap-2">{p.tech.map((t) => <span key={t} className="rounded bg-secondary/30 px-2 py-0.5 font-mono text-xs">{t}</span>)}</div>}
                    <div className="mt-6 flex gap-3 text-sm">
                      <button onClick={() => setDetail(p)} className="rounded-md bg-primary px-3 py-1.5 text-primary-foreground">View Details</button>
                      <a href={p.github} {...ext} className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 hover:border-primary"><Github className="h-4 w-4" />GitHub</a>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section id="experience" className="relative mx-auto max-w-6xl px-5 py-20">
              <Phrase text="CONSISTENCY CREATES SUCCESS." className="right-0 top-8 text-5xl" />
              <SectionTitle eyebrow="03 / Experience" title="Internships" />
              <ol className="relative ml-3 border-l border-secondary">
                {experience.map((x) => (
                  <li key={x.role} className="relative mb-10 pl-8">
                    <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-background bg-accent" aria-hidden />
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">{x.period}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-primary">{x.role}</h3>
                    <p className="text-sm font-medium">{x.org}</p>
                    <p className="text-xs text-muted-foreground">{x.meta}</p>
                    <p className="mt-2 max-w-2xl text-foreground/80">{x.description}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Education */}
            <section id="education" className="mx-auto max-w-6xl px-5 py-20">
              <SectionTitle eyebrow="04 / Education" title="Education" />
              <div className="grid gap-6 md:grid-cols-2">
                {education.map((e) => (
                  <div key={e.title} className="rounded-lg border border-border bg-card p-6 shadow-soft">
                    <GraduationCap className="h-6 w-6 text-accent" aria-hidden />
                    <h3 className="mt-3 font-display text-2xl font-semibold text-primary">{e.title}</h3>
                    <p className="mt-1">{e.school}</p>
                    <div className="mt-4 flex justify-between font-mono text-xs text-muted-foreground"><span>{e.period}</span><span className="font-semibold text-primary">{e.score}</span></div>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section id="skills" className="relative mx-auto max-w-6xl px-5 py-20">
              <Phrase text="CODE. CREATE. INNOVATE." className="right-0 top-8 text-6xl" />
              <SectionTitle eyebrow="05 / Skills" title="Technical toolkit" />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((s) => (
                  <div key={s.group} className="rounded-lg border border-border bg-card p-5">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent">{s.group}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">{s.items.map((i) => <li key={i} className="rounded-md border border-secondary/60 bg-background px-3 py-1 text-sm">{i}</li>)}</ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Credentials */}
            <section id="credentials" className="relative mx-auto max-w-6xl px-5 py-20">
              <SectionTitle eyebrow="06 / Credentials" title="Certifications & honors" />
              <div className="grid gap-5 md:grid-cols-2">
                {certifications.map((c) => (
                  <a key={c.name} href={c.href} {...ext} className="group flex items-start justify-between gap-4 rounded-lg border border-border bg-card p-5 transition hover:border-primary hover:shadow-soft">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold text-primary">{c.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
                      <span className="mt-3 inline-block text-sm font-medium text-accent">View Certificate</span>
                    </div>
                    <ExternalLink className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
                  </a>
                ))}
              </div>
              <h3 className="mt-14 font-display text-3xl font-semibold text-primary">Achievements</h3>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {achievements.map((a) => (
                  <li key={a} className="flex gap-3 rounded-lg bg-card/70 p-4"><Award className="h-5 w-5 shrink-0 text-accent" aria-hidden /><span className="text-sm leading-relaxed">{a}</span></li>
                ))}
              </ul>
            </section>

            {/* Contact */}
            <section id="contact" className="relative mx-auto max-w-6xl px-5 py-20">
              <Phrase text="THINK. BUILD. REPEAT." className="right-0 top-8 text-6xl" />
              <SectionTitle eyebrow="07 / Contact" title="Let's work together" />
              <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
                <div className="space-y-5">
                  <p className="text-lg text-foreground/85">Open to internships, placements and collaboration. Send a message or reach out directly.</p>
                  <div className="flex items-center gap-2">
                    <a href={`mailto:${profile.email}`} className="inline-flex min-w-0 items-center gap-2 text-primary hover:underline"><Mail className="h-4 w-4 shrink-0" /><span className="truncate">{profile.email}</span></a>
                    <button onClick={copyEmail} className="rounded p-1.5 hover:bg-muted" aria-label="Copy email address">{copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}</button>
                    {copied && <span className="text-xs text-muted-foreground" role="status">Copied</span>}
                  </div>
                  <a href="tel:+917416757426" className="flex items-center gap-2 text-primary hover:underline"><Phone className="h-4 w-4" />{profile.phone}</a>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {socials.map((s) => <a key={s.label} href={s.href} {...ext} className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs hover:border-primary">{s.label}</a>)}
                  </div>
                </div>
                <ContactForm />
              </div>
            </section>
          </main>

          <footer className="no-print border-t border-border bg-primary text-primary-foreground">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-semibold">Kintali Thrilochan</p>
                <p className="mt-2 text-sm opacity-80">Building skills, solving problems, and creating meaningful digital experiences.</p>
              </div>
              <nav aria-label="Footer" className="flex flex-wrap gap-4 text-sm md:justify-center">
                {["About", "Projects", "Skills", "Contact"].map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="opacity-80 hover:opacity-100">{l}</a>)}
              </nav>
              <div className="flex flex-wrap gap-3 text-sm md:justify-end">
                {socials.map((s) => <a key={s.label} href={s.href} {...ext} className="opacity-80 hover:opacity-100">{s.label}</a>)}
              </div>
            </div>
            <div className="border-t border-primary-foreground/15 py-4 text-center font-mono text-xs opacity-70">
              Keep Learning. Keep Building. Keep Growing. · © {new Date().getFullYear()} Kintali Thrilochan
            </div>
          </footer>
        </div>

        {detail && (
          <PortfolioDialog onClose={() => setDetail(null)} className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg bg-card p-8 shadow-2xl">
              <DialogClose asChild><Button variant="ghost" size="icon" className="absolute right-4 top-4 h-auto w-auto rounded p-1 hover:bg-muted" aria-label="Close details"><X className="h-5 w-5" /></Button></DialogClose>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{detail.category}</p>
              <DialogTitle className="mt-2 font-display text-3xl font-semibold leading-normal tracking-normal text-primary">{detail.title}</DialogTitle>
              <p className="mt-4 leading-relaxed">{detail.description}</p>
              {detail.tech.length > 0 && <p className="mt-4 text-sm"><strong>Technologies:</strong> {detail.tech.join(", ")}</p>}
              <a href={detail.github} {...ext} className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"><Github className="h-4 w-4" />View on GitHub</a>
          </PortfolioDialog>
        )}
      </div>
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </>
  );
}
