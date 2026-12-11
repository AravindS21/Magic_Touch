import { Link } from 'react-router-dom';
import { Home, Crown, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/business';
import studioBannerImg from '../assets/brand/studio-banner.jpeg';
import promoCardImg from '../assets/brand/promo-card.jpeg';
import bridalHeroImg from '../assets/photos/bridal-hero-studio.jpg';
import './pages.css';

export default function About() {
  const whatsappHref = createWhatsAppUrl(
    'Hello Gayathri K, I would like to know more about Magic Touch Beauty Parlour services and book a consultation.'
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="breadcrumb">Home / About Us</p>
          <h1 className="page-banner__title">About Magic Touch Beauty Parlour</h1>
          <p className="page-banner__lead">
            Founded by {BUSINESS_INFO.owner} in Dindigul, {BUSINESS_INFO.name} is dedicated to
            refining natural grace with calm hospitality, hygienic care, and timeless bridal artistry.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container about-split">
          <div className="about-copy">
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="section-title">“{BUSINESS_INFO.tagline}”</h2>
              <div className="gold-rule" />
            </div>

            <p>
              At <strong>{BUSINESS_INFO.name}</strong>, we believe beauty care should never feel
              rushed or one-size-fits-all. Located in Postal Colony, NS Nagar, Dindigul, our
              air-conditioned studio provides a peaceful space where brides, families, and everyday
              clients receive attentive one-on-one care.
            </p>
            <p>
              From traditional South Indian Muhurtham transformations, saree pre-pleating, and fresh
              jasmine flower making to modern Hydrafacials, hair spas, and precision nail art,{' '}
              <strong>{BUSINESS_INFO.owner}</strong> brings careful craftsmanship to every
              detail—whether inside our studio or through our convenient{' '}
              <strong>Home Service</strong> across Dindigul.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Connect with {BUSINESS_INFO.owner}
              </a>
              <Link to="/services" className="btn btn--outline-burgundy">
                Browse All Services
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="about-card-frame">
            <img
              src={bridalHeroImg}
              alt="Traditional South Indian bride styled in burgundy silk saree at Magic Touch Beauty Parlour"
            />
          </div>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">What Defines Us</span>
            <h2 className="section-title">Three Pillars of Our Studio</h2>
            <div className="gold-rule" />
          </div>

          <div className="about-pillars">
            <article className="about-pillar">
              <Crown size={24} color="#641334" style={{ marginBottom: '0.85rem' }} aria-hidden="true" />
              <h3>South Indian Bridal Mastery</h3>
              <p>
                Skin-harmonised HD and traditional makeup paired with secure temple jewellery setting,
                floral jada styling, and crisp Kanjeevaram saree draping.
              </p>
            </article>
            <article className="about-pillar">
              <Sparkles size={24} color="#641334" style={{ marginBottom: '0.85rem' }} aria-hidden="true" />
              <h3>Complete Skin &amp; Hair Care</h3>
              <p>
                Personalised facials, Hydrafacial glow sessions, D-Tan therapies, nourishing hair
                spas, precision cuts, manicures, pedicures, and mehendi under one roof.
              </p>
            </article>
            <article className="about-pillar">
              <Home size={24} color="#641334" style={{ marginBottom: '0.85rem' }} aria-hidden="true" />
              <h3>Studio &amp; Home Convenience</h3>
              <p>
                Visit our NS Nagar parlour in Dindigul or request Home Service so brides and family
                members can get ready comfortably at their own residence or venue.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Official Brand Identity</span>
            <h2 className="section-title">Studio Signage &amp; Brand Cards</h2>
            <div className="gold-rule" />
          </div>

          <div className="about-split">
            <div className="about-card-frame">
              <img
                src={studioBannerImg}
                alt="Magic Touch A/C Beauty Parlour official Dindigul studio banner"
                loading="lazy"
              />
            </div>
            <div className="about-card-frame">
              <img
                src={promoCardImg}
                alt="Magic Touch visiting card featuring Gayathri K contact details and Home Service badge"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
