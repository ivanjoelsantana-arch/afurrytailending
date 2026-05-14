import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import groomingImg from "@/assets/grooming-v2.jpg";
import daycareImg from "@/assets/daycare-v2.jpg";
import boardingImg from "@/assets/boarding-new.jpg";

const CTA_URL = "#check-availability";

const services = [
  {
    image: groomingImg,
    title: "Grooming",
    description:
      "Full-service spa treatments from bath & brush to breed-specific styling. Your pup leaves looking and feeling their absolute best.",
  },
  {
    image: daycareImg,
    title: "Daycare",
    description:
      "A full day of structured play, socialization, and enrichment activities supervised by our expert team of dog lovers.",
  },
  {
    image: boardingImg,
    title: "Boarding",
    description:
      "Overnight stays in cozy, home-like suites with evening cuddles, bedtime routines, and round-the-clock care.",
  },
];

const ServicesSection = () => {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-10 md:py-14 bg-warm-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Our Services</p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Tailored Care for{" "}
            <span className="italic">Every Pup</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Whether it's a day of play, a pampering session, or an overnight stay —
            we've got your best friend covered.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => {
            const linkMap: Record<string, string> = {
              Grooming: "/services",
              Daycare: "/daycare",
              Boarding: "/boarding",
            };
            const link = linkMap[s.title];
            const isInteractive = !!link;
            const card = (
              <motion.div
                key={s.title}
                className={`bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-warm transition-all duration-300 group ${
                  isInteractive ? "cursor-pointer hover:-translate-y-1" : ""
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                onClick={isInteractive ? () => { navigate(link); window.scrollTo(0, 0); } : undefined}
              >
                <div className="overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-display text-2xl text-foreground mb-3">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.description}</p>
                  <span
                    className="text-primary font-bold text-sm tracking-wide hover:text-primary/80 transition-colors"
                  >
                    {isInteractive ? "Learn More →" : "Book Appointment →"}
                  </span>
                </div>
              </motion.div>
            );
            return card;
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
