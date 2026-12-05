import { Printer, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { PortfolioDialog } from "@/components/portfolio/PortfolioDialog";
import { achievements, certifications, education, experience, profile, projects, skills, socials } from "@/data/portfolio";

export function ResumeModal({ onClose }: { onClose: () => void }) {
  const H = ({ children }: { children: string }) => (
    <h3 className="mt-4 border-b border-foreground/30 pb-0.5 font-sans text-[11px] font-bold uppercase tracking-widest">{children}</h3>
  );

  return (
    <PortfolioDialog onClose={onClose} className="print-root fixed inset-0 z-50 overflow-y-auto p-4">
      <DialogTitle className="sr-only">Resume</DialogTitle>
      <div className="no-print mx-auto mb-3 flex max-w-[210mm] justify-end gap-2">
        <Button onClick={() => window.print()} className="h-auto px-4 py-2 text-sm shadow-none">
          <Printer className="h-4 w-4" /> Print / Save as PDF
        </Button>
        <DialogClose asChild><Button variant="ghost" className="h-auto bg-card px-4 py-2 text-sm" aria-label="Close resume">
          <X className="h-4 w-4" /> Close
        </Button></DialogClose>
      </div>
      <article className="print-sheet mx-auto max-w-[210mm] bg-paper p-10 text-[12px] leading-snug text-foreground shadow-2xl">
        <header className="text-center">
          <h2 className="font-display text-3xl font-bold">{profile.name}</h2>
          <p className="mt-1">{profile.email} · {profile.phone} · {profile.location}</p>
          <p className="mt-0.5">{socials.map((s) => s.href.replace(/^https:\/\/(www\.)?/, "")).join(" · ")}</p>
        </header>
        <H>Summary</H>
        <p className="mt-1">{profile.summary}</p>
        <H>Education</H>
        {education.map((e) => (
          <div key={e.title} className="mt-1 flex justify-between gap-4">
            <div><strong>{e.title}</strong> — {e.school}</div>
            <div className="shrink-0">{e.period} · {e.score}</div>
          </div>
        ))}
        <H>Technical Skills</H>
        {skills.map((s) => (
          <p key={s.group} className="mt-0.5"><strong>{s.group}:</strong> {s.items.join(", ")}</p>
        ))}
        <H>Projects</H>
        {projects.map((p) => (
          <div key={p.title} className="mt-1"><strong>{p.title}</strong> — {p.description}</div>
        ))}
        <H>Internships</H>
        {experience.map((x) => (
          <div key={x.role} className="mt-1">
            <div className="flex justify-between gap-4"><strong>{x.role} — {x.org}</strong><span className="shrink-0">{x.period}</span></div>
            <p>{x.description}</p>
          </div>
        ))}
        <H>Certifications</H>
        <ul className="mt-1 list-disc pl-5">{certifications.map((c) => <li key={c.name}>{c.name} — {c.issuer}</li>)}</ul>
        <H>Achievements</H>
        <ul className="mt-1 list-disc pl-5">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
      </article>
    </PortfolioDialog>
  );
}
