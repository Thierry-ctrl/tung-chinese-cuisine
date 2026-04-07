import { motion } from "framer-motion";
import { siteContent } from "@/content/siteContent";

export function Reviews() {
  return (
    <section className="py-24 md:py-40 bg-card border-t border-border/30 relative" data-testid="reviews-section">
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
            <span className="text-secondary text-sm uppercase tracking-[0.2em] font-semibold">{siteContent.sections.reviewsLabel}</span>
            <div className="w-12 h-[1px] bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white">{siteContent.sections.reviewsHeadline}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-background rounded-3xl p-10 border border-border hover:border-secondary/50 transition-colors duration-500 flex flex-col justify-between group"
              data-testid={`review-card-${idx}`}
            >
              <div>
                <div className="text-secondary text-5xl font-serif mb-6 leading-none group-hover:text-primary transition-colors">&ldquo;</div>
                <p className="text-foreground/80 font-light text-lg leading-relaxed mb-8 italic">
                  {review.summary}
                </p>
              </div>
              <p className="text-xs uppercase tracking-[0.15em] text-secondary font-semibold">
                &mdash; {review.theme}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
