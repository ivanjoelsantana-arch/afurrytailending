import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

import ff1 from "@/assets/freedom-friday-1.jpg";
import ff2 from "@/assets/freedom-friday-2.jpg";
import ff3 from "@/assets/freedom-friday-3.jpg";
import ff4 from "@/assets/freedom-friday-4.jpg";
import ff5 from "@/assets/freedom-friday-5.jpg";
import ff6 from "@/assets/freedom-friday-6.jpg";
import ff7 from "@/assets/freedom-friday-7.jpg";
import ff8 from "@/assets/freedom-friday-8.jpg";
import ff9 from "@/assets/freedom-friday-9.jpg";
import ff10 from "@/assets/freedom-friday-10.jpg";
import ff11 from "@/assets/freedom-friday-11.jpg";
import ff12 from "@/assets/freedom-friday-12.jpg";
import boardingNew from "@/assets/boarding-new.jpg";
import daycarePlay from "@/assets/daycare-play-park.jpg";
import daycareNew from "@/assets/daycare-new.jpg";
import daycareV2 from "@/assets/daycare-v2.jpg";
import facilityBuilding from "@/assets/facility-building.jpg";
import facilityIndoor from "@/assets/facility-indoor.jpg";
import facilityOutdoor from "@/assets/facility-outdoor.jpg";
import groomingNew from "@/assets/grooming-new.jpg";
import heroDogsNew from "@/assets/hero-dogs-new.jpg";
import adventureWalk from "@/assets/adventure-walk-thumb.png";

type GalleryImage = {
  src: string;
  alt: string;
  featured?: boolean;
  orientation: "landscape" | "portrait";
};

const images: GalleryImage[] = [
  { src: ff1, alt: "Dogs playing freely in the sanctuary", featured: true, orientation: "landscape" },
  { src: ff2, alt: "Pups socializing in the play area", orientation: "portrait" },
  { src: ff3, alt: "Happy dog enjoying outdoor time", orientation: "landscape" },
  { src: boardingNew, alt: "Cozy boarding suite setup", featured: true, orientation: "portrait" },
  { src: ff4, alt: "Dogs running together in the yard", orientation: "landscape" },
  { src: ff5, alt: "Furry friends resting after play", orientation: "portrait" },
  { src: daycarePlay, alt: "Open play park at the facility", orientation: "landscape" },
  { src: ff6, alt: "Dog enjoying a sunny afternoon", orientation: "portrait" },
  { src: ff7, alt: "Pack of dogs on an adventure walk", orientation: "landscape" },
  { src: facilityOutdoor, alt: "Outdoor fenced play area", featured: true, orientation: "landscape" },
  { src: ff8, alt: "Playful pup in the sanctuary", orientation: "portrait" },
  { src: ff9, alt: "Dogs relaxing in the shade", orientation: "landscape" },
  { src: daycareNew, alt: "Daycare fun with friends", orientation: "portrait" },
  { src: ff10, alt: "Golden hour at the sanctuary", orientation: "landscape" },
  { src: facilityIndoor, alt: "Indoor play and rest area", orientation: "portrait" },
  { src: ff11, alt: "Dogs enjoying structured play", orientation: "landscape" },
  { src: groomingNew, alt: "Fresh groom after a stay", orientation: "portrait" },
  { src: heroDogsNew, alt: "Happy dogs together", orientation: "landscape" },
  { src: ff12, alt: "Evening wind-down at the sanctuary", orientation: "portrait" },
  { src: facilityBuilding, alt: "The sanctuary building exterior", orientation: "landscape" },
  { src: daycareV2, alt: "Dogs at daycare playtime", orientation: "portrait" },
  { src: adventureWalk, alt: "Trail adventure with the pack", orientation: "landscape" },
];

// Distribute images into columns for masonry
function distributeToColumns(imgs: GalleryImage[], colCount: number) {
  const cols: GalleryImage[][] = Array.from({ length: colCount }, () => []);
  imgs.forEach((img, i) => cols[i % colCount].push(img));
  return cols;
}

// Stagger offsets per column for scrapbook feel
const columnOffsets = ["mt-0", "mt-8", "mt-3", "mt-10"];

// Varied border radius styles
function getRadius(index: number, featured?: boolean) {
  if (featured) return "rounded-t-[2rem] rounded-b-xl"; // soft arch top
  const variants = ["rounded-xl", "rounded-2xl", "rounded-lg", "rounded-xl"];
  return variants[index % variants.length];
}

// Varied spacing between items
function getSpacing(index: number) {
  const variants = ["mb-4", "mb-6", "mb-3", "mb-5"];
  return variants[index % variants.length];
}

const SanctuaryGallery = () => {
  const isMobile = useIsMobile();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const mobileImages = showAll ? images : images.slice(0, 5);
  const columns = distributeToColumns(images, isMobile ? 1 : 4);

  const openLightbox = useCallback((imgSrc: string) => {
    const idx = images.findIndex((i) => i.src === imgSrc);
    setLightboxIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const navigate = useCallback(
    (dir: -1 | 1) => {
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        const next = prev + dir;
        if (next < 0) return images.length - 1;
        if (next >= images.length) return 0;
        return next;
      });
    },
    []
  );

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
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
            Real moments from our dogs' days—playtime, adventures, and cozy
            evenings.
          </p>
        </motion.div>

        {/* Desktop: Masonry */}
        {!isMobile && (
          <div className="grid grid-cols-4 gap-4 max-w-6xl mx-auto">
            {columns.map((col, colIdx) => (
              <div key={colIdx} className={`flex flex-col ${columnOffsets[colIdx]}`}>
                {col.map((img, imgIdx) => {
                  const globalIdx = colIdx + imgIdx * 4;
                  const isFeatured = img.featured;
                  return (
                    <motion.div
                      key={img.src}
                      className={`overflow-hidden cursor-pointer ${getRadius(globalIdx, isFeatured)} ${getSpacing(imgIdx)} shadow-card group`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: imgIdx * 0.08 }}
                      onClick={() => openLightbox(img.src)}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                          isFeatured
                            ? "h-72 md:h-80"
                            : img.orientation === "portrait"
                            ? "h-56 md:h-64"
                            : "h-40 md:h-48"
                        }`}
                      />
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Mobile: Filmstrip / Stack */}
        {isMobile && (
          <div className="space-y-4">
            {mobileImages.map((img, i) => (
              <motion.div
                key={img.src}
                className={`overflow-hidden cursor-pointer ${getRadius(i, img.featured)} shadow-card group`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                onClick={() => openLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                    img.featured ? "h-56" : "h-44"
                  }`}
                />
              </motion.div>
            ))}
            {!showAll && (
              <button
                onClick={() => setShowAll(true)}
                className="w-full py-3 rounded-xl border border-border text-foreground font-display text-sm tracking-wide hover:bg-muted/60 transition-colors"
              >
                View More Photos
              </button>
            )}
          </div>
        )}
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
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-4 md:left-8 text-cream/70 hover:text-cream transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={36} />
            </button>

            <motion.img
              key={images[lightboxIndex].src}
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              className="absolute right-4 md:right-8 text-cream/70 hover:text-cream transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight size={36} />
            </button>

            <p className="absolute bottom-6 text-cream/60 text-sm font-body">
              {lightboxIndex + 1} / {images.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SanctuaryGallery;
