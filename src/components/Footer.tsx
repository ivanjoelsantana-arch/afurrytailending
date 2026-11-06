import logo from "@/assets/logo.avif";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () =>
<footer id="contact" className="bg-charcoal py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        <div>
          <img src={logo} alt="A Furry Tail Ending" className="h-20 w-auto mb-4 brightness-110" />
          <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
            Where every dog is treated like our own. Premium daycare, boarding,
            and grooming services.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["About", "Facilities", "Services"].map((l) =>
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="block text-cream/60 hover:text-cream text-sm transition-colors">
            
                {l}
              </a>
          )}
            <a
            href="https://afurrytailending.portal.gingrapp.com/public/login"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-cream/60 hover:text-cream text-sm transition-colors">
            
              Check Availability
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Get in Touch</h4>
          <div className="space-y-3">
            <a
            href="tel:2043049229"
            className="flex items-center gap-3 text-cream/60 hover:text-cream text-sm transition-colors">

              <Phone size={16} className="shrink-0" />
              <span>(204) 304-9229</span>
            </a>
            <a
            href="mailto:afurrytailending@gmail.com"
            className="flex items-center gap-3 text-cream/60 hover:text-cream text-sm transition-colors break-all">

              <Mail size={16} className="shrink-0" />
              <span>afurrytailending@gmail.com</span>
            </a>
            <div className="flex items-center gap-3 text-cream/60 text-sm">
              <MapPin size={16} />
              <span>515 2nd St. NE, Altona, MB       </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-cream/10 text-center space-y-2">
        <p className="text-cream/40 text-xs">
          © {new Date().getFullYear()} A Furry Tail Ending. All rights reserved.
        </p>
        <p className="text-cream/30 text-xs tracking-wide">
          Designed by{" "}
          <a
            href="https://valleydigital.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/50 hover:text-cream underline underline-offset-4 decoration-cream/20 hover:decoration-cream/50 transition-colors">

            Valley Digital Co.
          </a>
        </p>
      </div>
    </div>
  </footer>;


export default Footer;