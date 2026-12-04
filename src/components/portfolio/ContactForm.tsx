import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { EMAILJS } from "@/lib/emailjs";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { profile } from "@/data/portfolio";

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [trap, setTrap] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs: Partial<Record<keyof ContactInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof ContactInput;
        errs[k] ??= issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    if (trap) { setStatus({ kind: "ok" }); return; } // bot filled hidden field
    setStatus({ kind: "sending" });
    try {
      const d = parsed.data;
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
        from_name: d.name, name: d.name, from_email: d.email, email: d.email, reply_to: d.email,
        subject: d.subject, title: d.subject, message: d.message, to_email: profile.email,
      }, { publicKey: EMAILJS.publicKey });
    } catch (error) {
      console.error(error);
      setStatus({ kind: "error" });
      return;
    }
    setValues(empty);
    setStatus({ kind: "ok" });
  }

  const field = "mt-1 w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-hidden focus-visible:ring-2 focus-visible:ring-ring";
  const set = (k: keyof ContactInput) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const Err = ({ k }: { k: keyof ContactInput }) => errors[k] ? <p id={`${k}-err`} className="mt-1 text-xs text-destructive">{errors[k]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-lg border border-border bg-card p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Name
          <input className={field} value={values.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby="name-err" autoComplete="name" />
          <Err k="name" />
        </label>
        <label className="block text-sm font-medium">Email
          <input type="email" className={field} value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby="email-err" autoComplete="email" />
          <Err k="email" />
        </label>
      </div>
      <label className="block text-sm font-medium">Subject
        <input className={field} value={values.subject} onChange={set("subject")} aria-invalid={!!errors.subject} aria-describedby="subject-err" />
        <Err k="subject" />
      </label>
      <label className="block text-sm font-medium">Message
        <textarea rows={5} className={field} value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby="message-err" />
        <Err k="message" />
      </label>
      <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
      <button type="submit" disabled={status.kind === "sending"} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-60">
        {status.kind === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status.kind === "sending" ? "Sending…" : "Send Message"}
      </button>
      <div aria-live="polite">
        {status.kind === "ok" && <p className="rounded-md bg-secondary/30 p-3 text-sm text-primary">Thank you! Your message has been sent. I'll get back to you soon.</p>}
        {status.kind === "error" && (
          <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            Sorry, your message couldn't be sent right now. Your text is still here — please try again, or email me directly at{" "}
            <a className="underline" href={`mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.message)}`}>{profile.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
