import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { testimonials } from "@/data/testimonials";

// Longer reviews stay up longer: about 5s for a one-liner, up to 12s for a long story
const readingTime = (text: string) =>
  Math.min(12000, Math.max(5000, 3000 + text.split(/\s+/).length * 120));

const Stars = () => (
  <div className="flex justify-center gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
    ))}
  </div>
);

const TestimonialsSection = () => {
  const autoplayPlugin = useRef(
    Autoplay({
      delay: () => testimonials.map((t) => readingTime(t.text)),
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      // Don't auto-move for visitors who have asked their device for less motion
      active: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    })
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
          className="text-center max-w-3xl mx-auto mb-8"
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
                  <div className="h-full flex flex-col justify-center bg-card rounded-2xl shadow-card px-6 py-9 md:p-14 text-center select-none">
                    <Stars />
                    <p className={`font-body text-foreground/80 md:text-xl leading-relaxed italic mb-8 ${t.text.length > 350 ? "text-base" : "text-lg"}`}>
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
