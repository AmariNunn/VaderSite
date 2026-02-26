import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "./theme-provider";

const stats = [
  { label: "Releases", value: "4+", icon: "disc" },
  { label: "Platforms", value: "10+", icon: "globe" },
  { label: "Planet", value: "???", icon: "star" },
  { label: "Mission", value: "Takeover", icon: "target" },
];

function DecodeText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [displayText, setDisplayText] = useState(text);
  const [decoded, setDecoded] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const chars = "!@#$%^&*()_+=[]{}|;:<>?/~";
    let frame = 0;
    const maxFrames = 12;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        frame++;
        if (frame >= maxFrames) {
          setDisplayText(text);
          setDecoded(true);
          clearInterval(interval);
          return;
        }
        const progress = frame / maxFrames;
        const decoded = text.split("").map((char, i) => {
          if (i / text.length < progress) return char;
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("");
        setDisplayText(decoded);
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [inView, text, delay]);

  return (
    <span ref={ref} className={decoded ? "" : "animate-decode-flicker"}>
      {displayText}
    </span>
  );
}

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { theme } = useTheme();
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
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "600px" }}
      >
        <div
          className={`card-scan-line text-center p-4 sm:p-5 rounded-md border transition-all duration-200 ${
            theme === "dark"
              ? "bg-card/50 border-border/30 hover:border-primary/40"
              : "bg-card border-border/40 hover:border-primary/25"
          }`}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 0.15s ease-out",
          }}
          data-testid={`stat-card-${stat.label.toLowerCase()}`}
        >
          <div className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-wider text-glow-green-subtle relative z-10">
            <DecodeText text={stat.value} delay={index * 200 + 400} />
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium tracking-wide uppercase relative z-10">
            {stat.label}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  const { theme } = useTheme();
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-28 px-4" data-testid="section-about">
      <div className={`absolute inset-0 ${
        theme === "dark"
          ? "bg-gradient-to-b from-transparent via-[#0d0020]/40 to-transparent"
          : "bg-gradient-to-b from-transparent via-accent/20 to-transparent"
      }`} />
      <div className="absolute inset-0 aurora-bg-light pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16" ref={titleRef}>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-about"
          >
            About
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={titleInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`mt-3 h-0.5 w-16 mx-auto origin-center ${
              theme === "dark" ? "bg-primary/60" : "bg-primary/40"
            }`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className={`aspect-[3/4] rounded-md border overflow-hidden relative ${
              theme === "dark" ? "border-border/30" : "border-border/40"
            }`}>
              {!imgError ? (
                <img
                  src="https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/3f/ab/5b3fab35-eaee-0b08-bddf-33e617b1fa7a/artwork.jpg/600x600bb.jpg"
                  alt="Big Vader"
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-chart-2/15 to-chart-3/20 flex items-center justify-center">
                  <span className="font-display text-4xl font-bold text-primary/30 tracking-widest">BV</span>
                </div>
              )}
              <div className={`absolute inset-0 pointer-events-none ${
                theme === "dark"
                  ? "bg-gradient-to-t from-[#0a0015]/40 to-transparent"
                  : "bg-gradient-to-t from-background/20 to-transparent"
              }`} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-3 space-y-6"
          >
            <div className={`card-scan-line p-6 rounded-md border ${
              theme === "dark"
                ? "bg-card/60 border-border/30"
                : "bg-card border-border/40"
            }`}>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-foreground/85 leading-relaxed"
                data-testid="text-about-bio"
              >
                Touched down from the far reaches of the galaxy, Big Vader didn't come to play
                -- he came to dominate. Armed with otherworldly flows and bass-heavy beats that
                rattle speakers like tractor beams, this extraterrestrial emcee has been making
                waves across the music landscape since his first transmission hit Earth.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-foreground/85 leading-relaxed mt-4"
              >
                With releases like "Chromazon," "Checkmate," "Court Fines," and "A&A," Big Vader
                has built a catalog that hits different -- literally from another dimension. His
                sound blends aggressive delivery with infectious hooks, creating an experience
                that's impossible to ignore.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="text-foreground/85 leading-relaxed mt-4"
              >
                The invasion has only just begun. Follow Big Vader across all platforms and
                prepare for what's coming next. Earth isn't ready.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}