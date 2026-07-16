import { motion } from "framer-motion";
import {
  Moon,
  TreePine,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImg from "@/assets/boarding-hero.avif";
import PersonalizedCareSection from "@/components/boarding/PersonalizedCareSection";
import SanctuaryGallery from "@/components/boarding/SanctuaryGallery";
import LogisticsPricingSection from "@/components/boarding/LogisticsPricingSection";

const GINGR_URL = "https://afurrytailending.portal.gingrapp.com/public/login";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 },
  }),
};

const features = [
  {
    icon: TreePine,
    title: "All-Day Play",
    description:
      "Every boarding stay includes full access to our 6,000 sqft outdoor play park and structured daycare activities—so they're happily tired by nightfall.",
  },
  {
    icon: Moon,
    title: "Restful Nights",
    description:
      "Every dog settles into their own private kennel for a calm, structured wind-down. Quiet surroundings and a consistent evening routine mean deep, undisturbed sleep every night.",
  },
  {
    icon: ShieldCheck,
    title: "Expert Care",
    description:
      "Our trained staff provides 24/7 supervision guided by our 'Social Sanctuary' philosophy—ensuring safety, enrichment, and genuine love around the clock.",
  },
];

const boardingVideos = [
  {
    src: "/videos/boarding-indoor.mp4",
    poster: "/videos/boarding-indoor-poster.jpg",
    label: "Inside Our Sanctuary",
  },
  {
    src: "/videos/boarding-rest.mp4",
    poster: "/videos/boarding-rest-poster.jpg",
    label: "Rest & Relaxation",
  },
];

const Boarding = () => (
  <main className="overflow-hidden">
    <Navbar />

    {/* ═══════════ HERO ═══════════ */}
    <section className="relative min-h-[85vh] flex items-center overflow-hidden mt-14">
      <img
        src={heroImg}
        alt="Dog relaxing in a cozy boarding suite"
        className="absolute inset-0 w-full h-full object-cover object-[center_calc(50%-50px)]"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center">
        <motion.p
          className="text-cream/90 font-body text-sm tracking-widest uppercase mb-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Premium Boarding
        </motion.p>
        <motion.h1
          className="font-display text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          A Home Away From Home:
          <br />
          <span className="italic font-medium">Premium Boarding in Altona</span>
        </motion.h1>
        <motion.p
          className="font-display text-xl md:text-[1.35rem] text-cream/90 max-w-2xl mx-auto mt-7 mb-10 leading-relaxed tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          To us, you're family. We care for your best friend exactly like our own.
        </motion.p>
        <motion.a
          href={GINGR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary/90 transition-all shadow-warm hover:shadow-xl hover:-translate-y-0.5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          Book Your Boarding Evaluation
        </motion.a>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>

    {/* ═══════════ VIDEO SHOWCASE ═══════════ */}
    <section className="py-10 md:py-14">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            See It For Yourself
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground">
            Life at <span className="italic">the Sanctuary</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {boardingVideos.map((v, i) => (
            <motion.figure
              key={v.src}
              className="rounded-2xl overflow-hidden shadow-card border border-border bg-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="aspect-[9/16] overflow-hidden">
                <video
                  src={v.src}
                  poster={v.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="py-3 px-4 text-center text-sm font-bold text-foreground">
                {v.label}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>

    {/* ═══════════ BOARDING EXPERIENCE ═══════════ */}
    <section className="py-10 md:py-14 bg-warm-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            The Experience
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            The Boarding <span className="italic">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            More than overnight care—a complete wellness retreat for your dog.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="bg-card rounded-xl p-7 text-center shadow-card hover:shadow-warm transition-shadow duration-300"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-5">
                <f.icon size={26} strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-lg text-foreground mb-2">
                {f.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ═══════════ PERSONALIZED CARE ═══════════ */}
    <PersonalizedCareSection />

    {/* ═══════════ GALLERY ═══════════ */}
    <SanctuaryGallery />

    {/* ═══════════ LOGISTICS & PRICING ═══════════ */}
    <LogisticsPricingSection />

    <Footer />
  </main>
);

export default Boarding;
