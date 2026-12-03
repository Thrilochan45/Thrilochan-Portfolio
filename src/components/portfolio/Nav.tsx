import { useEffect, useState } from "react";
import { Code2, Menu, X } from "lucide-react";

const links = ["About", "Projects", "Experience", "Education", "Skills", "Credentials", "Contact"];

export function Nav({ onResume }: { onResume: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = links.map((l) => l.toLowerCase());
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-semibold text-primary">
          <Code2 className="h-5 w-5 text-accent" aria-hidden />
          Kintali Thrilochan
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const id = l.toLowerCase();
            return (
              <li key={l}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative rounded px-3 py-2 text-sm transition-colors hover:text-primary ${active === id ? "text-primary after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-accent" : "text-muted-foreground"}`}
                >
                  {l}
                </a>
              </li>
            );
          })}
          <li>
            <button onClick={onResume} className="ml-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90">
              View Resume
            </button>
          </li>
        </ul>
        <button className="rounded p-2 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border bg-card px-5 py-3 lg:hidden">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-2 text-sm text-foreground">
                {l}
              </a>
            </li>
          ))}
          <li>
            <button onClick={() => { setOpen(false); onResume(); }} className="mt-2 w-full rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">
              View Resume
            </button>
          </li>
        </ul>
      )}
    </header>
  );
}
