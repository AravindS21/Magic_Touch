import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../data/business';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const href = createWhatsAppUrl(
    'Hello Gayathri K, I would like to enquire about services and appointments at Magic Touch Beauty Parlour.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with Magic Touch Beauty Parlour on WhatsApp (+91 90037 97488)"
    >
      <MessageCircle size={20} className="wa-float__icon" aria-hidden="true" />
      <span className="wa-float__label">WhatsApp Us</span>
    </a>
  );
}
