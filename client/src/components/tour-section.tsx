import { motion } from "framer-motion";
import { useTheme } from "./theme-provider";
import { CalendarDays, MapPin } from "lucide-react";

export default function TourSection() {
  const { theme } = useTheme();

  return (
    <section id="tour" className="relative py-20 sm:py-28 px-4" data-testid="section-tour">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-foreground"
            data-testid="text-section-title-tour"
          >
            Tour
          </h2>
          <div className={`mt-3 h-0.5 w-16 mx-auto ${
            theme === "dark" ? "bg-primary/60" : "bg-primary/40"
          }`} />
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Upcoming live transmissions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`text-center p-10 sm:p-16 rounded-md border ${
            theme === "dark"
              ? "bg-card/40 border-border/30"
              : "bg-card border-border/40"
          }`}
          data-testid="text-no-shows"
        >
          <div className="flex justify-center gap-3 mb-4">
            <CalendarDays className="w-6 h-6 text-muted-foreground/50" />
            <MapPin className="w-6 h-6 text-muted-foreground/50" />
          </div>
          <p className="text-muted-foreground text-lg font-medium">
            No upcoming shows at this time
          </p>
          <p className="text-muted-foreground/60 text-sm mt-2">
            Check back soon for new dates. Follow on social media for announcements.
          </p>
        </motion.div>
      </div>
    </section>
  );
}