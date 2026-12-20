"use client";

import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { useState } from "react";
import { Lightbox } from "./Lightbox";
import { Photo } from "./ui/Photo";
import type { GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";

const aspect = { portrait: "aspect-[3/4]", landscape: "aspect-[4/3]", square: "aspect-square" };

/** Masonry gallery (CSS columns) with a full-screen lightbox. */
export function Gallery({ items, className }: { items: GalleryItem[]; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className={cn("masonry", className)}>
        {items.map((item, i) => (
          <motion.figure
            key={item.id}
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] as const }}
            className="mb-4 break-inside-avoid"
          >
            <button
              onClick={() => setIndex(i)}
              className={cn("group relative block w-full overflow-hidden rounded-2xl", aspect[item.aspect])}
              aria-label={`Open image: ${item.caption}`}
            >
              <Photo
                src={item.src}
                alt={item.alt}
                sizes="(min-width:1440px) 25vw, (min-width:1024px) 33vw, 50vw"
                imgClassName="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left">
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-lilac">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block font-serif text-lg italic leading-tight">{item.caption}</span>
                </span>
                <span className="grid size-9 shrink-0 translate-y-2 place-items-center rounded-full bg-white/10 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden />
                </span>
              </figcaption>
            </button>
          </motion.figure>
        ))}
      </div>
      <Lightbox images={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  );
}
