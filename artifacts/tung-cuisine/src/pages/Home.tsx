import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Experience } from "@/components/sections/Experience";
import { Menu } from "@/components/sections/Menu";
import { Reviews } from "@/components/sections/Reviews";
import { SignatureDish } from "@/components/sections/SignatureDish";
import { Contact } from "@/components/sections/Contact";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col overflow-x-hidden">
      <SEO />
      <Navbar />
      
      <main className="flex-1 pb-20 md:pb-0">
        <Hero />
        <Story />
        <Experience />
        <Menu />
        <SignatureDish />
        <Reviews />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
