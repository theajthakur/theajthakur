import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="min-h-dvh grid lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-16">
        <Suspense><LoginForm /></Suspense>
      </div>
      <div className="hidden lg:flex relative overflow-hidden bg-forest text-forest-ink items-end p-14">
        <p className="display text-[5.5rem] leading-[0.85]" style={{ fontVariationSettings: '"wdth" 150' }}>Write.<br />Ship.<br />Repeat.</p>
      </div>
    </main>
  );
}
