import { motion } from "framer-motion";
import { Award, Shield, Clock, Users, Heart, Target, Home, FileText, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const stats = [
  { icon: Clock, value: "26+", label: "Years of Experience" },
  { icon: Users, value: "1500+", label: "Happy Families Served" },
  { icon: Heart, value: "100%", label: "Dedicated Client Support" },
  { icon: Shield, value: "Trusted", label: "LIC Insurance Consultant" },
];

export default function AboutPage() {
  return (
    <>
      <SEO 
        title="About SRIKANTA | LIC Consultant & Wealth Advisor | Berhampur"
        description="Learn about SRIKANTA KUMAR SAHU, a trusted LIC Life Insurance Consultant and Wealth Management Advisor with 26+ years of experience serving 1500+ families."
        url="https://yourwebsite.com/about"
        schema={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "mainEntity": {
            "@type": "Person",
            "name": "SRIKANTA KUMAR SAHU",
            "jobTitle": "Life Insurance Consultant",
            "worksFor": {
              "@type": "Organization",
              "name": "Life Insurance Corporation of India"
            },
            "url": "https://yourwebsite.com/about",
            "image": "https://yourwebsite.com/srikanta.jpg",
            "description": "Dedicated Life Insurance Consultant and Wealth Management Advisor with over 26 years of professional experience."
          }
        }}
      />
      <Breadcrumbs />
      {/* Hero */}
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">About <span className="text-gold">SRIKANTA KUMAR SAHU</span></h1>
          <p className="mt-3 opacity-90 max-w-xl mx-auto">Dedicated Life Insurance Consultant and Wealth Management Advisor with over 26 years of professional experience.</p>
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
              src="/srikanta.jpg"
              alt="SRIKANTA KUMAR SAHU"
              className="rounded-2xl shadow-xl w-full max-w-sm mx-auto object-cover object-top aspect-[3/4] border-4 border-white/10"
              loading="lazy"
            />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
              <motion.h2 variants={fadeUp} custom={0} className="font-display text-2xl md:text-3xl font-bold text-foreground">
                About SRIKANTA KUMAR SAHU
              </motion.h2>
              <motion.p variants={fadeUp} custom={1} className="text-muted-foreground leading-relaxed">
                Thank you for visiting our website. I am <strong>SRIKANTA KUMAR SAHU</strong>, a dedicated Life Insurance Consultant and Wealth Management Advisor with over <strong>26 years of professional experience</strong>.
              </motion.p>
              <motion.p variants={fadeUp} custom={2} className="text-muted-foreground leading-relaxed">
                I specialize in providing comprehensive Wealth Management Services and Insurance Consultancy across a wide range of financial solutions including Pension Planning, Health Insurance, Term Insurance, Children's Education Planning, Marriage Planning, Future Financial Security, Retirement Planning, and Financial Goal Planning.
              </motion.p>
              <motion.p variants={fadeUp} custom={3} className="text-muted-foreground leading-relaxed">
                I believe that every family deserves financial security and peace of mind. My approach is based on understanding each client's unique financial goals and offering customized insurance and wealth management solutions that create long-term financial stability.
              </motion.p>
              <motion.p variants={fadeUp} custom={4} className="text-muted-foreground leading-relaxed">
                Over the years, I have successfully helped more than <strong>1500 families and individuals</strong> with retirement planning, children's education planning, wealth creation, and financial protection against life's uncertainties.
              </motion.p>
              <motion.div variants={fadeUp} custom={5} className="text-muted-foreground leading-relaxed mt-4">
                <strong>My clients include:</strong>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Salaried Professionals & Business Owners</li>
                  <li>Government Employees & Professionals</li>
                  <li>Students, Housewives & Retired Individuals</li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LIC Housing Finance Limited Section */}
      <section className="section-padding bg-background border-t border-border/40">
        <div className="container-narrow">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground">LIC Housing Finance (LIC HFL)</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              Complete Home Loan Assistance by SRIKANTA KUMAR SAHU
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                In addition to Life Insurance and Wealth Management Services, I provide complete assistance for <strong>LIC Housing Finance Limited (LIC HFL)</strong> Home Loan Services. Whether you are buying a new home or renovating an existing one, I am here to guide you through the entire process.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                {[
                  "Home Purchase Loans", "Home Construction Loans", 
                  "Home Extension Loans", "Home Renovation Loans", 
                  "Balance Transfer", "Plot Purchase Loan", 
                  "Loan Against Property", "Home Loan Guidance", 
                  "Documentation Assistance", "Loan Eligibility Support", 
                  "EMI Guidance"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground font-medium">
                    <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6">
                <Link to="/contact" className="btn-gold flex items-center justify-center gap-2 max-w-[250px]">
                  <Home className="w-4 h-4" /> Enquire for Home Loan
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 text-center flex flex-col items-center justify-center space-y-6 bg-gradient-to-br from-primary/5 to-transparent"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                <Home className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">LIC HFL Authorized Partner</h3>
              <p className="text-sm text-muted-foreground">
                Get the best interest rates, transparent processing, and dedicated end-to-end support for your housing finance needs.
              </p>
              <div className="flex items-center justify-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-semibold border border-green-200">
                <Shield className="w-4 h-4" /> 100% Secure & Trusted
              </div>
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
          <h2 className="font-display text-3xl font-bold text-center text-foreground mb-10">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: "26+ Years of Experience", desc: "Decades of trusted financial advisory experience." },
              { icon: Target, title: "Personalized Financial Planning", desc: "Customized strategies to meet your unique life goals." },
              { icon: Shield, title: "Trusted LIC Consultant", desc: "Reliable and certified LIC life insurance consultation." },
              { icon: Award, title: "End-to-End Claim Assistance", desc: "Full support during policy maturity or claim settlements." },
              { icon: Heart, title: "Customer-Centric Service", desc: "Dedicated support and services that put clients first." },
              { icon: Users, title: "Long-Term Financial Guidance", desc: "Building wealth and stability over the long run." },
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

      {/* Why LIC Section */}
      <section className="section-padding bg-sky">
        <div className="container-narrow">
          <h2 className="font-display text-3xl font-bold text-center text-foreground mb-10">Why LIC?</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
            <p>I proudly work with <strong>Life Insurance Corporation of India (LIC)</strong>, India's most trusted and respected life insurance organization.</p>
            <p>LIC has consistently protected millions of Indian families through reliable insurance solutions and exceptional customer service.</p>
            <h3 className="font-bold text-foreground mt-6 text-xl">Key Highlights</h3>
            <ul className="list-disc pl-5 space-y-2 mt-4">
              <li>India's Largest and Oldest Life Insurance Company</li>
              <li>More than 30 Crore Policies Issued</li>
              <li>Approximate Asset Value of ₹56,60,568 Crore</li>
              <li>One of the World's Highest Claim Settlement Ratios</li>
              <li>During FY 2023–24, LIC settled approximately 221.80 lakh claims worth ₹2,30,272.54 Crore</li>
              <li>Insurance solutions available for every age group</li>
              <li>Offers safety, stability, long-term wealth creation and financial protection</li>
              <li>Major contributor towards India's infrastructure development through investments in national projects such as dams, highways and bridges.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
