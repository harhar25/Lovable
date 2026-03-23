import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRentals, getItemImage, categories } from "@/data/rentals";
import { ArrowRight, Droplets, Sun, Search } from "lucide-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

const Rentals = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { data: rentals, isLoading } = useRentals();

  const filtered = (rentals || []).filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.item_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3">Our Party Rentals</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Browse bounce houses, water slides, combo jumpers, and more for your next event.</p>
          </div>

          <div className="max-w-md mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search rentals..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" maxLength={100} />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-md" : "bg-card text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground"}`}>
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden shadow-card">
                  <Skeleton className="aspect-[4/3] w-full" />
                  <div className="p-5 space-y-3"><Skeleton className="h-5 w-40" /><Skeleton className="h-4 w-full" /><Skeleton className="h-8 w-20" /></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, index) => (
                <motion.div key={item.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                  <Link to={`/rentals/${item.id}`} className="group block bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img src={getItemImage(item)} alt={item.item_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                      <div className="absolute top-3 left-3"><span className="bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium px-2.5 py-1 rounded-full">{item.category}</span></div>
                      <div className="absolute top-3 right-3">
                        {item.dry_or_wet_use === "wet" && <span className="bg-primary/90 text-primary-foreground text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"><Droplets className="h-3 w-3" /> Water</span>}
                        {item.dry_or_wet_use === "dry" && <span className="bg-fun-yellow/90 text-fun-yellow-foreground text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"><Sun className="h-3 w-3" /> Dry</span>}
                        {item.dry_or_wet_use === "both" && <span className="bg-accent/90 text-accent-foreground text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1"><Droplets className="h-3 w-3" /> Wet/Dry</span>}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{item.item_name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <div><span className="text-2xl font-bold text-foreground">${item.price}</span><span className="text-sm text-muted-foreground">/day</span></div>
                        <span className="text-sm text-primary font-medium flex items-center gap-1">Details <ArrowRight className="h-4 w-4" /></span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {!isLoading && filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No rentals found matching your criteria.</p>
              <Button variant="outline-hero" className="mt-4" onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}>Clear Filters</Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Rentals;
