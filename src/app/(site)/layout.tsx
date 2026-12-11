import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TopBar } from "@/components/TopBar";
import { ScrollTop } from "@/components/Motion";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-2">
        Asosiy mazmunga o&apos;tish
      </a>
      <TopBar />
      <Navbar />
      <main id="main">{children}</main>
      <div className="h-16 sm:h-24" aria-hidden="true" />
      <Footer />
      <ScrollTop />
    </>
  );
}
