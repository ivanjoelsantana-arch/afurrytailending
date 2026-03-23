import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";
import gallery10 from "@/assets/gallery-10.jpg";
import gallery11 from "@/assets/gallery-11.jpg";
import gallery12 from "@/assets/gallery-12.jpg";
import gallery13 from "@/assets/gallery-13.jpg";

type GalleryImage = {
  src: string;
  alt: string;
  size: "tall" | "wide" | "regular";
  radius: string;
};

// Row 1: landscape-leaning / wide images + regular
const row1: GalleryImage[] = [
  { src: gallery1, alt: "Jessie with the pack at the sanctuary", size: "wide", radius: "rounded-2xl" },
  { src: gallery2, alt: "Happy dog relaxing on an outdoor cot", size: "tall", radius: "rounded-t-[2rem] rounded-b-xl" },
  { src: gallery3, alt: "Dogs playing on the splash pad", size: "regular", radius: "rounded-xl" },
  { src: gallery4, alt: "Two dogs enjoying golden hour", size: "tall", radius: "rounded-2xl" },
  { src: gallery9, alt: "Chocolate lab puppy portrait", size: "tall", radius: "rounded-t-[2rem] rounded-b-xl" },
  { src: gallery10, alt: "Dog with a toy in the gym", size: "regular", radius: "rounded-xl" },
  { src: gallery13, alt: "Poodle wading in shallow water", size: "tall", radius: "rounded-2xl" },
];

// Row 2: portrait-leaning / cozy images
const row2: GalleryImage[] = [
  { src: gallery5, alt: "Dogs swimming in the lake", size: "regular", radius: "rounded-xl" },
  { src: gallery6, alt: "Dogs playing in the backyard", size: "wide", radius: "rounded-2xl" },
  { src: gallery7, alt: "Cozy pup snuggled in a blanket", size: "tall", radius: "rounded-t-[2rem] rounded-b-xl" },
  { src: gallery8, alt: "Poodle napping in a plush dog bed", size: "wide", radius: "rounded-xl" },
  { src: gallery11, alt: "German Shepherd sleeping by the fireplace", size: "regular", radius: "rounded-2xl" },
  { src: gallery12, alt: "Golden dog curled up napping", size: "regular", radius: "rounded-xl" },
];

const allImages = [...row1, ...row2];

function sizeClasses(size: GalleryImage["size"]) {
  switch (size) {
    case "tall":
      return "w-56 md:w-72 h-72 md:h-[22rem]";
    case "wide":
      return "w-72 md:w-96 h-48 md:h-60";
    case "regular":
    default:
      return "w-56 md:w-64 h-52 md:h-64";
  }
}

function ScrollableRow({
  images,
  onImageClick,
}: {
  images: GalleryImage[];
  onImageClick: (src: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  const scroll = useCallback((dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 400, behavior: "smooth" });
  }, []);

  return (
    <div className="relative group/row">
      {/* Left fade + arrow */}
      {canScrollLeft && (
        <>
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <button
            onClick={() => scroll(-1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-card/80 backdrop-blur border border-border shadow-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-all opacity-0 group-hover/row:opacity-100"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
        </>
      )}

      {/* Right fade + arrow */}
      {canScrollRight && (
        <>
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <button
            onClick={() => scroll(1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-card/80 backdrop-blur border border-border shadow-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-all opacity-0 group-hover/row:opacity-100"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="flex gap-4 overflow-x-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border pb-2 scroll-smooth"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {images.map((img, i) => (
          <motion.div
            key={img.src}
            className={`shrink-0 overflow-hidden cursor-pointer ${img.radius} shadow-card group/img ${sizeClasses(img.size)}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            onClick={() => onImageClick(img.src)}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-105"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const SanctuaryGallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((src: string) => {
    const idx = allImages.findIndex((i) => i.src === src);
    setLightboxIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const navigate = useCallback((dir: -1 | 1) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      const next = prev + dir;
      if (next < 0) return allImages.length - 1;
      if (next >= allImages.length) return 0;
      return next;
    });
  }, []);

  return (
    <section className="py-16 md:py-20">
      {/* Header */}
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 md:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Gallery
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Life at the <span className="italic">Sanctuary</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Real moments from our dogs' days—playtime, adventures, and cozy evenings.
          </p>
        </motion.div>
      </div>

      {/* Row 1 */}
      <div className="pl-4 md:pl-8 mb-4">
        <ScrollableRow images={row1} onImageClick={openLightbox} />
      </div>

      {/* Row 2 */}
      <div className="pl-4 md:pl-8">
        <ScrollableRow images={row2} onImageClick={openLightbox} />
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-cream/80 hover:text-cream transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-4 md:left-8 text-cream/70 hover:text-cream transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={36} />
            </button>

            <motion.img
              key={allImages[lightboxIndex].src}
              src={allImages[lightboxIndex].src}
              alt={allImages[lightboxIndex].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
              className="absolute right-4 md:right-8 text-cream/70 hover:text-cream transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight size={36} />
            </button>

            <p className="absolute bottom-6 text-cream/60 text-sm font-body">
              {lightboxIndex + 1} / {allImages.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SanctuaryGallery;
