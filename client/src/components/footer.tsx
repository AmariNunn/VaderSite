import { useTheme } from "./theme-provider";
import { SiInstagram, SiYoutube, SiApplemusic } from "react-icons/si";

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer
      className={`relative py-10 px-4 border-t ${
        theme === "dark" ? "border-border/20 bg-card/30" : "border-border/30 bg-accent/30"
      }`}
      data-testid="footer"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-display text-base font-bold tracking-wider text-primary text-glow-green-subtle">
            BIG VADER
          </span>
          <span className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://www.instagram.com/bigvader333/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors duration-200"
            aria-label="Instagram"
            data-testid="link-footer-instagram"
          >
            <SiInstagram className="w-5 h-5" />
          </a>
          <a
            href="https://www.youtube.com/@BigVader333"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors duration-200"
            aria-label="YouTube"
            data-testid="link-footer-youtube"
          >
            <SiYoutube className="w-5 h-5" />
          </a>
          <a
            href="https://music.apple.com/us/artist/bigvader/1784972640"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors duration-200"
            aria-label="Apple Music"
            data-testid="link-footer-apple-music"
          >
            <SiApplemusic className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}