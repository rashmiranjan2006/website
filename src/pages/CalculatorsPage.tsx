import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Heart, GraduationCap, Landmark, User } from "lucide-react";

type CalcType = "premium" | "hlv" | "child" | "retirement";

const tabs: { key: CalcType; label: string; icon: React.ElementType }[] = [
  { key: "premium", label: "Premium", icon: Calculator },
  { key: "hlv", label: "Human Life Value", icon: Heart },
  { key: "child", label: "Child Education", icon: GraduationCap },
  { key: "retirement", label: "Retirement", icon: Landmark },
];

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

function PremiumCalc() {
  const [age, setAge] = useState(30);
  const [sum, setSum] = useState(1000000);
  const [term, setTerm] = useState(20);
  const baseRate = 0.0012;
  const ageFactor = 1 + (age - 25) * 0.03;
  const monthly = Math.round(sum * baseRate * ageFactor * (term / 20));
  return (
    <div className="space-y-5">
      <Field label="Your Age" value={age} onChange={setAge} min={18} max={65} suffix="years" />
      <Field label="Sum Assured" value={sum} onChange={setSum} min={100000} max={50000000} step={100000} suffix="" format />
      <Field label="Policy Term" value={term} onChange={setTerm} min={5} max={40} suffix="years" />
      <Result label="Estimated Monthly Premium" value={formatINR(monthly)} />
    </div>
  );
}

function HLVCalc() {
  const [income, setIncome] = useState(600000);
  const [age, setAge] = useState(30);
  const [expenses, setExpenses] = useState(200000);
  const retireAge = 60;
  const years = retireAge - age;
  const hlv = Math.round((income - expenses) * years * 0.7);
  return (
    <div className="space-y-5">
      <Field label="Annual Income" value={income} onChange={setIncome} min={100000} max={50000000} step={50000} format />
      <Field label="Your Age" value={age} onChange={setAge} min={18} max={59} suffix="years" />
      <Field label="Annual Expenses" value={expenses} onChange={setExpenses} min={0} max={income} step={50000} format />
      <Result label="Your Human Life Value" value={formatINR(hlv)} />
      <p className="text-xs text-muted-foreground">Based on income replacement method until retirement at age 60.</p>
    </div>
  );
}

function ChildCalc() {
  const [childAge, setChildAge] = useState(5);
  const [cost, setCost] = useState(2000000);
  const [inflation, setInflation] = useState(7);
  const yearsToGoal = 18 - childAge;
  const futureCost = Math.round(cost * Math.pow(1 + inflation / 100, yearsToGoal));
  const monthlySIP = Math.round(futureCost / (yearsToGoal * 12 * 1.04));
  return (
    <div className="space-y-5">
      <Field label="Child's Current Age" value={childAge} onChange={setChildAge} min={0} max={17} suffix="years" />
      <Field label="Today's Education Cost" value={cost} onChange={setCost} min={100000} max={50000000} step={100000} format />
      <Field label="Expected Inflation %" value={inflation} onChange={setInflation} min={4} max={15} suffix="%" />
      <Result label="Future Education Cost" value={formatINR(futureCost)} />
      <Result label="Monthly Investment Needed" value={formatINR(monthlySIP)} />
    </div>
  );
}

function RetirementCalc() {
  const [age, setAge] = useState(30);
  const [monthly, setMonthly] = useState(50000);
  const [retireAge, setRetireAge] = useState(60);
  const years = retireAge - age;
  const inflatedMonthly = monthly * Math.pow(1.06, years);
  const corpus = Math.round(inflatedMonthly * 12 * 25);
  const monthlySIP = Math.round(corpus / (years * 12 * 1.5));
  return (
    <div className="space-y-5">
      <Field label="Current Age" value={age} onChange={setAge} min={18} max={55} suffix="years" />
      <Field label="Monthly Expenses Today" value={monthly} onChange={setMonthly} min={10000} max={500000} step={5000} format />
      <Field label="Retirement Age" value={retireAge} onChange={setRetireAge} min={age + 5} max={70} suffix="years" />
      <Result label="Retirement Corpus Needed" value={formatINR(corpus)} />
      <Result label="Monthly Investment Needed" value={formatINR(monthlySIP)} />
    </div>
  );
}

function Field({ label, value, onChange, min, max, step = 1, suffix, format }: {
  label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; suffix?: string; format?: boolean;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <span className="text-sm font-semibold text-primary">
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
        className="w-full h-2 rounded-full appearance-none bg-muted accent-primary cursor-pointer"
      />
    </div>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-sky rounded-lg p-4 text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-display text-2xl font-bold text-primary mt-1">{value}</p>
    </div>
  );
}

export default function CalculatorsPage() {
  const [active, setActive] = useState<CalcType>("premium");

  return (
    <>
      <section className="navy-gradient text-primary-foreground section-padding">
        <div className="container-narrow text-center">
          <h1 className="font-display text-3xl md:text-5xl font-bold">Insurance <span className="text-gold">Calculators</span></h1>
          <p className="mt-3 opacity-90 max-w-xl mx-auto">Quick, easy tools to help you understand your insurance needs.</p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-narrow max-w-2xl">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActive(t.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === t.key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <t.icon className="w-4 h-4" /> {t.label}
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 md:p-8"
          >
            {active === "premium" && <PremiumCalc />}
            {active === "hlv" && <HLVCalc />}
            {active === "child" && <ChildCalc />}
            {active === "retirement" && <RetirementCalc />}

            <p className="text-xs text-muted-foreground mt-6 text-center">
              * These are approximate values for planning purposes only. Actual premiums may vary. Contact me for an exact quote.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
