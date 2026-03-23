import { Link } from "react-router-dom";
import { PartyPopper, Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PartyPopper className="h-7 w-7 text-secondary" />
              <div>
                <p className="font-display font-bold text-lg">Mr. B's</p>
                <p className="text-xs opacity-70">Bounce N Slide Party Rentals</p>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Clean, safe, and exciting party rentals for birthdays, school events, church events, and family celebrations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { href: "/rentals", label: "Browse Rentals" },
                { href: "/availability", label: "Check Availability" },
                { href: "/book", label: "Request a Quote" },
                { href: "/about", label: "About Us" },
                { href: "/faq", label: "FAQ" },
              ].map((link) => (
                <Link key={link.href} to={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a href="tel:+19517226517" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                <Phone className="h-4 w-4 shrink-0" />
                (951) 722-6517
              </a>
              <a href="mailto:info.b.jumpers@gmail.com" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                <Mail className="h-4 w-4 shrink-0" />
                info.b.jumpers@gmail.com
              </a>
              <div className="flex items-start gap-2 opacity-70">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Serving Menifee, CA & Surrounding Areas</span>
              </div>
            </div>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="font-display font-semibold mb-4">Business Hours</h4>
            <div className="text-sm opacity-70 space-y-1 mb-4">
              <p>Mon–Fri: 9:00 AM – 6:00 PM</p>
              <p>Sat–Sun: 7:00 AM – 8:00 PM</p>
              <p className="text-xs mt-2">Delivery times may vary</p>
            </div>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-background/10 hover:bg-background/20 transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-background/10 hover:bg-background/20 transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-10 pt-6 flex items-center justify-between text-xs opacity-50">
          <p>© {new Date().getFullYear()} Mr. B's Bounce N Slide Party Rentals. All rights reserved.</p>
          <Link to="/admin/login" className="hover:opacity-100 transition-opacity">Admin</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
