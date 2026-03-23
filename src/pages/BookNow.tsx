import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useRentals, useAddOns, createReservation } from "@/data/rentals";
import { ArrowLeft, ArrowRight, CheckCircle2, PartyPopper } from "lucide-react";
import { toast } from "sonner";

const eventTypes = ["Birthday Party", "School Event", "Church Event", "Community Event", "Corporate Event", "Family Gathering", "Other"];

const BookNow = () => {
  const [searchParams] = useSearchParams();
  const preselectedItem = searchParams.get("item") || "";
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { data: rentals } = useRentals();
  const { data: addOnsList } = useAddOns();

  const [form, setForm] = useState({
    selectedItem: preselectedItem,
    eventDate: "",
    eventStartTime: "10:00",
    eventEndTime: "16:00",
    fullName: "",
    phone: "",
    email: "",
    eventAddress: "",
    eventType: "",
    guestCount: "",
    addOns: [] as string[],
    deliveryNotes: "",
  });

  const selectedRental = (rentals || []).find((r) => r.id === form.selectedItem);
  const selectedAddOns = (addOnsList || []).filter((a) => form.addOns.includes(a.id));
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const estimatedTotal = (selectedRental?.price || 0) + addOnsTotal;
  const depositAmount = selectedRental?.deposit_amount || 0;

  const update = (field: string, value: string | string[]) => setForm((prev) => ({ ...prev, [field]: value }));

  const toggleAddOn = (id: string) => {
    setForm((prev) => ({
      ...prev,
      addOns: prev.addOns.includes(id) ? prev.addOns.filter((a) => a !== id) : [...prev.addOns, id],
    }));
  };

  const canProceed = () => {
    if (step === 1) return form.selectedItem && form.eventDate;
    if (step === 2) return form.fullName && form.phone && form.email && form.eventAddress && form.eventType;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await createReservation({
        rental_id: form.selectedItem,
        customer_name: form.fullName,
        customer_email: form.email,
        customer_phone: form.phone,
        event_date: form.eventDate,
        event_start_time: form.eventStartTime,
        event_end_time: form.eventEndTime,
        event_address: form.eventAddress,
        event_type: form.eventType,
        guest_count: form.guestCount ? parseInt(form.guestCount) : undefined,
        total_estimate: estimatedTotal,
        deposit_amount: depositAmount,
        add_ons: selectedAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price })),
        delivery_notes: form.deliveryNotes,
      });
      setSubmitted(true);
      toast.success("Booking request submitted!");
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Layout>
        <section className="py-20 md:py-32">
          <div className="container mx-auto max-w-lg text-center">
            <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-accent" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Request Submitted!</h1>
            <p className="text-muted-foreground text-lg mb-2">Thank you, <span className="font-semibold text-foreground">{form.fullName}</span>!</p>
            <p className="text-muted-foreground mb-8">
              Your rental request for <span className="font-semibold text-foreground">{selectedRental?.item_name}</span> on{" "}
              <span className="font-semibold text-foreground">{form.eventDate}</span> has been submitted and is{" "}
              <span className="bg-fun-yellow/20 text-fun-yellow-foreground px-2 py-0.5 rounded font-medium">awaiting approval</span>.
            </p>
            <p className="text-sm text-muted-foreground mb-8">We'll review your request and get back to you within a few hours via email and text.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="cta" size="lg" asChild><Link to="/rentals">Browse More Rentals</Link></Button>
              <Button variant="outline-hero" size="lg" asChild><Link to="/">Back to Home</Link></Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-10">
            <PartyPopper className="h-10 w-10 text-secondary mx-auto mb-4" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">Book Your Party</h1>
            <p className="text-muted-foreground">Fill out the form below and we'll get back to you quickly.</p>
          </div>

          <div className="flex items-center justify-center gap-2 mb-10">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{s}</div>
                {s < 3 && <div className={`w-12 h-0.5 ${step > s ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          <div className="bg-card rounded-2xl shadow-card p-6 md:p-8">
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-display text-xl font-bold text-foreground">Select Rental & Date</h2>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Rental Item *</label>
                  <select value={form.selectedItem} onChange={(e) => update("selectedItem", e.target.value)} className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-foreground">
                    <option value="">Choose a rental...</option>
                    {(rentals || []).map((item) => <option key={item.id} value={item.id}>{item.item_name} — ${item.price}/day</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Event Date *</label>
                  <Input type="date" value={form.eventDate} onChange={(e) => update("eventDate", e.target.value)} min={new Date().toISOString().split("T")[0]} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm font-medium text-foreground mb-1.5 block">Start Time</label><Input type="time" value={form.eventStartTime} onChange={(e) => update("eventStartTime", e.target.value)} /></div>
                  <div><label className="text-sm font-medium text-foreground mb-1.5 block">End Time</label><Input type="time" value={form.eventEndTime} onChange={(e) => update("eventEndTime", e.target.value)} /></div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-display text-xl font-bold text-foreground">Your Information</h2>
                <div><label className="text-sm font-medium text-foreground mb-1.5 block">Full Name *</label><Input value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="John Doe" maxLength={100} /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label className="text-sm font-medium text-foreground mb-1.5 block">Phone *</label><Input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="(555) 000-0000" /></div>
                  <div><label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label><Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@email.com" maxLength={255} /></div>
                </div>
                <div><label className="text-sm font-medium text-foreground mb-1.5 block">Event Address *</label><Input value={form.eventAddress} onChange={(e) => update("eventAddress", e.target.value)} placeholder="123 Main St, Menifee, CA" maxLength={255} /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Event Type *</label>
                    <select value={form.eventType} onChange={(e) => update("eventType", e.target.value)} className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-foreground">
                      <option value="">Select...</option>
                      {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div><label className="text-sm font-medium text-foreground mb-1.5 block">Est. Guest Count</label><Input type="number" value={form.guestCount} onChange={(e) => update("guestCount", e.target.value)} placeholder="20" min="1" max="1000" /></div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="font-display text-xl font-bold text-foreground">Add-Ons & Review</h2>
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Optional Add-Ons</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(addOnsList || []).map((addon) => (
                      <button key={addon.id} onClick={() => toggleAddOn(addon.id)} className={`flex items-center justify-between p-3 rounded-xl border text-sm text-left transition-all ${form.addOns.includes(addon.id) ? "border-primary bg-primary/5 text-foreground" : "border-border bg-background text-muted-foreground hover:border-primary/30"}`}>
                        <span>{addon.name}</span><span className="font-semibold">${addon.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div><label className="text-sm font-medium text-foreground mb-1.5 block">Delivery Notes</label><Textarea value={form.deliveryNotes} onChange={(e) => update("deliveryNotes", e.target.value)} placeholder="Gate code, parking info, special instructions..." maxLength={500} rows={3} /></div>
                <div className="bg-muted rounded-xl p-5 space-y-3">
                  <h3 className="font-display font-semibold text-foreground">Order Summary</h3>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{selectedRental?.item_name}</span><span className="font-medium text-foreground">${selectedRental?.price}</span></div>
                  {selectedAddOns.map((a) => <div key={a.id} className="flex justify-between text-sm"><span className="text-muted-foreground">{a.name}</span><span className="font-medium text-foreground">${a.price}</span></div>)}
                  <div className="border-t border-border pt-3 flex justify-between"><span className="font-semibold text-foreground">Estimated Total</span><span className="font-bold text-xl text-foreground">${estimatedTotal}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Deposit Due</span><span className="font-semibold text-secondary">${depositAmount}</span></div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {step > 1 ? <Button variant="ghost" onClick={() => setStep(step - 1)}><ArrowLeft className="h-4 w-4" /> Back</Button> : <div />}
              {step < 3 ? (
                <Button variant="hero" size="lg" onClick={() => setStep(step + 1)} disabled={!canProceed()}>Next <ArrowRight className="h-4 w-4" /></Button>
              ) : (
                <Button variant="cta" size="lg" onClick={handleSubmit} disabled={!canProceed() || loading}>{loading ? "Submitting..." : "Submit Request"} <CheckCircle2 className="h-4 w-4" /></Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BookNow;
