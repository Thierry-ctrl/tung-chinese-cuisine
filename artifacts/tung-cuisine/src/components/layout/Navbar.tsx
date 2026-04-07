import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/content/siteContent";
import { Menu as MenuIcon, X, Phone } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Story", href: "#story" },
    { name: "Experience", href: "#experience" },
    { name: "Menu", href: "#menu" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const mobileMenuId = "mobile-nav-menu";

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "bg-background/90 backdrop-blur-lg border-b border-border/30 py-4 shadow-xl shadow-black/20" : "bg-transparent py-8"
        }`}
        data-testid="navbar"
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => handleNavClick(e, "body")}
            className="text-3xl font-serif text-white tracking-widest z-50"
            data-testid="nav-logo"
          >
            {siteContent.brand.name.split(" ")[0]}
          </a>

          <nav className="hidden md:flex items-center gap-12" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs tracking-[0.2em] uppercase font-semibold text-white/80 hover:text-secondary transition-colors focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-4"
                data-testid={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href={`https://wa.me/${siteContent.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-4"
              data-testid="nav-reserve-btn"
            >
              {siteContent.cta.reserve}
            </a>
          </nav>

          <button
            className="md:hidden z-50 p-2 text-white focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-4"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
          >
            {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id={mobileMenuId}
            role="dialog"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-32 px-8 pb-8 flex flex-col"
            data-testid="mobile-menu"
          >
            <nav className="flex flex-col gap-8 items-center text-center" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-3xl font-serif text-white hover:text-secondary transition-colors focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-4"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-6">
              <a
                href={`https://wa.me/${siteContent.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white text-center py-4 rounded-full uppercase tracking-widest text-sm font-semibold"
              >
                {siteContent.cta.bookWhatsApp}
              </a>
              <a
                href={`tel:${siteContent.contact.phone.replace(/\s+/g, "")}`}
                className="border border-border text-white text-center py-4 rounded-full uppercase tracking-widest text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                {siteContent.cta.callUs}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-background/90 backdrop-blur-lg border-t border-border/50 p-4 flex justify-center pb-safe">
        <a
          href={`https://wa.me/${siteContent.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-primary text-white text-center py-4 rounded-full uppercase tracking-widest text-sm font-semibold shadow-lg shadow-primary/20"
          data-testid="mobile-sticky-reserve"
        >
          {siteContent.cta.reserveMobile}
        </a>
      </div>
    </>
  );
}
