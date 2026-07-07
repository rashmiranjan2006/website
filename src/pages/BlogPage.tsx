import { useState } from "react";
import { motion } from "framer-motion";
import { PlayCircle, Trophy, BookOpen } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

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

export default function ResourcesPage() {
  return (
    <>
      <SEO 
        title="Resources & Videos | LIC Insurance Tips | Berhampur"
        description="Watch informative videos and read articles on Life Insurance, Tax Savings, and Child Education Planning by SRIKANTA KUMAR SAHU."
        url="https://srikantalic.in/blog"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "5 Reasons Why You Need Term Insurance Today",
            "author": { "@type": "Person", "name": "SRIKANTA KUMAR SAHU" },
            "datePublished": "2026-01-15"
          },
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": "Financial Planning Presentation",
            "description": "Insights on financial security and insurance planning.",
            "thumbnailUrl": "https://srikantalic.in/logo.jpg",
            "uploadDate": "2026-07-07",
            "contentUrl": "https://srikantalic.in/WhatsApp%20Video%202026-07-07%20at%201.40.02%20PM.mp4"
          }
        ]}
      />
      <Breadcrumbs />
      <div className="bg-gray-50 min-h-screen pb-20">
      <section className="navy-gradient text-primary-foreground section-padding rounded-b-[3rem] shadow-xl">
        <div className="container-narrow text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold">Client <span className="text-gold">Resources</span></h1>
          <p className="mt-4 opacity-90 max-w-2xl mx-auto text-lg font-light">
            Insights, updates, videos, and milestones from SRIKANTA KUMAR SAHU.
          </p>
        </div>
      </section>

      <div className="container-narrow -mt-10 relative z-10 px-4 space-y-16">
        
        {/* SECTION 1: Latest Resources */}
        <section className="bg-white p-8 rounded-3xl shadow-lg border border-border/50">
          <div className="flex items-center gap-3 mb-8 border-b border-border/50 pb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <h2 className="font-display text-3xl font-bold text-foreground">Latest Resources</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group p-6 rounded-2xl bg-gray-50/80 hover:bg-white border border-border/40 hover:shadow-xl transition-all duration-300"
              >
                <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">{post.category}</span>
                <h3 className="font-display text-xl font-bold mt-4 text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border/50 text-xs text-muted-foreground font-medium">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 bg-border rounded-full"></span>
                  <span>{post.readTime} read</span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SECTION 2: Videos */}
        <section className="bg-white p-8 rounded-3xl shadow-lg border border-border/50">
          <div className="flex items-center gap-3 mb-8 border-b border-border/50 pb-4">
            <PlayCircle className="w-8 h-8 text-primary" />
            <h2 className="font-display text-3xl font-bold text-foreground">Videos & Presentations</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-md bg-black relative group"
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
              className="rounded-2xl overflow-hidden shadow-md bg-black relative group"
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
        </section>

        {/* SECTION 3: Achievements */}
        <section className="bg-gradient-to-br from-primary to-blue-950 p-8 rounded-3xl shadow-xl text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-5">
            <Trophy className="w-64 h-64" />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <motion.div 
              initial={{ opacity: 0, rotate: -5 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/3 shrink-0"
            >
              <div className="bg-white/10 p-2 rounded-2xl backdrop-blur-sm border border-white/20 shadow-2xl">
                <img 
                  src="/prize.jpg" 
                  alt="Achievement and Award" 
                  className="w-full h-auto rounded-xl shadow-inner"
                  loading="lazy"
                />
              </div>
            </motion.div>
            <div className="w-full md:w-2/3 space-y-6">
              <div className="inline-flex items-center gap-2 bg-gold/20 text-gold-300 px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase border border-gold/30">
                <Trophy className="w-4 h-4" /> Excellence Award
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Recognized for Outstanding Financial Advisory
              </h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed font-light">
                Awarded for exceptional dedication to client success, comprehensive wealth management, and securing the financial futures of over 1500+ happy families. A testament to 26+ years of unwavering trust and professional excellence in the insurance sector.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
    </>
  );
}
