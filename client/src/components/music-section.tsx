import { motion } from "framer-motion";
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
    gradient: "from-emerald-500/20 to-cyan-500/20",
    darkGradient: "from-[#39FF14]/20 to-cyan-500/20",
  },
  {
    title: "Checkmate",
    year: "2025",
    appleMusicUrl: "https://music.apple.com/us/album/checkmate-single/1814907313",
    spotifySearch: "https://open.spotify.com/search/BigVader%20Checkmate",
    gradient: "from-purple-500/20 to-pink-500/20",
    darkGradient: "from-purple-500/20 to-[#39FF14]/15",
  },
  {
    title: "Court Fines",
    year: "2025",
    appleMusicUrl: "https://music.apple.com/us/album/court-fines-single/1800049419",
    spotifySearch: "https://open.spotify.com/search/BigVader%20Court%20Fines",
    gradient: "from-blue-500/20 to-indigo-500/20",
    darkGradient: "from-blue-500/20 to-[#39FF14]/15",
  },
  {
    title: "A&A",
    year: "2024",
    appleMusicUrl: "https://music.apple.com/us/album/a-a-single/1784973016",
    spotifySearch: "https://open.spotify.com/search/BigVader%20A%26A",
    gradient: "from-orange-500/20 to-red-500/20",
    darkGradient: "from-orange-500/15 to-[#39FF14]/15",
  },
];

function MusicCard({ release, index }: { release: typeof releases[0]; index: number }) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative rounded-md p-5 sm:p-6 border transition-all duration-300 ${
        theme === "dark"
          ? "bg-card/80 border-border/50 hover:border-primary/40"
          : "bg-card border-border/60 hover:border-primary/30"
      }`}
      style={{
        boxShadow: theme === "dark"
          ? "0 0 0 0 transparent"
          : "0 1px 3px rgba(0,0,0,0.05)",
      }}
      data-testid={`card-release-${release.title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className={`absolute inset-0 rounded-md bg-gradient-to-br ${
        theme === "dark" ? release.darkGradient : release.gradient
      } opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="relative z-10">
        <div className={`w-full aspect-square rounded-md mb-4 flex items-center justify-center bg-gradient-to-br ${
          theme === "dark" ? release.darkGradient : release.gradient
        }`}>
          <span className="font-display text-2xl sm:text-3xl font-bold text-primary/80 tracking-wider">
            {release.title.charAt(0)}
          </span>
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
    </motion.div>
  );
}

export default function MusicSection() {
  const { theme } = useTheme();

  return (
    <section id="music" className="relative py-20 sm:py-28 px-4" data-testid="section-music">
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
            data-testid="text-section-title-music"
          >
            Music
          </h2>
          <div className={`mt-3 h-0.5 w-16 mx-auto ${
            theme === "dark" ? "bg-primary/60" : "bg-primary/40"
          }`} />
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Transmissions from the mothership. Stream everywhere.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {releases.map((release, i) => (
            <MusicCard key={release.title} release={release} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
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