import HeroSection from "@/components/hero-section";
import MusicSection from "@/components/music-section";
import VideosSection from "@/components/videos-section";
import GallerySection from "@/components/gallery-section";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { useTheme } from "@/components/theme-provider";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function SlimeDivider() {
  const { theme } = useTheme();

  return (
    <div className="relative h-16 sm:h-20 overflow-hidden">
      <svg
        viewBox="0 0 1200 80"
        className="absolute w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 Q100,40 200,20 Q300,0 400,25 Q500,50 600,15 Q700,-10 800,30 Q900,55 1000,10 Q1100,-5 1200,20 L1200,0 L0,0 Z"
          className={theme === "dark" ? "fill-[#39FF14]/5" : "fill-primary/3"}
        />
        <circle cx="150" cy="30" r="4" className={theme === "dark" ? "fill-[#39FF14]/15" : "fill-primary/8"}>
          <animate attributeName="cy" values="30;50;30" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.3;1" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="400" cy="25" r="3" className={theme === "dark" ? "fill-[#39FF14]/12" : "fill-primary/6"}>
          <animate attributeName="cy" values="25;55;25" dur="4s" repeatCount="indefinite" begin="0.5s" />
          <animate attributeName="opacity" values="0.8;0.2;0.8" dur="4s" repeatCount="indefinite" begin="0.5s" />
        </circle>
        <circle cx="700" cy="20" r="5" className={theme === "dark" ? "fill-[#39FF14]/10" : "fill-primary/5"}>
          <animate attributeName="cy" values="20;60;20" dur="3.5s" repeatCount="indefinite" begin="1s" />
          <animate attributeName="opacity" values="1;0.15;1" dur="3.5s" repeatCount="indefinite" begin="1s" />
        </circle>
        <circle cx="950" cy="15" r="3.5" className={theme === "dark" ? "fill-[#39FF14]/12" : "fill-primary/6"}>
          <animate attributeName="cy" values="15;45;15" dur="3.8s" repeatCount="indefinite" begin="1.5s" />
          <animate attributeName="opacity" values="0.9;0.2;0.9" dur="3.8s" repeatCount="indefinite" begin="1.5s" />
        </circle>
      </svg>
    </div>
  );
}

function FloatingBackgroundElements() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className={`absolute w-2 h-2 rounded-full animate-float ${isDark ? "bg-[#39FF14]/8" : "bg-primary/5"}`}
        style={{ top: "20%", left: "5%", animationDelay: "0s", animationDuration: "7s" }}
      />
      <div
        className={`absolute w-1.5 h-1.5 rounded-full animate-float-slow ${isDark ? "bg-[#39FF14]/6" : "bg-primary/4"}`}
        style={{ top: "45%", right: "8%", animationDelay: "2s", animationDuration: "9s" }}
      />
      <div
        className={`absolute w-3 h-3 rounded-full animate-drift ${isDark ? "bg-[#39FF14]/5" : "bg-primary/3"}`}
        style={{ top: "65%", left: "12%", animationDelay: "4s" }}
      />
      <div
        className={`absolute w-1 h-1 rounded-full animate-twinkle ${isDark ? "bg-[#39FF14]/10" : "bg-primary/6"}`}
        style={{ top: "30%", right: "15%", animationDelay: "1s" }}
      />
      <div
        className={`absolute w-2.5 h-2.5 rounded-full animate-float-reverse ${isDark ? "bg-chart-2/5" : "bg-chart-2/3"}`}
        style={{ top: "80%", left: "70%", animationDelay: "3s" }}
      />
      <div
        className={`absolute w-1.5 h-1.5 rounded-full animate-float ${isDark ? "bg-chart-3/6" : "bg-chart-3/4"}`}
        style={{ top: "55%", left: "85%", animationDelay: "5s", animationDuration: "8s" }}
      />
      <div
        className={`absolute w-2 h-2 rounded-full animate-drift ${isDark ? "bg-[#39FF14]/4" : "bg-primary/3"}`}
        style={{ top: "10%", left: "60%", animationDelay: "6s" }}
      />

      <svg
        viewBox="0 0 60 30"
        className={`absolute w-8 h-4 animate-float-drift-x ${isDark ? "opacity-[0.04]" : "opacity-[0.02]"}`}
        style={{ top: "35%", right: "20%", animationDuration: "25s" }}
        fill="none"
      >
        <ellipse cx="30" cy="18" rx="20" ry="6" className="fill-primary" />
        <ellipse cx="30" cy="15" rx="12" ry="7" className="fill-primary/60" />
      </svg>
      <svg
        viewBox="0 0 60 30"
        className={`absolute w-6 h-3 animate-float-drift-x ${isDark ? "opacity-[0.03]" : "opacity-[0.015]"}`}
        style={{ top: "70%", left: "25%", animationDuration: "30s", animationDelay: "5s" }}
        fill="none"
      >
        <ellipse cx="30" cy="18" rx="20" ry="6" className="fill-primary" />
        <ellipse cx="30" cy="15" rx="12" ry="7" className="fill-primary/60" />
      </svg>
    </div>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-background relative" ref={containerRef}>
      <FloatingBackgroundElements />
      <div className="relative z-10">
        <HeroSection />
        <SlimeDivider />
        <MusicSection />
        <SlimeDivider />
        <VideosSection />
        <SlimeDivider />
        <GallerySection />
        <SlimeDivider />
        <AboutSection />
        <SlimeDivider />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}