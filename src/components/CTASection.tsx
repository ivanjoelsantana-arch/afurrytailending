import { motion } from "framer-motion";

const CTA_URL = "https://afurrytailending.portal.gingrapp.com/public/login";

const CTASection = () => (
  <section id="check-availability" className="py-10 md:py-14 bg-primary relative overflow-hidden">
    {/* Decorative circles */}
    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary-foreground/5" />
    <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-primary-foreground/5" />

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        className="text-center max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="font-display text-3xl md:text-5xl text-primary-foreground mb-6">
          Ready to Give Your Pup{" "}
          <span className="italic">the Best?</span>
        </h2>
        <p className="text-primary-foreground/80 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Spots fill up fast! Reserve your dog's place in our enriching daycare,
          premium boarding, or expert grooming services today.
        </p>
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-12 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg tracking-wide hover:bg-primary-foreground/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
        >
          Check Availability
        </a>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
