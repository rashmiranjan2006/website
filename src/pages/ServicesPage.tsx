import { motion } from "framer-motion";
import { ExternalLink, FileText, CreditCard, Search, Landmark, Download } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.4 } }),
};

const services = [
  {
    icon: CreditCard,
    title: "Pay Premium Online",
    desc: "Pay your LIC premium securely through the official LIC portal.",
    link: "https://licindia.in/premium-payment",
    linkText: "Pay Now on LIC Portal",
  },
  {
    icon: Search,
    title: "Check Policy Status",
    desc: "Track your policy status, bonus, and maturity details online.",
    link: "https://licindia.in/policy-status",
    linkText: "Check Status",
  },
  {
    icon: FileText,
    title: "Claim Process",
    desc: "Understand the step-by-step process for maturity and death claims.",
    steps: [
      "Notify LIC branch or your agent",
      "Submit claim form with required documents",
      "LIC processes and verifies the claim",
      "Claim amount credited to nominee's bank account",
    ],
  },
  {
    icon: Landmark,
    title: "Loan Against Policy",
    desc: "Get a loan against your LIC policy at attractive interest rates. Available for policies that have acquired surrender value.",
    link: "https://licindia.in/loan-against-policy",
    linkText: "Learn More",
  },
];

const forms = [
  { name: "Proposal Form", desc: "New policy proposal" },
  { name: "Claim Form", desc: "Death / maturity claim" },
  { name: "Revival Form", desc: "Revive lapsed policy" },
  { name: "Assignment Form", desc: "Transfer policy ownership" },
  { name: "Nomination Form", desc: "Change nominee details" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">Policy <span className="text-gold">Services</span></h1>
          <p className="mt-3 opacity-90 max-w-xl mx-auto">Everything you need to manage your LIC policies – all in one place.</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <s.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-foreground">{s.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                    {s.steps && (
                      <ol className="mt-3 space-y-2">
                        {s.steps.map((step, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                              {j + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    )}
                    {s.link && (
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        {s.linkText} <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIC Forms */}
      <section className="section-padding bg-sky">
        <div className="container-narrow">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center text-foreground mb-8">Download LIC Forms</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {forms.map((f, i) => (
              <motion.div
                key={f.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass-card p-4 flex items-center gap-4"
              >
                <Download className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-foreground">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground text-center mt-6">Contact me for any form or document assistance. I'll help you with the complete paperwork.</p>
        </div>
      </section>
    </>
  );
}
