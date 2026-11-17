"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    const { error } = await createClient().auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setError(error.message === "Invalid login credentials" ? "That email and password don’t match. Try again." : error.message);
    router.push(next.startsWith("/dashboard") ? next : "/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm space-y-5">
      <div>
        <h1 className="font-display font-bold text-4xl tracking-tight" style={{ fontVariationSettings: '"wdth" 120' }}>Sign in</h1>
        <p className="note mt-2">Manage projects, posts, timeline and messages.</p>
      </div>
      {!isSupabaseConfigured && <p className="rounded-lg border border-danger/40 bg-danger/10 p-3 text-sm">Supabase isn’t configured. Add the keys from <code>.env.example</code> to sign in.</p>}
      <div>
        <label htmlFor="email" className="label">Email</label>
        <input id="email" type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
      </div>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <input id="password" type="password" className="field" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
      </div>
      {error && <p className="text-danger text-sm" role="alert">{error}</p>}
      <button type="submit" className="btn btn-solid w-full" disabled={busy}>{busy ? <><Loader2 size={18} className="animate-spin" /> Signing in</> : "Sign in"}</button>
      <Link href="/" className="note text-sm ink-link block">Back to the site</Link>
    </form>
  );
}
