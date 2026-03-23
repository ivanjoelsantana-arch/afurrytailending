import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MemoryWall from "@/components/MemoryWall";
import heroImg from "@/assets/owner-hero.avif";
import scrapbook1 from "@/assets/scrapbook-1.avif";
import scrapbook2 from "@/assets/scrapbook-2.avif";
import scrapbook3 from "@/assets/scrapbook-3.avif";
import scrapbook4 from "@/assets/scrapbook-4.jpeg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const Owner = () => (
  <>
    <Navbar />

    {/* Hero */}
    <section className="relative h-[70vh] min-h-[420px] flex items-end overflow-hidden mt-[56px]">
      <img
        src={heroImg}
        alt="Jessie Lavallee with Oakley and Kylie"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent" />
      <div className="relative z-10 container mx-auto px-4 pb-12 md:pb-16">
        <motion.h1
          className="font-display text-4xl md:text-6xl text-cream mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Jessie Lavallee
        </motion.h1>
        <motion.p
          className="font-body text-cream/80 text-lg md:text-xl tracking-wide"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          The Heart Behind the Sanctuary
        </motion.p>
      </div>
    </section>

    {/* Body */}
    <section className="bg-warm-gradient py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.h2
          className="font-display text-3xl md:text-5xl text-foreground mb-10 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          My Story
        </motion.h2>

        <div className="space-y-6 font-body text-muted-foreground text-base md:text-lg leading-relaxed">
          <P>I grew up dreaming of a life that involved working with animals. I took advantage of every opportunity to spend time with any and every dog I could. But it wasn't until the week that I was graduating high school (2009) that I got my very first dog, a little black "hippo" girl that I named Kylie. I learned a lot from her. She loved everyone, loved to adventure and explore, eat, dive for rocks, catch flies, bark and eat out of the garbage can.</P>

          <P>When Kylie was a few years old I got a job as a Dog Daycare Attendant at a dog care facility in Winnipeg. It was right then and there that I jumped head-first into the world of dogs. This is also around the same time that I started looking to add another dog to our family.</P>

          <P>I worked as a Daycare Attendant / Sales Representative for a few months and then decided to give grooming a try. I started as a Bather/Prepper and very quickly moved up the ladder as a Finishing Groomer under the supervision and mentorship of some of Manitoba's top Master Groomers/Show Handlers.</P>

          <ScrapbookPhoto side="right" caption="Kylie — the one who started it all" src={scrapbook1} />

          <P>May 2012, a little black and tan German Shepherd puppy joined the Lavallee family; we named him Oakley. He didn't know which way his ears were going or what his feet were doing, but he grew to be a very loyal friend who would do anything for me. He would chase a ball till his heart stopped, he'd swim to save my life, he loves to chase squirrels even though he'll never catch one, and he loves to be anywhere that I am—it doesn't matter what we're doing. With him came puppy classes, obedience classes, a Canine Good Neighbour certificate, and conformation shows.</P>

          <P>Every step led us to a new adventure and an opportunity to grow and meet new people. Over the years I have trained in/competed in competitive obedience, agility, herding, conformation, dock diving, rally obedience, trick training, and achieved CGN titles and successfully trained a St. John Ambulance Therapy Dog.</P>

          <ScrapbookPhoto side="left" caption="Dock diving with Oakley" src={scrapbook2} />

          <P>I left my job in the big city the summer of 2014 to open A Furry Tail Ending's doors September 2014. A Furry Tail Ending opened as a Canadian Professional Pet Stylist all-breed grooming salon with the hopes of evolving to offer more services down the road. We were one of the first businesses south of Winnipeg to offer Raw Pet Food to Southern Manitoba, and we are happy to say this industry has massively increased over the years!</P>

          <P>I took my first trip to Negril, Jamaica in 2017 and fell in love with the country. During one of our trips I met an amazing human named Debbie Lightheart who is a fellow Canadian living in Negril and spends most of her time helping owned and stray dogs. She has made a huge impact for the animals in and around Negril since starting the Negril Spay and Neuter Clinic. Every time I visit the island I make sure to fundraise money to either bring supplies with me or to support a clinic day while I'm in Jamaica. Helping at the clinic is something that I always look forward to and I hope to help in bigger ways throughout the years.</P>

          <ScrapbookPhoto side="right" caption="Helping at the Negril Spay & Neuter Clinic" src={scrapbook3} />

          <P>My journey becoming a dog trainer started when I met Debbi McArthur in 2013 when we were showing our half-brother German Shepherd dogs in the ring together. We became friends, she traveled to Cesar Millan's Dog Psychology Center in California, and the rest is history! I spent 5 years mentoring under Debbi. I became a contracted trainer Summer of 2018 and became the owner of the Prairieburn Pembina Valley Division in November 2018.</P>

          <P>I became the mom of a beautiful boy named Brooks in December 2019, but that didn't stop us... we moved into our new indoor 2,500 sqft facility in 2020 where we could expand to offer Grooming, Daycare, Boarding, and Training services as well as expand our Retail section. We also have a fully fenced-in yard spanning 6,000 sqft for lots of outdoor sniffs and plays. We have four lovely humans working tirelessly to keep everyone's beloved pets safe, happy, & healthy on a daily basis. We're hoping to dig in a pond summer of 2025!</P>

          <ScrapbookPhoto side="left" caption="Our 2,500 sqft facility — home sweet home" src={scrapbook4} />

          <P>My first love Kylie passed unexpectedly February 10th, 2021. I waited what seemed like a lifetime for her. Then I was blessed to spend a lifetime with her. She fought battles for us before; I wasn't going to ask her to fight this one. She was by my side every step of my adult life for almost 12 years. She was without a doubt one of the best blessings I have been given in my lifetime and I will spend the rest of my life honoring you and your legacy.</P>

          <P>Oakley will turn 13 years old May 2025 and I count my blessings every day that he's still a part of mine and Brooks' life. He still loves coming to work to be with me, trips to the lake, spending summer days in the backyard, eating snacks, and very, very deep sleeps.</P>

          <motion.p
            className="text-center text-foreground font-display text-xl md:text-2xl italic pt-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            We look forward to many more years serving our community and helping provide an exceptional life for you and your dog&nbsp;♥
          </motion.p>
        </div>
      </div>
    </section>

    <MemoryWall />
    <Footer />
  </>
);

/* ── Helpers ── */

function P({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {children}
    </motion.p>
  );
}

function ScrapbookPhoto({ side, caption, src }: { side: "left" | "right"; caption: string; src: string }) {
  const alignment = side === "right" ? "ml-auto" : "mr-auto";
  return (
    <motion.figure
      className={`w-3/4 md:w-2/3 ${alignment} my-4`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="rounded-xl border-4 border-card shadow-card overflow-hidden">
        <img src={src} alt={caption} className="w-full h-auto block" />
      </div>
      <figcaption className="mt-2 text-sm text-muted-foreground/70 italic text-center">{caption}</figcaption>
    </motion.figure>
  );
}

export default Owner;
