import { Header } from "@/components/site/Header";
import { ContactBand, Footer } from "@/components/site/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <ContactBand />
      <Footer />
    </>
  );
}
