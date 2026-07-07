import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { 
  Shield, HeartPulse, Stethoscope, Landmark, PiggyBank, Users, 
  GraduationCap, HeartHandshake, Briefcase, Building2, UserPlus, 
  Handshake, Key, Home, Settings, FileCheck, CreditCard, 
  Banknote, Edit3, MapPin, RefreshCw, BadgeIndianRupee, CheckCircle2 
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
};

const services = [
  { title: "All LIC Services", desc: "Comprehensive life insurance solutions covering term, endowment, and ULIP plans tailored to your financial goals.", icon: Shield },
  { title: "Health Insurance", desc: "Protect your family's savings against rising medical costs with top-tier health insurance coverage.", icon: HeartPulse },
  { title: "Mediclaim", desc: "Cashless hospitalization and comprehensive medical coverage for unexpected health emergencies.", icon: Stethoscope },
  { title: "Retirement Planning", desc: "Build a robust retirement corpus to enjoy a stress-free and financially independent life post-retirement.", icon: Landmark },
  { title: "Tax Free Pension", desc: "Secure a guaranteed, tax-free regular income stream for your golden years.", icon: PiggyBank },
  { title: "Employer Employee Scheme", desc: "Tax-efficient insurance schemes designed for corporate employees to enhance loyalty and retention.", icon: Users },
  { title: "Child Education Planning", desc: "Dedicated financial planning to guarantee funds for your child's higher education and dreams.", icon: GraduationCap },
  { title: "Marriage Planning", desc: "Create a dedicated corpus to fund your child's dream wedding without financial strain.", icon: HeartHandshake },
  { title: "MWPA", desc: "Ensure your life insurance claims are legally protected from creditors and reserved strictly for your wife and children.", icon: Briefcase },
  { title: "Group Health Insurance", desc: "Comprehensive health coverage plans tailored for organizations to protect their workforce.", icon: Building2 },
  { title: "Group Term Insurance", desc: "Cost-effective life cover for employees, providing financial security to their families.", icon: UserPlus },
  { title: "Partnership Insurance", desc: "Protect your business continuity against the sudden loss of a key partner.", icon: Handshake },
  { title: "Keyman Insurance", desc: "Safeguard your company against financial loss caused by the demise of a crucial executive.", icon: Key },
  { title: "HUF Insurance", desc: "Specialized insurance strategies tailored for Hindu Undivided Families for tax benefits and asset transfer.", icon: Users },
  { title: "LIC HFL Home Loan Services", desc: "End-to-end assistance for home purchase, construction, and property loans at attractive interest rates.", icon: Home },
  { title: "Policy Servicing", desc: "Complete support for existing policies including updates, modifications, and general maintenance.", icon: Settings },
  { title: "Claim Settlement", desc: "Hassle-free, prompt assistance for death, maturity, and survival benefit claims.", icon: FileCheck },
  { title: "Loan Facility", desc: "Quick liquidity solutions by availing loans against your active LIC policies at low interest.", icon: CreditCard },
  { title: "NEFT Registration", desc: "Seamless registration of bank details for direct, fast credit of policy benefits.", icon: Banknote },
  { title: "Nominee Change", desc: "Swift processing for updating or changing beneficiary details in your policy records.", icon: Edit3 },
  { title: "Address Update", desc: "Ensure your communication address is up to date for uninterrupted correspondence.", icon: MapPin },
  { title: "Policy Revival", desc: "Professional assistance to reinstate and revive your lapsed insurance policies.", icon: RefreshCw },
  { title: "Premium Payment Assistance", desc: "Guidance on various offline and online modes for timely premium payments without penalties.", icon: BadgeIndianRupee },
];

export default function ServicesPage() {
  return (
    <>
      <SEO 
        title="Services | LIC Life Insurance & Wealth Management | Berhampur"
        description="Explore 24+ professional financial services including LIC Policies, Health Insurance, Wealth Management, and LIC HFL Home Loans by SRIKANTA KUMAR SAHU."
        url="https://yourwebsite.com/services"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Financial Services by SRIKANTA KUMAR SAHU",
          "description": "Explore 24+ professional financial services including LIC Policies, Health Insurance, Wealth Management, and LIC HFL Home Loans.",
          "provider": {
            "@type": "ProfessionalService",
            "name": "SRIKANTA KUMAR SAHU",
            "image": "https://yourwebsite.com/srikanta.jpg"
          }
        }}
      />
      <Breadcrumbs />
      <section className="navy-gradient text-primary-foreground pt-20 pb-24 md:pt-28 md:pb-32 px-4 rounded-b-[3rem] shadow-xl">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">Premium <span className="text-gold">Services</span></h1>
          <p className="mt-4 opacity-90 max-w-2xl mx-auto text-lg">
            Comprehensive financial, insurance, and wealth management solutions meticulously tailored for your future.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background min-h-screen">
        <div className="container-narrow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={i}
                className="group relative glass-card p-6 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50/50 border border-border/60"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
                <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors duration-300 shadow-sm border border-primary/10">
                  <s.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
                <div className="mt-5 flex items-center text-xs font-semibold text-primary uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                  <span>Learn More &rarr;</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
