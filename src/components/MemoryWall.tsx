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
import memory11 from "@/assets/memory-11.avif";
import memory12 from "@/assets/memory-12.avif";
import memory13 from "@/assets/memory-13.avif";
import memory14 from "@/assets/memory-14.avif";
import memory15 from "@/assets/memory-15.jpeg";
import memory16 from "@/assets/memory-16.avif";
import memory17 from "@/assets/memory-17.jpeg";
import memory18 from "@/assets/memory-18.jpeg";
import memory19 from "@/assets/memory-19.jpeg";
import memory20 from "@/assets/memory-20.jpeg";
import memory21 from "@/assets/memory-21.jpeg";
import memory22 from "@/assets/memory-22.jpeg";
import memory23 from "@/assets/memory-23.jpeg";


interface Memory {
  src: string;
  caption: string;
  rotate: number;
  x: string;
  y: string;
  width: string;
  zBase: number;
  scale?: number;
}

const memories: Memory[] = [
{ src: memory01, caption: "the day I met Oakley", rotate: -3, x: "1%", y: "2%", width: "24%", zBase: 1, scale: 0.85 },
{ src: memory02, caption: "golden hour with my best boy", rotate: -2, x: "26%", y: "0%", width: "23%", zBase: 2, scale: 0.85 },
{ src: memory03, caption: "me and my girl", rotate: 5, x: "51%", y: "3%", width: "22%", zBase: 3, scale: 0.85 },
{ src: memory13, caption: "my forever cuddle girl", rotate: -4, x: "75%", y: "1%", width: "23%", zBase: 4, scale: 0.85 },
{ src: memory04, caption: "new herding tested title", rotate: 3, x: "3%", y: "18%", width: "24%", zBase: 5, scale: 0.85 },
{ src: memory05, caption: "Brooks and Ky", rotate: -5, x: "28%", y: "16%", width: "23%", zBase: 6, scale: 0.85 },
{ src: memory09, caption: "dream team", rotate: 2, x: "53%", y: "18%", width: "22%", zBase: 7, scale: 0.85 },
{ src: memory14, caption: "dog show days", rotate: 4, x: "76%", y: "17%", width: "22%", zBase: 8, scale: 0.85 },
{ src: memory07, caption: "learning how to groom", rotate: -3, x: "1%", y: "34%", width: "23%", zBase: 9, scale: 0.85 },
{ src: memory08, caption: "trying out kick sledding!", rotate: 4, x: "26%", y: "32%", width: "22%", zBase: 10, scale: 0.85 },
{ src: memory06, caption: "hiking in BC with Oakley and friends", rotate: -2, x: "50%", y: "34%", width: "24%", zBase: 11, scale: 0.85 },
{ src: memory15, caption: "always on adventures", rotate: 3, x: "75%", y: "33%", width: "23%", zBase: 12, scale: 0.85 },
{ src: memory11, caption: "Ky and her little human", rotate: 2, x: "3%", y: "50%", width: "23%", zBase: 13, scale: 0.85 },
{ src: memory12, caption: "BC road trip Summer 2024", rotate: -4, x: "28%", y: "48%", width: "22%", zBase: 14, scale: 0.85 },
{ src: memory10, caption: "the original pack", rotate: 3, x: "52%", y: "50%", width: "23%", zBase: 15, scale: 0.85 },
{ src: memory16, caption: "old man oak <3", rotate: -2, x: "75%", y: "49%", width: "23%", zBase: 16, scale: 0.85 },
{ src: memory17, caption: "", rotate: -3, x: "12%", y: "71%", width: "24%", zBase: 17, scale: 0.85 },
{ src: memory18, caption: "", rotate: 2, x: "38%", y: "69%", width: "23%", zBase: 18, scale: 0.85 },
{ src: memory19, caption: "", rotate: -4, x: "64%", y: "71%", width: "22%", zBase: 19, scale: 0.85 },
{ src: memory20, caption: "", rotate: 3, x: "2%", y: "83%", width: "24%", zBase: 20, scale: 0.85 },
{ src: memory21, caption: "", rotate: -2, x: "27%", y: "82%", width: "21%", zBase: 21, scale: 0.85 },
{ src: memory22, caption: "", rotate: 4, x: "52%", y: "84%", width: "23%", zBase: 22, scale: 0.85 },
{ src: memory23, caption: "", rotate: -3, x: "75%", y: "83%", width: "20%", zBase: 23, scale: 0.85 }];


const MemoryWall = () => {
  const isMobile = useIsMobile();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<Record<number, { x: number; y: number }>>({});

  // Draggable state for desktop
  const [positions, setPositions] = useState<Record<number, {x: number;y: number;}>>({});
  const dragRef = useRef<{startX: number;startY: number;index: number;} | null>(null);

  const handleDragStart = useCallback((e: React.MouseEvent, index: number) => {
    const pos = positions[index] || { x: 0, y: 0 };
    dragRef.current = { startX: e.clientX - pos.x, startY: e.clientY - pos.y, index };

    const onMove = (ev: MouseEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      setPositions((prev) => ({
        ...prev,
        [drag.index]: {
          x: ev.clientX - drag.startX,
          y: ev.clientY - drag.startY
        }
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

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos((prev) => ({ ...prev, [index]: { x, y } }));
  }, []);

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
          `
        }} />
      

      <div className="relative z-10 container mx-auto px-4">
        <motion.h2
          className="font-display text-3xl md:text-5xl text-foreground text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}>
          
          A Journey in Moments
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground text-base md:text-lg mb-12 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}>
          
          A scrapbook of memories over the years               
        </motion.p>

        {isMobile ? (
        /* ── Mobile: Vertical scrapbook stack ── */
        <div className="space-y-6 max-w-sm mx-auto">
            {memories.map((mem, i) =>
          <motion.figure
            key={i}
            className="relative"
            style={{ rotate: mem.rotate * 0.6 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}>
            
                {/* Tape strip */}
                <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 rounded-sm opacity-50"
              style={{ background: "hsla(38, 40%, 75%, 0.7)", transform: `translateX(-50%) rotate(${mem.rotate > 0 ? 2 : -2}deg)` }} />
            
                <div
                  className="bg-card p-2 rounded-sm flex flex-col"
                  style={{
                    boxShadow: `
                      0 1px 2px hsla(20, 15%, 15%, 0.08),
                      0 4px 12px hsla(20, 15%, 15%, 0.06),
                      0 8px 24px hsla(20, 15%, 15%, 0.04),
                      inset 0 1px 0 hsla(0, 0%, 100%, 0.6),
                      inset 0 -1px 0 hsla(20, 15%, 15%, 0.04)
                    `
                  }}
                >
                  <img src={mem.src} alt={mem.caption} className="w-full h-auto block rounded-sm" loading="lazy" />
                  <div className="flex items-center justify-center py-3 px-1">
                    <p className="text-center text-base font-bold text-muted-foreground italic" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>{mem.caption}</p>
                  </div>
                </div>
              </motion.figure>
          )}
          </div>) : (

        /* ── Desktop: Floating memory wall ── */
        <div className="relative w-full" style={{ minHeight: "1900px" }}>
            {memories.map((mem, i) => {
            const pos = positions[i] || { x: 0, y: 0 };
            const isHovered = hoveredIndex === i;
            const glarePos = mousePos[i] || { x: 50, y: 50 };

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
                  scale: mem.scale || 1,
                  x: pos.x,
                  y: pos.y
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onMouseMove={(e) => handleMouseMove(e, i)}
                onMouseDown={(e) => handleDragStart(e, i)}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                whileHover={{
                  scale: 1.08,
                  rotate: 0,
                  transition: { duration: 0.3 }
                }}>
                
                   {/* Polaroid frame with bevel + lifted shadow */}
                  <div
                    className="relative bg-card p-2 rounded-sm transition-shadow duration-300 overflow-hidden flex flex-col mx-[15px]"
                    style={{
                      boxShadow: isHovered
                        ? `
                          0 2px 4px hsla(20, 15%, 15%, 0.1),
                          0 8px 24px hsla(20, 15%, 15%, 0.12),
                          0 20px 48px -8px hsla(20, 15%, 15%, 0.15),
                          0 28px 64px -12px hsla(20, 15%, 15%, 0.08),
                          inset 0 1px 0 hsla(0, 0%, 100%, 0.7),
                          inset 0 -1px 0 hsla(20, 15%, 15%, 0.06),
                          inset 1px 0 0 hsla(0, 0%, 100%, 0.3),
                          inset -1px 0 0 hsla(20, 15%, 15%, 0.03)
                        `
                        : `
                          0 1px 3px hsla(20, 15%, 15%, 0.08),
                          0 4px 12px hsla(20, 15%, 15%, 0.06),
                          0 8px 24px -4px hsla(20, 15%, 15%, 0.05),
                          inset 0 1px 0 hsla(0, 0%, 100%, 0.6),
                          inset 0 -1px 0 hsla(20, 15%, 15%, 0.04),
                          inset 1px 0 0 hsla(0, 0%, 100%, 0.2),
                          inset -1px 0 0 hsla(20, 15%, 15%, 0.02)
                        `
                    }}
                  >
                    <img
                      src={mem.src}
                      alt={mem.caption}
                      className="w-full h-auto block rounded-sm"
                      draggable={false}
                      loading="lazy"
                    />
                    <div className="flex items-center justify-center py-3 px-1 pointer-events-none">
                      <p className="text-center text-sm md:text-base font-bold text-muted-foreground italic" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>{mem.caption}</p>
                    </div>
                    {/* Gloss / glare overlay */}
                    <div
                      className="absolute inset-0 pointer-events-none transition-opacity duration-200 rounded-sm"
                      style={{
                        opacity: isHovered ? 1 : 0,
                        background: `radial-gradient(
                          ellipse 60% 50% at ${glarePos.x}% ${glarePos.y}%,
                          hsla(0, 0%, 100%, 0.18) 0%,
                          hsla(0, 0%, 100%, 0.06) 40%,
                          transparent 70%
                        )`
                      }}
                    />
                  </div>
                </motion.figure>);

          })}
          </div>)
        }
      </div>
    </section>);

};

export default MemoryWall;