import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/content/siteContent";

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(siteContent.menu.categories[0].name);

  return (
    <section id="menu" className="py-24 md:py-40 bg-background border-t border-border/30" data-testid="menu-section">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-[1px] bg-secondary"></div>
            <span className="text-secondary text-sm uppercase tracking-[0.2em] font-semibold">{siteContent.sections.menuLabel}</span>
            <div className="w-12 h-[1px] bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-white">{siteContent.sections.menuHeadline}</h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-20">
          {siteContent.menu.categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`text-sm md:text-base tracking-[0.1em] uppercase font-semibold transition-all duration-300 pb-2 border-b-2 ${
                activeCategory === cat.name 
                  ? "text-secondary border-secondary" 
                  : "text-foreground/50 border-transparent hover:text-white"
              }`}
              data-testid={`menu-category-btn-${cat.name.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {siteContent.menu.categories.map((cat) => (
              cat.name === activeCategory && (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12"
                  data-testid={`menu-list-${cat.name.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {cat.items.map((item, idx) => (
                    <div key={idx} className="group" data-testid={`menu-item-${idx}`}>
                      <div className="flex justify-between items-end mb-3">
                        <h4 className="text-xl font-serif text-white group-hover:text-secondary transition-colors">
                          {item.name}
                        </h4>
                        <div className="flex-1 mx-4 border-b border-dotted border-border/50 relative bottom-[6px]"></div>
                        <span className="text-secondary font-sans font-semibold tracking-wide">{item.price}</span>
                      </div>
                      <p className="text-foreground/60 font-light text-sm leading-relaxed pr-12">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-24 pt-12 border-t border-border/30 flex flex-col items-center text-center">
          <p className="text-foreground/50 text-sm font-light italic mb-8 max-w-2xl">
            {siteContent.sections.menuDisclaimer}
          </p>
          <a
            href={`https://wa.me/${siteContent.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-10 py-4 rounded-full uppercase tracking-widest text-sm font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            data-testid="menu-reserve-btn"
          >
            {siteContent.cta.reserveTable}
          </a>
        </div>

      </div>
    </section>
  );
}
