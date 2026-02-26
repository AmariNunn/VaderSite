import { motion } from "framer-motion";
import { useTheme } from "./theme-provider";

const stats = [
  { label: "Releases", value: "4+", icon: "disc" },
  { label: "Platforms", value: "10+", icon: "globe" },
  { label: "Planet", value: "???", icon: "star" },
  { label: "Mission", value: "Takeover", icon: "target" },
];

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`text-center p-4 sm:p-5 rounded-md border ${
        theme === "dark"
          ? "bg-card/50 border-border/30"
          : "bg-card border-border/40"
      }`}
      data-testid={`stat-card-${stat.label.toLowerCase()}`}
    >
      <div className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-wider text-glow-green-subtle">
        {stat.value}
      </div>
      <div className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium tracking-wide uppercase">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  const { theme } = useTheme();

  return (
    <section id="about" className="relative py-20 sm:py-28 px-4" data-testid="section-about">
      <div className={`absolute inset-0 ${
        theme === "dark"
          ? "bg-gradient-to-b from-transparent via-[#0d0020]/40 to-transparent"
          : "bg-gradient-to-b from-transparent via-accent/20 to-transparent"
      }`} />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-about"
          >
            About
          </h2>
          <div className={`mt-3 h-0.5 w-16 mx-auto ${
            theme === "dark" ? "bg-primary/60" : "bg-primary/40"
          }`} />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <div className={`aspect-[3/4] rounded-md border overflow-hidden relative ${
              theme === "dark"
                ? "border-border/30"
                : "border-border/40"
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-chart-2/15 to-chart-3/20 flex items-center justify-center">
                <div className="text-center px-4">
                  <svg className="w-16 h-16 mx-auto mb-3 text-foreground/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <p className="text-xs text-foreground/30 font-medium">Replace with artist photo</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-3 space-y-6"
          >
            <div className={`p-6 rounded-md border ${
              theme === "dark"
                ? "bg-card/60 border-border/30"
                : "bg-card border-border/40"
            }`}>
              <p className="text-foreground/85 leading-relaxed" data-testid="text-about-bio">
                Touched down from the far reaches of the galaxy, Big Vader didn't come to play 
                -- he came to dominate. Armed with otherworldly flows and bass-heavy beats that 
                rattle speakers like tractor beams, this extraterrestrial emcee has been making 
                waves across the music landscape since his first transmission hit Earth.
              </p>
              <p className="text-foreground/85 leading-relaxed mt-4">
                With releases like "Chromazon," "Checkmate," "Court Fines," and "A&A," Big Vader 
                has built a catalog that hits different -- literally from another dimension. His 
                sound blends aggressive delivery with infectious hooks, creating an experience 
                that's impossible to ignore.
              </p>
              <p className="text-foreground/85 leading-relaxed mt-4">
                The invasion has only just begun. Follow Big Vader across all platforms and 
                prepare for what's coming next. Earth isn't ready.
              </p>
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