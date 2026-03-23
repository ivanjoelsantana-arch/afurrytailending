import { motion } from "framer-motion";
import storyKylie from "@/assets/story-kylie.jpg";
import storyOakley from "@/assets/story-oakley-puppy.jpg";
import storyJamaica from "@/assets/story-jamaica.jpg";
import storyFacility from "@/assets/story-facility.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const ScrapbookPhoto = ({
  src,
  alt,
  caption,
  className = "",
  rotate = "0",
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  rotate?: string;
  width: number;
  height: number;
}) => (
  <motion.figure
    className={`relative ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeUp}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <div className="bg-card p-3 pb-10 rounded-sm shadow-warm">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        width={width}
        height={height}
        className="w-full h-auto object-cover rounded-sm"
      />
      <figcaption className="absolute bottom-2.5 left-0 right-0 text-center font-body text-xs text-muted-foreground italic">
        {caption}
      </figcaption>
    </div>
  </motion.figure>
);

const Paragraph = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeUp}
  >
    {children}
  </motion.p>
);

const AboutSection = () => (
  <section id="about" className="py-16 md:py-24 bg-warm-gradient">
    <div className="container mx-auto px-4">
      {/* Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
          Meet the Owner
        </p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
          My Story
        </h2>
        <div className="w-16 h-0.5 bg-primary/40 mx-auto" />
      </motion.div>

      {/* Story body */}
      <div className="max-w-3xl mx-auto">
        <Paragraph>
          I grew up dreaming of a life that involved working with animals. I took advantage of every opportunity to spend time with any and every dog I could. But it wasn't until the week that I was graduating high school (2009) that I got my very first dog, a little black "hippo" girl that I named Kylie.
        </Paragraph>

        <Paragraph>
          I learned a lot from her. She loved everyone, loved to adventure and explore, eat, dive for rocks, catch flies, bark and eat out of the garbage can.
        </Paragraph>

        {/* Scrapbook Photo 1 — Kylie */}
        <div className="flex justify-center my-10">
          <ScrapbookPhoto
            src={storyKylie}
            alt="Jessie with her first dog Kylie"
            caption="Kylie — my first love"
            className="max-w-xs md:max-w-sm"
            rotate="-2"
            width={800}
            height={1024}
          />
        </div>

        <Paragraph>
          When Kylie was a few years old I got a job as a Dog Daycare Attendant at a dog care facility in Winnipeg. It was right then and there that I jumped head-first into the world of dogs. This is also around the same time that I started looking to add another dog to our family.
        </Paragraph>

        <Paragraph>
          I worked as a Daycare Attendant / Sales Representative for a few months and then decided to give grooming a try. I started as a Bather/Prepper and very quickly moved up the ladder as a Finishing Groomer under the supervision and mentorship of some of Manitoba's top Master Groomers/Show Handlers.
        </Paragraph>

        <Paragraph>
          May 2012, a little black and tan German Shepherd puppy joined the Lavallee family; we named him Oakley. He didn't know which way his ears were going or what his feet were doing, but he grew to be a very loyal friend who would do anything for me. He would chase a ball till his heart stopped, he'd swim to save my life, he loves to chase squirrels even though he'll never catch one, and he loves to be anywhere that I am — it doesn't matter what we're doing.
        </Paragraph>

        {/* Scrapbook Photo 2 — Oakley puppy */}
        <div className="flex justify-center my-10">
          <ScrapbookPhoto
            src={storyOakley}
            alt="Oakley as a puppy"
            caption="Baby Oakley — May 2012"
            className="max-w-xs md:max-w-sm"
            rotate="1.5"
            width={800}
            height={640}
          />
        </div>

        <Paragraph>
          With him came puppy classes, obedience classes, a Canine Good Neighbour certificate, and conformation shows. Every step led us to a new adventure and an opportunity to grow and meet new people.
        </Paragraph>

        <Paragraph>
          Over the years I have trained in/competed in competitive obedience, agility, herding, conformation, dock diving, rally obedience, trick training, and achieved CGN titles and successfully trained a St. John Ambulance Therapy Dog.
        </Paragraph>

        <Paragraph>
          I left my job in the big city the summer of 2014 to open A Furry Tail Ending's doors September 2014. A Furry Tail Ending opened as a Canadian Professional Pet Stylist all-breed grooming salon with the hopes of evolving to offer more services down the road. We were one of the first businesses south of Winnipeg to offer Raw Pet Food to Southern Manitoba, and we are happy to say this industry has massively increased over the years!
        </Paragraph>

        <Paragraph>
          I took my first trip to Negril, Jamaica in 2017 and fell in love with the country. During one of our trips I met an amazing human named Debbie Lightheart who is a fellow Canadian living in Negril and spends most of her time helping owned and stray dogs. She has made a huge impact for the animals in and around Negril since starting the Negril Spay and Neuter Clinic.
        </Paragraph>

        {/* Scrapbook Photo 3 — Jamaica */}
        <div className="flex justify-center my-10">
          <ScrapbookPhoto
            src={storyJamaica}
            alt="Helping dogs at the Negril Spay and Neuter Clinic in Jamaica"
            caption="Negril Spay & Neuter Clinic — Jamaica"
            className="max-w-sm md:max-w-md"
            rotate="-1"
            width={1024}
            height={680}
          />
        </div>

        <Paragraph>
          Every time I visit the island I be sure to fundraise money to either bring supplies with me or to support a clinic day while I'm in Jamaica. Helping at the clinic is something that I always look forward to and I hope to help in bigger ways throughout the years.
        </Paragraph>

        <Paragraph>
          My journey becoming a dog trainer started when I met Debbi McArthur in 2013 when we were showing our half-brother German Shepherd dogs in the ring together. We became friends, she traveled to Cesar Millan's Dog Psychology Center in California, and the rest is history! I spent 5 years mentoring under Debbi. I became a contracted trainer Summer of 2018 and became the owner of the Prairieburn Pembina Valley Division in November 2018.
        </Paragraph>

        <Paragraph>
          I became the mom of a beautiful boy named Brooks in December 2019, but that didn't stop us... we moved into our new indoor 2,500 sqft facility in 2020 where we could expand to offer Grooming, Daycare, Boarding, and Training services as well as expand our Retail section.
        </Paragraph>

        {/* Scrapbook Photo 4 — Facility */}
        <div className="flex justify-center my-10">
          <ScrapbookPhoto
            src={storyFacility}
            alt="The new A Furry Tail Ending facility"
            caption="Our 2,500 sqft home — est. 2020"
            className="max-w-sm md:max-w-md"
            rotate="1"
            width={1024}
            height={680}
          />
        </div>

        <Paragraph>
          We also have a fully fenced-in yard spanning 6,000 sqft for lots of outdoor sniffs and plays. We have four lovely humans working tirelessly to keep everyone's beloved pets safe, happy, & healthy on a daily basis. We're hoping to dig in a pond summer of 2025!
        </Paragraph>

        <Paragraph>
          My first love Kylie passed unexpectedly February 10th, 2021. I waited what seemed like a lifetime for her. Then I was blessed to spend a lifetime with her. She fought battles for us before; I wasn't going to ask her to fight this one. She was by my side every step of my adult life for almost 12 years. She was without a doubt one of the best blessings I have been given in my lifetime and I will spend the rest of my life honoring you and your legacy.
        </Paragraph>

        <Paragraph>
          Oakley will turn 13 years old May 2025 and I count my blessings every day that he's still a part of mine and Brooks' life. He still loves coming to work to be with me, trips to the lake, spending summer days in the backyard, eating snacks, and very, very deep sleeps.
        </Paragraph>

        {/* Closing line — larger, centered, emotional */}
        <motion.p
          className="text-center text-foreground font-display text-xl md:text-2xl leading-relaxed mt-12 mb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          We look forward to many more years serving our community
          <br />
          and helping provide an exceptional life for you and your dog{" "}
          <span className="text-primary text-2xl md:text-3xl">♥</span>
        </motion.p>
      </div>
    </div>
  </section>
);

export default AboutSection;
