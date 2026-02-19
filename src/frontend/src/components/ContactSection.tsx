import { SiWhatsapp } from 'react-icons/si';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <h3 className="text-lg font-bold text-foreground mb-4">Get in Touch</h3>
        <p className="text-muted-foreground mb-6">
          Have questions about our loan services? We're here to help you achieve your financial goals.
        </p>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-foreground">
            <Phone className="w-5 h-5 text-amber-600" />
            <span className="font-medium">9284988698</span>
          </div>
          <div className="flex items-center space-x-3 text-foreground">
            <Mail className="w-5 h-5 text-amber-600" />
            <span>info@asjamdade.com</span>
          </div>
          <div className="flex items-center space-x-3 text-foreground">
            <MapPin className="w-5 h-5 text-amber-600" />
            <span>Maharashtra, India</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-emerald-950/30 dark:to-amber-950/30 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
        <h3 className="text-lg font-bold text-foreground mb-3">Quick Contact via WhatsApp</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Chat with us instantly for immediate assistance with your loan application.
        </p>
        <a
          href="https://wa.me/919284988698"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-3 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          <SiWhatsapp className="w-6 h-6" />
          <span>Chat on WhatsApp</span>
        </a>
        <p className="text-xs text-muted-foreground mt-3">Available: Mon-Sat, 9 AM - 6 PM</p>
      </div>
    </div>
  );
}
