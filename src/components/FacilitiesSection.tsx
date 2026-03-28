import { motion } from "framer-motion";
import outdoorImg from "@/assets/facility-outdoor.jpg";
import indoorImg from "@/assets/facility-indoor.jpg";

const FacilitiesSection = () => (
  <section id="facilities" className="py-10 md:py-14 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        className="text-center max-w-3xl mx-auto mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Our Facilities</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
          A Paradise Built{" "}
          <span className="italic">for Play</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Our 6,000 sq ft fully fenced outdoor play park and climate-controlled
          indoor spaces provide the perfect environment for every season.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 overflow-hidden">
        <motion.div
          className="relative rounded-2xl overflow-hidden group w-full"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="aspect-[4/5] md:aspect-[4/3] relative">
            <img
              src={outdoorImg}
              alt="6000 sqft outdoor dog play park"
              className="absolute inset-0 w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-charcoal/60">
            <h3 className="font-display text-2xl text-cream mb-2">Outdoor Play Park</h3>
            <p className="text-cream/80 text-sm">
              6,000 sq ft of fully fenced green space with agility equipment and
              shaded rest areas.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="relative rounded-2xl overflow-hidden group w-full"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="aspect-[4/5] md:aspect-[4/3] relative">
            <img
              src={indoorImg}
              alt="Climate-controlled indoor facility"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h3 className="font-display text-2xl text-cream mb-2">Indoor Play Areas</h3>
            <p className="text-cream/80 text-sm">
              Climate-controlled spaces with comfortable rest zones and supervised
              play rooms.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default FacilitiesSection;
