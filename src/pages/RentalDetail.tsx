import { useParams, Link, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useRentalById, useRentals, getItemImage } from "@/data/rentals";
import { ArrowLeft, CalendarCheck, Droplets, Sun, Ruler, Zap, Users, Info } from "lucide-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

const RentalDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: item, isLoading } = useRentalById(id);
  const { data: allRentals } = useRentals();

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Skeleton className="aspect-[4/3] rounded-2xl" />
            <div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-12 w-64" /><Skeleton className="h-6 w-32" /><Skeleton className="h-24 w-full" /></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!item) {
    return (
      <Layout>
        <div className="container mx-auto py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Rental Not Found</h1>
          <Button variant="outline-hero" asChild><Link to="/rentals">Back to Rentals</Link></Button>
        </div>
      </Layout>
    );
  }

  const suggestions = (allRentals || []).filter((r) => r.id !== item.id && r.category === item.category).slice(0, 2);

  return (
    <Layout>
      <section className="py-8 md:py-16">
        <div className="container mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
                <img src={getItemImage(item)} alt={item.item_name} className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-xs font-medium text-primary uppercase tracking-wider">{item.category}</span>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-1 mb-3">{item.item_name}</h1>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-foreground">${item.price}</span>
                <span className="text-muted-foreground">/day rental</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Deposit: <span className="font-semibold text-foreground">${item.deposit_amount}</span></p>

              <div className="flex gap-2 mb-6 mt-4">
                {item.dry_or_wet_use === "wet" && <span className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full flex items-center gap-1"><Droplets className="h-4 w-4" /> Water Use</span>}
                {item.dry_or_wet_use === "dry" && <span className="bg-fun-yellow/10 text-fun-yellow text-sm font-medium px-3 py-1 rounded-full flex items-center gap-1"><Sun className="h-4 w-4" /> Dry Use</span>}
                {item.dry_or_wet_use === "both" && <span className="bg-accent/10 text-accent text-sm font-medium px-3 py-1 rounded-full flex items-center gap-1"><Droplets className="h-4 w-4" /> Wet/Dry</span>}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">{item.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {item.dimensions && <div className="flex items-start gap-3 p-3 bg-muted rounded-xl"><Ruler className="h-5 w-5 text-primary shrink-0 mt-0.5" /><div><p className="text-xs text-muted-foreground">Dimensions</p><p className="text-sm font-medium text-foreground">{item.dimensions}</p></div></div>}
                {item.setup_space_required && <div className="flex items-start gap-3 p-3 bg-muted rounded-xl"><Info className="h-5 w-5 text-primary shrink-0 mt-0.5" /><div><p className="text-xs text-muted-foreground">Setup Space</p><p className="text-sm font-medium text-foreground">{item.setup_space_required}</p></div></div>}
                {item.age_range && <div className="flex items-start gap-3 p-3 bg-muted rounded-xl"><Users className="h-5 w-5 text-primary shrink-0 mt-0.5" /><div><p className="text-xs text-muted-foreground">Age Range</p><p className="text-sm font-medium text-foreground">{item.age_range}</p></div></div>}
                {item.power_requirements && <div className="flex items-start gap-3 p-3 bg-muted rounded-xl"><Zap className="h-5 w-5 text-primary shrink-0 mt-0.5" /><div><p className="text-xs text-muted-foreground">Power</p><p className="text-sm font-medium text-foreground">{item.power_requirements}</p></div></div>}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="cta" size="xl" className="flex-1" asChild>
                  <Link to={`/book?item=${item.id}`}>Request This Rental</Link>
                </Button>
                <Button variant="outline-hero" size="xl" className="flex-1" asChild>
                  <Link to={`/availability?item=${item.id}`}><CalendarCheck className="h-5 w-5" /> Check Availability</Link>
                </Button>
              </div>

              {item.notes && (
                <p className="text-xs text-muted-foreground mt-4 bg-muted p-3 rounded-lg">
                  <span className="font-semibold">Note:</span> {item.notes}
                </p>
              )}
            </motion.div>
          </div>

          {suggestions.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">You Might Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {suggestions.map((s) => (
                  <Link key={s.id} to={`/rentals/${s.id}`} className="group flex gap-4 bg-card rounded-xl p-4 shadow-card hover:shadow-lg transition-all">
                    <img src={getItemImage(s)} alt={s.item_name} className="w-24 h-24 rounded-lg object-cover shrink-0" />
                    <div>
                      <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">{s.item_name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{s.description}</p>
                      <p className="font-bold text-foreground mt-2">${s.price}<span className="text-sm text-muted-foreground font-normal">/day</span></p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default RentalDetail;
