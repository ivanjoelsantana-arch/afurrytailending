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
import gallery14 from "@/assets/gallery-14.jpg";

type GalleryImage = {
  src: string;
  alt: string;
  height: string;
  width: string;
  offsetY: string;
  radius: string;
};

const topRow: GalleryImage[] = [
  { src: gallery1, alt: "Jessie with the pack at the sanctuary", height: "h-72 md:h-80", width: "w-72 md:w-80", offsetY: "mt-0", radius: "rounded-t-[2rem] rounded-b-xl" },
  { src: gallery2, alt: "Happy dog relaxing on an outdoor cot", height: "h-56 md:h-64", width: "w-48 md:w-56", offsetY: "mt-8", radius: "rounded-2xl" },
  { src: gallery3, alt: "Dogs playing on the splash pad", height: "h-52 md:h-60", width: "w-52 md:w-60", offsetY: "mt-3", radius: "rounded-xl" },
  { src: gallery4, alt: "Two dogs enjoying golden hour in the yard", height: "h-64 md:h-72", width: "w-52 md:w-60", offsetY: "mt-10", radius: "rounded-t-[2rem] rounded-b-xl" },
  { src: gallery9, alt: "Chocolate lab puppy sitting on the deck", height: "h-60 md:h-68", width: "w-48 md:w-56", offsetY: "mt-2", radius: "rounded-2xl" },
  { src: gallery10, alt: "Dog with a toy in the play room", height: "h-52 md:h-60", width: "w-52 md:w-60", offsetY: "mt-6", radius: "rounded-xl" },
  { src: gallery11, alt: "Pack playing in the backyard on a sunny day", height: "h-56 md:h-64", width: "w-60 md:w-72", offsetY: "mt-0", radius: "rounded-t-[2rem] rounded-b-xl" },
];

const bottomRow: GalleryImage[] = [
  { src: gallery5, alt: "Dogs swimming in the lake", height: "h-56 md:h-64", width: "w-56 md:w-64", offsetY: "mt-4", radius: "rounded-2xl" },
  { src: gallery6, alt: "Dog relaxing on the deck by the gazebo", height: "h-48 md:h-56", width: "w-60 md:w-72", offsetY: "mt-0", radius: "rounded-xl" },
  { src: gallery7, alt: "Cozy pup snuggled in a blanket", height: "h-72 md:h-80", width: "w-56 md:w-64", offsetY: "mt-2", radius: "rounded-t-[2rem] rounded-b-xl" },
  { src: gallery8, alt: "Poodle napping in a plush dog bed", height: "h-48 md:h-52", width: "w-56 md:w-64", offsetY: "mt-8", radius: "rounded-lg" },
  { src: gallery12, alt: "German Shepherd napping by the fireplace", height: "h-52 md:h-60", width: "w-56 md:w-64", offsetY: "mt-3", radius: "rounded-xl" },
  { src: gallery13, alt: "Golden retriever curled up for a nap", height: "h-56 md:h-64", width: "w-48 md:w-56", offsetY: "mt-6", radius: "rounded-2xl" },
  { src: gallery14, alt: "Poodle wading in the lake", height: "h-64 md:h-72", width: "w-52 md:w-60", offsetY: "mt-0", radius: "rounded-t-[2rem] rounded-b-xl" },
];

const allImages = [...topRow, ...bottomRow];

function useDragScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const onMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    isDragging.current = false;
    dragStart.current = { x: e.pageX, scrollLeft: el.scrollLeft };
    const onMouseMove = (ev: MouseEvent) => {
      const dx = ev.pageX - dragStart.current.x;
      if (Math.abs(dx) > 4) isDragging.current = true;
      el.scrollLeft = dragStart.current.scrollLeft - dx;
    };
    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      setTimeout(() => { isDragging.current = false; }, 50);
    };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  return { scrollRef, isDragging, onMouseDown };
}

const ScrollableRow = ({
  images,
  globalOffset,
  onImageClick,
}: {
  images: GalleryImage[];
  globalOffset: number;
  onImageClick: (globalIdx: number) => void;
}) => {
  const { scrollRef, isDragging, onMouseDown } = useDragScroll();

  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 md:w-16 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 md:w-16 z-10 bg-gradient-to-l from-background to-transparent" />
      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        className="flex items-start gap-4 md:gap-5 overflow-x-auto px-8 md:px-16 pb-4 cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: "thin", WebkitOverflowScrolling: "touch" }}
      >
        {images.map((img, i) => (
          <motion.div
            key={img.src}
            className={`flex-shrink-0 ${img.width} ${img.offsetY} overflow-hidden ${img.radius} shadow-card group select-none`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            onClick={() => { if (!isDragging.current) onImageClick(globalOffset + i); }}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              draggable={false}
              className={`w-full ${img.height} object-cover transition-transform duration-300 group-hover:scale-105`}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SanctuaryGallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
      <motion.div
        className="text-center max-w-3xl mx-auto mb-10 md:mb-14 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Gallery</p>
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
          Life at the <span className="italic">Sanctuary</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Real moments from our dogs' days—playtime, adventures, and cozy evenings.
        </p>
      </motion.div>

      <div className="space-y-6 md:space-y-8">
        <ScrollableRow images={topRow} globalOffset={0} onImageClick={setLightboxIndex} />
        <ScrollableRow images={bottomRow} globalOffset={topRow.length} onImageClick={setLightboxIndex} />
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-cream/80 hover:text-cream transition-colors z-10" aria-label="Close lightbox"><X size={28} /></button>
            <button onClick={(e) => { e.stopPropagation(); navigate(-1); }} className="absolute left-4 md:left-8 text-cream/70 hover:text-cream transition-colors z-10" aria-label="Previous image"><ChevronLeft size={36} /></button>
            <motion.img
              key={allImages[lightboxIndex].src}
              src={allImages[lightboxIndex].src}
              alt={allImages[lightboxIndex].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); navigate(1); }} className="absolute right-4 md:right-8 text-cream/70 hover:text-cream transition-colors z-10" aria-label="Next image"><ChevronRight size={36} /></button>
            <p className="absolute bottom-6 text-cream/60 text-sm font-body">{lightboxIndex + 1} / {allImages.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SanctuaryGallery;
