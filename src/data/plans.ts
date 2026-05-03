export interface InsurancePlan {
  id: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  whoShouldBuy: string;
  benefits: string[];
  minAge: number;
  maxAge: number;
  premiumRange: string;
}

export const planCategories = [
  "Term Insurance",
  "Life Insurance",
  "Child Plans",
  "Pension / Retirement",
  "Money Back Plans",
  "ULIP Plans",
  "Riders",
];

export const plans: InsurancePlan[] = [
  {
    id: "1",
    category: "Term Insurance",
    name: "LIC Tech Term",
    tagline: "Pure protection at affordable cost",
    description: "A non-participating, online term assurance plan which provides financial protection to the family in case of unfortunate death of the life assured.",
    whoShouldBuy: "Anyone who wants affordable, high-value life cover for their family's financial security.",
    benefits: ["High sum assured at low premium", "Death benefit as lump sum or monthly income", "Tax benefits under Section 80C", "Available online – easy process"],
    minAge: 18,
    maxAge: 65,
    premiumRange: "₹500 – ₹2,000/month",
  },
  {
    id: "2",
    category: "Life Insurance",
    name: "LIC Jeevan Anand",
    tagline: "Life cover + savings combined",
    description: "An endowment plan that provides financial protection during the policy term and a lump sum at maturity, with continued life cover after maturity.",
    whoShouldBuy: "Individuals seeking both savings and life protection with guaranteed returns.",
    benefits: ["Maturity benefit + bonus", "Life cover continues after maturity", "Loan facility available", "Tax benefits under 80C & 10(10D)"],
    minAge: 18,
    maxAge: 50,
    premiumRange: "₹2,000 – ₹10,000/month",
  },
  {
    id: "3",
    category: "Child Plans",
    name: "LIC Jeevan Tarun",
    tagline: "Secure your child's future",
    description: "A participating, non-linked, limited premium paying plan designed to meet the educational and other needs of growing children.",
    whoShouldBuy: "Parents wanting to build a fund for their child's higher education and career.",
    benefits: ["Survival benefits at key milestones", "Waiver of premium on death", "Bonus additions", "Flexible premium payment term"],
    minAge: 0,
    maxAge: 12,
    premiumRange: "₹3,000 – ₹15,000/month",
  },
  {
    id: "4",
    category: "Pension / Retirement",
    name: "LIC Jeevan Shanti",
    tagline: "Guaranteed pension for life",
    description: "A non-participating, individual immediate/deferred annuity plan providing a guaranteed income throughout life after retirement.",
    whoShouldBuy: "Individuals planning for a worry-free retirement with guaranteed pension.",
    benefits: ["Guaranteed lifelong pension", "Multiple annuity options", "Return of purchase price option", "Joint life option available"],
    minAge: 30,
    maxAge: 79,
    premiumRange: "₹1,50,000 lump sum onwards",
  },
  {
    id: "5",
    category: "Money Back Plans",
    name: "LIC New Money Back 25",
    tagline: "Regular income + life cover",
    description: "A participating non-linked plan which provides periodic survival benefits during the policy term and a lump sum at maturity.",
    whoShouldBuy: "People who want periodic returns along with life cover throughout the policy term.",
    benefits: ["Money back at regular intervals", "Maturity bonus", "Death benefit", "Loan facility"],
    minAge: 13,
    maxAge: 45,
    premiumRange: "₹3,000 – ₹12,000/month",
  },
  {
    id: "6",
    category: "ULIP Plans",
    name: "LIC SIIP",
    tagline: "Insurance + market-linked returns",
    description: "A unit linked, non-participating, individual life insurance plan which offers life cover along with market-linked returns.",
    whoShouldBuy: "Investors who want insurance with potential for higher market-linked returns.",
    benefits: ["Market-linked growth potential", "Life cover included", "Systematic investment", "Multiple fund options"],
    minAge: 18,
    maxAge: 55,
    premiumRange: "₹4,000 – ₹20,000/month",
  },
];
