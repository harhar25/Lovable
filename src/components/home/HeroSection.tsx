import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarCheck, MessageSquareQuote, PartyPopper } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-party.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Fun party with bounce houses and water slides" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>

      <div className="container mx-auto relative z-10 py-20 md:py-32 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-1.5 mb-6"
          >
            <PartyPopper className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Now Booking for 2026!</span>
          </motion.div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-4">
            Bounce Houses, Water Slides & Party Fun{" "}
            <span className="text-secondary">Made Easy</span>
          </h1>

          <p className="text-lg md:text-xl text-background/80 mb-8 leading-relaxed">
            Clean, safe, and exciting party rentals for birthdays, school events, church events, and family celebrations.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button variant="cta" size="xl" asChild>
              <Link to="/book">
                <PartyPopper className="h-5 w-5" />
                Book Your Party
              </Link>
            </Button>
            <Button variant="outline-hero" size="xl" className="border-background/30 text-background hover:bg-background/10 hover:text-background" asChild>
              <Link to="/availability">
                <CalendarCheck className="h-5 w-5" />
                Check Availability
              </Link>
            </Button>
            <Button variant="ghost" size="xl" className="text-background/80 hover:text-background hover:bg-background/10" asChild>
              <Link to="/book">
                <MessageSquareQuote className="h-5 w-5" />
                Get a Quote
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
