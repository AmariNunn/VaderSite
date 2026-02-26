import { useState, useEffect } from "react";
import { useTheme } from "./theme-provider";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Music", href: "#music" },
  { label: "Videos", href: "#videos" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Tour", href: "#tour" },
  { label: "Contact", href: "#contact" },
];

function UfoToggle() {
  const { theme, toggleTheme } = useTheme();
  const [animating, setAnimating] = useState(false);

  const handleToggle = () => {
    setAnimating(true);
    toggleTheme();
    setTimeout(() => setAnimating(false), 600);
  };

  return (
    <button
      onClick={handleToggle}
      className="relative w-10 h-10 flex items-center justify-center group"
      aria-label="Toggle dark/light mode"
      data-testid="button-theme-toggle"
    >
      <svg
        viewBox="0 0 40 40"
        className={`w-8 h-8 transition-all duration-500 ${
          animating ? "animate-spin" : ""
        } ${theme === "dark" ? "drop-shadow-[0_0_8px_#39FF14]" : "drop-shadow-[0_0_4px_#2ECC40]"}`}
        fill="none"
      >
        <ellipse cx="20" cy="18" rx="14" ry="7" className="fill-primary/90" />
        <ellipse cx="20" cy="18" rx="8" ry="5" className="fill-primary/40" />
        <path d="M14 18 Q20 30 26 18" className="stroke-primary/60" strokeWidth="1" fill="none" />
        <circle cx="16" cy="16" r="1.5" className="fill-primary-foreground" />
        <circle cx="24" cy="16" r="1.5" className="fill-primary-foreground" />
        {theme === "dark" && (
          <path
            d="M17 22 L15 32 M20 23 L20 34 M23 22 L25 32"
            className="stroke-primary/50"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        )}
      </svg>
      {animating && (
        <span className="absolute inset-0 rounded-full animate-ping bg-primary/20" />
      )}
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/50"
          : "bg-transparent"
      }`}
      data-testid="nav-main"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <a
            href="#hero"
            className="font-display text-lg font-bold tracking-wider text-primary"
            data-testid="link-home"
          >
            BIG VADER
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-foreground/70 transition-colors duration-200 rounded-md hover-elevate"
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <UfoToggle />
            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/50">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-foreground/80 rounded-md hover-elevate"
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}