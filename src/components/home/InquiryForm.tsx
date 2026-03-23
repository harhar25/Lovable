import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const InquiryForm = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = (formData.get("name") as string)?.trim();
    const phone = (formData.get("phone") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const message = (formData.get("message") as string)?.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      // Save to database
      const { error: dbError } = await supabase
        .from("contact_inquiries")
        .insert({ name, email, phone: phone || null, message, source: "homepage" });

      if (dbError) throw dbError;

      // Send notification to owner
      await supabase.functions.invoke("notify-contact-inquiry", {
        body: { name, email, phone, message, source: "homepage" },
      });

      toast.success("Thank you! We'll get back to you soon.");
      form.reset();
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      toast.error("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Have a Question?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Send us a quick message and we'll get back to you ASAP!
          </p>

          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-8 text-left shadow-hero">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Name</label>
                <Input name="name" placeholder="Your name" required maxLength={100} className="bg-background" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                <Input name="phone" type="tel" placeholder="(555) 000-0000" required className="bg-background" />
              </div>
            </div>
            <div className="mb-4">
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <Input name="email" type="email" placeholder="you@email.com" required maxLength={255} className="bg-background" />
            </div>
            <div className="mb-6">
              <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
              <Textarea name="message" placeholder="Tell us about your event..." required maxLength={1000} rows={4} className="bg-background" />
            </div>
            <Button type="submit" variant="cta" size="lg" className="w-full" disabled={loading}>
              <Send className="h-4 w-4" />
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default InquiryForm;
