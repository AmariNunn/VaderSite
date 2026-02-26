import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "./theme-provider";
import { ExternalLink } from "lucide-react";

const videos = [
  {
    title: "Chromazon",
    videoId: "BigVader333+Chromazon",
    embedType: "search" as const,
  },
  {
    title: "Checkmate",
    videoId: "BigVader333+Checkmate",
    embedType: "search" as const,
  },
  {
    title: "Court Fines",
    videoId: "BigVader333+Court+Fines",
    embedType: "search" as const,
  },
  {
    title: "A&A",
    videoId: "BigVader333+A%26A",
    embedType: "search" as const,
  },
];

function VideoCard({ video, index }: { video: typeof videos[0]; index: number }) {
  const { theme } = useTheme();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "800px" }}
      >
        <div
          className={`card-scan-line group relative rounded-md border transition-all duration-300 ${
            theme === "dark"
              ? "bg-card/60 border-border/40 hover:border-primary/40"
              : "bg-card border-border/50 hover:border-primary/25"
          }`}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 0.15s ease-out",
            boxShadow: theme === "dark" && (tilt.x || tilt.y)
              ? "0 8px 25px rgba(57,255,20,0.08)"
              : "0 1px 3px rgba(0,0,0,0.03)",
          }}
          data-testid={`card-video-${index}`}
        >
          <div className="relative aspect-video rounded-t-md overflow-hidden">
            <iframe
              src={`https://www.youtube.com/embed?listType=search&list=${video.videoId}`}
              title={video.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <div className="p-4 relative z-10">
            <h3
              className="font-display text-sm font-bold tracking-wide text-foreground"
              data-testid={`text-video-title-${index}`}
            >
              {video.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">Big Vader</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function VideosSection() {
  const { theme } = useTheme();
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="videos" className="relative py-20 sm:py-28 px-4" data-testid="section-videos">
      <div className={`absolute inset-0 ${
        theme === "dark"
          ? "bg-gradient-to-b from-transparent via-[#0a0015]/50 to-transparent"
          : "bg-gradient-to-b from-transparent via-accent/30 to-transparent"
      }`} />
      <div className="absolute inset-0 aurora-bg-light pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16" ref={titleRef}>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-videos"
          >
            Videos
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
            Visual transmissions from the mothership
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video, i) => (
            <VideoCard key={video.title} video={video} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-10 text-center"
        >
          <a
            href="https://www.youtube.com/@BigVader333/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
            data-testid="link-youtube-channel"
          >
            <ExternalLink className="w-4 h-4" />
            View all videos on YouTube
          </a>
        </motion.div>
      </div>
    </section>
  );
}