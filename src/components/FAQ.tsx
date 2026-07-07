import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  { question: "Why should I choose LIC for life insurance?", answer: "LIC (Life Insurance Corporation of India) is the most trusted and largest insurance provider in India. It offers a sovereign guarantee, meaning your investments are completely backed by the Government of India, ensuring unmatched security and excellent claim settlement ratios." },
  { question: "How do I buy an LIC Policy from you?", answer: "Simply contact me via phone, WhatsApp, or the enquiry form on this website. I will provide a free consultation to understand your financial goals, suggest the best policies, and handle all the paperwork for a seamless experience." },
  { question: "How is Human Life Value (HLV) calculated?", answer: "HLV is calculated by assessing your current income, future earning potential, personal expenses, existing liabilities (like loans), and current insurance coverage. It determines the ideal life cover required to maintain your family's standard of living in your absence." },
  { question: "Which LIC plan is best for me?", answer: "The 'best' plan depends entirely on your goals. For guaranteed lifetime income, Jeevan Utsav is excellent. For child education, Jeevan Lakshya is ideal. During our consultation, I customize recommendations based on your age, income, and objectives." },
  { question: "What is LIC Jeevan Utsav?", answer: "LIC Jeevan Utsav is a unique, guaranteed-return whole life plan that provides a lifelong income of 10% of the Sum Assured after a limited premium paying term, alongside permanent life cover." },
  { question: "What is LIC Jeevan Umang?", answer: "Jeevan Umang is a whole-life endowment plan offering an 8% annual survival benefit on the basic sum assured after the premium term ends, continuing up to the age of 100." },
  { question: "How do LIC HFL Home Loans work?", answer: "LIC Housing Finance (LIC HFL) provides home loans for purchasing, constructing, or renovating properties. As a consultant, I help you secure fast approvals, competitive interest rates, and seamless processing tailored to your financial profile." },
  { question: "How can I claim insurance on maturity or death?", answer: "For maturity, you need the original policy bond, KYC, and a discharge form. For death claims, the death certificate and original bond are required. I provide complete end-to-end assistance to ensure claims are settled smoothly without hassle." },
  { question: "How do Retirement Plans work?", answer: "Retirement plans (like Jeevan Shanti or Jeevan Akshay) require you to invest a lump sum or regular premiums. In return, they guarantee a fixed, lifelong pension, ensuring financial independence during your golden years." },
  { question: "Can I get a loan against my LIC policy?", answer: "Yes, most traditional LIC endowment and whole life plans allow you to take a loan against the policy after paying premiums for a minimum of 2 or 3 years. The interest rates are generally lower than personal loans." },
  { question: "Are LIC premiums tax-deductible?", answer: "Yes! Premiums paid towards life insurance policies are eligible for tax deduction under Section 80C of the Income Tax Act (up to ₹1.5 Lakh). The maturity or death benefit is generally tax-free under Section 10(10D), subject to certain conditions." },
  { question: "What happens if I miss a premium payment?", answer: "LIC provides a grace period (usually 30 days for yearly/half-yearly and 15 days for monthly modes). If missed beyond this, the policy lapses. However, it can be revived within 5 years by paying the arrears with interest." },
  { question: "How early should I start Child Education Planning?", answer: "The earlier, the better. Starting when your child is an infant allows compounding to work in your favor, significantly reducing the monthly premium required to build a massive corpus by the time they reach 18." },
  { question: "What is the difference between Term Insurance and Endowment Plans?", answer: "Term insurance provides high coverage at low cost but only pays out upon death (no maturity benefit). Endowment plans offer both life cover and a lump-sum maturity benefit, acting as a savings tool." },
  { question: "How can I contact you?", answer: "You can reach me directly at +91 97767 70674, email me at srikantabamlic@gmail.com, or visit my office in Berhampur, Odisha. I am available Monday to Saturday for consultations." }
];

export default function FAQ() {
  const [schema, setSchema] = useState<any>(null);

  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };
    setSchema(faqSchema);
  }, []);

  useEffect(() => {
    if (!schema) return;
    const scriptId = "faq-schema";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema).replace(/</g, '\\u003c');
    
    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [schema]);

  return (
    <section className="section-padding bg-gray-50/50">
      <div className="container-narrow max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">Frequently Asked Questions</h2>
          <p className="mt-4 text-muted-foreground text-lg">Clear answers to your most pressing insurance and investment queries.</p>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-border/50">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/40 last:border-0 py-2">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary transition-colors text-base md:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
