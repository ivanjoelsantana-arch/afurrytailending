import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import storytellingImg from "@/assets/boarding-storytelling.png";

const pillLabels = ["Trail Adventures", "Evening Movies", "Sniffaris"];

const PersonalizedCareSection = () => (
  <section className="py-20 md:py-28 bg-warm-gradient">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
        {/* Image */}
        <motion.div
          className="relative rounded-2xl overflow-hidden shadow-warm"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={storytellingImg}
            alt="Happy dog relaxing on a cozy deck with a gazebo"
            className="w-full h-[400px] md:h-[520px] object-cover"
            loading="lazy"
            width={896}
            height={1152}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Their Stay, Their Way
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[2.65rem] text-foreground leading-snug mb-6">
            Personalized Care for Every{" "}
            <span className="italic">Personality</span>
          </h2>

          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Whether your dog is a social butterfly or prefers the quiet life,
              their stay is tailored entirely to what makes them happiest.
            </p>
            <p>
              Our boarders spend their days enjoying our expansive yards—whether
              that's active play with new friends or peaceful private time. You
              might find your dog sunbathing on the deck, curled up on a couch in
              our screened-in gazebo, or even joining us inside the house for an
              evening movie.
            </p>
            <p>
              For those who love to explore, we are more than happy to take your
              dog on a walk through town or on a trail adventure. We also offer
              curated enrichment activities, such as sniffaris, puzzles, or
              specialty chews, available at your request.
            </p>
          </div>

          {/* Pill badges */}
          <div className="flex flex-wrap gap-2.5 mt-6 mb-6">
            {pillLabels.map((label) => (
              <Badge
                key={label}
                variant="secondary"
                className="px-4 py-1.5 text-xs font-semibold tracking-wide bg-charcoal/10 text-foreground border-0"
              >
                {label}
              </Badge>
            ))}
          </div>

          <p className="font-display text-lg text-foreground font-semibold italic">
            Whatever makes your dog happiest, we are happy to do for them.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default PersonalizedCareSection;
