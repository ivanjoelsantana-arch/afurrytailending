import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MemoryWall from "@/components/MemoryWall";
import heroImg from "@/assets/owner-hero.avif";
import scrapbook1 from "@/assets/scrapbook-1.avif";
import scrapbook2 from "@/assets/scrapbook-2.avif";
import scrapbook3 from "@/assets/scrapbook-3.avif";
import scrapbook4 from "@/assets/scrapbook-4.jpeg";
import storyBrooksOakley from "@/assets/story-brooks-oakley.jpeg";
import storyBrooksBanks from "@/assets/story-brooks-banks.jpeg";
import storyDogShow from "@/assets/story-dog-show.jpeg";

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
          <P>I grew up dreaming of a life that involved working with animals. I took advantage of every opportunity to spend time with dogs. But it wasn't until the week that I was graduating high school (2009) that I got my very first dog, a little black Pug mix that I named Kylie. I learned a lot from her. She loved everyone, loved to adventure and explore, eat, dive for rocks, catch flies, bark and eat out of the garbage can.</P>

          <P>When Kylie was a few years old I got a job as a Dog Daycare Attendant at a dog care facility in Winnipeg. It was right then and there that I jumped head-first into the world of dogs. This is also around the same time that I started looking to welcome another dog into my life.</P>

          <P>I worked as a Daycare Attendant / Sales Representative for a few months and then decided to give grooming a try. I started as a Bather/Prepper and very quickly moved up the ladder as a Finishing Groomer under the supervision and mentorship of some of Manitoba's top Master Groomers/Show Handlers.</P>

          <ScrapbookPhoto side="right" caption="Kylie — the one who started it all" src={scrapbook1} />

          <P>May 2012, a little black and tan German Shepherd puppy joined the Lavallee family; we named him Oakley. He didn't know which way his ears were going or what his feet were doing, but he grew to be a very loyal friend who would follow me anywhere and do anything with me. He would chase a ball till his heart stopped, he loved to wade in the water at our cabin, he loved to chase squirrels even though he could never catch one and he loved snacks.</P>

          <P>Every step led us to a new adventure and an opportunity to grow and meet new people. Over the years I have trained in/competed in agility, herding, conformation, dock diving, rally obedience, trick training, and achieved CGN titles and successfully trained a St. John Ambulance Therapy Dog.</P>

          <ScrapbookPhoto side="left" caption="Dock diving with Oakley" src={scrapbook2} />

          <P>I left my job in the big city the summer of 2014 to open A Furry Tail Ending's doors September 2014. A Furry Tail Ending opened as a Canadian Professional Pet Stylist all-breed grooming salon with the hopes of evolving to offer more services down the road. We were one of the first businesses south of Winnipeg to offer Raw Pet Food to Southern Manitoba, and we are happy to say this industry has massively increased over the years!</P>

          <P>I took my first trip to Negril, Jamaica in 2017 and fell in love with the country. During one of our trips I met an amazing human named Debbie Lightheart who is a fellow Canadian living in Negril and spends most of her time helping owned and stray dogs. She has made a huge impact for the animals in and around Negril since starting the Negril Spay and Neuter Clinic. Every time I visit the island I make sure to fundraise money to either bring supplies with me or to support a clinic day while I'm in Jamaica. Helping at the clinic is something that I always look forward to and I hope to help in bigger ways throughout the years.</P>

          <ScrapbookPhoto side="right" caption="Helping at the Negril Spay & Neuter Clinic" src={scrapbook3} />

          <P>My journey becoming a dog trainer started when I met Debbi McArthur in 2013 when we were showing our half-brother German Shepherd dogs in the ring together. We became friends, she traveled to Cesar Millan's Dog Psychology Center in California, and the rest is history! I spent 5 years mentoring under Debbi. I became a contracted trainer Summer of 2018 and became the owner of the Prairieburn Pembina Valley Division in November 2018.</P>

          <P>I became the mom of a beautiful boy named Brooks in December 2019, but that didn't stop us... we moved into our new indoor 2,500 sqft facility in 2020 where we could expand to offer Grooming, Daycare, Boarding, and Training services as well as expand our Retail section. We also have a fully fenced-in yard spanning 6,000 sqft for lots of outdoor sniffs and plays. We have four lovely humans working tirelessly to keep everyone's beloved pets safe, happy, & healthy on a daily basis. We're hoping to dig in a pond summer of 2025!</P>

          <ScrapbookPhoto side="left" caption="Our 2,500 sqft facility — home sweet home" src={scrapbook4} />

          <P>My first love Kylie passed unexpectedly February 10th, 2021. I waited for what seemed like a lifetime for her, then I was blessed to spend a lifetime with her. She fought battles for us before; I wasn't going to ask her to fight this one. She was by my side every step of my adult life for almost 12 years. She was without a doubt one of the best blessings I have been given in my lifetime and I will spend the rest of my life honoring her and her legacy.</P>

          <P>Oakley passed peacefully in my arms August 29th 2025. His last few years with us were a gift that we didn't take for granted. We road tripped all the way to Lumby BC late summer 2024 with my best friend and his best friend. We camped in a tent on a creek bed surrounded by mountains and fresh air. I have 13 years of friendship and memories to be thankful for. Losing you was earth shattering but it's impossible not to find joy in remembering such a beautifully lived life.</P>

          <motion.figure className="w-3/4 md:w-2/3 ml-auto my-4" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="rounded-xl overflow-hidden"><img src={storyBrooksOakley} alt="Brooks and Oakley in the fall leaves" className="w-full h-auto block" /></div>
          </motion.figure>

          <P>Oak & Ky sent us a gift from the stars. His name is Banks. He joined our family in October 2026. He is a solid black German Shepherd dog with a little white patch on his chest (like Kylie). I admired him from afar over the summer months but my days and nights were spent committed to my old man Oak. A while after Oakley's passing I messaged Banks' breeder asking her to keep me in mind for the future when she had more puppies. Who would have ever guessed that the little black male that I was watching all summer was still waiting for me. When I went to go meet him it was undeniable that Oak & Ky had sent him to me. He was beautiful, he was calm, when you looked into his eyes you saw an old soul but he was also super super silly. He is exactly what my heart needed.</P>

          <motion.figure className="w-3/4 md:w-2/3 mr-auto my-4" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="rounded-xl overflow-hidden"><img src={storyBrooksBanks} alt="Brooks and Banks together" className="w-full h-auto block" /></div>
          </motion.figure>

          <P>Banks will turn a year old on May 1 2026. We just attended our first dog show in Winnipeg Easter weekend where Banks picked up his first 2 points towards his Canadian Championship. I hope for him to compete in Sprinter Trials in May with my son. And over the next few months we'll be trying out Barn Hunt, Herding and teaching him to love the water in hopes of attempting Dock Diving in the future. It's been a long time since I have been active in dog sports and I am very excited for what the future holds for team Banks. I am also hoping that our clients/friends will join us along the way with their dogs!</P>

          <motion.figure className="w-3/4 md:w-2/3 ml-auto my-4" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="rounded-xl overflow-hidden"><img src={storyDogShow} alt="Jessie and Banks at the dog show" className="w-full h-auto block" /></div>
          </motion.figure>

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

function StoryPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.figure
      className="w-3/4 md:w-2/3 mx-auto my-4"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="rounded-xl overflow-hidden">
        <img src={src} alt={alt} className="w-full h-auto block" />
      </div>
    </motion.figure>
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
