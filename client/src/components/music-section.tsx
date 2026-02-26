import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "./theme-provider";
import { ExternalLink } from "lucide-react";
import { SiApplemusic, SiSpotify } from "react-icons/si";
import { Button } from "@/components/ui/button";

const releases = [
  {
    title: "Chromazon",
    year: "2026",
    appleMusicUrl: "https://music.apple.com/us/album/chromazon-single/1879854020",
    spotifySearch: "https://open.spotify.com/search/BigVader%20Chromazon",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/3f/ab/5b3fab35-eaee-0b08-bddf-33e617b1fa7a/artwork.jpg/600x600bb.jpg",
    gradient: "from-emerald-500/20 to-cyan-500/20",
    darkGradient: "from-[#39FF14]/20 to-cyan-500/20",
  },
  {
    title: "Checkmate",
    year: "2025",
    appleMusicUrl: "https://music.apple.com/us/album/checkmate-single/1814907313",
    spotifySearch: "https://open.spotify.com/search/BigVader%20Checkmate",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/d0/70/87d070c1-7c80-4543-72f9-94ba6787f4da/199355506609-copy-7251e9ca.png/600x600bb.jpg",
    gradient: "from-purple-500/20 to-pink-500/20",
    darkGradient: "from-purple-500/20 to-[#39FF14]/15",
  },
  {
    title: "Court Fines",
    year: "2025",
    appleMusicUrl: "https://music.apple.com/us/album/court-fines-single/1800049419",
    spotifySearch: "https://open.spotify.com/search/BigVader%20Court%20Fines",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/5e/20/785e20b5-5b67-3eaa-4c50-e4c015fe88ea/199231249040-copy-8d587207.png/600x600bb.jpg",
    gradient: "from-blue-500/20 to-indigo-500/20",
    darkGradient: "from-blue-500/20 to-[#39FF14]/15",
  },
  {
    title: "A&A",
    year: "2024",
    appleMusicUrl: "https://music.apple.com/us/album/a-a-single/1784973016",
    spotifySearch: "https://open.spotify.com/search/BigVader%20A%26A",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2b/9f/a0/2b9fa030-b847-cc4e-0dbb-c9415f255d27/198861900567.png/600x600bb.jpg",
    gradient: "from-orange-500/20 to-red-500/20",
    darkGradient: "from-orange-500/15 to-[#39FF14]/15",
  },
];

function MusicCard({ release, index }: { release: typeof releases[0]; index: number }) {
  const { theme } = useTheme();
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -8, y: x * 8 });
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
        className="card-3d-hover"
        style={{ perspective: "800px" }}
      >
        <div
          className={`card-scan-line group relative rounded-md p-5 sm:p-6 border transition-all duration-300 ${
            theme === "dark"
              ? "bg-card/80 border-border/50 hover:border-primary/40"
              : "bg-card border-border/60 hover:border-primary/30"
          }`}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 0.15s ease-out",
            boxShadow: theme === "dark"
              ? tilt.x || tilt.y ? "0 10px 30px rgba(57,255,20,0.1)" : "0 0 0 0 transparent"
              : "0 1px 3px rgba(0,0,0,0.05)",
          }}
          data-testid={`card-release-${release.title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <div className={`absolute inset-0 rounded-md bg-gradient-to-br ${
            theme === "dark" ? release.darkGradient : release.gradient
          } opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

          <div className="relative z-10">
            <div className="w-full aspect-square rounded-md mb-4 overflow-hidden relative">
              {!imgError ? (
                <img
                  src={release.artworkUrl}
                  alt={`${release.title} album artwork`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${
                  theme === "dark" ? release.darkGradient : release.gradient
                }`}>
                  <span className="font-display text-2xl sm:text-3xl font-bold text-primary/80 tracking-wider">
                    {release.title.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            <h3 className="font-display text-base sm:text-lg font-bold tracking-wide text-foreground" data-testid={`text-release-title-${index}`}>
              {release.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{release.year}</p>

            <div className="mt-4 flex flex-col gap-2">
              <Button variant="default" size="sm" asChild data-testid={`button-apple-music-${index}`}>
                <a href={release.appleMusicUrl} target="_blank" rel="noopener noreferrer">
                  <SiApplemusic className="mr-2 h-4 w-4" />
                  Apple Music
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild data-testid={`button-spotify-${index}`}>
                <a href={release.spotifySearch} target="_blank" rel="noopener noreferrer">
                  <SiSpotify className="mr-2 h-4 w-4" />
                  Spotify
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MusicSection() {
  const { theme } = useTheme();
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="music" className="relative py-20 sm:py-28 px-4" data-testid="section-music">
      <div className="absolute inset-0 aurora-bg-light pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16" ref={titleRef}>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-music"
          >
            Music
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
            Transmissions from the mothership. Stream everywhere.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {releases.map((release, i) => (
            <MusicCard key={release.title} release={release} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-10 text-center"
        >
          <Button variant="outline" size="lg" asChild data-testid="button-all-music">
            <a
              href="https://music.apple.com/us/artist/bigvader/1784972640"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View Full Discography
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}