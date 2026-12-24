import logo from "@/assets/logo-on-dark.webp";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const CTA_URL = "https://afurrytailending.portal.gingrapp.com/public/login";

const pages = [
  { label: "Meet the Owner", href: "/owner" },
  { label: "Grooming", href: "/services" },
  { label: "Daycare", href: "/daycare" },
  { label: "Boarding", href: "/boarding" },
  { label: "Shop", href: "/shop" },
];

const contact = [
  { icon: Phone, label: "(204) 304-9229", href: "tel:2043049229" },
  { icon: Mail, label: "afurrytailending@gmail.com", href: "mailto:afurrytailending@gmail.com" },
  {
    icon: MapPin,
    label: "515 2nd St. NE, Altona, MB",
    href: "https://www.google.com/maps/search/?api=1&query=A+Furry+Tail+Ending+515+2nd+St+NE+Altona+MB",
    external: true,
  },
];

const linkClass =
  "text-cream/75 hover:text-cream transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal";

const Footer = () => (
  <footer id="contact" className="bg-charcoal text-cream">
    <div className="container mx-auto px-6 md:px-8 pt-16 md:pt-20 pb-8">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand */}
        <div className="md:col-span-2 lg:col-span-6">
          <a href="/" className="inline-block" aria-label="A Furry Tail Ending, home">
            <img
              src={logo}
              alt="A Furry Tail Ending"
              width={720}
              height={433}
              loading="lazy"
              className="w-56 md:w-64 h-auto"
            />
          </a>
          <p className="font-display italic text-2xl md:text-3xl leading-snug mt-7 max-w-sm [text-wrap:balance]">
            Where every dog is treated like our own.
          </p>
          <p className="text-cream/65 mt-3">Premium daycare, boarding, and grooming services.</p>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg border border-cream/25 font-bold text-cream hover:bg-cream hover:text-charcoal hover:border-cream transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal"
          >
            Check Availability
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Pages */}
        <nav aria-label="Footer" className="lg:col-span-2 lg:pt-6">
          <h2 className="font-display text-lg mb-5">Explore</h2>
          <ul className="grid grid-cols-2 gap-y-3 md:grid-cols-1">
            {pages.map((p) => (
              <li key={p.href}>
                <a href={p.href} className={linkClass}>
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:col-span-4 lg:pt-6 lg:pl-8">
          <h2 className="font-display text-lg mb-5">Get in Touch</h2>
          <ul className="space-y-3">
            {contact.map(({ icon: Icon, label, href, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`inline-flex items-center gap-3 ${linkClass}`}
                >
                  <Icon size={17} aria-hidden="true" className="shrink-0 text-gold" />
                  <span className="break-all sm:break-normal">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 md:mt-16 pt-6 border-t border-cream/10 flex flex-col gap-2 md:flex-row md:justify-between text-sm text-cream/55">
        <p>© {new Date().getFullYear()} A Furry Tail Ending. All rights reserved.</p>
        <p>
          Designed by{" "}
          <a
            href="https://valleydigital.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/75 hover:text-cream underline underline-offset-4 decoration-cream/25 hover:decoration-cream/60 transition-colors"
          >
            Valley Digital Co.
          </a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
