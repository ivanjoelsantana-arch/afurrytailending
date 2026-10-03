import { motion } from "framer-motion";
import heroImg from "@/assets/hero-dogs-new.jpg";
import logo from "@/assets/logo-new.png";
import { useIntroRevealed } from "@/hooks/use-intro-revealed";

const CTA_URL = "https://afurrytailending.portal.gingrapp.com/public/login";

const HeroSection = () => {
  // Hold the entrance animations until the intro loader has opened
  const revealed = useIntroRevealed();

  return (
<section className="relative min-h-screen flex flex-col overflow-hidden my-[54px]">
    {/* Background image — anchored center-right to keep subjects visible */}
    <motion.img
    src={heroImg}
    alt="Happy dogs playing at A Furry Tail Ending"
    className="absolute inset-0 w-full h-full object-cover object-center lg:object-[70%_75%]"
    initial={{ scale: 1.03 }}
    animate={revealed ? { scale: 1 } : undefined}
    transition={{ duration: 2.2, ease: [0.25, 0.1, 0.25, 1] }} />

    <div className="absolute inset-0 bg-hero-overlay" />

    {/* Logo — top-left corner */}
    <motion.img
    src={logo}
    alt="A Furry Tail Ending"
    className="absolute z-10 top-8 left-8 md:top-10 md:left-10 h-20 md:h-40 w-auto opacity-60"
    initial={{ opacity: 0, scale: 0.85 }}
    animate={revealed ? { opacity: 1, scale: 1 } : undefined}
    transition={{ duration: 0.8, ease: "easeOut" }} />
  
  

    {/* Headline + CTA centered in remaining space */}
    <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
      <motion.p
      className="text-cream/90 font-body text-lg md:text-xl tracking-widest uppercase mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={revealed ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: 0.4, duration: 0.7 }}>
        Professional Grooming · Dog Daycare · Boarding · Retail                    
      </motion.p>

      <motion.h1
      className="font-display text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6"
      initial={{ opacity: 0, y: 30 }}
      animate={revealed ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: 0.6, duration: 0.8 }}>
        Where All Dog Dreams{" "}
        <span className="italic font-medium">Come True</span>
      </motion.h1>

      <motion.p
      className="text-cream/80 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10"
      initial={{ opacity: 0, y: 20 }}
      animate={revealed ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: 0.9, duration: 0.7 }}>
        A safe, loving, and enriching environment where your furry family member
        will thrive every single day.
      </motion.p>

      <motion.a
      href={CTA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block px-10 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary/90 transition-all shadow-warm hover:shadow-xl hover:-translate-y-0.5"
      initial={{ opacity: 0, y: 20 }}
      animate={revealed ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: 1.1, duration: 0.7 }}>
        Check Availability
      </motion.a>
    </div>

    {/* Bottom fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>
  );
};

export default HeroSection;