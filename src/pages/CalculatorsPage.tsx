import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Heart, GraduationCap, Landmark } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from "recharts";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

type CalcType = "premium" | "hlv" | "child" | "retirement";

const tabs: { key: CalcType; label: string; icon: React.ElementType }[] = [
  { key: "premium", label: "Premium Calculator", icon: Calculator },
  { key: "hlv", label: "Human Life Value", icon: Heart },
  { key: "child", label: "Child Education", icon: GraduationCap },
  { key: "retirement", label: "Retirement Planner", icon: Landmark },
];

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

function Field({ label, value, onChange, min, max, step = 1, suffix, format }: {
  label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; suffix?: string; format?: boolean;
}) {
  return (
    <div className="bg-gray-50/50 p-4 rounded-xl border border-border/40">
      <div className="flex justify-between mb-3">
        <label className="text-sm font-semibold text-foreground/80">{label}</label>
        <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
          {format ? formatINR(value) : value}{suffix ? ` ${suffix}` : ""}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none bg-muted accent-primary cursor-pointer hover:accent-primary/80 transition-all"
      />
      <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-medium">
        <span>{format ? formatINR(min) : min}{suffix ? ` ${suffix}` : ""}</span>
        <span>{format ? formatINR(max) : max}{suffix ? ` ${suffix}` : ""}</span>
      </div>
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div className="bg-gray-50/50 p-4 rounded-xl border border-border/40">
      <label className="text-sm font-semibold text-foreground/80 block mb-2">{label}</label>
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white border border-input rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function ResultCard({ label, value, subtext }: { label: string; value: string; subtext?: string }) {
  return (
    <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl p-5 text-center shadow-inner">
      <p className="text-sm font-semibold text-primary/80 uppercase tracking-wider">{label}</p>
      <p className="font-display text-3xl font-bold text-foreground mt-2">{value}</p>
      {subtext && <p className="text-xs text-muted-foreground mt-2 font-medium">{subtext}</p>}
    </div>
  );
}

function PremiumCalc() {
  const [age, setAge] = useState(30);
  const [sum, setSum] = useState(1000000);
  const [term, setTerm] = useState(20);
  const [gender, setGender] = useState("Male");
  const [mode, setMode] = useState("Yearly");

  const baseRate = 0.045; // 4.5% base
  let ageFactor = 1 + ((age - 18) * 0.02);
  if (gender === "Female") ageFactor *= 0.95; // Female discount
  
  const totalPremium = sum * baseRate * ageFactor * (20 / term);
  
  let modeDivisor = 1;
  let modeFactor = 1;
  if (mode === "Half-Yearly") { modeDivisor = 2; modeFactor = 1.02; }
  if (mode === "Quarterly") { modeDivisor = 4; modeFactor = 1.04; }
  if (mode === "Monthly") { modeDivisor = 12; modeFactor = 1.06; }

  const finalPremium = Math.round((totalPremium / modeDivisor) * modeFactor);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <SelectField label="Gender" value={gender} onChange={setGender} options={["Male", "Female"]} />
        <SelectField label="Payment Mode" value={mode} onChange={setMode} options={["Yearly", "Half-Yearly", "Quarterly", "Monthly"]} />
      </div>
      <Field label="Your Age" value={age} onChange={setAge} min={18} max={65} suffix="years" />
      <Field label="Sum Assured" value={sum} onChange={setSum} min={100000} max={20000000} step={100000} format />
      <Field label="Policy Term" value={term} onChange={setTerm} min={10} max={40} suffix="years" />
      
      <div className="mt-8">
        <ResultCard label={`Estimated ${mode} Premium`} value={formatINR(finalPremium)} subtext={`Total term: ${term} years`} />
      </div>
    </div>
  );
}

function HLVCalc() {
  const [income, setIncome] = useState(600000);
  const [age, setAge] = useState(30);
  const [expenses, setExpenses] = useState(200000);
  const [liabilities, setLiabilities] = useState(500000);
  const [existing, setExisting] = useState(1000000);
  
  const retireAge = 60;
  const years = Math.max(1, retireAge - age);
  const personalExpenses = income * 0.2; // Self expenses
  const familyIncome = income - personalExpenses - expenses; 
  // Simplified HLV = Family Income * Years + Liabilities - Existing Insurance
  const hlv = Math.max(0, Math.round((familyIncome * years) + liabilities - existing));

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Annual Income" value={income} onChange={setIncome} min={100000} max={10000000} step={50000} format />
        <Field label="Current Age" value={age} onChange={setAge} min={18} max={59} suffix="years" />
        <Field label="Personal/Tax Expenses" value={expenses} onChange={setExpenses} min={0} max={income} step={20000} format />
        <Field label="Outstanding Liabilities (Loans)" value={liabilities} onChange={setLiabilities} min={0} max={20000000} step={100000} format />
        <Field label="Existing Life Cover" value={existing} onChange={setExisting} min={0} max={20000000} step={100000} format />
      </div>
      
      <div className="mt-8">
        <ResultCard label="Your Human Life Value" value={formatINR(hlv)} subtext="The ideal life insurance cover you should have today." />
      </div>
    </div>
  );
}

function ChildCalc() {
  const [childAge, setChildAge] = useState(3);
  const [higherEdAge, setHigherEdAge] = useState(18);
  const [cost, setCost] = useState(2000000);
  const [inflation, setInflation] = useState(8);
  const [returnRate, setReturnRate] = useState(12);

  const yearsToGoal = Math.max(1, higherEdAge - childAge);
  const futureCost = Math.round(cost * Math.pow(1 + inflation / 100, yearsToGoal));
  
  const monthlyRate = returnRate / 100 / 12;
  const months = yearsToGoal * 12;
  const monthlySIP = Math.round(futureCost * monthlyRate / (Math.pow(1 + monthlyRate, months) - 1));
  const lumpSum = Math.round(futureCost / Math.pow(1 + returnRate / 100, yearsToGoal));

  const chartData = [
    { name: "Current Cost", amount: cost },
    { name: "Future Cost", amount: futureCost }
  ];

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Child's Current Age" value={childAge} onChange={setChildAge} min={0} max={17} suffix="yrs" />
        <Field label="Higher Education Age" value={higherEdAge} onChange={setHigherEdAge} min={16} max={25} suffix="yrs" />
        <Field label="Current Education Cost" value={cost} onChange={setCost} min={100000} max={10000000} step={100000} format />
        <Field label="Expected Inflation" value={inflation} onChange={setInflation} min={4} max={15} suffix="%" />
      </div>
      
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <ResultCard label="Target Corpus Needed" value={formatINR(futureCost)} />
        <ResultCard label="Monthly SIP Required" value={formatINR(monthlySIP)} />
      </div>

      <div className="h-64 mt-8 bg-white p-4 rounded-xl border border-border/50">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="name" tick={{fontSize: 12}} />
            <YAxis tickFormatter={(val) => `₹${val/100000}L`} tick={{fontSize: 12}} />
            <RechartsTooltip formatter={(value: number) => formatINR(value)} />
            <Bar dataKey="amount" fill="#d4af37" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function RetirementCalc() {
  const [age, setAge] = useState(30);
  const [retireAge, setRetireAge] = useState(60);
  const [lifeExpectancy, setLifeExpectancy] = useState(85);
  const [monthlyExpense, setMonthlyExpense] = useState(50000);
  const [inflation, setInflation] = useState(6);
  const [returnRate, setReturnRate] = useState(10);
  const [existingSavings, setExistingSavings] = useState(500000);

  const yearsToRetire = Math.max(1, retireAge - age);
  const retirementYears = Math.max(1, lifeExpectancy - retireAge);
  
  // Future monthly expense at retirement
  const futureMonthlyExpense = monthlyExpense * Math.pow(1 + inflation / 100, yearsToRetire);
  
  // Real return rate post retirement (adjusted for inflation)
  const postRetirementReturn = 7; // Assuming 7% return post retirement
  const realReturn = (1 + postRetirementReturn / 100) / (1 + inflation / 100) - 1;
  
  // Corpus needed at retirement
  let corpusNeeded = 0;
  if (realReturn === 0) {
    corpusNeeded = futureMonthlyExpense * 12 * retirementYears;
  } else {
    corpusNeeded = (futureMonthlyExpense * 12) * ((1 - Math.pow(1 + realReturn, -retirementYears)) / realReturn);
  }

  // Future value of existing savings
  const futureSavings = existingSavings * Math.pow(1 + returnRate / 100, yearsToRetire);
  
  // Shortfall
  const shortfall = Math.max(0, corpusNeeded - futureSavings);
  
  // Monthly SIP for shortfall
  const monthlyRate = returnRate / 100 / 12;
  const months = yearsToRetire * 12;
  const monthlySIP = shortfall > 0 ? shortfall * monthlyRate / (Math.pow(1 + monthlyRate, months) - 1) : 0;

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Current Age" value={age} onChange={setAge} min={20} max={55} suffix="yrs" />
        <Field label="Retirement Age" value={retireAge} onChange={setRetireAge} min={age + 1} max={70} suffix="yrs" />
        <Field label="Monthly Expense Today" value={monthlyExpense} onChange={setMonthlyExpense} min={10000} max={500000} step={5000} format />
        <Field label="Existing Savings" value={existingSavings} onChange={setExistingSavings} min={0} max={10000000} step={50000} format />
      </div>
      
      <div className="grid md:grid-cols-3 gap-4 mt-8">
        <ResultCard label="Retirement Corpus" value={formatINR(Math.round(corpusNeeded))} />
        <ResultCard label="Future Monthly Exp." value={formatINR(Math.round(futureMonthlyExpense))} />
        <ResultCard label="Monthly SIP Required" value={formatINR(Math.round(monthlySIP))} />
      </div>
    </div>
  );
}

export default function CalculatorsPage() {
  const [active, setActive] = useState<CalcType>("premium");

  return (
    <>
      <SEO 
        title="Insurance & Financial Calculators | Premium, HLV, Child, Retirement"
        description="Calculate your LIC Premium, Human Life Value (HLV), Child Education Corpus, and Retirement Planning needs with our advanced financial calculators."
        url="https://yourwebsite.com/calculators"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Financial Calculators",
          "description": "Calculate your LIC Premium, Human Life Value (HLV), Child Education Corpus, and Retirement Planning needs."
        }}
      />
      <Breadcrumbs />
      <div className="bg-gray-50/50 min-h-screen pb-20">
      <section className="navy-gradient text-primary-foreground pt-20 pb-24 px-4 rounded-b-[3rem] shadow-xl">
        <div className="container-narrow text-center max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Financial <span className="text-gold">Calculators</span>
          </h1>
          <p className="mt-6 text-lg opacity-90 leading-relaxed font-light">
            Plan your future with precision. Use our enterprise-grade calculators to estimate your insurance and investment needs.
          </p>
        </div>
      </section>

      <section className="container-narrow -mt-10 relative z-10 px-4">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center bg-white p-2 rounded-2xl shadow-lg border border-border/40 max-w-4xl mx-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`flex flex-1 items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                active === t.key 
                ? "bg-primary text-primary-foreground shadow-md scale-100 md:scale-105" 
                : "bg-transparent text-muted-foreground hover:bg-gray-100"
              }`}
            >
              <t.icon className="w-4 h-4" /> 
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-border/50 max-w-4xl mx-auto"
        >
          <div className="mb-8 border-b border-border/40 pb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              {(() => {
                const ActiveIcon = tabs.find(t => t.key === active)?.icon;
                return ActiveIcon ? <ActiveIcon className="w-6 h-6 text-primary" /> : null;
              })()}
              {tabs.find(t => t.key === active)?.label}
            </h2>
            <p className="text-muted-foreground mt-2 text-sm">Adjust the sliders below to calculate your customized financial requirement.</p>
          </div>

          {active === "premium" && <PremiumCalc />}
          {active === "hlv" && <HLVCalc />}
          {active === "child" && <ChildCalc />}
          {active === "retirement" && <RetirementCalc />}

          <div className="mt-10 p-4 bg-yellow-50 rounded-xl border border-yellow-100 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-yellow-600 font-bold text-sm">!</span>
            </div>
            <p className="text-xs text-yellow-800 leading-relaxed">
              <strong>Disclaimer:</strong> The results provided by these calculators are approximate and intended for educational and planning purposes only. They do not constitute financial advice. Actual premiums, returns, and requirements may vary based on market conditions and specific policy terms. Please consult with SRIKANTA KUMAR SAHU for a personalized financial plan.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
    </>
  );
}
