import { motion } from "framer-motion";
import { siteContent } from "@/content/siteContent";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40 bg-background relative" data-testid="contact-section">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-secondary"></div>
              <span className="text-secondary text-sm uppercase tracking-[0.2em] font-semibold">{siteContent.sections.contactLabel}</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-16">{siteContent.sections.contactHeadline}</h2>

            <div className="space-y-12">
              <div className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-secondary shrink-0 group-hover:border-secondary transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-2xl mb-3 text-white">Location</h4>
                  <p className="text-foreground/70 font-light leading-relaxed mb-4 text-lg">
                    {siteContent.contact.address}
                  </p>
                  <a 
                    href={siteContent.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm border-b border-secondary/50 pb-1 text-secondary hover:text-white hover:border-white transition-all uppercase tracking-widest font-semibold"
                  >
                    {siteContent.cta.getDirections}
                  </a>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-secondary shrink-0 group-hover:border-secondary transition-colors">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-2xl mb-3 text-white">Hours</h4>
                  <p className="text-white font-sans tracking-wide mb-2 text-lg">{siteContent.hours.display}</p>
                  <p className="text-foreground/70 font-light text-lg">{siteContent.hours.schedule}</p>
                  <p className="text-sm text-foreground/50 mt-2 italic">{siteContent.hours.note}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-secondary shrink-0 group-hover:border-secondary transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-2xl mb-3 text-white">Reservations</h4>
                  <p className="text-foreground/70 font-light mb-2 text-lg">
                    Call: <a href={`tel:${siteContent.contact.phone.replace(/\s+/g, "")}`} className="hover:text-secondary transition-colors">{siteContent.contact.phone}</a>
                  </p>
                  <p className="text-foreground/70 font-light mb-6 text-lg">
                    WhatsApp: <a href={`https://wa.me/${siteContent.contact.whatsapp}`} className="hover:text-secondary transition-colors">{siteContent.contact.whatsappDisplay}</a>
                  </p>
                  <a 
                    href={`https://wa.me/${siteContent.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-primary text-white px-8 py-3.5 rounded-full uppercase tracking-widest text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    {siteContent.cta.bookWhatsApp}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-full min-h-[500px] w-full rounded-[40px] overflow-hidden border border-border/50 shadow-2xl"
          >
            <iframe 
              src={siteContent.contact.googleMapsEmbed} 
              className="w-full h-full min-h-[500px] grayscale contrast-125 opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:grayscale-0 hover:opacity-100 transition-all duration-1000" 
              style={{ border: 0, backgroundColor: "#0A0A08" }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
