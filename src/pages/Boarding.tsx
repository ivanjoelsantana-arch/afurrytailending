import { motion } from "framer-motion";
import {
  Home,
  TreePine,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImg from "@/assets/boarding-hero.avif";
import PersonalizedCareSection from "@/components/boarding/PersonalizedCareSection";
import LogisticsPricingSection from "@/components/boarding/LogisticsPricingSection";
import heroImg from "@/assets/boarding-hero.avif";
import PersonalizedCareSection from "@/components/boarding/PersonalizedCareSection";

const GINGR_URL = "#check-availability";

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
    icon: Home,
    title: "Cozy Suites",
    description:
      "Temperature-controlled, home-like suites with plush bedding, evening cuddles, and calming bedtime routines so your pup sleeps soundly every night.",
  },
  {
    icon: TreePine,
    title: "All-Day Play",
    description:
      "Every boarding stay includes full access to our 6,000 sqft outdoor play park and structured daycare activities—so they're happily tired by nightfall.",
  },
  {
    icon: ShieldCheck,
    title: "Expert Care",
    description:
      "Our trained staff provides 24/7 supervision guided by our 'Social Sanctuary' philosophy—ensuring safety, enrichment, and genuine love around the clock.",
  },
];

const whatToBring = [
  "Food in labeled containers with feeding instructions",
  "Their favourite blanket or comfort item",
  "Any medications with written dosage instructions",
  "Proof of current vaccinations (if not already on file)",
];

const vaccinations = [
  "Rabies (current)",
  "Distemper / Parvo (DHPP — current)",
  "Bordetella (within the last 12 months)",
  "Flea, tick & lice prevention must be up to date",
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

    {/* ═══════════ BOOKING & LOGISTICS ═══════════ */}
    <section className="py-16 md:py-20 bg-muted/40">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Logistics
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
            Booking &amp; <span className="italic">Logistics</span>
          </h2>
        </motion.div>

        <div className="flex justify-center">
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
                Hours &amp; Details
              </h3>
            </div>

            <dl className="space-y-6">
              <div className="flex gap-3">
                <dt className="shrink-0 mt-1">
                  <CalendarDays className="w-4 h-4 text-accent" />
                  <span className="sr-only">Drop-off / Pick-up</span>
                </dt>
                <dd className="text-foreground text-sm leading-relaxed">
                  <strong className="font-semibold">Drop-off &amp; Pick-up:</strong>{" "}
                  Monday – Friday, 7:30 AM – 6:00 PM. Saturday by request—please inquire in advance.
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="shrink-0 mt-1">
                  <Smartphone className="w-4 h-4 text-primary" />
                  <span className="sr-only">Booking</span>
                </dt>
                <dd className="text-foreground text-sm leading-relaxed">
                  <strong className="font-semibold">Booking:</strong>{" "}
                  Reserve via the Gingr Pet Parent app (Facility Code: 939034), by phone, or in person.
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="shrink-0 mt-1">
                  <CreditCard className="w-4 h-4 text-primary" />
                  <span className="sr-only">Payment</span>
                </dt>
                <dd className="text-foreground text-sm leading-relaxed">
                  <strong className="font-semibold">Payment:</strong>{" "}
                  We accept all major forms of payment. Extended stays may require a deposit.
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>

    {/* ═══════════ PREREQUISITES ═══════════ */}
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
              Before Your Stay
            </h2>
          </div>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <h3 className="font-display text-lg text-foreground mb-3">
                Evaluation Day
              </h3>
              <p className="text-sm">
                All new boarding guests must complete a daycare evaluation before their first overnight stay. This ensures your dog is comfortable in our environment, settles well in a kennel, and is a great fit for our pack.
              </p>
            </div>
            <div className="pt-4 border-t border-border">
              <h3 className="font-display text-lg text-foreground mb-3">
                Required Vaccinations
              </h3>
              <ul className="space-y-2">
                {vaccinations.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{v}</span>
                  </li>
                ))}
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
          className="text-center max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Pricing
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Boarding <span className="italic">Rates</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Transparent pricing for every stay.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
          {/* Standard Overnight */}
          <motion.div
            className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border text-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-xl md:text-2xl text-foreground mb-2">
              Standard Overnight
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Perfect for short getaways and weekends
            </p>
            <p className="font-display text-4xl md:text-5xl text-primary mb-2">
              $45
            </p>
            <p className="text-muted-foreground text-sm">per night</p>
            <div className="mt-6 pt-6 border-t border-border text-left">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Full daycare access included</span>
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

          {/* Extended Stays */}
          <motion.div
            className="bg-card rounded-2xl p-8 md:p-10 shadow-card border-2 border-primary/20 text-center relative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold tracking-wider uppercase px-4 py-1 rounded-full">
              Best Value
            </span>
            <h3 className="font-display text-xl md:text-2xl text-foreground mb-2">
              Extended Stay
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              For vacations and longer trips
            </p>
            <p className="font-display text-4xl md:text-5xl text-primary mb-2">
              $40
            </p>
            <p className="text-muted-foreground text-sm">per night (5+ nights)</p>
            <div className="mt-6 pt-6 border-t border-border text-left">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Everything in Standard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Discounted nightly rate</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Complimentary bath before pick-up</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* What to Bring */}
        <motion.div
          className="max-w-xl mx-auto bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-display text-xl md:text-2xl text-foreground mb-5 text-center">
            What to Bring
          </h3>
          <ul className="space-y-3">
            {whatToBring.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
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
                  Cancellation &amp; Boarding Policy
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 text-muted-foreground text-sm leading-relaxed pb-2">
                  <p>
                    We kindly ask for <strong className="text-foreground">at least 48 hours' notice</strong> for any boarding cancellations or rescheduling. Late cancellations or no-shows may be subject to a fee.
                  </p>
                  <p>
                    If we do not receive sufficient notice, you will be charged 50% of the boarding reservation to cover our held space.
                  </p>
                  <p>
                    Extended stay bookings may require a non-refundable deposit at the time of booking. Please contact us for details.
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
            Ready to Book Their Stay?
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Give us a call or book online to schedule your pup's boarding evaluation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={GINGR_URL}
              className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg tracking-wide hover:bg-primary-foreground/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              Book Your Boarding Evaluation
            </a>
            <a
              href="/daycare#facilities"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary-foreground/10 transition-all"
            >
              View Our Facilities
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>

    <Footer />
  </main>
);

export default Boarding;
