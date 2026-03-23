import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Droplets, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useRentals, getItemImage } from "@/data/rentals";
import { Skeleton } from "@/components/ui/skeleton";

const FeaturedRentals = () => {
  const { data: rentals, isLoading } = useRentals();
  const featured = (rentals || []).slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Popular Party Rentals
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Browse our most-requested bounce houses, water slides, and party equipment.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-2xl overflow-hidden shadow-card">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featured.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/rentals/${item.id}`}
                  className="group block bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={getItemImage(item)} alt={item.item_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute top-3 right-3 flex gap-1.5">
                      {item.dry_or_wet_use === "wet" && <span className="bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"><Droplets className="h-3 w-3" /> Water</span>}
                      {item.dry_or_wet_use === "dry" && <span className="bg-fun-yellow/90 backdrop-blur-sm text-fun-yellow-foreground text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"><Sun className="h-3 w-3" /> Dry</span>}
                      {item.dry_or_wet_use === "both" && <span className="bg-accent/90 backdrop-blur-sm text-accent-foreground text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"><Droplets className="h-3 w-3" /> Wet/Dry</span>}
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-primary uppercase tracking-wider mb-1">{item.category}</p>
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{item.item_name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-foreground">${item.price}</span>
                        <span className="text-sm text-muted-foreground">/day</span>
                      </div>
                      <span className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Details <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Button variant="outline-hero" size="lg" asChild>
            <Link to="/rentals">View All Rentals <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRentals;
