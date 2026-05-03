import { motion } from "framer-motion";
import { Award, Shield, Clock, Users, Heart, Target } from "lucide-react";
import heroAgent from "@/assets/hero-agent.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const stats = [
  { icon: Clock, value: "15+", label: "Years Experience" },
  { icon: Users, value: "5000+", label: "Happy Clients" },
  { icon: Shield, value: "₹50Cr+", label: "Claims Settled" },
  { icon: Award, value: "10+", label: "Awards Won" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">About Your <span className="text-gold">LIC Advisor</span></h1>
          <p className="mt-3 opacity-90 max-w-xl mx-auto">Dedicated to protecting families with the right insurance solutions since 2009.</p>
        </div>
      </section>

      {/* Profile */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.img
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              src={heroAgent}
              alt="LIC Agent"
              className="rounded-2xl shadow-xl w-full max-w-sm mx-auto"
            />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
              <motion.h2 variants={fadeUp} custom={0} className="font-display text-2xl md:text-3xl font-bold text-foreground">
                A Message From Your Agent
              </motion.h2>
              <motion.p variants={fadeUp} custom={1} className="text-muted-foreground leading-relaxed">
                Namaste! I am a certified LIC agent based in Mumbai with over 15 years of experience in the insurance industry. My mission is simple – to help every Indian family get the financial protection they deserve.
              </motion.p>
              <motion.p variants={fadeUp} custom={2} className="text-muted-foreground leading-relaxed">
                I believe insurance is not just a product, it's a promise. A promise that your family will be taken care of, no matter what life brings. I take the time to understand each client's unique situation and recommend plans that truly fit their needs and budget.
              </motion.p>
              <motion.p variants={fadeUp} custom={3} className="text-muted-foreground leading-relaxed">
                Whether you're a first-time buyer or looking to review your existing portfolio, I'm here to help you every step of the way with honest, transparent advice.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-sky">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6 text-center"
              >
                <s.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="font-display text-3xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <h2 className="font-display text-3xl font-bold text-center text-foreground mb-10">Why Choose Me?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Client First", desc: "I recommend plans based on your needs, not commissions. Your trust is my greatest asset." },
              { icon: Target, title: "Expert Guidance", desc: "LIC certified with MDRT qualifications. I stay updated on every LIC plan and policy change." },
              { icon: Shield, title: "Lifelong Support", desc: "From buying to claiming, I'm with you every step. Premium reminders, renewals, and claim assistance included." },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
