import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap py-24 md:py-36">
        <p className="hero-name !text-[clamp(6rem,28vw,22rem)] !animate-none text-rule-strong" aria-hidden>404</p>
        <h1 className="h-section mt-6">This page has moved or never existed.</h1>
        <p className="mt-4 text-pencil measure">Check the address, or head to one of these instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">Go to the homepage</Link>
          <Link href="/p/projects" className="btn btn-line">See projects</Link>
          <Link href="/blogs" className="btn btn-line">Read articles</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
