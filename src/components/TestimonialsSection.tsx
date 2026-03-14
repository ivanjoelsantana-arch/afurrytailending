import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "Carlie Giesbrecht",
    text: "Jessie and her team are so positive and have a love and passion for what they do. I always feel welcome when bringing my pup there. We have had a few one on one training sessions with Jessie which has helped my dog's anxiety immensely. Worth every second! They also sell good quality raw dog food 🐶",
  },
  {
    name: "Kallie Heinrichs",
    text: "LOVE jessie and her team! My pup always goes to her for nail trims and has had some fun at daycare, too! Jessie is extremely professional and extremely knowledgeable about all things dogs! Very grateful to have a local 1 stop shop for my pup!",
  },
  {
    name: "Jessica Plett",
    text: "Very happy with our experience with Jessie and her crew. We had our dog there for a Stay and Train earlier this year and we were so impressed with the results. We, the dog owners, also got trained in the process, which was extremely helpful! Highly recommend.",
  },
  {
    name: "Wendy",
    text: "Jessie and her staff ensure my little chihuahuas are safe every time time they go to daycare. Her calmness allows my dogs to have their nails trimmed with ease or anxiety for my dogs as well. Highly recommend!",
  },
  {
    name: "Jordan Froese",
    text: "Jessie is so good with my dog! Plus the grooming is always top notch! 100% recommend",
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
  const autoplayPlugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, dragFree: false, align: "center" },
    [autoplayPlugin.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="py-10 md:py-14 bg-secondary/40">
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

        {/* Carousel */}
        <div
          className="relative max-w-4xl mx-auto group"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Chevron arrows — visible on hover */}
          <button
            onClick={scrollPrev}
            className={`absolute left-0 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card shadow-card flex items-center justify-center text-foreground/60 hover:text-foreground transition-all duration-300 ${
              hovered ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            className={`absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card shadow-card flex items-center justify-center text-foreground/60 hover:text-foreground transition-all duration-300 ${
              hovered ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Embla viewport */}
          <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
            <div className="flex">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="flex-[0_0_100%] min-w-0 px-4"
                >
                  <div className="bg-card rounded-2xl shadow-card p-10 md:p-14 text-center select-none">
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
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === selectedIndex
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
