import { motion } from "framer-motion";
import { useTheme } from "./theme-provider";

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`group relative rounded-md border transition-all duration-300 ${
        theme === "dark"
          ? "bg-card/60 border-border/40 hover:border-primary/40"
          : "bg-card border-border/50 hover:border-primary/25"
      }`}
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
      <div className="p-4">
        <h3
          className="font-display text-sm font-bold tracking-wide text-foreground"
          data-testid={`text-video-title-${index}`}
        >
          {video.title}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">Big Vader</p>
      </div>
    </motion.div>
  );
}

export default function VideosSection() {
  const { theme } = useTheme();

  return (
    <section id="videos" className="relative py-20 sm:py-28 px-4" data-testid="section-videos">
      <div className={`absolute inset-0 ${
        theme === "dark"
          ? "bg-gradient-to-b from-transparent via-[#0a0015]/50 to-transparent"
          : "bg-gradient-to-b from-transparent via-accent/30 to-transparent"
      }`} />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-videos"
          >
            Videos
          </h2>
          <div className={`mt-3 h-0.5 w-16 mx-auto ${
            theme === "dark" ? "bg-primary/60" : "bg-primary/40"
          }`} />
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Visual transmissions from the mothership
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video, i) => (
            <VideoCard key={video.title} video={video} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <a
            href="https://www.youtube.com/@BigVader333/videos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200"
            data-testid="link-youtube-channel"
          >
            View all videos on YouTube
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}