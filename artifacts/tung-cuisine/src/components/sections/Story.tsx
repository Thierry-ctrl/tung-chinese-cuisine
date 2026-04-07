import { motion } from "framer-motion";
import { siteContent } from "@/content/siteContent";
import gardenImg from "@/assets/images/garden.png";

export function Story() {
  return (
    <section id="story" className="py-24 md:py-40 bg-background relative overflow-hidden" data-testid="story-section">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden bg-muted border border-border/50">
                <img 
                  src={gardenImg} 
                  alt="Tung Cuisine Garden Environment" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
            </motion.div>
          </div>

          <div className="">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 rounded-full bg-secondary"></div>
                <span className="text-secondary text-sm uppercase tracking-[0.2em] font-semibold" data-testid="story-label">{siteContent.sections.storyLabel}</span>
              </div>

              <h2 className="text-4xl md:text-6xl font-serif text-white mb-10 leading-[1.15]" data-testid="story-headline">
                {siteContent.story.headline}
              </h2>
              
              <div className="space-y-6 text-foreground/70 font-sans text-lg leading-relaxed font-light">
                {siteContent.story.paragraphs.map((para, idx) => (
                  <p key={idx} data-testid={`story-para-${idx}`}>{para}</p>
                ))}
              </div>

              <div className="mt-14 flex items-center gap-6">
                <a
                  href={`https://wa.me/${siteContent.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary text-white px-8 py-3.5 rounded-full uppercase tracking-widest text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  {siteContent.cta.reserveNow}
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
