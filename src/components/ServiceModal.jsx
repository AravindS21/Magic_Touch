import { useEffect } from 'react';
import { X, Check, MessageCircle, Calendar } from 'lucide-react';
import { createWhatsAppUrl } from '../data/business';
import './ServiceModal.css';

export default function ServiceModal({ service, onClose, onBookService }) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  const whatsappUrl = createWhatsAppUrl(
    `Hello Gayathri K, I would like to enquire about "${service.title}" (${service.category}) at Magic Touch Beauty Parlour. Please share details and pricing.`
  );

  return (
    <div
      className="service-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div className="service-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="service-modal__close"
          onClick={onClose}
          aria-label="Close service details"
        >
          <X size={18} />
        </button>

        <div className="service-modal__media">
          <img src={service.image} alt={service.imageAlt} className="service-modal__image" />
        </div>

        <div className="service-modal__content">
          <span className="service-modal__cat">{service.category}</span>
          <h3 id="service-modal-title" className="service-modal__title">
            {service.title}
          </h3>
          <p className="service-modal__desc">{service.fullDescription}</p>

          <ul className="service-modal__list">
            {service.highlights.map((item) => (
              <li key={item} className="service-modal__item">
                <Check size={16} className="service-modal__check" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="service-modal__meta">
            <span>
              <strong>Pricing:</strong> {service.pricingLabel}
            </span>
            <span>
              <strong>Availability:</strong> Studio &amp; Home Service
            </span>
          </div>

          <div className="service-modal__actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--gold"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Enquire via WhatsApp
            </a>
            {onBookService && (
              <button
                type="button"
                className="btn btn--burgundy"
                onClick={() => {
                  onBookService(service.title);
                  onClose();
                }}
              >
                <Calendar size={16} aria-hidden="true" />
                Request Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
