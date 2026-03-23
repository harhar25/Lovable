import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems } from "@/data/rentals";
import { HelpCircle } from "lucide-react";

const FAQ = () => {
  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <HelpCircle className="h-10 w-10 text-primary mx-auto mb-4" />
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground text-lg">Everything you need to know about our party rentals.</p>
          </div>

          <Accordion type="single" collapsible className="space-y-3 mb-10">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-xl border border-border px-5 shadow-sm">
                <AccordionTrigger className="font-display font-semibold text-foreground text-left hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center bg-muted/50 rounded-2xl p-8">
            <h2 className="font-display text-xl font-bold text-foreground mb-2">Still have questions?</h2>
            <p className="text-muted-foreground mb-4">We're happy to help! Reach out anytime.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="cta" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button variant="outline-hero" size="lg" asChild>
                <Link to="/book">Get a Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
