import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Truck, Info } from "lucide-react";
import { useServiceAreas } from "@/data/rentals";

const ServiceArea = () => {
  const { data: areas } = useServiceAreas();

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <MapPin className="h-10 w-10 text-secondary mx-auto mb-4" />
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3">Our Service Area</h1>
            <p className="text-muted-foreground text-lg">We deliver party rentals across Menifee, CA and the surrounding Inland Empire communities.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
            {(areas || []).map((area) => (
              <div key={area.id} className="bg-card rounded-xl p-3 text-center shadow-sm border border-border">
                <span className="text-sm font-medium text-foreground">{area.city_name}</span>
              </div>
            ))}
          </div>

          <div className="bg-muted rounded-xl p-5 flex items-start gap-3 mb-8">
            <Truck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground text-sm mb-1">Delivery Information</p>
              <p className="text-sm text-muted-foreground">Free delivery and setup is included within our standard service area. Additional delivery fees may apply for locations outside our primary coverage zone.</p>
            </div>
          </div>

          <div className="bg-muted rounded-xl p-5 flex items-start gap-3 mb-10">
            <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">Don't see your city? Contact us — we may still be able to serve your area!</p>
          </div>

          <div className="text-center">
            <Button variant="cta" size="xl" asChild><Link to="/book">Book Your Party</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceArea;
