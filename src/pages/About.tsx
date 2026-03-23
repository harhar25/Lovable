import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShieldCheck, Heart, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-party.jpg";

const About = () => {
  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
                About Mr. B's Bounce N Slide
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                We're a family-owned party rental company passionate about bringing joy, laughter, and unforgettable memories to every event. From birthday parties to school carnivals, we've got the fun covered.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Every piece of equipment is thoroughly cleaned and sanitized before each rental. We take pride in on-time delivery, professional setup, and making your event stress-free. Your family's safety and happiness are our top priorities.
              </p>
              <Button variant="cta" size="lg" asChild>
                <Link to="/book">Book Your Party Today</Link>
              </Button>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <img src={heroImage} alt="Fun party with bounce houses" className="rounded-2xl shadow-hero w-full" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Family Owned", desc: "Local, family-run business that cares about your community." },
              { icon: ShieldCheck, title: "Fully Insured", desc: "Licensed and insured for your peace of mind." },
              { icon: Sparkles, title: "Clean Equipment", desc: "Deep-cleaned and sanitized before every rental." },
              { icon: Users, title: "1000+ Events", desc: "Trusted by families, schools, and churches." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-card rounded-2xl shadow-card">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
