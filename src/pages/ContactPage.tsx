import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      toast.success("Thank you! Your enquiry has been submitted. We'll contact you shortly.");
      setForm({ name: "", phone: "", email: "", message: "" });
    }, 1000);
  };

  return (
    <>
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">Contact <span className="text-gold">Us</span></h1>
          <p className="mt-3 opacity-90 max-w-xl mx-auto">Get in touch for a free consultation. We're here to help you choose the right insurance plan.</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">Get in Touch</h2>
              <p className="text-muted-foreground">Feel free to reach out via phone, WhatsApp, or the contact form. I respond to all enquiries within 2 hours.</p>

              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Phone", value: "+91 97767 70674", href: "tel:+919776770674" },
                  { icon: MessageCircle, label: "WhatsApp", value: "Chat Now", href: "https://wa.me/919776770674" },
                  { icon: Mail, label: "Email", value: "agent@licadvisor.com", href: "mailto:agent@licadvisor.com" },
                  { icon: MapPin, label: "Office", value: "123, Main Street, Mumbai 400001" },
                  { icon: Clock, label: "Hours", value: "Mon\u2013Sat: 9AM \u2013 8PM" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm text-primary hover:underline">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
                <div className="rounded-xl overflow-hidden border border-border shadow-sm flex items-center justify-center bg-gray-50 py-8">
                  <a
                    href="https://maps.app.goo.gl/bjpYv7pWn7hyiWNd6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold px-6 py-3 rounded-lg font-semibold text-primary-foreground bg-gold hover:bg-yellow-400 transition-colors shadow"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5">
                <h3 className="font-display text-xl font-bold text-foreground">Send an Enquiry</h3>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Enter your name"
                    maxLength={100}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="+91 XXXXX XXXXX"
                    maxLength={15}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="your@email.com"
                    maxLength={255}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring min-h-[100px] resize-y"
                    placeholder="Tell us about the insurance plan you're interested in..."
                    maxLength={1000}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {loading ? "Submitting..." : "Submit Enquiry"}
                </button>

                <p className="text-xs text-muted-foreground text-center">We respect your privacy. Your information will never be shared.</p>
              </form>
            </motion.div>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
