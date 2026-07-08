import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SkyBackground } from "@/components/sky-background";

// Everything under the sky: the weather, the nav, the landscape footer.
// Case-study takeovers live in the (story) group and skip all of it.
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SkyBackground />
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
