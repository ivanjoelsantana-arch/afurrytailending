import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-new.png";

const CTA_URL = "https://afurrytailending.portal.gingrapp.com/public/login";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Meet the Owner", href: "/owner" },
    { label: "Grooming", href: "/services" },
    { label: "Daycare", href: "/daycare" },
    { label: "Boarding", href: "/boarding" },
    { label: "Shop", href: "/shop" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-14 px-4">
        <a href="/" className="flex items-center gap-3">
          <img src={logo} alt="A Furry Tail Ending" className="h-10 w-auto" />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-body font-bold tracking-wide text-foreground/80 hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-bold text-sm tracking-wide hover:bg-primary/90 transition-colors shadow-warm"
          >
            Check Availability
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-6 space-y-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-foreground/80 hover:text-primary font-bold text-sm tracking-wide"
            >
              {l.label}
            </a>
          ))}
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block text-center px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-bold text-sm"
          >
            Check Availability
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
