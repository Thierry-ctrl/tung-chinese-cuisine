import { motion } from "framer-motion";
import { siteContent } from "@/content/siteContent";
import privateDiningImg from "@/assets/images/private-dining.png";
import familyDiningImg from "@/assets/images/family-dining.png";

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-40 bg-background relative border-t border-border/30" data-testid="experience-section">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-[1px] bg-secondary"></div>
            <span className="text-secondary text-sm uppercase tracking-[0.2em] font-semibold">{siteContent.sections.experienceLabel}</span>
            <div className="w-12 h-[1px] bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-white">{siteContent.sections.experienceHeadline}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="group"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-3xl mb-8 bg-muted relative border border-border/50">
              <img 
                src={privateDiningImg} 
                alt="Private Dining at Tung Cuisine" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                loading="lazy"
              />
            </div>
            <h3 className="text-3xl font-serif text-white mb-4">{siteContent.sections.privateDiningTitle}</h3>
            <p className="text-foreground/70 font-light leading-relaxed text-lg">
              {siteContent.sections.privateDiningDescription}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group md:mt-24"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-3xl mb-8 bg-muted relative border border-border/50">
              <img 
                src={familyDiningImg} 
                alt="Garden Dining at Tung Cuisine" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                loading="lazy"
              />
            </div>
            <h3 className="text-3xl font-serif text-white mb-4">{siteContent.sections.gardenDiningTitle}</h3>
            <p className="text-foreground/70 font-light leading-relaxed text-lg">
              {siteContent.sections.gardenDiningDescription}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 pt-20 border-t border-border/30 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-secondary"></div>

          {siteContent.experiences.slice(0, 3).map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="text-center"
              data-testid={`experience-card-${idx}`}
            >
              <h4 className="text-2xl font-serif text-secondary mb-4">{exp.title}</h4>
              <p className="text-foreground/70 font-light leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
