import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./theme-provider";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryItems = [
  { id: 1, alt: "Big Vader Press Photo 1", placeholder: true },
  { id: 2, alt: "Big Vader Live Performance", placeholder: true },
  { id: 3, alt: "Big Vader Studio Session", placeholder: true },
  { id: 4, alt: "Big Vader Behind The Scenes", placeholder: true },
  { id: 5, alt: "Big Vader Press Photo 2", placeholder: true },
  { id: 6, alt: "Big Vader Music Video Still", placeholder: true },
];

const placeholderGradients = [
  "from-primary/30 via-chart-2/20 to-chart-3/30",
  "from-chart-3/30 via-primary/20 to-chart-4/30",
  "from-chart-2/30 via-chart-3/20 to-primary/30",
  "from-chart-4/30 via-primary/20 to-chart-2/30",
  "from-primary/30 via-chart-4/20 to-chart-3/30",
  "from-chart-3/30 via-chart-2/20 to-primary/30",
];

function GalleryItem({ item, index, onOpen }: {
  item: typeof galleryItems[0];
  index: number;
  onOpen: () => void;
}) {
  const { theme } = useTheme();
  const isWide = index === 0 || index === 3;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`group relative cursor-pointer rounded-md overflow-visible ${
        isWide ? "md:col-span-2" : ""
      }`}
      onClick={onOpen}
      data-testid={`card-gallery-${index}`}
    >
      <div className={`relative aspect-[4/3] rounded-md overflow-hidden border transition-all duration-300 ${
        theme === "dark"
          ? "border-border/30 group-hover:border-primary/50"
          : "border-border/40 group-hover:border-primary/30"
      }`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${placeholderGradients[index]} flex items-center justify-center`}>
          <div className="text-center px-4">
            <svg className="w-10 h-10 mx-auto mb-2 text-foreground/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <p className="text-xs text-foreground/40 font-medium">Replace with artist photo</p>
            <p className="text-[10px] text-foreground/25 mt-1">{item.alt}</p>
          </div>
        </div>

        <div className={`absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${
          theme === "dark"
            ? "bg-primary/10 shadow-[inset_0_0_30px_rgba(57,255,20,0.15)]"
            : "bg-primary/5"
        }`} />
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  const { theme } = useTheme();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4" data-testid="section-gallery">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-gallery"
          >
            Gallery
          </h2>
          <div className={`mt-3 h-0.5 w-16 mx-auto ${
            theme === "dark" ? "bg-primary/60" : "bg-primary/40"
          }`} />
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Captured moments from across the universe
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <GalleryItem
              key={item.id}
              item={item}
              index={i}
              onOpen={() => setLightboxIndex(i)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
            data-testid="modal-lightbox"
          >
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-4 right-4 text-white/70"
              onClick={() => setLightboxIndex(null)}
              data-testid="button-close-lightbox"
            >
              <X />
            </Button>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-4xl w-full aspect-[4/3] rounded-md overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`w-full h-full bg-gradient-to-br ${placeholderGradients[lightboxIndex]} flex items-center justify-center`}>
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-3 text-white/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <p className="text-white/50 font-medium">Replace with artist photo</p>
                  <p className="text-white/30 text-sm mt-1">{galleryItems[lightboxIndex].alt}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}