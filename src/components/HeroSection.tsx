import { motion } from "framer-motion";
import heroImg from "@/assets/hero-dogs.jpg";
import logo from "@/assets/logo-new.png";

const CTA_URL = "#check-availability";

const HeroSection = () =>
<section className="relative min-h-screen flex flex-col items-center overflow-hidden">
    {/* Background image */}
    <img
      src={heroImg}
      alt="Happy dogs playing at A Furry Tail Ending"
      className="absolute inset-0 w-full h-full object-cover" />

    {/* Logo – flat overlay, top-center, no effects */}
    <img
      src={logo}
      alt="A Furry Tail Ending"
      className="relative z-10 h-40 md:h-56 w-auto mt-0"
    />

    {/* Content centered below logo */}
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex-1 flex flex-col items-center justify-center">
      <motion.p
        className="text-cream/90 font-body text-lg md:text-xl tracking-widest uppercase mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}>
        Premium Dog Daycare · Boarding · Grooming
      </motion.p>

      <motion.h1
        className="font-display text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}>
        Where All Dog Dreams{" "}
        <span className="italic font-medium">Come True</span>
      </motion.h1>

      <motion.p
        className="text-cream/80 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}>
        A safe, loving, and enriching environment where your furry family member
        will thrive every single day.
      </motion.p>

      <motion.a
        href={CTA_URL}
        className="inline-block px-10 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary/90 transition-all hover:-translate-y-0.5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7 }}>
        Check Availability
      </motion.a>
    </div>
  </section>;


export default HeroSection;