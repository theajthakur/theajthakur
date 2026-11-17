"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

type Errors = Partial<Record<"name" | "email" | "mobile" | "message", string>>;
const empty = { name: "", email: "", mobile: "", message: "", company: "" };

export function ContactForm() {
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k as keyof Errors]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { setSent(true); setData(empty); toast.success("Message sent. I’ll get back to you soon."); return; }
      if (json.errors) { setErrors(json.errors); toast.error("Check the highlighted fields."); }
      else toast.error(json.error || "Your message could not be sent. Try WhatsApp instead.");
    } catch {
      toast.error("You appear to be offline. Check your connection and try again.");
    } finally { setBusy(false); }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-rule bg-surface p-8" role="status">
        <h2 className="h-section">Message sent.</h2>
        <p className="mt-3 text-pencil">Thanks for reaching out. I’ll reply to the email you gave me.</p>
        <button type="button" className="btn btn-line mt-6" onClick={() => setSent(false)}>Send another message</button>
      </div>
    );
  }

  const field = (k: keyof Errors, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={k} className="label">{label}</label>
      <input id={k} name={k} className="field" value={data[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} required {...props} />
      {errors[k] && <p id={`${k}-err`} className="text-danger text-sm mt-1.5">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-rule bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Your name", { autoComplete: "name" })}
        {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email" })}
      </div>
      {field("mobile", "Mobile number", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "10-digit number" })}
      <div>
        <label htmlFor="message" className="label">What are you building?</label>
        <textarea id="message" name="message" className="field" value={data.message} onChange={set("message")} required
          placeholder="A short description, rough timeline and budget range if you have one."
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {errors.message && <p id="message-err" className="text-danger text-sm mt-1.5">{errors.message}</p>}
      </div>
      <div aria-hidden className="absolute -left-[9999px]" >
        <label>Company <input tabIndex={-1} autoComplete="off" value={data.company} onChange={set("company")} /></label>
      </div>
      <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={busy}>
        {busy ? <><Loader2 size={18} className="animate-spin" /> Sending</> : "Send message"}
      </button>
    </form>
  );
}
