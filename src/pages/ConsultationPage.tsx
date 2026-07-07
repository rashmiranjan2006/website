import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function ConsultationPage() {
  return (
    <>
      <SEO 
        title="Free Financial Consultation | SRIKANTA KUMAR SAHU"
        description="Book a free consultation with SRIKANTA KUMAR SAHU for Life Insurance, Retirement Planning, and Wealth Management."
        url="https://srikantalic.in/consultation"
      />
      <Breadcrumbs />
      <div className="bg-gray-50/50 min-h-screen pb-20">
        <section className="navy-gradient text-primary-foreground pt-20 pb-24 px-4 rounded-b-[3rem] shadow-xl">
          <div className="container-narrow text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Get Your <span className="text-gold">Free Consultation</span>
            </h1>
            <p className="mt-4 text-lg opacity-90 leading-relaxed font-light">
              Please fill out the form below, and I will get back to you shortly to discuss your financial goals.
            </p>
          </div>
        </section>

        <section className="container-narrow -mt-10 md:-mt-12 relative z-10 px-4">
          <div className="bg-white rounded-3xl p-4 md:p-8 shadow-lg border border-border/50 max-w-4xl mx-auto flex justify-center">
            <iframe 
              src="https://docs.google.com/forms/d/e/1FAIpQLSeK_R1X6yX5WY9i6HIwKtx6OFECT5AdJE_9Rd2tqLQRAGm4nA/viewform?embedded=true" 
              width="100%" 
              height="1000" 
              frameBorder="0" 
              marginHeight={0} 
              marginWidth={0}
              className="max-w-full"
            >
              Loading…
            </iframe>
          </div>
        </section>
      </div>
    </>
  );
}
