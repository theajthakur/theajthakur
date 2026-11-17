"use client";
import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageTitle({ title, intro, actions }: { title: string; intro?: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
      <div>
        <h1 className="font-display font-bold text-[2.1rem] leading-tight tracking-tight" style={{ fontVariationSettings: '"wdth" 115' }}>{title}</h1>
        {intro && <p className="note mt-1">{intro}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-2xl border border-rule bg-surface", className)}>{children}</div>;
}

export function Spinner({ label = "Loading" }: { label?: string }) {
  return <div className="flex items-center gap-2 note py-16 justify-center" role="status"><Loader2 className="animate-spin" size={18} /> {label}</div>;
}

export function Empty({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-rule-strong py-16 px-6 text-center">
      <p className="text-lg font-semibold">{title}</p>
      {text && <p className="note mt-1 max-w-md mx-auto">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Field({ label, hint, error, children, htmlFor }: { label: string; hint?: React.ReactNode; error?: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label">{label}</label>
      {children}
      {error ? <p className="text-danger text-sm mt-1.5">{error}</p> : hint ? <p className="note text-sm mt-1.5">{hint}</p> : null}
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={cn("sheet m-auto", wide && "!w-[min(56rem,calc(100vw-2rem))]")} onClose={onClose} aria-label={title}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="flex items-center justify-between border-b border-rule px-6 h-16">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button type="button" onClick={onClose} className="note text-sm border border-rule rounded px-2 py-0.5">Close</button>
      </div>
      <div className="p-6 overflow-y-auto max-h-[calc(85vh-4rem)]">{children}</div>
    </dialog>
  );
}

/** Two-step delete: first click arms, second confirms. No browser confirm() popups. */
export function DeleteButton({ onConfirm, label = "Delete", className }: { onConfirm: () => Promise<void> | void; label?: string; className?: string }) {
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t); }, [armed]);
  return (
    <button type="button" disabled={busy}
      onClick={async () => { if (!armed) return setArmed(true); setBusy(true); try { await onConfirm(); } finally { setBusy(false); setArmed(false); } }}
      className={cn("btn !min-h-9 !py-1.5 !px-3.5 text-sm", armed ? "bg-danger border-danger text-white" : "btn-line !border-rule-strong text-danger hover:!bg-danger hover:!text-white hover:!border-danger", className)}>
      {busy ? <Loader2 size={15} className="animate-spin" /> : armed ? "Click again to confirm" : label}
    </button>
  );
}

export async function api<T = unknown>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, headers: init?.body instanceof FormData ? init.headers : { "Content-Type": "application/json", ...init?.headers } });
  const json = await res.json().catch(() => ({}));
  if (res.status === 401) { window.location.href = "/login"; throw new Error("Your session has ended. Sign in again."); }
  if (!res.ok) throw new Error(json.error || `Request failed (${res.status}).`);
  return json as T;
}
