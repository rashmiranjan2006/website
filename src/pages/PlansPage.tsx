import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { plans, planCategories, InsurancePlan } from "@/data/plans";
import { CheckCircle2, ChevronDown, ChevronUp, ShieldCheck, HeartHandshake, Info } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function PlanCard({ plan }: { plan: InsurancePlan }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeUp}
      className="glass-card bg-white rounded-3xl overflow-hidden shadow-lg border border-border/50 hover:shadow-2xl transition-all duration-300"
    >
      <div className="p-6 md:p-8 bg-gradient-to-br from-primary/5 to-transparent relative">
        <div className="absolute top-6 right-6 opacity-10">
          <ShieldCheck className="w-20 h-20" />
        </div>
        <span className="inline-block px-3 py-1 bg-gold/20 text-gold-600 text-xs font-bold rounded-full uppercase tracking-wider mb-3">
          {plan.category}
        </span>
        <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground leading-tight">
          {plan.name}
        </h3>
        <p className="text-primary font-medium mt-1 text-sm">{plan.tagline}</p>
        <p className="text-muted-foreground mt-4 text-sm leading-relaxed max-w-[90%]">
          {plan.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {plan.highlights.map((h, i) => (
            <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full text-xs font-semibold text-foreground border border-border shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
              {h}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6 md:p-8 border-t border-border/50 bg-gray-50/30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div>
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Min Age</p>
            <p className="text-sm font-medium text-foreground">{plan.minAge}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Max Age</p>
            <p className="text-sm font-medium text-foreground">{plan.maxAge}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Policy Term</p>
            <p className="text-sm font-medium text-foreground">{plan.policyTerm}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Paying Term</p>
            <p className="text-sm font-medium text-foreground">{plan.premiumPayingTerm}</p>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 pt-4 border-t border-border/50 mb-6 text-sm">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-border/40">
                    <p className="font-semibold text-foreground flex items-center gap-2 mb-2">
                      <HeartHandshake className="w-4 h-4 text-primary" /> Death Benefit
                    </p>
                    <p className="text-muted-foreground leading-relaxed">{plan.deathBenefit}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-border/40">
                    <p className="font-semibold text-foreground flex items-center gap-2 mb-2">
                      <ShieldCheck className="w-4 h-4 text-primary" /> Maturity Benefit
                    </p>
                    <p className="text-muted-foreground leading-relaxed">{plan.maturityBenefit}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="font-semibold text-foreground mb-1 text-xs uppercase tracking-wider">Tax Benefit</p>
                    <p className="text-muted-foreground">{plan.taxBenefit}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1 text-xs uppercase tracking-wider">Loan Facility</p>
                    <p className="text-muted-foreground">{plan.loanFacility}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1 text-xs uppercase tracking-wider">Available Riders</p>
                    <p className="text-muted-foreground">{plan.riders.join(", ")}</p>
                  </div>
                </div>

                <div className="bg-primary/5 p-4 rounded-xl">
                  <p className="font-semibold text-primary flex items-center gap-2 mb-1">
                    <Info className="w-4 h-4" /> Ideal For
                  </p>
                  <p className="text-sm text-foreground/80">{plan.idealFor}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm font-semibold text-primary flex items-center gap-1 hover:underline w-full sm:w-auto justify-center"
          >
            {expanded ? "Show Less" : "Know More"}
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <Link to={`/contact?plan=${encodeURIComponent(plan.name)}`} className="btn-gold w-full sm:w-auto text-center px-8 py-2.5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Apply Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function PlansPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? plans : plans.filter((p) => p.category === active);

  return (
    <>
      <SEO
        title="Premium LIC Plans | Life Insurance Policies | Berhampur"
        description="Discover premium LIC Life Insurance plans including Jeevan Utsav, Jeevan Umang, and Jeevan Labh. Get guaranteed returns and secure your family's future."
        url="https://srikantalic.in/plans"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "LIC Insurance Plans",
          "description": "Discover premium LIC Life Insurance plans."
        }}
      />
      <Breadcrumbs />
      <div className="bg-gray-50/50 min-h-screen pb-20">
        <section className="navy-gradient text-primary-foreground pt-20 pb-24 md:pt-28 md:pb-32 px-4 rounded-b-[3rem] shadow-xl">
          <div className="container-narrow text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Premium <span className="text-gold">LIC Plans</span> for Your Future
            </h1>
            <p className="mt-6 text-lg opacity-90 leading-relaxed font-light">
              Discover verified, high-return life insurance policies designed to secure your family's financial well-being and build lifelong wealth.
            </p>
          </div>
        </section>

        <section className="container-narrow -mt-10 md:-mt-12 relative z-10 px-4">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 md:gap-3 mb-12 justify-center bg-white p-2 rounded-2xl shadow-lg border border-border/40 max-w-fit mx-auto">
            {["All", ...planCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${active === cat
                  ? "bg-primary text-primary-foreground shadow-md scale-105"
                  : "bg-transparent text-muted-foreground hover:bg-gray-100"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Plans list */}
          <div className="space-y-8 md:space-y-12">
            {filtered.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-border/50">
              <ShieldCheck className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-xl text-foreground font-semibold">No plans found.</p>
              <p className="text-muted-foreground mt-2">Try selecting a different category.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
