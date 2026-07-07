export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rashmi Ranjan Sahu",
    rating: 5,
    text: "I received excellent guidance while choosing the right insurance and financial planning solutions. The entire process was transparent, professional, and highly satisfying.",
  },
  {
    id: "2",
    name: "Ranjita Sahu",
    rating: 5,
    text: "Very supportive and knowledgeable consultant. Every policy was explained clearly, and I feel much more financially secure today.",
  },
  {
    id: "3",
    name: "Aswini Kumar Sahu",
    rating: 5,
    text: "Professional service with genuine advice. Claim support and policy management have always been smooth and hassle-free.",
  },
  {
    id: "4",
    name: "Purna Brahma Sahu",
    rating: 5,
    text: "Excellent financial planning guidance with years of experience. I highly recommend the services for anyone looking to secure their family's future.",
  },
];
