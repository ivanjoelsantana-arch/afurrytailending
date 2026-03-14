import { motion } from "framer-motion";
import { Heart, Users, Shield, Smile } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Enriching Lives",
    description: "Every day is filled with love, play, and purpose — designed to nurture your dog's emotional well-being.",
  },
  {
    icon: Users,
    title: "Socialization",
    description: "Carefully supervised group play helps build confidence, manners, and lifelong social skills.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Fully trained staff, secure facilities, and individualized care plans keep your pup safe and sound.",
  },
  {
    icon: Smile,
    title: "Structured Play",
    description: "From agility courses to sensory games, every activity is thoughtfully crafted for maximum joy.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const AboutSection = () => (
  <section id="about" className="py-10 md:py-14 bg-warm-gradient">
    <div className="container mx-auto px-4">
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">The Experience</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
          More Than Daycare —{" "}
          <span className="italic">An Enriched Life</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          At A Furry Tail Ending, we don't just watch your dog — we enrich their
          life. Every moment is an opportunity for growth, connection, and pure
          happiness.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            className="bg-card rounded-xl p-8 text-center shadow-card hover:shadow-warm transition-shadow duration-300"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-5">
              <b.icon size={28} strokeWidth={1.8} />
            </div>
            <h3 className="font-display text-xl text-foreground mb-3">{b.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{b.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
