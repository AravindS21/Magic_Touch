import { Eye, MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../data/business';
import './ServiceCard.css';

export default function ServiceCard({ service, onViewDetails }) {
  const enquiryHref = createWhatsAppUrl(
    `Hello Gayathri K, I would like to enquire about "${service.title}" (${service.category}) at Magic Touch Beauty Parlour, Dindigul. Please share pricing and available slots.`
  );

  return (
    <article className="service-card">
      <div className="service-card__media">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="service-card__image"
          loading="lazy"
        />
        <span className="service-card__category">{service.category}</span>
      </div>

      <div className="service-card__body">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.shortDescription}</p>

        <div className="service-card__price-row">
          <span className="service-card__price-label">{service.pricingLabel}</span>
          <span className="service-card__home-tag">Studio &amp; Home Service</span>
        </div>

        <div className="service-card__actions">
          <button
            type="button"
            className="btn btn--outline-burgundy btn--sm"
            onClick={() => onViewDetails(service)}
          >
            <Eye size={14} aria-hidden="true" />
            View Details
          </button>

          <a
            href={enquiryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold btn--sm"
            aria-label={`Enquire on WhatsApp about ${service.title}`}
          >
            <MessageCircle size={14} aria-hidden="true" />
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
