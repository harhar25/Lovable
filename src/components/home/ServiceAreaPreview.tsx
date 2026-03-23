import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { useServiceAreas } from "@/data/rentals";

const ServiceAreaPreview = () => {
  const { data: areas } = useServiceAreas();
  const allAreas = areas || [];
  const preview = allAreas.slice(0, 12);

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto text-center">
        <MapPin className="h-10 w-10 text-secondary mx-auto mb-4" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          We Deliver To Your Area
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
          Proudly serving Menifee, CA and surrounding Inland Empire communities.
        </p>

        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto mb-8">
          {preview.map((area) => (
            <span key={area.id} className="bg-card text-foreground text-sm font-medium px-4 py-2 rounded-full shadow-sm border border-border">
              {area.city_name}
            </span>
          ))}
          {allAreas.length > 12 && (
            <span className="text-sm font-medium px-4 py-2 text-muted-foreground">
              + {allAreas.length - 12} more
            </span>
          )}
        </div>

        <Button variant="outline-hero" asChild>
          <Link to="/service-area">View Full Service Area</Link>
        </Button>
      </div>
    </section>
  );
};

export default ServiceAreaPreview;
