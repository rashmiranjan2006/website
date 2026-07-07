import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "Life Insurance", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    
    setLoading(true);
    const text = `Hello Srikanta Sir,\n\nI would like to inquire about your services.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email || "N/A"}\n*Interested Service:* ${form.service}\n*Message:* ${form.message || "N/A"}`;
    const encodedUrl = `https://wa.me/919776770674?text=${encodeURIComponent(text)}`;
    
    setTimeout(() => {
      setLoading(false);
      window.open(encodedUrl, "_blank");
      toast.success("Redirecting to WhatsApp...");
      setForm({ name: "", phone: "", email: "", service: "Life Insurance", message: "" });
    }, 500);
  };

  return (
    <>
      <SEO 
        title="Contact SRIKANTA | LIC Consultant in Berhampur"
        description="Get in touch with SRIKANTA KUMAR SAHU for a free consultation on LIC Life Insurance, Health Insurance, and Home Loans in Berhampur, Odisha."
        url="https://yourwebsite.com/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "mainEntity": {
            "@type": "ContactPoint",
            "telephone": "+91-9776770674",
            "contactType": "Customer Service",
            "areaServed": "IN",
            "availableLanguage": ["en", "hi", "or"]
          }
        }}
      />
      <Breadcrumbs />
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
                  { icon: Mail, label: "Email", value: "srikantabamlic@gmail.com", href: "mailto:srikantabamlic@gmail.com" },
                  { icon: MapPin, label: "Office", value: "Berhampur, Ganjam, Odisha" },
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
                <div className="rounded-2xl overflow-hidden border border-border shadow-lg bg-gray-50 h-[300px] w-full mt-8 relative">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120539.11717235282!2d84.72911963901614!3d19.31496180376759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3d5a9ea2c9c735%3A0x7d6a5e1bb3b37a1c!2sBrahmapur%2C%20Odisha!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    className="absolute inset-0 w-full h-full border-0" 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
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
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                    placeholder="your@email.com"
                    maxLength={255}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Interested Service</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  >
                    <option>Life Insurance</option>
                    <option>Health Insurance</option>
                    <option>LIC HFL Home Loan</option>
                    <option>Child Education Plan</option>
                    <option>Retirement Planning</option>
                    <option>Wealth Management</option>
                    <option>Other Services</option>
                  </select>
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
      </section>
    </>
  );
}
