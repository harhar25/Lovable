import { ShieldCheck, Clock, Sparkles, Heart, Truck, Star } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Sparkles, title: "Cleaned & Sanitized", desc: "Every unit is deep-cleaned and sanitized before your event." },
  { icon: Clock, title: "On-Time Setup", desc: "We arrive early so everything is ready when the party starts." },
  { icon: ShieldCheck, title: "Safe & Insured", desc: "Fully insured with safety-inspected equipment." },
  { icon: Heart, title: "Family-Friendly", desc: "Age-appropriate fun for all kids and family events." },
  { icon: Truck, title: "Free Delivery & Setup", desc: "Delivery, setup, and takedown included in your rental." },
  { icon: Star, title: "Easy Online Booking", desc: "Check availability and book in minutes — no phone tag." },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Why Choose Mr. B's?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We go above and beyond to make your party unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex gap-4 p-5 rounded-xl bg-card shadow-card hover:shadow-lg transition-shadow"
            >
              <div className="shrink-0 w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
