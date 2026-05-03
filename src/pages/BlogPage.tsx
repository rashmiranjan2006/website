import { useState } from "react";
import { motion } from "framer-motion";

const categories = ["All", "Tax Saving", "Insurance Tips", "LIC Updates"];

const posts = [
  {
    id: "1",
    title: "5 Reasons Why You Need Term Insurance Today",
    excerpt: "Term insurance is the most affordable way to secure your family's future. Here's why every earning member needs it.",
    category: "Insurance Tips",
    date: "Jan 15, 2026",
    readTime: "4 min",
  },
  {
    id: "2",
    title: "How to Save Tax with LIC Plans Under Section 80C",
    excerpt: "LIC insurance premiums qualify for tax deduction under Section 80C. Learn how to maximize your tax savings.",
    category: "Tax Saving",
    date: "Jan 10, 2026",
    readTime: "5 min",
  },
  {
    id: "3",
    title: "LIC Jeevan Anand vs Jeevan Labh – Which is Better?",
    excerpt: "A detailed comparison of two popular LIC endowment plans to help you choose the right one.",
    category: "LIC Updates",
    date: "Jan 5, 2026",
    readTime: "6 min",
  },
  {
    id: "4",
    title: "Child Education Planning: Start Early, Benefit More",
    excerpt: "Why starting a child plan early can create a significantly larger corpus for your child's higher education.",
    category: "Insurance Tips",
    date: "Dec 28, 2025",
    readTime: "3 min",
  },
];

export default function BlogPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">Knowledge <span className="text-gold">Center</span></h1>
          <p className="mt-3 opacity-90 max-w-xl mx-auto">Insurance tips, tax advice, and LIC updates to help you make informed decisions.</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((cat) => (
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

          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((post) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card p-6 hover:shadow-xl transition-shadow"
              >
                <span className="text-xs font-semibold text-gold uppercase tracking-wider">{post.category}</span>
                <h3 className="font-display text-lg font-bold mt-2 text-foreground">{post.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime} read</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
