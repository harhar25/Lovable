import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const Contact = () => {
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
        .insert({ name, email, phone: phone || null, message, source: "contact_page" });

      if (dbError) throw dbError;

      // Send notification to owner
      await supabase.functions.invoke("notify-contact-inquiry", {
        body: { name, email, phone, message, source: "contact_page" },
      });

      toast.success("Message sent! We'll get back to you soon.");
      form.reset();
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      toast.error("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3">Contact Us</h1>
            <p className="text-muted-foreground text-lg">We'd love to hear from you! Reach out anytime.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">Get in Touch</h2>
              {[
                { icon: Phone, label: "Phone", value: "(951) 722-6517", href: "tel:+19517226517" },
                { icon: Mail, label: "Email", value: "info.b.jumpers@gmail.com", href: "mailto:info.b.jumpers@gmail.com" },
                { icon: MapPin, label: "Service Area", value: "Menifee, CA & Surrounding Areas" },
                { icon: Clock, label: "Hours", value: "Mon–Fri 9–6 | Sat–Sun 7–8" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-sm border border-border">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-medium text-foreground hover:text-primary transition-colors">{item.value}</a>
                    ) : (
                      <p className="font-medium text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-card rounded-2xl shadow-card p-6 md:p-8">
              <h2 className="font-display text-xl font-bold text-foreground mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Name *</label>
                    <Input name="name" placeholder="Your name" required maxLength={100} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                    <Input name="phone" type="tel" placeholder="(555) 000-0000" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
                  <Input name="email" type="email" placeholder="you@email.com" required maxLength={255} />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Message *</label>
                  <Textarea name="message" placeholder="Tell us about your event or question..." required maxLength={1000} rows={5} />
                </div>
                <Button type="submit" variant="cta" size="lg" className="w-full" disabled={loading}>
                  <Send className="h-4 w-4" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
