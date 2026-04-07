import { motion } from "framer-motion";
import { siteContent } from "@/content/siteContent";
import heroImg from "@/assets/images/hero.png";

export function Hero() {
  return (
    <section className="relative w-full flex flex-col items-center overflow-hidden bg-background pt-28 md:pt-36 pb-8 md:pb-16" data-testid="hero-section">
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-6 font-semibold"
          data-testid="hero-tagline"
        >
          {siteContent.brand.tagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif text-white mb-4 leading-[1.1] tracking-tight max-w-4xl"
          data-testid="hero-headline"
        >
          {siteContent.brand.heroHeadline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-foreground/60 font-sans text-base md:text-lg mb-10 max-w-xl font-light"
          data-testid="hero-subheadline"
        >
          {siteContent.brand.heroSubheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12 md:mb-14"
        >
          <a
            href={`https://wa.me/${siteContent.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-10 py-4 rounded-full uppercase tracking-widest text-sm font-semibold hover:bg-primary/80 transition-colors shadow-lg shadow-primary/30"
            data-testid="hero-reserve-btn"
          >
            {siteContent.cta.bookTable}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="relative w-full max-w-md md:max-w-lg mx-auto"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] aspect-square rounded-full border border-secondary/15 z-0"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] aspect-square rounded-full border border-secondary/8 z-0"></div>
          
          <div
            className="relative aspect-square w-full mx-auto rounded-full overflow-hidden"
            style={{
              boxShadow: "0 0 80px 15px rgba(202,158,80,0.08), 0 0 40px 5px rgba(180,67,27,0.06)"
            }}
          >
            <img 
              src={heroImg} 
              alt="Signature dim sum platter at Tung Chinese Cuisine" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
