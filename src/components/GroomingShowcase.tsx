import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface ShowcaseItem {
  src: string;
  caption: string;
  label?: string;
}

const showcaseItems: ShowcaseItem[] = [
  { src: "/images/grooming/groom-1.png", caption: "Full Teddy Bear Cut", label: "Before & After" },
  { src: "/images/grooming/groom-2.png", caption: "Golden Retriever Groom" },
  { src: "/images/grooming/groom-3.png", caption: "Pomeranian Lion Cut", label: "Before & After" },
  { src: "/images/grooming/groom-4.png", caption: "Cocker Spaniel Styling" },
  { src: "/images/grooming/groom-5.png", caption: "Standard Poodle Cut" },
  { src: "/images/grooming/groom-6.png", caption: "Puppy's First Groom" },
  { src: "/images/grooming/groom-7.png", caption: "De-shedding Treatment", label: "Before & After" },
  { src: "/images/grooming/groom-8.png", caption: "Cocker Spaniel Finish" },
  { src: "/images/grooming/groom-9.png", caption: "Wire Fox Terrier Profile" },
  { src: "/images/grooming/groom-10.png", caption: "Rough Collie Groom" },
  { src: "/images/grooming/groom-11.png", caption: "Senior Shepherd De-shed", label: "Before & After" },
  { src: "/images/grooming/groom-12.png", caption: "Fresh Towel Dry" },
  { src: "/images/grooming/groom-13.png", caption: "Irish Setter Coat Finish" },
  { src: "/images/grooming/groom-14.png", caption: "Maltese Face Trim" },
  { src: "/images/grooming/groom-15.png", caption: "Poodle Show Finish" },
  { src: "/images/grooming/groom-16.png", caption: "Double Coat Trim" },
  { src: "/images/grooming/groom-17.png", caption: "Seasonal De-shed" },
  { src: "/images/grooming/groom-18.png", caption: "Toy Poodle Styling" },
  { src: "/images/grooming/groom-19.png", caption: "Puppy Face Trim" },
  { src: "/images/grooming/groom-20.png", caption: "Doodle Bath & Cut" },
  { src: "/images/grooming/groom-21.png", caption: "Coat Blowout Result", label: "Before & After" },
  { src: "/images/grooming/groom-22.png", caption: "Spaniel Groom Detail" },
  { src: "/images/grooming/groom-23.png", caption: "Terrier Profile Cut" },
];

// Split items into pairs for 2-row grid: each "slide" is a column of 2
function buildSlides(items: ShowcaseItem[]): [ShowcaseItem, ShowcaseItem | null][] {
  const half = Math.ceil(items.length / 2);
  const topRow = items.slice(0, half);
  const bottomRow = items.slice(half);
  return topRow.map((top, i) => [top, bottomRow[i] ?? null]);
}

const GroomingShowcase = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const slides = buildSlides(showcaseItems);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 2,
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const lightboxPrev = () => {
    if (lightboxIndex !== null)
      setLightboxIndex(lightboxIndex === 0 ? showcaseItems.length - 1 : lightboxIndex - 1);
  };
  const lightboxNext = () => {
    if (lightboxIndex !== null)
      setLightboxIndex(lightboxIndex === showcaseItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  // Map slide column index back to flat index
  const flatIndex = (colIdx: number, row: 0 | 1) => {
    const half = Math.ceil(showcaseItems.length / 2);
    return row === 0 ? colIdx : half + colIdx;
  };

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
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Our Work</p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">Grooming Showcase</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A glimpse at the transformations our team delivers every day.
          </p>
        </motion.div>

        {/* Double-row carousel */}
        <div className="relative group/carousel">
          <div ref={emblaRef} className="overflow-hidden rounded-2xl">
            <div className="flex gap-4 md:gap-5">
              {slides.map((col, colIdx) => (
                <div
                  key={colIdx}
                  className="min-w-0 shrink-0 grow-0 basis-[42%] md:basis-[30%] xl:basis-[23%] flex flex-col gap-4 md:gap-5"
                >
                  {col.map((item, row) => {
                    if (!item) return null;
                    const idx = flatIndex(colIdx, row as 0 | 1);
                    return (
                      <motion.div
                        key={idx}
                        className="rounded-2xl overflow-hidden shadow-card bg-card cursor-pointer"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: colIdx * 0.06 }}
                        onClick={() => openLightbox(idx)}
                      >
                        <div className="overflow-hidden" style={{ aspectRatio: "3/4" }}>
                          <img
                            src={item.src}
                            alt={item.caption}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Arrow buttons – desktop only */}
          <button
            onClick={scrollPrev}
            className={`absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card/90 shadow-card hidden md:flex items-center justify-center text-foreground opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-card active:scale-95 ${!canScrollPrev ? "pointer-events-none !opacity-0" : ""}`}
            aria-label="Previous"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={scrollNext}
            className={`absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card/90 shadow-card hidden md:flex items-center justify-center text-foreground opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hover:bg-card active:scale-95 ${!canScrollNext ? "pointer-events-none !opacity-0" : ""}`}
            aria-label="Next"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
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
              <button
                onClick={closeLightbox}
                className="absolute -top-2 -right-2 md:top-2 md:right-2 z-10 w-10 h-10 rounded-full bg-card/90 shadow-card flex items-center justify-center text-foreground hover:bg-card active:scale-95 transition-all"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={showcaseItems[lightboxIndex].src}
                alt={showcaseItems[lightboxIndex].caption}
                className="rounded-2xl max-h-[75vh] w-auto object-contain shadow-lg"
              />

              <div className="mt-4 flex items-center gap-3">
                {showcaseItems[lightboxIndex].label && (
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wide uppercase">
                    {showcaseItems[lightboxIndex].label}
                  </span>
                )}
                <span className="font-display text-lg text-card">{showcaseItems[lightboxIndex].caption}</span>
              </div>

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
