import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-narrow section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-bold mb-3">LIC Agent</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Your trusted LIC insurance advisor with 15+ years of experience helping families secure their future.
            </p>
            <p className="text-sm opacity-60 mt-3">Agent Code: XXXXXX</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              {[
                { label: "Insurance Plans", path: "/plans" },
                { label: "Premium Calculator", path: "/calculators" },
                { label: "About Me", path: "/about" },
                { label: "Testimonials", path: "/testimonials" },
                { label: "Contact", path: "/contact" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-3">Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Term Insurance</li>
              <li>Child Plans</li>
              <li>Pension Plans</li>
              <li>Money Back Plans</li>
              <li>Policy Servicing</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-3">Contact</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="tel:+919776770674" className="hover:text-gold transition-colors">+91 97767 70674</a>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="https://wa.me/919776770674" className="hover:text-gold transition-colors" target="_blank" rel="noopener noreferrer">WhatsApp Chat</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:agent@licadvisor.com" className="hover:text-gold transition-colors">agent@licadvisor.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="https://maps.app.goo.gl/bjpYv7pWn7hyiWNd6" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  View Location on Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} LIC Agent. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/disclaimer" className="hover:text-gold transition-colors">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
