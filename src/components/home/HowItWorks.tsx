import { Search, CalendarCheck, PartyPopper } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Search,
    title: "Browse & Choose",
    description: "Explore our bounce houses, water slides, and party equipment. Find the perfect rental for your event.",
    color: "bg-primary",
  },
  {
    icon: CalendarCheck,
    title: "Check Dates & Book",
    description: "Pick your event date, check availability, and submit your rental request in just a few clicks.",
    color: "bg-secondary",
  },
  {
    icon: PartyPopper,
    title: "We Deliver & Set Up",
    description: "Sit back and relax! We deliver, set up, and pick up. You just enjoy the party!",
    color: "bg-accent",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Booking your party rental is as easy as 1-2-3!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="text-center"
            >
              <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                <step.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <div className="font-display text-sm font-bold text-muted-foreground mb-1">Step {index + 1}</div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
