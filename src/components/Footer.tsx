import logo from "@/assets/logo.avif";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer id="contact" className="bg-charcoal py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        <div>
          <img src={logo} alt="A Furry Tail Ending" className="h-20 w-auto mb-4 brightness-110" />
          <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
            Where every dog is treated like royalty. Premium daycare, boarding,
            and grooming services.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["About", "Facilities", "Services"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="block text-cream/60 hover:text-cream text-sm transition-colors"
              >
                {l}
              </a>
            ))}
            <a
              href="#check-availability"
              className="block text-cream/60 hover:text-cream text-sm transition-colors"
            >
              Check Availability
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Get in Touch</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-cream/60 text-sm">
              <Phone size={16} />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-cream/60 text-sm">
              <Mail size={16} />
              <span>hello@afurrytailending.com</span>
            </div>
            <div className="flex items-center gap-3 text-cream/60 text-sm">
              <MapPin size={16} />
              <span>123 Paw Street, Dogtown, USA</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-cream/10 text-center">
        <p className="text-cream/40 text-xs">
          © {new Date().getFullYear()} A Furry Tail Ending. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
