import { siteContent } from "@/content/siteContent";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card text-white py-24 px-6 relative border-t border-border" data-testid="footer">
      <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>
      
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-4xl font-serif mb-6 tracking-wide">{siteContent.brand.name}</h3>
            <p className="text-foreground/70 font-light leading-relaxed mb-8 pr-4">
              {siteContent.brand.shortDescription}
            </p>
            <div className="flex gap-5">
              {siteContent.social.instagram && (
                <a href={siteContent.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-white hover:bg-secondary hover:border-secondary transition-all" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
              )}
              {siteContent.social.facebook && (
                <a href={siteContent.social.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-white hover:bg-secondary hover:border-secondary transition-all" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-sans uppercase tracking-[0.2em] font-semibold text-secondary mb-8">Contact</h4>
            <ul className="space-y-6 text-foreground/80 font-light">
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-secondary opacity-80" />
                <a href={`tel:${siteContent.contact.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
                  {siteContent.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-secondary opacity-80" />
                <a href={`https://wa.me/${siteContent.contact.whatsapp}`} className="hover:text-white transition-colors">
                  {siteContent.contact.whatsappDisplay} (WA)
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-secondary opacity-80" />
                <a href={`mailto:${siteContent.contact.email}`} className="hover:text-white transition-colors">
                  {siteContent.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-sm font-sans uppercase tracking-[0.2em] font-semibold text-secondary mb-8">Location</h4>
            <ul className="space-y-6 text-foreground/80 font-light">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-secondary opacity-80 shrink-0 mt-1" />
                <span className="leading-relaxed">
                  {siteContent.contact.address}
                </span>
              </li>
            </ul>
            <a 
              href={siteContent.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 text-sm uppercase tracking-widest font-semibold border-b border-secondary/50 pb-1 hover:border-white text-secondary hover:text-white transition-all"
            >
              Get Directions
            </a>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-sans uppercase tracking-[0.2em] font-semibold text-secondary mb-8">Hours</h4>
            <p className="text-white font-sans uppercase tracking-widest text-sm mb-3">{siteContent.hours.display}</p>
            <p className="text-foreground/80 font-serif text-2xl mb-4">{siteContent.hours.schedule}</p>
            <p className="text-sm text-foreground/50 italic">{siteContent.hours.note}</p>
          </div>

        </div>

        <div className="mt-24 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-light text-foreground/50">
          <p>
            &copy; {new Date().getFullYear()} {siteContent.brand.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
