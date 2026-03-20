import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface ShowcaseItem {
  src: string;
  caption: string;
  label?: string;
}

const showcaseItems: ShowcaseItem[] = [
  { src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=750&fit=crop", caption: "Full Teddy Bear Cut", label: "Before & After" },
  { src: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=600&h=500&fit=crop", caption: "De-shedding Treatment", label: "Before & After" },
  { src: "https://images.unsplash.com/photo-1518882570713-c6bbc7524a76?w=600&h=650&fit=crop", caption: "Puppy's First Groom" },
  { src: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=600&h=800&fit=crop", caption: "Breed-Specific Styling" },
  { src: "https://images.unsplash.com/photo-1583337130417-13104dec14a3?w=600&h=550&fit=crop", caption: "Hand Scissor Finish", label: "Before & After" },
  { src: "https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?w=600&h=700&fit=crop", caption: "Spa Bath & Blow-Out" },
  { src: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&h=600&fit=crop", caption: "Asian Fusion Cut" },
  { src: "https://images.unsplash.com/photo-1544568100-847a948585b9?w=600&h=750&fit=crop", caption: "Show-Ready Finish" },
];

const GroomingShowcase = () => {
  const isMobile = useIsMobile();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const lightboxPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? showcaseItems.length - 1 : lightboxIndex - 1);
    }
  };
  const lightboxNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === showcaseItems.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  // Masonry: split into 2 columns
  const col1 = showcaseItems.filter((_, i) => i % 2 === 0);
  const col2 = showcaseItems.filter((_, i) => i % 2 === 1);
  const col1Indices = showcaseItems.map((_, i) => i).filter(i => i % 2 === 0);
  const col2Indices = showcaseItems.map((_, i) => i).filter(i => i % 2 === 1);

  return (
    <section className="py-12 md:py-20 bg-secondary/40">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Our Work
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
            Grooming Showcase
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A glimpse at the transformations our team delivers every day.
          </p>
        </motion.div>

        {/* Desktop: Carousel */}
        {!isMobile && (
          <div className="relative group/carousel">
            <div ref={emblaRef} className="overflow-hidden rounded-2xl">
              <div className="flex -ml-4">
                {showcaseItems.map((item, index) => (
                  <div
                    key={index}
                    className="min-w-0 shrink-0 grow-0 basis-1/3 xl:basis-1/4 pl-4"
                  >
                    <motion.div
                      className="rounded-2xl overflow-hidden shadow-card bg-card cursor-pointer"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: index * 0.06 }}
                      onClick={() => openLightbox(index)}
                    >
                      <div className="overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.caption}
                          className="w-full h-72 object-cover transition-transform duration-500 hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="px-4 py-3">
                        <p className="font-body text-sm text-muted-foreground truncate">
                          {item.caption}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Arrow buttons */}
            <button
              onClick={scrollPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card/90 shadow-card flex items-center justify-center text-foreground opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-card active:scale-95"
              aria-label="Previous"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card/90 shadow-card flex items-center justify-center text-foreground opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-card active:scale-95"
              aria-label="Next"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Mobile: 2-column masonry */}
        {isMobile && (
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-3">
              {col1.map((item, i) => (
                <motion.div
                  key={col1Indices[i]}
                  className="rounded-2xl overflow-hidden shadow-card bg-card cursor-pointer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  onClick={() => openLightbox(col1Indices[i])}
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-3 py-2">
                    <p className="font-body text-xs text-muted-foreground truncate">
                      {item.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-col gap-3 mt-4">
              {col2.map((item, i) => (
                <motion.div
                  key={col2Indices[i]}
                  className="rounded-2xl overflow-hidden shadow-card bg-card cursor-pointer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  onClick={() => openLightbox(col2Indices[i])}
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-3 py-2">
                    <p className="font-body text-xs text-muted-foreground truncate">
                      {item.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-charcoal/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute -top-2 -right-2 md:top-2 md:right-2 z-10 w-10 h-10 rounded-full bg-card/90 shadow-card flex items-center justify-center text-foreground hover:bg-card active:scale-95 transition-all"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <img
                src={showcaseItems[lightboxIndex].src}
                alt={showcaseItems[lightboxIndex].caption}
                className="rounded-2xl max-h-[75vh] w-auto object-contain shadow-warm"
              />

              {/* Caption bar */}
              <div className="mt-4 flex items-center gap-3">
                {showcaseItems[lightboxIndex].label && (
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wide uppercase">
                    {showcaseItems[lightboxIndex].label}
                  </span>
                )}
                <span className="font-display text-lg text-card">
                  {showcaseItems[lightboxIndex].caption}
                </span>
              </div>

              {/* Nav arrows */}
              <button
                onClick={lightboxPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-14 w-10 h-10 rounded-full bg-card/90 shadow-card flex items-center justify-center text-foreground hover:bg-card active:scale-95 transition-all"
                aria-label="Previous image"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={lightboxNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-14 w-10 h-10 rounded-full bg-card/90 shadow-card flex items-center justify-center text-foreground hover:bg-card active:scale-95 transition-all"
                aria-label="Next image"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GroomingShowcase;
