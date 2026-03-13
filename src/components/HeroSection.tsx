import { motion } from "framer-motion";
import heroImg from "@/assets/hero-dogs.jpg";
import logo from "@/assets/logo-new.png";

const CTA_URL = "#check-availability";

const HeroSection = () =>
<section className="relative min-h-screen flex flex-col overflow-hidden my-[54px]">
    {/* Background image */}
    <img
    src={heroImg}
    alt="Happy dogs playing at A Furry Tail Ending"
    className="absolute inset-0 w-full h-full object-cover" />

    <div className="absolute inset-0 bg-hero-overlay" />

    {/* Logo — positioned higher, unlinked from hero flow */}
    <motion.img
      src={logo}
      alt="A Furry Tail Ending"
      className="absolute top-0 left-1/2 -translate-x-1/2 z-20 h-40 md:h-56 w-auto -mt-8"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    />
  
  

    {/* Headline + CTA centered in remaining space */}
    <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
      <motion.p
      className="text-cream/90 font-body text-lg md:text-xl tracking-widest uppercase mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.7 }}>
        Premium Grooming · Dog Daycare · Boarding                    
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
      className="inline-block px-10 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary/90 transition-all shadow-warm hover:shadow-xl hover:-translate-y-0.5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.7 }}>
        Check Availability
      </motion.a>
    </div>

    {/* Bottom fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>;


export default HeroSection;