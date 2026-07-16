import { useEffect, useRef, useState, Fragment } from "react";
import { motion, useMotionValue } from "framer-motion";
import {
  Users,
  Activity,
  Brain,
  Heart,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  TreePine,
  Footprints,
  Dumbbell,
  UtensilsCrossed,
  Star,
  Clock,
  Phone,
  ChevronRight,
  Scissors,
  PawPrint,
  CalendarDays,
  CreditCard,
  Smartphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImg from "@/assets/daycare-hero.jpg";
import facilityBuildingImg from "@/assets/facility-building.jpg";
import playParkImg from "@/assets/daycare-play-park.jpg";
import ff1 from "@/assets/freedom-friday-1.jpg";
import ff2 from "@/assets/freedom-friday-2.jpg";
import ff3 from "@/assets/freedom-friday-3.jpg";
import ff4 from "@/assets/freedom-friday-4.jpg";
import ff5 from "@/assets/freedom-friday-5.jpg";
import ff6 from "@/assets/freedom-friday-6.jpg";
import ff7 from "@/assets/freedom-friday-7.jpg";
import ff8 from "@/assets/freedom-friday-8.jpg";
import ff9 from "@/assets/freedom-friday-9.jpg";
import ff10 from "@/assets/freedom-friday-10.jpg";
import ff11 from "@/assets/freedom-friday-11.jpg";
import ff12 from "@/assets/freedom-friday-12.jpg";
import adventureWalkThumb from "@/assets/adventure-walk-thumb.png";
import { AnimatePresence } from "framer-motion";

const GINGR_URL = "https://afurrytailending.portal.gingrapp.com/public/login";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 },
  }),
};

/* ── Benefits ── */
const benefits = [
  {
    icon: Users,
    title: "Socialization",
    description:
      "Supervised group play builds confidence, teaches healthy boundaries, and creates lasting friendships.",
  },
  {
    icon: Activity,
    title: "Exercise",
    description:
      "From high-energy play in our 6,000 sqft park to structured movement, we ensure your dog stays active, healthy, and physically fulfilled.",
  },
  {
    icon: Brain,
    title: "Species-Specific Language",
    description:
      "Our team reads canine body language fluently, ensuring every interaction stays safe and positive.",
  },
  {
    icon: Heart,
    title: "Calm State of Mind",
    description:
      "Balanced routines of play, rest, and enrichment keep your dog relaxed and content all day.",
  },
  {
    icon: ShieldCheck,
    title: "Basic Manners",
    description:
      "Through consistent structure, dogs naturally reinforce good habits like waiting, sharing, and gentle play.",
  },
  {
    icon: GraduationCap,
    title: "Trained Staff Support",
    description:
      "Every team member is trained in dog behaviour, first aid, and enrichment facilitation.",
  },
];

/* ── Subscription tiers ── */
const subscriptions = [
  { days: 8, price: "$224", perDay: "$28" },
  { days: 10, price: "$270", perDay: "$27" },
  { days: 15, price: "$375", perDay: "$25" },
  { days: 20, price: "$400", perDay: "$20" },
];

/* ── Daycare Videos ── */
const daycareVideos = [
  {
    src: "/videos/daycare-playpark.mp4",
    poster: "/videos/daycare-playpark-poster.jpg",
    label: "Our 6,000 sqft Play Park",
  },
  {
    src: "/videos/daycare-yard.mp4",
    poster: "/videos/daycare-yard-poster.jpg",
    label: "Group Play, Supervised",
  },
  {
    src: "/videos/daycare-field.mp4",
    poster: "/videos/daycare-field-poster.jpg",
    label: "Adventure Romps",
  },
];

/* ── Freedom Friday Photos ── */
const freedomFridayPhotos = [
  ff1, ff2, ff3, ff4, ff5, ff6, ff7, ff8, ff9, ff10, ff11, ff12,
];
const freedomFridayLoopPhotos = [...freedomFridayPhotos, ...freedomFridayPhotos];

/* ── Add-ons ── */
const addOns = [
  {
    id: "adventure-walk",
    icon: TreePine,
    title: "1-Hour Private Adventure Walk",
    price: "$25.00",
    description:
      "Available to everyone! A personalized, one-on-one enrichment adventure tailored to your dog's favorite activities.",
    expandable: true,
    detail:
      "Designed with each dog in mind, these walks are fully customized—from sniffaris and nature pond swims to local pet store visits, games of fetch, or off-leash freedom. We focus on one-on-one quality time to enrich your dog's life.",
    
  },
  {
    id: "group-walk",
    icon: Footprints,
    title: "Group Walk",
    price: "$15",
    description:
      "A fun 30-minute social stroll with a small, compatible group of pups.",
  },
  {
    id: "brain-games",
    icon: Brain,
    title: "Brain Games",
    price: "$3",
    description:
      "Puzzle toys and cognitive challenges that tire the mind as much as the body.",
  },
  {
    id: "treadmill",
    icon: Dumbbell,
    title: "Treadmill Session",
    price: "$5",
    description:
      "Controlled cardio on a dog-safe treadmill — perfect for high-energy breeds.",
  },
  {
    id: "food-enrichment",
    icon: UtensilsCrossed,
    title: "Gourmet Food Enrichment",
    price: "$5",
    description:
      "Lick mats, snuffle mats, and frozen treats designed to engage and delight.",
  },
  {
    id: "kennel-chew",
    icon: Heart,
    title: "Kennel Chew",
    price: "10% off retail",
    description:
      "Keep your pup happily occupied during rest time with a premium chew — available at 10% off regular retail price when added to any daycare visit.",
  },
];

const Daycare = () => {
  const [expandedAddon, setExpandedAddon] = useState<string | null>(null);
  const carouselViewportRef = useRef<HTMLDivElement>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const [dragLimit, setDragLimit] = useState(0);
  const [isDraggingCarousel, setIsDraggingCarousel] = useState(false);
  const carouselX = useMotionValue(0);
  const autoGlideFrameRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const updateCarouselMeasurements = () => {
      const viewport = carouselViewportRef.current;
      const track = carouselTrackRef.current;

      if (!viewport || !track) {
        return;
      }

      const loopWidth = track.scrollWidth / 2;
      setDragLimit(loopWidth);

      let currentX = carouselX.get();
      while (currentX <= -loopWidth && loopWidth > 0) {
        currentX += loopWidth;
      }
      while (currentX > 0 && loopWidth > 0) {
        currentX -= loopWidth;
      }
      carouselX.set(currentX);
    };

    updateCarouselMeasurements();
    window.addEventListener("resize", updateCarouselMeasurements);

    return () => {
      window.removeEventListener("resize", updateCarouselMeasurements);
    };
  }, [carouselX]);

  useEffect(() => {
    const runAutoGlide = (time: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = time;
      }

      const delta = time - lastFrameTimeRef.current;
      lastFrameTimeRef.current = time;

      if (!isDraggingCarousel && dragLimit > 0) {
        let nextX = carouselX.get() - delta * 0.035;

        if (nextX <= -dragLimit) {
          nextX += dragLimit;
        }

        carouselX.set(nextX);
      }

      autoGlideFrameRef.current = window.requestAnimationFrame(runAutoGlide);
    };

    autoGlideFrameRef.current = window.requestAnimationFrame(runAutoGlide);

    return () => {
      if (autoGlideFrameRef.current !== null) {
        window.cancelAnimationFrame(autoGlideFrameRef.current);
      }
      lastFrameTimeRef.current = null;
    };
  }, [carouselX, dragLimit, isDraggingCarousel]);

  const handleCarouselDragEnd = () => {
    setIsDraggingCarousel(false);

    if (dragLimit <= 0) {
      return;
    }

    let normalizedX = carouselX.get();
    while (normalizedX <= -dragLimit) {
      normalizedX += dragLimit;
    }
    while (normalizedX > 0) {
      normalizedX -= dragLimit;
    }

    carouselX.set(normalizedX);
  };

  return (
    <main className="overflow-hidden">
      <Navbar />

    {/* ═══════════ HERO ═══════════ */}
    <section className="relative min-h-[85vh] flex items-center overflow-hidden mt-14">
      <img
        src={heroImg}
        alt="Happy dogs playing at daycare"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center">
        <motion.p
          className="text-cream/90 font-body text-sm tracking-widest uppercase mb-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Dog Daycare
        </motion.p>
        <motion.h1
          className="font-display text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          More Than Just Daycare—
          <br />
          <span className="italic font-medium">A Social Sanctuary.</span>
        </motion.h1>
        <motion.p
          className="text-cream/80 font-body text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          From our 6,000 sqft outdoor play park to structured enrichment, we
          provide a safe and fulfilling environment for your dog to thrive.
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
          Book Your Evaluation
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
            A Day at <span className="italic">Daycare</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {daycareVideos.map((v, i) => (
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

    {/* ═══════════ BENEFITS ═══════════ */}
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
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Built for <span className="italic">Their Best Life</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              className="bg-card rounded-xl p-7 text-center shadow-card hover:shadow-warm transition-shadow duration-300"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-5">
                <b.icon size={26} strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-lg text-foreground mb-2">
                {b.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {b.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ═══════════ PLAY PARK FEATURE ═══════════ */}
    <section className="relative min-h-[50vh] flex items-center overflow-hidden">
      <img
        src={playParkImg}
        alt="Dogs playing in our expansive 6,000 sqft outdoor play park"
        className="absolute inset-0 w-full h-full object-cover brightness-110"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative z-10 container mx-auto px-4 py-10 md:py-14 text-center">
        <motion.h2
          className="font-display text-3xl md:text-5xl lg:text-6xl text-cream leading-tight drop-shadow-lg"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Expansive Fun in Our New{" "}
          <span className="italic font-medium">6,000 sqft</span>{" "}
          <br className="hidden md:block" />
          Fenced Outdoor Play Park!
        </motion.h2>
      </div>

      <div className="absolute -bottom-px left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>

    {/* ═══════════ EVALUATION INFO ═══════════ */}
    <section className="py-10 md:py-14">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          className="bg-card rounded-2xl shadow-card p-8 md:p-12 border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <PawPrint className="w-6 h-6 text-accent" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-foreground">
              New Client Evaluation & Policies
            </h2>
          </div>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <p className="mb-4">
                Your dog's first day includes a gentle evaluation to ensure they are the perfect fit for our pack. We assess:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span><strong className="text-foreground">Kennel Manners:</strong> Can your dog settle comfortably in a kennel?</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span><strong className="text-foreground">Overall Comfort:</strong> How well do they adjust to our environment?</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span><strong className="text-foreground">Safety & Temperament:</strong> We maintain a strictly zero-aggression policy.</span>
                </li>
              </ul>
            </div>
            <p>
              We understand that some dogs may need a little extra time to adjust to a new pack. We are committed to working patiently with your pet to ensure a positive and enriching experience for everyone.
            </p>
            <div className="pt-4 border-t border-border">
              <h3 className="font-display text-lg text-foreground mb-3">Additional Notes</h3>
              <ul className="space-y-3 ml-4">
                <li className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span><strong className="text-foreground">Feeding:</strong> If your dog will be here during mealtime, feel free to pack their food in a container clearly labeled with their name and feeding schedule.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span><strong className="text-foreground">Grooming Add-ons:</strong> We offer nail trims, baths, and brush-outs during their daycare day. Please request these in advance, as our grooming schedule fills up quickly.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ═══════════ PRICING ═══════════ */}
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
            Pricing
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Subscribe &amp; <span className="italic">Save</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose a monthly plan that fits your schedule.
          </p>
        </motion.div>

        {/* ── Regular Daycare ── */}
        <motion.h3
          className="font-display text-2xl md:text-3xl text-foreground text-center mb-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Regular Daycare
        </motion.h3>

        {/* Subscription Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto mb-8">
          {subscriptions.map((t, i) => (
            <motion.div
              key={t.days}
              className="bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-warm transition-all duration-300 border border-border"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-2">
                {t.days} Days / Month
              </p>
              <p className="font-display text-4xl text-foreground mb-1">
                {t.price}
              </p>
              <p className="text-muted-foreground text-sm">
                {t.perDay} per day
              </p>
            </motion.div>
          ))}
        </div>

        {/* Single Day + Fairy Tail Day */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-10">
          {/* Single Day */}
          <motion.div
            className="bg-card rounded-2xl p-8 shadow-card border border-border"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-2">
              Single Day Rate
            </p>
            <p className="font-display text-5xl text-foreground mb-2">$30</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Perfect for the occasional visit. Full-day access to play, rest,
              and socialization.
            </p>
          </motion.div>

          {/* Fairy Tail Day */}
          <motion.div
            className="relative bg-primary rounded-2xl p-8 shadow-warm text-primary-foreground overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-primary-foreground/5" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5" />
                <p className="font-bold text-sm tracking-widest uppercase">
                  Fairy Tail Days
                </p>
              </div>
              <div className="mb-3">
                <p className="font-display text-4xl">$272.00</p>
                <p className="text-primary-foreground/70 text-sm">($68/day | Valued at $82/day)</p>
              </div>
              <p className="text-primary-foreground/80 text-sm leading-relaxed mb-4">
                A 4-day package of the ultimate daycare experience. Every day includes:
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 shrink-0 text-primary-foreground/60 mt-0.5" />
                  <span><strong>Full Day Care:</strong> A full day of supervised daycare.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 shrink-0 text-primary-foreground/60 mt-0.5" />
                  <span><strong>Fitness:</strong> Pack walk, private adventure walk, or treadmill session.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 shrink-0 text-primary-foreground/60 mt-0.5" />
                  <span><strong>Enrichment:</strong> Food-based enrichment activity.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 shrink-0 text-primary-foreground/60 mt-0.5" />
                  <span><strong>Grooming:</strong> Nail trim.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 shrink-0 text-primary-foreground/60 mt-0.5" />
                  <span><strong>Personalized Play:</strong> One-on-one activity tailored to what your dog loves.</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* ── Daycare + Walk Bundle ── */}
        <motion.h3
          className="font-display text-2xl md:text-3xl text-foreground text-center mb-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Daycare + Group Walk Bundle
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-10">
          {/* 8-Day Walk Bundle */}
          <motion.div
            className="relative bg-card rounded-2xl p-8 shadow-card border border-border overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-2">
              Daycare + Group Walks (8 Days)
            </p>
            <p className="font-display text-5xl text-foreground mb-2">$344.00</p>
            <p className="text-muted-foreground text-sm">$43/day</p>
          </motion.div>

          {/* 10-Day Walk Bundle */}
          <motion.div
            className="relative bg-card rounded-2xl p-8 shadow-card border border-border overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-2">
              Daycare + Group Walks (10 Days)
            </p>
            <p className="font-display text-5xl text-foreground mb-2">$400.00</p>
            <p className="text-muted-foreground text-sm">$40/day</p>
          </motion.div>
        </div>

        {/* ── The Active & Adventure Club ── */}
        <motion.h3
          className="font-display text-2xl md:text-3xl text-foreground text-center mb-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The Active &amp; Adventure Club
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {/* Combo Walks */}
          <motion.div
            className="bg-card rounded-2xl p-8 shadow-card border border-border"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-2">
              Combo Walks
            </p>
            <p className="font-display text-5xl text-foreground mb-2">$290.00</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Purchase 4 Group Walks + 4 Private Adventure Walks and receive 1 of each <strong className="text-foreground">FREE!</strong>
            </p>
          </motion.div>

          {/* Private Adventure Walks */}
          <motion.div
            className="bg-card rounded-2xl p-8 shadow-card border border-border"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-2">
              Private Adventure Walks
            </p>
            <p className="font-display text-5xl text-foreground mb-2">$220.00</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Purchase 4 Private Adventure Walks and receive 1 <strong className="text-foreground">FREE!</strong>
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* ═══════════ FREEDOM FRIDAY ═══════════ */}
    <section className="py-10 md:py-14 overflow-hidden">
      {/* Marquee Carousel */}
      <div className="mb-8">
        <div
          ref={carouselViewportRef}
          className="overflow-hidden touch-pan-y select-none [scrollbar-width:none] [-ms-overflow-style:none]"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
          aria-label="Freedom Friday photo carousel"
        >
          <motion.div
            ref={carouselTrackRef}
            className="flex w-max gap-4 px-2 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: -dragLimit, right: 0 }}
            dragElastic={0}
            dragMomentum={true}
            dragTransition={{ power: 0.24, timeConstant: 320, bounceStiffness: 1000, bounceDamping: 90 }}
            onDragStart={() => setIsDraggingCarousel(true)}
            onDragEnd={handleCarouselDragEnd}
            style={{ x: carouselX }}
          >
            {freedomFridayLoopPhotos.map((photo, i) => (
              <div
                key={i}
                className="w-72 h-48 md:w-96 md:h-64 rounded-xl overflow-hidden shrink-0"
              >
                <img
                  src={photo}
                  alt={`Freedom Friday adventure ${(i % freedomFridayPhotos.length) + 1}`}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Freedom Friday */}
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Weekly Feature
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Freedom <span className="italic">Friday</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Every Friday, we host our 'Freedom Friday' pack adventure! To participate, dogs must be e-collar trained. We also offer one spot per Friday for a long-line-trained dog; please contact our staff in advance to reserve this space.
          </p>
        </motion.div>
      </div>
    </section>

    {/* ═══════════ ADD-ONS ═══════════ */}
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
            Enrichment &amp; Add-Ons
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Upgrade <span className="italic">Their Day</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Pair any add-on with daycare for the ultimate experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {addOns.map((a, i) => {
            const isExpanded = expandedAddon === a.id;
            const isExpandable = 'expandable' in a && a.expandable;

            return (
              <motion.div
                key={a.id}
                className="bg-card rounded-2xl p-7 shadow-card hover:shadow-warm transition-all duration-300 border border-border flex flex-col"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <a.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground leading-snug">
                      {a.title}
                    </h3>
                    <p className="text-primary font-bold text-sm">{a.price}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {a.description}
                </p>

                {isExpandable && (
                  <>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-muted-foreground text-sm leading-relaxed mt-3 pt-3 border-t border-border">
                            {'detail' in a ? a.detail : ''}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <button
                      onClick={() => setExpandedAddon(isExpanded ? null : a.id)}
                      className="mt-4 text-primary font-bold text-xs tracking-wide uppercase hover:text-primary/80 transition-colors self-start flex items-center gap-1"
                    >
                      {isExpanded ? "Show Less" : "Learn More"}
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-90" : ""}`} />
                    </button>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>

    {/* ═══════════ SPECIAL PROGRAMS ═══════════ */}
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
            Special Programs
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Go <span className="italic">Beyond Daycare</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Leash Training */}
          <motion.div
            className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-start gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground">
                  Leash Training Program
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Get your dog ready to join the pack with our 8-week structured program.
                </p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">Total Investment: $520</strong> (Includes 8 weekly group walks at $40/each + $200 program fee)
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span><strong>Pro-Led Training:</strong> 8 days of daycare with Jessie focused on loose leash manners.</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span><strong>Owner Coaching:</strong> A 1-hour private session to master walking confidently in the real world.</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span><strong>Gear:</strong> Professional walking tool included.</span>
              </li>
            </ul>
          </motion.div>

          {/* Grooming + Daycare Combo */}
          <motion.div
            className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-start gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Scissors className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground">
                  Grooming &amp; Daycare Bundles
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Make your dog's day extra special—and save money—by bundling services!
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span><strong>Daycare Perk:</strong> Book a bath &amp; tidy or full groom and add daycare for only <strong className="text-foreground">$20</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span><strong>Enrichment Bonus:</strong> Get <strong className="text-foreground">$10 off</strong> any Group Walk or Private Adventure Walk when booked on the same day as a grooming service.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>

    {/* ═══════════ FACILITY PHOTO ═══════════ */}
    <section className="relative">
      <img
        src={facilityBuildingImg}
        alt="A Furry Tail Ending facility with branded van"
        className="w-full h-72 md:h-[75vh] object-cover object-top"
      />
      <div className="absolute bottom-0 left-0 right-0 h-[20%] bg-gradient-to-t from-background to-transparent" />
    </section>

    {/* ═══════════ HOURS & LOGISTICS ═══════════ */}
    <section className="py-16 md:py-20 bg-muted/40">
      <div className="container mx-auto px-4 flex justify-center">
        <motion.div
          className="w-full max-w-xl bg-card rounded-2xl p-8 md:p-10 border border-border shadow-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Clock className="w-5 h-5 text-primary" />
            <h3 className="font-display text-xl md:text-2xl text-foreground">
              Hours &amp; Logistics
            </h3>
          </div>

          <dl className="space-y-6">
            <div className="flex gap-3">
              <dt className="shrink-0 mt-1">
                <CalendarDays className="w-4 h-4 text-accent" />
                <span className="sr-only">Hours</span>
              </dt>
              <dd className="text-foreground text-sm leading-relaxed">
                <strong className="font-semibold">Hours:</strong> Monday – Friday, 7:30 AM – 6:00 PM. Saturday daycare is available by request—please inquire to book.
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="shrink-0 mt-1">
                <Smartphone className="w-4 h-4 text-primary" />
                <span className="sr-only">Booking</span>
              </dt>
              <dd className="text-foreground text-sm leading-relaxed">
                <strong className="font-semibold">Booking:</strong> Reserve your spot via the Gingr Pet Parent app (Facility Code: 939034), by phone, or in person. Same-day bookings are welcome based on availability!
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="shrink-0 mt-1">
                <CreditCard className="w-4 h-4 text-primary" />
                <span className="sr-only">Payment</span>
              </dt>
              <dd className="text-foreground text-sm leading-relaxed">
                <strong className="font-semibold">Payment:</strong> We accept all major forms of payment.
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>

    {/* ═══════════ CANCELLATION POLICY ═══════════ */}
    <section className="py-[42px] md:py-[50px]">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible>
            <AccordionItem value="policy" className="border rounded-2xl px-6 md:px-8 border-border">
              <AccordionTrigger className="hover:no-underline py-5">
                <span className="font-display text-lg md:text-xl text-foreground">
                  Cancellation &amp; Appointment Policy
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 text-muted-foreground text-sm leading-relaxed pb-2">
                  <p className="font-normal">
                    We kindly ask for <strong className="text-foreground">at least 24 hours' notice</strong> for any
                    cancellations or rescheduling. Late cancellations or no-shows
                    may be subject to a fee.
                  </p>
                  <p>
                    If we do not receive notice or insufficient notice, you will be charged 50% of your original appointment to cover our time before another appointment can be made.
                  </p>
                  <p>
                    If there are two no-shows or insufficient cancellations, the missed appointment needs to be paid in full before another can be made. We will also ask to have a credit card kept on file.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>
    </section>

    {/* ═══════════ CTA ═══════════ */}
    <section className="py-10 md:py-14 bg-primary relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary-foreground/5" />
      <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-primary-foreground/5" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-4">
            Ready to Join the Pack?
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Book your pup's evaluation today and see why dogs love coming back.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:2043049229"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg tracking-wide hover:bg-primary-foreground/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              204-304-9229
            </a>
            <a
              href={GINGR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary-foreground/10 transition-all"
            >
              Book Evaluation
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>

    <Footer />
  </main>
  );
};

export default Daycare;
