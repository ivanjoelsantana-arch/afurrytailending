import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";

type GalleryImage = {
  src: string;
  alt: string;
  featured?: boolean;
  orientation: "landscape" | "portrait";
};

const images: GalleryImage[] = [
  { src: gallery1, alt: "Jessie with the pack at the sanctuary", featured: true, orientation: "landscape" },
  { src: gallery2, alt: "Happy dog relaxing on an outdoor cot", orientation: "portrait" },
  { src: gallery3, alt: "Dogs playing on the splash pad", orientation: "portrait" },
  { src: gallery4, alt: "Two dogs enjoying golden hour in the yard", featured: true, orientation: "portrait" },
  { src: gallery5, alt: "Dogs swimming in the lake", orientation: "portrait" },
  { src: gallery6, alt: "Dog relaxing on the deck by the gazebo", orientation: "landscape" },
  { src: gallery7, alt: "Cozy pup snuggled in a blanket", featured: true, orientation: "portrait" },
  { src: gallery8, alt: "Poodle napping in a plush dog bed", orientation: "landscape" },
];

// Distribute images into columns for masonry
function distributeToColumns(imgs: GalleryImage[], colCount: number) {
  const cols: GalleryImage[][] = Array.from({ length: colCount }, () => []);
  imgs.forEach((img, i) => cols[i % colCount].push(img));
  return cols;
}

const columnOffsets = ["mt-0", "mt-8", "mt-3", "mt-10"];

function getRadius(index: number, featured?: boolean) {
  if (featured) return "rounded-t-[2rem] rounded-b-xl";
  const variants = ["rounded-xl", "rounded-2xl", "rounded-lg", "rounded-xl"];
  return variants[index % variants.length];
}

function getSpacing(index: number) {
  const variants = ["mb-4", "mb-6", "mb-3", "mb-5"];
  return variants[index % variants.length];
}

const SanctuaryGallery = () => {
  const isMobile = useIsMobile();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const mobileImages = showAll ? images : images.slice(0, 5);
  const colCount = isMobile ? 1 : Math.min(4, images.length);
  const columns = distributeToColumns(images, isMobile ? 1 : colCount);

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
          <div className={`grid gap-4 max-w-6xl mx-auto`} style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}>
            {columns.map((col, colIdx) => (
              <div key={colIdx} className={`flex flex-col ${columnOffsets[colIdx % columnOffsets.length]}`}>
                {col.map((img, imgIdx) => {
                  const globalIdx = colIdx + imgIdx * colCount;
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

        {/* Mobile: Stack */}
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
            {!showAll && images.length > 5 && (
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
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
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
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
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
