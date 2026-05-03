import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919776770674?text=Hi%2C%20I%20am%20interested%20in%20LIC%20insurance%20plans."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 btn-whatsapp flex items-center gap-2 rounded-full px-5 py-3 shadow-2xl animate-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  );
}
