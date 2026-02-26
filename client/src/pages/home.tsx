import HeroSection from "@/components/hero-section";
import MusicSection from "@/components/music-section";
import VideosSection from "@/components/videos-section";
import GallerySection from "@/components/gallery-section";
import AboutSection from "@/components/about-section";
import TourSection from "@/components/tour-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { useTheme } from "@/components/theme-provider";

function SlimeDivider() {
  const { theme } = useTheme();

  return (
    <div className="relative h-12 sm:h-16 overflow-hidden">
      <svg
        viewBox="0 0 1200 60"
        className="absolute w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 Q100,40 200,20 Q300,0 400,25 Q500,50 600,15 Q700,-10 800,30 Q900,55 1000,10 Q1100,-5 1200,20 L1200,0 L0,0 Z"
          className={
            theme === "dark"
              ? "fill-[#39FF14]/5"
              : "fill-primary/3"
          }
        />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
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
      <TourSection />
      <SlimeDivider />
      <ContactSection />
      <Footer />
    </div>
  );
}