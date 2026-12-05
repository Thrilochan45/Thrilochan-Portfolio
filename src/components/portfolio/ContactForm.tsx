import { useId, useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { EMAILJS } from "@/lib/emailjs";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error" };

export function ContactForm() {
  const formId = useId();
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
        const k = issue.path[0];
        if (k === "name" || k === "email" || k === "subject" || k === "message") errs[k] ??= issue.message;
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
  const id = (k: keyof ContactInput) => `${formId}-${k}`;
  const Err = ({ k }: { k: keyof ContactInput }) => errors[k] ? <p id={`${id(k)}-err`} className="mt-1 text-xs text-destructive">{errors[k]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-lg border border-border bg-card p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="text-sm font-medium">
          <label htmlFor={id("name")} className="block">Name</label>
          <input id={id("name")} className={field} value={values.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id("name")}-err` : undefined} autoComplete="name" />
          <Err k="name" />
        </div>
        <div className="text-sm font-medium">
          <label htmlFor={id("email")} className="block">Email</label>
          <input id={id("email")} type="email" className={field} value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id("email")}-err` : undefined} autoComplete="email" />
          <Err k="email" />
        </div>
      </div>
      <div className="text-sm font-medium">
        <label htmlFor={id("subject")} className="block">Subject</label>
        <input id={id("subject")} className={field} value={values.subject} onChange={set("subject")} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? `${id("subject")}-err` : undefined} />
        <Err k="subject" />
      </div>
      <div className="text-sm font-medium">
        <label htmlFor={id("message")} className="block">Message</label>
        <textarea id={id("message")} rows={5} className={field} value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${id("message")}-err` : undefined} />
        <Err k="message" />
      </div>
      <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
      <Button type="submit" disabled={status.kind === "sending"} className="h-auto px-5 py-2.5 text-sm shadow-none hover:opacity-90 disabled:opacity-60">
        {status.kind === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status.kind === "sending" ? "Sending…" : "Send Message"}
      </Button>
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
