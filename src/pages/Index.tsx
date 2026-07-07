import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Award, Clock, Users, Calculator, Phone, MessageCircle, Star, ChevronRight, Heart, GraduationCap, Landmark, PlayCircle } from "lucide-react";
import heroAgent from "@/assets/hero-agent-new.jpg";
import { plans } from "@/data/plans";
import { testimonials } from "@/data/testimonials";
import SEO from "@/components/SEO";
import FAQ from "@/components/FAQ";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const quickPlans = plans.slice(0, 4);
const featuredTestimonials = testimonials.slice(0, 3);

const calculators = [
  { icon: Calculator, label: "Premium Calculator", desc: "Find out your monthly premium" },
  { icon: Heart, label: "Human Life Value", desc: "Know how much cover you need" },
  { icon: GraduationCap, label: "Child Education", desc: "Plan your child's future" },
  { icon: Landmark, label: "Retirement Planning", desc: "Secure your golden years" },
];

export default function HomePage() {
  return (
    <>
      <SEO
        title="SRIKANTA | LIC Life Insurance & Home Loan Consultant | Berhampur"
        description="SRIKANTA KUMAR SAHU is a trusted LIC Life Insurance Consultant, LIC HFL Home Loan Advisor, and Wealth Management expert with over 26 years of experience serving families across Odisha."
        url="https://srikantalic.in/"
        schema={{
          "@context": "https://schema.org",
          "@type": "InsuranceAgency",
          "name": "SRIKANTA KUMAR SAHU",
          "image": "https://srikantalic.in/logo.jpg",
          "@id": "https://srikantalic.in/",
          "url": "https://srikantalic.in/",
          "telephone": "+919776770674",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Berhampur",
            "addressRegion": "Odisha",
            "addressCountry": "IN"
          }
        }}
      />
      {/* Hero */}
      <section className="relative navy-gradient text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70" />
        <div className="container-narrow relative z-10 section-padding">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div initial="hidden" animate="visible" className="space-y-6">
              <motion.div variants={fadeUp} custom={0} className="flex items-center gap-2 text-gold text-sm font-semibold">
                <Shield className="w-4 h-4" /> Trusted LIC Life Insurance Consultant
              </motion.div>
              <motion.h1 variants={fadeUp} custom={1} className="text-3xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
                Secure Your Family's <span className="text-gold">Future</span> with Trusted Financial Planning
              </motion.h1>
              <motion.p variants={fadeUp} custom={2} className="text-lg opacity-90 max-w-lg">
                Helping Individuals and Families Build Financial Security through LIC Plans, Health Insurance, Retirement Planning, Child Education Planning, Wealth Management, and Long-Term Financial Solutions for over 26 Years.
              </motion.p>
              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-3">
                <Link to="/consultation" className="btn-gold flex items-center gap-2">
                  Get Free Financial Consultation
                </Link>
                <Link to="/plans" className="border border-primary-foreground/30 text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:bg-primary-foreground/10 transition-colors">
                  Explore Insurance Solutions
                </Link>
              </motion.div>
              <motion.div variants={fadeUp} custom={4} className="flex flex-wrap gap-6 pt-2">
                {[
                  { icon: Clock, text: "26+ Years of Experience" },
                  { icon: Users, text: "1500+ Happy Families Served" },
                  { icon: Shield, text: "Trusted LIC Consultant" },
                  { icon: Heart, text: "Personalized Financial Planning" },
                ].map((b) => (
                  <div key={b.text} className="flex items-center gap-2 text-sm opacity-80">
                    <b.icon className="w-4 h-4 text-gold" />
                    <span>{b.text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="hidden md:block"
            >
              <img
                src={heroAgent}
                alt="LIC Insurance Agent"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Plans */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Popular Insurance Plans</h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">Choose the right plan for your family's needs and secure their future.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickPlans.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <Link
                  to={`/plans?category=${encodeURIComponent(plan.category)}`}
                  className="glass-card p-6 block hover:shadow-xl transition-shadow group h-full"
                >
                  <span className="text-xs font-semibold text-gold uppercase tracking-wider">{plan.category}</span>
                  <h3 className="font-display text-lg font-bold mt-2 text-foreground group-hover:text-primary transition-colors">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{plan.tagline}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all gap-1">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/plans" className="btn-navy inline-flex items-center gap-2">
              View All Plans <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Calculators */}
      <section className="section-padding bg-sky">
        <div className="container-narrow">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Insurance Calculators</h2>
            <p className="text-muted-foreground mt-2">Quick tools to help you plan better</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {calculators.map((c, i) => (
              <motion.div key={c.label} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <Link to="/calculators" className="glass-card p-6 text-center block hover:shadow-xl transition-shadow group">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <c.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{c.label}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredTestimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/testimonials" className="text-primary font-medium hover:underline inline-flex items-center gap-1">
              Read All Reviews <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="section-padding bg-sky">
        <div className="container-narrow">
          <div className="flex flex-col items-center justify-center text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <PlayCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Videos & Presentations</h2>
            <p className="mt-4 text-muted-foreground text-lg">Insights on financial security and insurance planning.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-md bg-black relative group flex justify-center items-center"
            >
              <video 
                src="/WhatsApp%20Video%202026-07-07%20at%201.40.02%20PM.mp4" 
                controls 
                preload="none"
                className="w-full aspect-video object-contain"
                poster="/logo.jpg"
              ></video>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "100px" }}
              className="rounded-2xl overflow-hidden shadow-md bg-black relative group flex justify-center items-center"
            >
              <video 
                src="/WhatsApp%20Video%202026-07-07%20at%201.41.05%20PM.mp4" 
                controls 
                preload="none"
                className="w-full aspect-video object-contain"
                poster="/logo.jpg"
              ></video>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold">Ready to Secure Your Future?</h2>
          <p className="mt-3 opacity-90 max-w-lg mx-auto">Get a free consultation and find the perfect insurance plan for your family's needs.</p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/consultation" className="btn-gold">Get Free Financial Consultation</Link>
            <a href="tel:+919776770674" className="border border-primary-foreground/30 text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:bg-primary-foreground/10 transition-colors">
              Call: +91 97767 70674
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
