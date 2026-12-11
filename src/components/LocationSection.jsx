import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/business';
import './LocationSection.css';

export default function LocationSection() {
  const whatsappHref = createWhatsAppUrl(
    'Hello Gayathri K, could you please share directions and studio timings for Magic Touch Beauty Parlour in NS Nagar, Dindigul?'
  );

  return (
    <div className="location-grid">
      <div className="location-card">
        <div>
          <div className="location-card__brand">
            <h3 className="location-card__name">{BUSINESS_INFO.name}</h3>
            <p className="location-card__owner">
              Bridal &amp; Beauty Studio &middot; Owner: {BUSINESS_INFO.owner}
            </p>
          </div>

          <div className="location-list" style={{ marginTop: '1.35rem' }}>
            <div className="location-item">
              <span className="location-item__icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div>
                <span className="location-item__label">Studio Address</span>
                <address className="location-item__value" style={{ fontStyle: 'normal' }}>
                  {BUSINESS_INFO.addressLines.map((line) => (
                    <span key={line} style={{ display: 'block' }}>
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>

            <div className="location-item">
              <span className="location-item__icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <div>
                <span className="location-item__label">Phone &amp; WhatsApp</span>
                <a href={BUSINESS_INFO.phoneHref} className="location-item__value">
                  {BUSINESS_INFO.phoneFull}
                </a>
              </div>
            </div>

            <div className="location-item">
              <span className="location-item__icon" aria-hidden="true">
                <Clock size={18} />
              </span>
              <div>
                <span className="location-item__label">Business Hours (Placeholder)</span>
                <p className="location-item__value">{BUSINESS_INFO.hoursPlaceholder}</p>
              </div>
            </div>

            <div className="location-item">
              <span className="location-item__icon" aria-hidden="true">
                <InstagramIcon size={18} />
              </span>
              <div>
                <span className="location-item__label">Instagram Portfolio</span>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-item__value"
                  style={{ textDecoration: 'underline' }}
                >
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="location-actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Chat on WhatsApp
          </a>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-burgundy"
          >
            <InstagramIcon size={16} />
            Follow on Instagram
          </a>
        </div>
      </div>

      <div className="map-placeholder" aria-label="Dindigul studio map location placeholder">
        <span className="map-placeholder__pin" aria-hidden="true">
          <Navigation size={24} />
        </span>
        <span className="map-placeholder__tag">Google Maps Embed Placeholder</span>
        <h3 className="map-placeholder__title">NS Nagar, Dindigul – 624001</h3>
        <p className="map-placeholder__address">{BUSINESS_INFO.addressFull}</p>
        <p className="map-placeholder__note">
          Interactive map iframe placeholder — replace with the verified Google Business Profile embed
          URL when available, or open directions directly below.
        </p>
        <a
          href={BUSINESS_INFO.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--gold"
        >
          <ExternalLink size={16} aria-hidden="true" />
          View Dindigul Location on Google Maps
        </a>
      </div>
    </div>
  );
}
