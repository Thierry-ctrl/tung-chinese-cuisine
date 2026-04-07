import { motion } from "framer-motion";
import { siteContent } from "@/content/siteContent";
import signatureDishImg from "@/assets/images/signature-dish.png";

export function SignatureDish() {
  return (
    <section className="relative h-[80dvh] md:h-[90dvh] w-full flex items-center justify-center overflow-hidden bg-background" data-testid="signature-dish-section">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img 
          src={signatureDishImg} 
          alt="Signature Dish" 
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full border border-secondary/30 flex items-center justify-center mb-8">
            <div className="w-2 h-2 rounded-full bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-8 leading-tight max-w-3xl">
            {siteContent.sections.signatureDishHeadline}
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 font-light max-w-2xl mx-auto italic mb-12">
            &ldquo;{siteContent.sections.signatureDishQuote}&rdquo;
          </p>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-secondary hover:text-white uppercase tracking-[0.2em] text-sm font-semibold transition-colors pb-1 border-b border-secondary hover:border-white"
          >
            {siteContent.sections.signatureDishCta}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
