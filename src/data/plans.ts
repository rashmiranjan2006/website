export interface InsurancePlan {
  id: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  eligibility: string;
  minAge: string;
  maxAge: string;
  policyTerm: string;
  premiumPayingTerm: string;
  deathBenefit: string;
  maturityBenefit: string;
  taxBenefit: string;
  loanFacility: string;
  riders: string[];
  idealFor: string;
  highlights: string[];
}

export const planCategories = [
  "Whole Life Plans",
  "Endowment Plans",
  "Child/Family Protection",
  "Guaranteed Returns"
];

export const plans: InsurancePlan[] = [
  {
    id: "1",
    category: "Whole Life Plans",
    name: "LIC Jeevan Utsav",
    tagline: "Lifelong Guaranteed Returns of 10%",
    description: "A non-linked, non-participating, individual, savings, whole life insurance plan providing a guaranteed lifetime income of 10% of the sum assured.",
    eligibility: "Individuals seeking lifelong guaranteed income.",
    minAge: "90 Days",
    maxAge: "65 Years",
    policyTerm: "Whole Life (100 Years)",
    premiumPayingTerm: "5 to 16 Years",
    deathBenefit: "Sum Assured on Death + Accrued Guaranteed Additions.",
    maturityBenefit: "10% of Basic Sum Assured paid annually for life after the premium paying term.",
    taxBenefit: "Tax deduction under Section 80C and tax-free returns under Section 10(10D).",
    loanFacility: "Available after paying premiums for 2 full years.",
    riders: ["Accidental Death & Disability", "Term Assurance Rider", "Critical Illness"],
    idealFor: "Retirement planning and securing a secondary lifelong income stream.",
    highlights: ["10% Guaranteed Lifetime Income", "Limited Premium Payment", "High Sum Assured Rebates"]
  },
  {
    id: "2",
    category: "Whole Life Plans",
    name: "LIC Jeevan Umang",
    tagline: "100 Years Cover with 8% Survival Benefit",
    description: "An endowment-cum-whole life plan providing an annual survival benefit of 8% of the basic sum assured from the end of the premium paying term till age 99.",
    eligibility: "Anyone looking for a combination of income and family protection.",
    minAge: "90 Days",
    maxAge: "55 Years",
    policyTerm: "100 - Age at entry",
    premiumPayingTerm: "15, 20, 25, or 30 Years",
    deathBenefit: "Sum Assured on Death + Vested Simple Reversionary Bonuses.",
    maturityBenefit: "Basic Sum Assured + Vested Simple Reversionary Bonuses + Final Additional Bonus (paid at age 100).",
    taxBenefit: "Under Section 80C & Section 10(10D).",
    loanFacility: "Available after 2 years of full premium payment.",
    riders: ["Accident Benefit", "Term Assurance", "Critical Illness"],
    idealFor: "Legacy planning and ensuring regular post-retirement income.",
    highlights: ["8% Annual Survival Benefit", "Life Cover up to 100 Years", "Bonus Additions"]
  },
  {
    id: "3",
    category: "Endowment Plans",
    name: "LIC Jeevan Labh",
    tagline: "High Returns, Limited Premium Payment",
    description: "A limited premium paying, non-linked, with-profits endowment plan offering excellent returns and financial support for the family.",
    eligibility: "Individuals seeking a lump sum amount for future financial goals like marriage or education.",
    minAge: "8 Years",
    maxAge: "59 Years",
    policyTerm: "16, 21, or 25 Years",
    premiumPayingTerm: "10, 15, or 16 Years",
    deathBenefit: "Sum Assured on Death + Vested Simple Reversionary Bonuses.",
    maturityBenefit: "Basic Sum Assured + Vested Bonuses + Final Additional Bonus.",
    taxBenefit: "Exempt under Section 10(10D) and deductions under 80C.",
    loanFacility: "Available after 2 years of premium payment.",
    riders: ["Accidental Death Benefit", "Term Assurance", "Premium Waiver Benefit"],
    idealFor: "Mid-to-long term wealth accumulation and goal planning.",
    highlights: ["Pay Premium for Lesser Years", "High Bonus Rates", "Excellent Liquidity via Loan"]
  },
  {
    id: "4",
    category: "Whole Life Plans",
    name: "LIC Jeevan Anand",
    tagline: "Zindagi Ke Saath Bhi, Zindagi Ke Baad Bhi",
    description: "One of the most popular plans, offering a mix of endowment and whole life policies. Provides a maturity amount and continues life cover till death.",
    eligibility: "Anyone wanting a solid maturity sum alongside permanent life insurance.",
    minAge: "18 Years",
    maxAge: "50 Years",
    policyTerm: "15 to 35 Years",
    premiumPayingTerm: "Equal to Policy Term",
    deathBenefit: "Before Maturity: 125% of Sum Assured + Bonuses. After Maturity: Basic Sum Assured.",
    maturityBenefit: "Basic Sum Assured + Vested Bonuses + Final Additional Bonus.",
    taxBenefit: "Eligible for 80C and 10(10D) benefits.",
    loanFacility: "Available after 2 years.",
    riders: ["Accidental Death Benefit", "Critical Illness Rider"],
    idealFor: "Comprehensive financial security and permanent life cover.",
    highlights: ["Twin Benefit of Endowment & Whole Life", "Moderate Premiums", "Lifelong Risk Cover"]
  },
  {
    id: "5",
    category: "Child/Family Protection",
    name: "LIC Jeevan Lakshya",
    tagline: "Ensure Your Family's Goals Are Met",
    description: "A unique participating endowment plan that provides Annual Income Benefit to the family if the policyholder passes away, plus a lump sum on maturity.",
    eligibility: "Parents wanting to secure their children's education or marriage funds.",
    minAge: "18 Years",
    maxAge: "50 Years",
    policyTerm: "13 to 25 Years",
    premiumPayingTerm: "Policy Term minus 3 Years",
    deathBenefit: "10% of Basic Sum Assured paid annually till maturity + 110% of Basic Sum Assured + Bonuses paid on maturity date.",
    maturityBenefit: "Basic Sum Assured + Vested Bonuses + Final Additional Bonus.",
    taxBenefit: "Tax free maturity and death claims under Sec 10(10D).",
    loanFacility: "Available after 2 years.",
    riders: ["Term Assurance", "Accidental Death Benefit"],
    idealFor: "Kanyadaan, Child Education, and absolute family protection.",
    highlights: ["Income Benefit to Family on Demise", "Premium Waiver in case of Death", "Guaranteed Goal Achievement"]
  },
  {
    id: "6",
    category: "Guaranteed Returns",
    name: "LIC Nava Jeevan Shree",
    tagline: "Premium Savings with Assured Security",
    description: "A specialized premium plan focused on offering assured returns, heavy life coverage, and significant bonuses for high net worth individuals.",
    eligibility: "HNIs and individuals looking for safe, high-value investments.",
    minAge: "18 Years",
    maxAge: "60 Years",
    policyTerm: "10 to 25 Years",
    premiumPayingTerm: "Limited Premium Paying Terms Available",
    deathBenefit: "Sum Assured on Death + Accrued Guaranteed Additions & Bonuses.",
    maturityBenefit: "Sum Assured on Maturity + Guaranteed Additions + Loyalty Additions.",
    taxBenefit: "Full benefits under Section 80C and 10(10D).",
    loanFacility: "Available after 2 years.",
    riders: ["Critical Illness", "Accidental Death & Disability"],
    idealFor: "Wealth preservation, heavy tax savings, and estate planning.",
    highlights: ["Guaranteed Additions", "Suitable for HNIs", "Excellent Collateral Value for Loans"]
  }
];
