import { motion } from "framer-motion";
import {
  Home,
  Scissors,
  CheckCircle2,
  Smartphone,
  Mail,
  ChevronRight,
  CalendarDays,
  ShoppingBag,
  Bed,
  Heart,
  CreditCard,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 },
  }),
};

const logistics = [
  {
    icon: Smartphone,
    title: "Booking",
    text: "The easiest way to reserve a spot is through the Gingr Pet Parent app (Facility Code: 939034). We are also happy to assist you in person, over the phone, or via email.",
  },
  {
    icon: ShoppingBag,
    title: "Packing List",
    text: "Please pack enough food for the entire stay (plus a little extra) in a sealed, labeled container with feeding instructions. We provide all necessary bowls.",
  },
  {
    icon: Bed,
    title: "Personal Comfort",
    text: "You are welcome to bring bedding from home to help your dog settle in. Please note that we do not provide bedding for crates and cannot be held responsible for damaged personal items.",
  },
  {
    icon: Heart,
    title: "Social Preferences",
    text: "Whether your dog is a social butterfly or prefers a quiet, solo environment, they will receive the same high-quality, attentive care tailored to their needs.",
  },
  {
    icon: CreditCard,
    title: "Payment & Rates",
    text: "We accept all forms of payment. Please note that all pricing is calculated per calendar day, rather than per night or 24-hour period.",
  },
];

const LogisticsPricingSection = () => (
  <>
    {/* ═══════════ OUR APPROACH ═══════════ */}
    <section className="py-16 md:py-20 bg-muted/40">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
            <Home size={26} strokeWidth={1.8} />
          </div>
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Logistics &amp; Pricing
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            Our Unique Boarding <span className="italic">Approach</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            Your dog's comfort is personal to us. On evenings and weekends, our boarders stay at the home of our owner, Jessie Lavallee, in Altona. With large, securely fenced outdoor play areas at both our facility and home locations, your dog enjoys a seamless transition from daycare play to evening rest.
          </p>
        </motion.div>
      </div>
    </section>

    {/* ═══════════ PRICING CARDS ═══════════ */}
    <section className="py-16 md:py-20 bg-warm-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Rates
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Boarding <span className="italic">Rates</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Transparent pricing for every stay.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-6">
          {/* Standard Stay */}
          <motion.div
            className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border text-center"
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h3 className="font-display text-xl md:text-2xl text-foreground mb-2">
              Standard Stay
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Perfect for short getaways &amp; weekends
            </p>
            <p className="font-display text-4xl md:text-5xl text-primary mb-2">
              $45
            </p>
            <p className="text-muted-foreground text-sm">per calendar day</p>
            <div className="mt-6 pt-6 border-t border-border text-left">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Full Daycare access included</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Evening walk &amp; bedtime routine</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Photo updates during stay</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Extended Stay */}
          <motion.div
            className="bg-card rounded-2xl p-8 md:p-10 shadow-card border-2 border-primary/20 text-center relative"
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold tracking-wider uppercase px-4 py-1 rounded-full">
              Best Value
            </span>
            <h3 className="font-display text-xl md:text-2xl text-foreground mb-2">
              Extended Stay
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              For vacations &amp; longer trips (7+ days)
            </p>
            <p className="font-display text-4xl md:text-5xl text-primary mb-2">
              $35
            </p>
            <p className="text-muted-foreground text-sm">per calendar day</p>
            <div className="mt-6 pt-6 border-t border-border text-left">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Everything in Standard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Full Daycare access included</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>25% off Grooming services</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Calendar day note */}
        <motion.p
          className="text-center text-muted-foreground text-xs italic max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Pricing is calculated per calendar day, not per 24-hour period.
        </motion.p>
      </div>
    </section>

    {/* ═══════════ PREPARING FOR THEIR STAY ═══════════ */}
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          className="rounded-2xl p-8 md:p-12 border border-border shadow-card backdrop-blur-sm"
          style={{
            background:
              "linear-gradient(135deg, hsla(30, 20%, 99%, 0.85), hsla(38, 40%, 95%, 0.7))",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <CalendarDays className="w-6 h-6 text-accent" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-charcoal">
              Preparing for Their Stay
            </h2>
          </div>

          <div className="space-y-6">
            {logistics.map((item, i) => (
              <motion.div
                key={item.title}
                className="flex items-start gap-4"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <item.icon className="w-[18px] h-[18px] text-primary" />
                </div>
                <div>
                  <h4 className="font-display text-base text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA below card */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href="https://afurrytailending.portal.gingrapp.com/public/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary/90 transition-all shadow-warm hover:shadow-xl hover:-translate-y-0.5"
          >
            <Smartphone className="w-5 h-5" />
            Book via Gingr App
          </a>
          <p className="mt-4 text-muted-foreground text-sm">
            Questions?{" "}
            <a
              href="mailto:afurrytailending@gmail.com"
              className="text-primary font-semibold hover:underline"
            >
              Email us
            </a>
          </p>
        </motion.div>
      </div>
    </section>

    {/* ═══════════ GROOMING ADD-ON ═══════════ */}
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          className="rounded-2xl p-8 md:p-12 border border-accent/20 shadow-card bg-[hsl(38_40%_95%)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <Scissors className="w-6 h-6 text-accent" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-foreground">
              Fresh &amp; Clean for the Ride Home
            </h2>
          </div>

          <p className="font-body text-muted-foreground leading-relaxed mb-6">
            Enhance your dog's stay with our professional grooming services. Whether they need a simple nail trim and brush-out or a full bath and tidy, we'll ensure they return home looking and feeling their best. Our grooming schedule fills up quickly, so please book these services in advance.
          </p>

          <div className="rounded-xl bg-primary/5 border border-primary/15 p-5 flex items-start gap-3">
            <span className="text-2xl shrink-0">🐾</span>
            <p className="font-body text-foreground text-sm leading-relaxed">
              <span className="font-bold">Extended Stay Perk:</span> Receive{" "}
              <span className="font-bold text-primary">25% off</span> grooming
              services when your dog stays with us for 7 days or more.
            </p>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ═══════════ BOOKING & CONTACT CTA ═══════════ */}
    <section className="py-14 md:py-20 bg-primary relative overflow-hidden">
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
            Ready to Book Their Stay?
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Request a reservation through the Gingr Pet Parent App or reach out to us directly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href="https://afurrytailending.portal.gingrapp.com/public/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg tracking-wide hover:bg-primary-foreground/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              <Smartphone className="w-5 h-5" />
              Request a Reservation
            </a>
            <a
              href="/daycare#facilities"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary-foreground/10 transition-all"
            >
              View Our Facilities
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          <p className="text-primary-foreground/70 text-sm">
            Facility Code: <strong className="text-primary-foreground/90">939034</strong>
          </p>
          <p className="text-primary-foreground/60 text-sm mt-3 flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" />
            Questions?{" "}
            <a
              href="mailto:afurrytailending@gmail.com"
              className="underline hover:text-primary-foreground/90 transition-colors"
            >
              afurrytailending@gmail.com
            </a>{" "}
            or talk to us in person.
          </p>
        </motion.div>
      </div>
    </section>
  </>
);

export default LogisticsPricingSection;
