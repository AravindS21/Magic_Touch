import { Link } from 'react-router-dom';
import { MapPin, Home, MessageCircle, ArrowRight, Calendar } from 'lucide-react';
import bridalHeroImg from '../assets/photos/bridal-hero-studio.jpg';
import bridalGreenPinkImg from '../assets/photos/bridal-green-pink.jpg';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/business';
import './Hero.css';

export default function Hero({ onBookClick }) {
  const whatsappUrl = createWhatsAppUrl(
    'Hello Gayathri K, I would like to enquire about bridal or beauty services at Magic Touch Beauty Parlour, Dindigul.'
  );

  return (
    <section className="hero" aria-label="Magic Touch Beauty Parlour Introduction">
      <div className="hero__burgundy-band" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="animate-fade-up">
          <div className="hero__meta-row">
            <span className="hero__pill hero__pill--burgundy">
              <Home size={13} aria-hidden="true" />
              {BUSINESS_INFO.homeServiceNote}
            </span>
            <span className="hero__pill hero__pill--outline">
              <MapPin size={13} aria-hidden="true" />
              {BUSINESS_INFO.city}
            </span>
          </div>

          <h1 className="hero__title">
            Where Beauty
            <span className="hero__title-accent">Meets Elegance</span>
          </h1>

          <p className="hero__lead">
            Discover the art of beauty with Magic Touch. From bridal transformations to everyday
            beauty care, we make every moment special.
          </p>

          <p className="hero__tagline">“{BUSINESS_INFO.tagline}”</p>

          <div className="hero__actions">
            <Link to="/services" className="btn btn--burgundy">
              Explore Our Services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <button type="button" onClick={onBookClick} className="btn btn--gold">
              <Calendar size={16} aria-hidden="true" />
              Book an Appointment
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__whatsapp-link"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          <div className="hero__stats">
            <div>
              <span className="hero__stat-label">19+ Services</span>
              <span className="hero__stat-sub">Bridal, Skin, Hair &amp; Nails</span>
            </div>
            <div>
              <span className="hero__stat-label">Studio &amp; Home</span>
              <span className="hero__stat-sub">Comfort across Dindigul</span>
            </div>
            <div>
              <span className="hero__stat-label">{BUSINESS_INFO.owner}</span>
              <span className="hero__stat-sub">Bridal &amp; Beauty Artist</span>
            </div>
          </div>
        </div>

        <div className="hero__visual animate-fade-up">
          <div className="hero__frame">
            <img
              src={bridalHeroImg}
              alt="South Indian bride styled in burgundy and champagne gold silk saree with jasmine flowers"
              className="hero__photo"
            />
            <div className="hero__caption-card">
              <div>
                <p className="hero__caption-title">Royal Bridal &amp; Beauty Artistry</p>
                <p className="hero__caption-sub">
                  Muhurtham · HD Makeup · Saree Draping · NS Nagar, Dindigul
                </p>
              </div>
              <img
                src={bridalGreenPinkImg}
                alt="Traditional South Indian bridal look preview"
                className="hero__caption-badge"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
