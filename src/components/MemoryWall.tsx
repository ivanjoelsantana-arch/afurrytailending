import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

import memory01 from "@/assets/memory-01.avif";
import memory02 from "@/assets/memory-02.avif";
import memory03 from "@/assets/memory-03.avif";
import memory04 from "@/assets/memory-04.avif";
import memory05 from "@/assets/memory-05.avif";
import memory06 from "@/assets/memory-06.avif";
import memory07 from "@/assets/memory-07.avif";
import memory08 from "@/assets/memory-08.avif";
import memory09 from "@/assets/memory-09.avif";
import memory10 from "@/assets/memory-10.avif";
import scrapbook1 from "@/assets/scrapbook-1.avif";
import scrapbook2 from "@/assets/scrapbook-2.avif";

interface Memory {
  src: string;
  caption: string;
  rotate: number;
  x: string;
  y: string;
  width: string;
  zBase: number;
}

const memories: Memory[] = [
  { src: memory01, caption: "Kylie & Jessie — day one", rotate: -3, x: "2%", y: "2%", width: "28%", zBase: 1 },
  { src: scrapbook1, caption: "Kylie's first swim", rotate: 4, x: "30%", y: "0%", width: "26%", zBase: 2 },
  { src: memory02, caption: "Growing up together", rotate: -2, x: "60%", y: "3%", width: "25%", zBase: 3 },
  { src: memory03, caption: "Oakley as a pup", rotate: 5, x: "5%", y: "32%", width: "24%", zBase: 4 },
  { src: scrapbook2, caption: "Dock diving with Oakley", rotate: -4, x: "32%", y: "28%", width: "27%", zBase: 5 },
  { src: memory04, caption: "Show ring days", rotate: 3, x: "62%", y: "30%", width: "24%", zBase: 6 },
  { src: memory05, caption: "Helping in Jamaica", rotate: -5, x: "0%", y: "56%", width: "26%", zBase: 7 },
  { src: memory06, caption: "Negril clinic crew", rotate: 2, x: "28%", y: "54%", width: "28%", zBase: 8 },
  { src: memory07, caption: "The 2020 move", rotate: -3, x: "58%", y: "58%", width: "26%", zBase: 9 },
  { src: memory08, caption: "Brooks joins the family", rotate: 4, x: "8%", y: "78%", width: "25%", zBase: 10 },
  { src: memory09, caption: "Our beautiful facility", rotate: -2, x: "36%", y: "76%", width: "27%", zBase: 11 },
  { src: memory10, caption: "Forever grateful ♥", rotate: 3, x: "64%", y: "80%", width: "24%", zBase: 12 },
];

const MemoryWall = () => {
  const isMobile = useIsMobile();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Draggable state for desktop
  const [positions, setPositions] = useState<Record<number, { x: number; y: number }>>({});
  const dragRef = useRef<{ startX: number; startY: number; index: number } | null>(null);

  const handleDragStart = useCallback((e: React.MouseEvent, index: number) => {
    const pos = positions[index] || { x: 0, y: 0 };
    dragRef.current = { startX: e.clientX - pos.x, startY: e.clientY - pos.y, index };

    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      setPositions((prev) => ({
        ...prev,
        [dragRef.current!.index]: {
          x: ev.clientX - dragRef.current!.startX,
          y: ev.clientY - dragRef.current!.startY,
        },
      }));
    };
    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [positions]);

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Textured background + vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at center, transparent 50%, hsla(20, 15%, 15%, 0.12) 100%),
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              hsla(30, 20%, 80%, 0.04) 2px,
              hsla(30, 20%, 80%, 0.04) 4px
            ),
            linear-gradient(180deg, hsl(38 35% 93%) 0%, hsl(30 20% 91%) 100%)
          `,
        }}
      />

      <div className="relative z-10 container mx-auto px-4">
        <motion.h2
          className="font-display text-3xl md:text-5xl text-foreground text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          A Journey in Moments
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground text-base md:text-lg mb-12 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          A scrapbook of memories from the last 15&nbsp;years
        </motion.p>

        {isMobile ? (
          /* ── Mobile: Vertical scrapbook stack ── */
          <div className="space-y-6 max-w-sm mx-auto">
            {memories.map((mem, i) => (
              <motion.figure
                key={i}
                className="relative"
                style={{ rotate: mem.rotate * 0.6 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                {/* Tape strip */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 rounded-sm opacity-50"
                  style={{ background: "hsla(38, 40%, 75%, 0.7)", transform: `translateX(-50%) rotate(${mem.rotate > 0 ? 2 : -2}deg)` }}
                />
                <div className="bg-white p-2 pb-8 rounded-sm shadow-card">
                  <img src={mem.src} alt={mem.caption} className="w-full h-auto block rounded-sm" loading="lazy" />
                </div>
                <figcaption
                  className="absolute bottom-2 left-0 right-0 text-center text-xs italic"
                  style={{ color: "hsl(20 15% 30%)", fontFamily: "'Lato', sans-serif" }}
                >
                  {mem.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        ) : (
          /* ── Desktop: Floating memory wall ── */
          <div className="relative w-full" style={{ paddingBottom: "110%" }}>
            {memories.map((mem, i) => {
              const pos = positions[i] || { x: 0, y: 0 };
              const isHovered = hoveredIndex === i;

              return (
                <motion.figure
                  key={i}
                  className="absolute cursor-grab active:cursor-grabbing select-none"
                  style={{
                    left: mem.x,
                    top: mem.y,
                    width: mem.width,
                    zIndex: isHovered ? 50 : mem.zBase,
                    rotate: mem.rotate,
                    x: pos.x,
                    y: pos.y,
                  }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onMouseDown={(e) => handleDragStart(e, i)}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  whileHover={{
                    scale: 1.1,
                    rotate: 0,
                    boxShadow: "0 20px 60px -15px hsla(20, 15%, 15%, 0.25)",
                    transition: { duration: 0.3 },
                  }}
                >
                  {/* Polaroid frame */}
                  <div className="bg-white p-2 pb-10 rounded-sm shadow-card transition-shadow duration-300 hover:shadow-warm">
                    <img
                      src={mem.src}
                      alt={mem.caption}
                      className="w-full h-auto block rounded-sm"
                      draggable={false}
                      loading="lazy"
                    />
                  </div>
                  <figcaption
                    className="absolute bottom-3 left-0 right-0 text-center text-xs italic"
                    style={{ color: "hsl(20 15% 30%)", fontFamily: "'Lato', sans-serif" }}
                  >
                    {mem.caption}
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default MemoryWall;
