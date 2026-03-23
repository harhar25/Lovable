import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems } from "@/data/rentals";

const FAQPreview = () => {
  const preview = faqItems.slice(0, 4);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">Quick answers to common questions.</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {preview.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-xl border border-border px-5 shadow-sm">
              <AccordionTrigger className="font-display font-semibold text-foreground text-left hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-8">
          <Button variant="outline-hero" asChild>
            <Link to="/faq">View All FAQs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQPreview;
