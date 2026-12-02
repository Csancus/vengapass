import { Footer, PreviewBanner } from "@/components/footer";
import { Header } from "@/components/header";

// Kept static (no cookies() here) so SEO pages are prerendered; the header reads
// the non-sensitive "vp_who" cookie on the client to show the account link.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PreviewBanner />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
