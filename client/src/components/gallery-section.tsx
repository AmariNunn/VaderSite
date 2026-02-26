import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useTheme } from "./theme-provider";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryItems = [
  {
    id: 1,
    alt: "Chromazon - Album Artwork",
    src: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/3f/ab/5b3fab35-eaee-0b08-bddf-33e617b1fa7a/artwork.jpg/600x600bb.jpg",
    category: "artwork",
  },
  {
    id: 2,
    alt: "Checkmate - Album Artwork",
    src: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/d0/70/87d070c1-7c80-4543-72f9-94ba6787f4da/199355506609-copy-7251e9ca.png/600x600bb.jpg",
    category: "artwork",
  },
  {
    id: 3,
    alt: "Court Fines - Album Artwork",
    src: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/5e/20/785e20b5-5b67-3eaa-4c50-e4c015fe88ea/199231249040-copy-8d587207.png/600x600bb.jpg",
    category: "artwork",
  },
  {
    id: 4,
    alt: "A&A - Album Artwork",
    src: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2b/9f/a0/2b9fa030-b847-cc4e-0dbb-c9415f255d27/198861900567.png/600x600bb.jpg",
    category: "artwork",
  },
  {
    id: 5,
    alt: "Chromazon - High Resolution",
    src: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/3f/ab/5b3fab35-eaee-0b08-bddf-33e617b1fa7a/artwork.jpg/1200x1200bb.jpg",
    category: "promo",
  },
  {
    id: 6,
    alt: "Checkmate - High Resolution",
    src: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/d0/70/87d070c1-7c80-4543-72f9-94ba6787f4da/199355506609-copy-7251e9ca.png/1200x1200bb.jpg",
    category: "promo",
  },
];

const placeholderGradients = [
  "from-emerald-500/30 via-cyan-500/20 to-purple-500/30",
  "from-purple-500/30 via-pink-500/20 to-emerald-500/30",
  "from-blue-500/30 via-indigo-500/20 to-emerald-500/30",
  "from-orange-500/30 via-red-500/20 to-emerald-500/30",
  "from-emerald-500/25 via-teal-500/20 to-blue-500/25",
  "from-violet-500/25 via-fuchsia-500/20 to-emerald-500/25",
];

function GalleryItem({ item, index, onOpen }: {
  item: typeof galleryItems[0];
  index: number;
  onOpen: () => void;
}) {
  const { theme } = useTheme();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const isWide = index === 0 || index === 3;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -6, y: x * 6 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={isWide ? "md:col-span-2" : ""}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "800px" }}
      >
        <div
          className={`card-scan-line group relative cursor-pointer rounded-md overflow-hidden border transition-all duration-300 ${
            theme === "dark"
              ? "border-border/30 hover:border-primary/50"
              : "border-border/40 hover:border-primary/30"
          }`}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 0.15s ease-out",
            boxShadow: theme === "dark" && (tilt.x || tilt.y)
              ? "0 10px 30px rgba(57,255,20,0.08)"
              : "none",
          }}
          onClick={onOpen}
          data-testid={`card-gallery-${index}`}
        >
          <div className="relative aspect-square overflow-hidden">
            {!imgError && (
              <img
                src={item.src}
                alt={item.alt}
                className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                }`}
                loading="lazy"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
              />
            )}

            {(!imgLoaded || imgError) && (
              <div className={`absolute inset-0 bg-gradient-to-br ${placeholderGradients[index]} flex items-center justify-center`}>
                <span className="font-display text-2xl font-bold text-foreground/20 tracking-wider">
                  {item.alt.split(" - ")[0]}
                </span>
              </div>
            )}

            <div className={`absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${
              theme === "dark"
                ? "bg-gradient-to-t from-black/60 via-transparent to-transparent"
                : "bg-gradient-to-t from-black/30 via-transparent to-transparent"
            }`}>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white text-sm font-medium drop-shadow-lg">{item.alt}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  const { theme } = useTheme();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  const navigateLightbox = useCallback((dir: 1 | -1) => {
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return (prev + dir + galleryItems.length) % galleryItems.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") navigateLightbox(-1);
      if (e.key === "ArrowRight") navigateLightbox(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, navigateLightbox]);

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4" data-testid="section-gallery">
      <div className="absolute inset-0 aurora-bg-light pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16" ref={titleRef}>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-gallery"
          >
            Gallery
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={titleInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`mt-3 h-0.5 w-16 mx-auto origin-center ${
              theme === "dark" ? "bg-primary/60" : "bg-primary/40"
            }`}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-4 text-muted-foreground max-w-md mx-auto"
          >
            Captured moments from across the universe
          </motion.p>
        </div>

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
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
            data-testid="modal-lightbox"
          >
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-4 right-4 text-white/70 hover:text-white z-10"
              onClick={() => setLightboxIndex(null)}
              data-testid="button-close-lightbox"
            >
              <X />
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
              data-testid="button-lightbox-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
              data-testid="button-lightbox-next"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-md overflow-hidden max-h-[75vh]">
                <img
                  src={galleryItems[lightboxIndex].src}
                  alt={galleryItems[lightboxIndex].alt}
                  className="max-w-full max-h-[75vh] object-contain"
                />
              </div>
              <div className="mt-3 text-center">
                <p className="text-white/70 text-sm">{galleryItems[lightboxIndex].alt}</p>
                <p className="text-white/40 text-xs mt-1">{lightboxIndex + 1} / {galleryItems.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}