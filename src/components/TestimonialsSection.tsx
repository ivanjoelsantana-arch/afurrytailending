import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useState, useCallback } from "react";

const testimonials = [
  {
    name: "Sarah & Cooper",
    text: "We've tried every daycare in the area — nothing compares. Cooper sprints to the door every morning. The staff genuinely knows and loves him.",
  },
  {
    name: "James & Bella",
    text: "Bella came back from her grooming looking like a show dog. The attention to detail is incredible, and she was so calm and happy afterwards.",
  },
  {
    name: "Maria & Duke",
    text: "Duke stayed for a full week of boarding and I didn't worry once. The daily photo updates and the cozy suites made all the difference.",
  },
  {
    name: "Emily & Rosie",
    text: "Rosie used to be so anxious around other dogs. After just a few weeks of daycare here, she's a completely different pup — confident and social!",
  },
  {
    name: "Tom & Murphy",
    text: "From the moment we walked in, we knew this was the place. The facility is spotless, the team is warm, and Murphy has never been happier.",
  },
];

const Stars = () => (
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
    ))}
  </div>
);

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const count = testimonials.length;

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % count);
  }, [count]);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section className="py-24 md:py-32 bg-secondary/40">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
            What Our <span className="italic">Families</span> Say
          </h2>
        </motion.div>

        {/* Carousel viewport */}
        <div className="relative max-w-4xl mx-auto overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${current * 100}%` }}
            transition={{ duration: 0.8, ease: [0.42, 0, 0.2, 1] }}
          >
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="w-full shrink-0 px-4"
              >
                <div className="bg-card rounded-2xl shadow-card p-10 md:p-14 text-center">
                  <Stars />
                  <p className="font-body text-foreground/80 text-lg md:text-xl leading-relaxed italic mb-8">
                    "{t.text}"
                  </p>
                  <p className="font-display text-foreground text-lg tracking-wide">
                    {t.name}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Dots */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-primary scale-110"
                    : "bg-border hover:bg-muted-foreground/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
