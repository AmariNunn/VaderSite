import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "./theme-provider";
import { Button } from "@/components/ui/button";

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const stars: { x: number; y: number; size: number; speed: number; opacity: number; twinkleSpeed: number; layer: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 250; i++) {
      const layer = Math.floor(Math.random() * 3);
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: layer === 0 ? Math.random() * 1 + 0.3 : layer === 1 ? Math.random() * 1.5 + 0.5 : Math.random() * 2.5 + 1,
        speed: layer === 0 ? 0.03 : layer === 1 ? 0.1 : 0.25,
        opacity: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        layer,
      });
    }

    let time = 0;
    const animate = () => {
      time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const star of stars) {
        star.opacity = 0.2 + Math.sin(time * star.twinkleSpeed) * 0.4 + 0.4;
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = -5;
          star.x = Math.random() * canvas.width;
        }

        const isDark = theme === "dark";
        const color = isDark
          ? star.layer === 2
            ? `rgba(57, 255, 20, ${star.opacity * 0.3})`
            : `rgba(255, 255, 255, ${star.opacity})`
          : `rgba(100, 100, 140, ${star.opacity * 0.25})`;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        if (isDark && star.layer === 2 && star.opacity > 0.7) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(57, 255, 20, ${star.opacity * 0.08})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

function FloatingUfo({ className, delay = 0 }: { className?: string; delay?: number }) {
  const { theme } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 1 }}
      className={className}
    >
      <svg viewBox="0 0 80 40" className="w-full h-full animate-ufo-wobble" fill="none">
        <ellipse cx="40" cy="24" rx="30" ry="8"
          className={theme === "dark" ? "fill-[#39FF14]/20" : "fill-primary/10"}
        />
        <ellipse cx="40" cy="20" rx="24" ry="10"
          className={theme === "dark" ? "fill-[#1a1a3e]" : "fill-muted"}
          stroke={theme === "dark" ? "#39FF14" : "#2ECC40"}
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />
        <ellipse cx="40" cy="18" rx="12" ry="8"
          className={theme === "dark" ? "fill-[#2a1a4e]" : "fill-secondary"}
          stroke={theme === "dark" ? "#39FF14" : "#2ECC40"}
          strokeWidth="0.5"
          strokeOpacity="0.4"
        />
        <circle cx="30" cy="20" r="1.5" className={theme === "dark" ? "fill-[#39FF14]/80" : "fill-primary/50"} />
        <circle cx="40" cy="22" r="1.5" className={theme === "dark" ? "fill-[#39FF14]/80" : "fill-primary/50"} />
        <circle cx="50" cy="20" r="1.5" className={theme === "dark" ? "fill-[#39FF14]/80" : "fill-primary/50"} />
      </svg>
    </motion.div>
  );
}

function RadarRing({ delay = 0 }: { delay?: number }) {
  return (
    <div
      className="absolute rounded-full border border-primary/30"
      style={{
        animation: `radar-ping 3s ease-out ${delay}s infinite`,
        width: "300px",
        height: "300px",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}

export default function HeroSection() {
  const { theme } = useTheme();
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ position: "relative" }}
      data-testid="section-hero"
    >
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Starfield />
      </motion.div>

      <div className={`absolute inset-0 ${
        theme === "dark"
          ? "bg-gradient-to-b from-[#0a0015]/80 via-[#0d0020]/40 to-[#0a0015]/90"
          : "bg-gradient-to-b from-background/60 via-background/30 to-background/80"
      }`} />

      <div className={`absolute inset-0 ${
        theme === "dark"
          ? "bg-[radial-gradient(ellipse_at_center,_rgba(57,255,20,0.06)_0%,_transparent_70%)]"
          : "bg-[radial-gradient(ellipse_at_center,_rgba(46,204,64,0.04)_0%,_transparent_70%)]"
      }`} />

      <div className="absolute inset-0 aurora-bg-light pointer-events-none" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 sm:w-2">
        <div className={`h-[40vh] ${
          theme === "dark"
            ? "bg-gradient-to-b from-[#39FF14]/30 via-[#39FF14]/10 to-transparent"
            : "bg-gradient-to-b from-primary/15 via-primary/5 to-transparent"
        } ${loaded ? "animate-beam-down" : "opacity-0"}`}
          style={{ filter: theme === "dark" ? "blur(8px)" : "blur(4px)" }}
        />
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 sm:w-40">
        <div className={`h-[50vh] ${
          theme === "dark"
            ? "bg-gradient-to-b from-[#39FF14]/8 via-[#39FF14]/3 to-transparent"
            : "bg-gradient-to-b from-primary/5 via-primary/2 to-transparent"
        } ${loaded ? "animate-beam-down" : "opacity-0"}`}
          style={{ filter: "blur(20px)", animationDelay: "0.3s" }}
        />
      </div>

      <FloatingUfo className="absolute top-[8%] left-[8%] w-16 sm:w-24 opacity-40" delay={0.5} />
      <FloatingUfo className="absolute top-[15%] right-[10%] w-12 sm:w-20 opacity-30" delay={0.8} />
      <FloatingUfo className="absolute bottom-[25%] left-[15%] w-10 sm:w-16 opacity-25" delay={1.2} />
      <FloatingUfo className="absolute top-[30%] right-[5%] w-8 sm:w-12 opacity-20" delay={1.5} />

      <div className="absolute left-[5%] top-[40%] w-3 h-3 rounded-full bg-primary/40 animate-float" />
      <div className="absolute right-[12%] top-[60%] w-2 h-2 rounded-full bg-primary/30 animate-float-slow" />
      <div className="absolute left-[20%] bottom-[30%] w-4 h-4 rounded-full bg-primary/20 animate-drift" />
      <div className="absolute right-[25%] top-[20%] w-2 h-2 rounded-full bg-chart-2/30 animate-float-reverse" />
      <div className="absolute left-[40%] top-[15%] w-1.5 h-1.5 rounded-full bg-chart-3/25 animate-twinkle" />
      <div className="absolute right-[8%] bottom-[40%] w-2.5 h-2.5 rounded-full bg-primary/25 animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute left-[60%] bottom-[15%] w-1 h-1 rounded-full bg-chart-4/20 animate-twinkle" style={{ animationDelay: "1.5s" }} />

      <RadarRing delay={0} />
      <RadarRing delay={1} />
      <RadarRing delay={2} />

      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        style={{ y: contentY, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-wider text-primary animate-glow-pulse text-glow-green"
            data-testid="text-hero-title"
          >
            BIG VADER
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl font-medium tracking-wide text-foreground/70 max-w-xl mx-auto"
          data-testid="text-hero-tagline"
        >
          Touched down from the far reaches of the galaxy to take over your speakers
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" asChild data-testid="button-listen-now">
            <a href="#music">Listen Now</a>
          </Button>
          <Button size="lg" variant="outline" asChild data-testid="button-watch-videos">
            <a href="#videos">Watch Videos</a>
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-foreground/30 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-primary/60" />
        </motion.div>
      </div>
    </section>
  );
}