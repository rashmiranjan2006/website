import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Plans", path: "/plans" },
  { label: "Calculators", path: "/calculators" },
  { label: "Services", path: "/services" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Resources", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-xs md:text-sm">
        <div className="container-narrow flex items-center justify-between px-4 py-1.5">
          <span className="hidden sm:inline">SRIKANTA KUMAR SAHU | 26+ Years Experience</span>
          <div className="flex items-center gap-4">
            <a href="tel:+919776770674" className="flex items-center gap-1 hover:text-gold transition-colors">
              <Phone className="w-3 h-3" /> +91 97767 70674
            </a>
            <a href="https://wa.me/919776770674" className="flex items-center gap-1 hover:text-gold transition-colors" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-3 h-3" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="container-narrow flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-lg">
            S
          </div>
          <div>
            <span className="font-display font-bold text-lg text-foreground leading-none block">SRIKANTA</span>
            <span className="text-[10px] text-muted-foreground leading-none">Your Trusted Insurance Partner</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.path}>
              <Link
                to={l.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === l.path
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="hidden lg:inline-flex btn-gold text-sm py-2">
          Get in Touch
        </Link>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-muted"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-border"
          >
            <ul className="px-4 py-3 space-y-1">
              {navLinks.map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 rounded-md text-base font-medium transition-colors ${
                      pathname === l.path
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" onClick={() => setOpen(false)} className="block btn-gold text-center mt-2">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
