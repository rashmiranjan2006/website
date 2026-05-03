export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  plan: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    location: "Mumbai",
    rating: 5,
    text: "Excellent service! He helped me choose the perfect plan for my family. Very patient and explained everything in simple language. Highly recommended!",
    plan: "LIC Jeevan Anand",
  },
  {
    id: "2",
    name: "Priya Sharma",
    location: "Pune",
    rating: 5,
    text: "I was confused about child plans. He not only explained but also helped me plan my daughter's education fund. The best LIC agent I've ever met!",
    plan: "LIC Jeevan Tarun",
  },
  {
    id: "3",
    name: "Suresh Patel",
    location: "Ahmedabad",
    rating: 4,
    text: "Very professional and knowledgeable. Helped me with my retirement planning. The claim process was also smooth when needed. Thank you!",
    plan: "LIC Jeevan Shanti",
  },
  {
    id: "4",
    name: "Anita Desai",
    location: "Delhi",
    rating: 5,
    text: "Been a client for 10 years now. All my family's policies are through him. Trustworthy, responsive, and always available when needed.",
    plan: "LIC Tech Term",
  },
  {
    id: "5",
    name: "Mohammed Ali",
    location: "Bangalore",
    rating: 5,
    text: "Prompt service and genuine advice. He suggested the right plan based on my income and needs, not just for commission. Rare to find such agents!",
    plan: "LIC New Money Back 25",
  },
];
