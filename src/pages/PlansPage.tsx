import { useState } from "react";
import { motion } from "framer-motion";
import { plans, planCategories } from "@/data/plans";
import { ChevronRight, Users, Calendar, IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function PlansPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? plans : plans.filter((p) => p.category === active);

  return (
    <>
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">Insurance <span className="text-gold">Plans</span></h1>
          <p className="mt-3 opacity-90 max-w-xl mx-auto">Explore LIC's best insurance plans curated for every life stage and need.</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {["All", ...planCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Plans grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((plan) => (
              <motion.div
                key={plan.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass-card p-6"
              >
                <span className="text-xs font-semibold text-gold uppercase tracking-wider">{plan.category}</span>
                <h3 className="font-display text-xl font-bold mt-1 text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 italic">{plan.tagline}</p>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{plan.description}</p>

                <div className="mt-4 space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">Who Should Buy?</h4>
                  <p className="text-sm text-muted-foreground">{plan.whoShouldBuy}</p>
                </div>

                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Key Benefits:</h4>
                  <ul className="space-y-1">
                    {plan.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ChevronRight className="w-3 h-3 mt-1 text-gold flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Age: {plan.minAge}–{plan.maxAge} years</span>
                  <span className="flex items-center gap-1"><IndianRupee className="w-3 h-3" /> {plan.premiumRange}</span>
                </div>

                <Link to="/contact" className="btn-gold mt-5 inline-block text-sm py-2 px-5">
                  Enquire Now
                </Link>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">No plans in this category yet. Check back soon!</p>
          )}
        </div>
      </section>
    </>
  );
}
