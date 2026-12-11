import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Crown,
  HeartHandshake,
  Home as HomeIcon,
  Award,
  Smile,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Gift,
} from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import ServiceModal from '../components/ServiceModal';
import Gallery from '../components/Gallery';
import Testimonial from '../components/Testimonial';
import AppointmentForm from '../components/AppointmentForm';
import LocationSection from '../components/LocationSection';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/business';
import bridalGreenPinkImg from '../assets/photos/bridal-green-pink.jpg';
import bridalPinkCleanImg from '../assets/photos/bridal-pink-clean.jpg';
import bridalRedGreenImg from '../assets/photos/bridal-red-green.jpg';
import bridalBannerRightImg from '../assets/photos/bridal-banner-right.jpg';
import './Home.css';

const BRIDAL_OFFERINGS = [
  {
    title: 'Traditional South Indian Bridal Makeup',
    desc: 'Classic luminous finish tailored for Muhurtham rituals and gold temple ornaments.',
  },
  {
    title: 'HD Bridal Makeup',
    desc: 'Light-diffusing, camera-ready complexion artistry crafted for 4K wedding photography.',
  },
  {
    title: 'Engagement Makeup',
    desc: 'Soft romantic glow coordinated with pastel sarees, gowns, or designer lehengas.',
  },
  {
    title: 'Reception Makeup',
    desc: 'Polished evening glamour designed to shine effortlessly under reception spotlights.',
  },
  {
    title: 'Wedding Hairstyle',
    desc: 'Traditional braided jadas, low floral buns, and fresh jasmine veni styling.',
  },
  {
    title: 'Saree Draping',
    desc: 'Crisp Kanjeevaram pre-pleating and secure, comfortable Muhurtham saree draping.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sparkles,
    title: 'Professional Beauty Services',
    desc: 'Complete skin, hair, nail, and grooming treatments delivered with hygienic studio standards.',
  },
  {
    icon: Crown,
    title: 'Bridal Makeup Expertise',
    desc: 'Led by Gayathri K with deep specialisation in South Indian Muhurtham, Engagement, and Reception looks.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Beauty Care',
    desc: 'Every facial, hairstyle, and makeup look is customised to your skin tone, outfit, and occasion.',
  },
  {
    icon: HomeIcon,
    title: 'Home Service Available',
    desc: 'Enjoy stress-free bridal dressing and beauty care at your residence or wedding venue in Dindigul.',
  },
  {
    icon: Award,
    title: 'Attention to Detail',
    desc: 'From crisp saree box-pleating to fresh flower placement, no detail is ever overlooked.',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    desc: 'Warm hospitality, honest guidance, and calm preparation so you feel confident on your special day.',
  },
];

const SPECIAL_PACKAGES = [
  {
    tag: 'Signature Collection',
    title: 'Bridal Packages',
    desc: 'Curated wedding bundles combining bridal makeup, saree pre-pleating & draping, hairstyle, and flower making.',
    points: ['Muhurtham & Reception combos', 'Pre-bridal facial & mehendi options', 'Studio or venue service'],
  },
  {
    tag: 'Celebration Ready',
    title: 'Festival Beauty Packages',
    desc: 'Seasonal grooming and radiance rituals crafted for Diwali, Pongal, family poojas, and temple celebrations.',
    points: ['Glow facial & D-Tan care', 'Eyebrow shaping & hair spa', 'Festive saree draping'],
  },
  {
    tag: 'Event Glamour',
    title: 'Makeup Combos',
    desc: 'Coordinated makeup and hair styling packages for bridesmaids, mothers, sisters, and party guests.',
    points: ['Party & Sangeet makeup options', 'Hair styling & floral accents', 'Group booking enquiries'],
  },
  {
    tag: 'Radiant Skin',
    title: 'Skin Care Packages',
    desc: 'Structured pre-event skincare sessions pairing Hydrafacial, Facial, and D-Tan care for natural glow.',
    points: ['Tailored to your skin type', 'Gentle exfoliation & hydration', 'Pre-bridal timeline guidance'],
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeService, setActiveService] = useState(null);
  const [preselectedService, setPreselectedService] = useState('');

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return SERVICES;
    return SERVICES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const scrollToAppointment = (serviceTitle = '') => {
    if (serviceTitle) setPreselectedService(serviceTitle);
    const el = document.getElementById('appointment');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const bridalWhatsAppUrl = createWhatsAppUrl(
    'Hello Gayathri K, I would like to enquire about Bridal Packages at Magic Touch Beauty Parlour, Dindigul.'
  );

  const offersWhatsAppUrl = createWhatsAppUrl(
    'Hello Gayathri K, please share the latest package offers and pricing details at Magic Touch Beauty Parlour.'
  );

  return (
    <>
      {/* Section 1: Hero */}
      <Hero onBookClick={() => scrollToAppointment()} />

      {/* Section 2: Welcome to Magic Touch */}
      <section id="welcome" className="section section--beige">
        <div className="container welcome-grid">
          <div className="welcome-visual">
            <div className="welcome-frame">
              <img
                src={bridalGreenPinkImg}
                alt="South Indian bride in pink and green Kanjeevaram silk saree styled by Magic Touch Beauty Parlour"
                className="welcome-frame__img"
                loading="lazy"
              />
              <div className="welcome-badge">
                <div>
                  <p className="welcome-badge__title">Styled by {BUSINESS_INFO.owner}</p>
                  <p className="welcome-badge__sub">NS Nagar, Dindigul &middot; Home Service Available</p>
                </div>
                <Crown size={22} color="#641334" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="welcome-copy">
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <span className="eyebrow">Welcome to Magic Touch</span>
              <h2 className="section-title">Your Beauty, Our Passion</h2>
              <div className="gold-rule" />
            </div>

            <p>
              At <strong>{BUSINESS_INFO.name}</strong> in Dindigul, every appointment begins with
              listening carefully to what makes you feel comfortable, radiant, and truly yourself.
              Led by makeup artist and beautician <strong>{BUSINESS_INFO.owner}</strong>, our studio
              blends timeless South Indian bridal traditions with modern skincare and hair artistry.
            </p>
            <p>
              Whether you are stepping into your wedding mandap, attending a joyful family sangeet,
              or taking an hour for soothing self-care, we deliver personalised beauty care in our
              calm studio or through convenient <strong>Home Service</strong> across Dindigul.
            </p>

            <div className="welcome-highlights">
              <div className="welcome-highlight">
                <CheckCircle2 size={17} className="welcome-highlight__icon" aria-hidden="true" />
                <span>Professional Beauty Services</span>
              </div>
              <div className="welcome-highlight">
                <CheckCircle2 size={17} className="welcome-highlight__icon" aria-hidden="true" />
                <span>Bridal Makeup Expertise</span>
              </div>
              <div className="welcome-highlight">
                <CheckCircle2 size={17} className="welcome-highlight__icon" aria-hidden="true" />
                <span>Personalised Beauty Care</span>
              </div>
              <div className="welcome-highlight">
                <CheckCircle2 size={17} className="welcome-highlight__icon" aria-hidden="true" />
                <span>Home Service Available</span>
              </div>
            </div>

            <div className="welcome-actions">
              <Link to="/about" className="btn btn--burgundy">
                Discover Our Story
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => scrollToAppointment()}
                className="btn btn--outline-burgundy"
              >
                Schedule a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Signature Services */}
      <section id="services" className="section section--ivory">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Crafted With Care</span>
            <h2 className="section-title">Our Signature Services</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Explore our complete menu of makeup, skin care, hair care, nail artistry, and
              traditional bridal services—available both at our studio and via home service.
            </p>
          </div>

          <div className="services-toolbar" role="tablist" aria-label="Filter services by category">
            {SERVICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredServices.length === 0 ? (
            <div className="gallery-empty">
              <p>No services matched your selection.</p>
            </div>
          ) : (
            <div className="services-grid">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onViewDetails={setActiveService}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 4: Bridal Studio */}
      <section id="bridal-studio" className="section section--burgundy">
        <div className="container bridal-layout">
          <div>
            <div className="section-header" style={{ marginBottom: '1rem' }}>
              <span className="eyebrow">Magic Touch Bridal Studio</span>
              <h2 className="section-title">Your Dream Bridal Look Starts Here</h2>
              <div className="gold-rule" />
              <p className="section-subtitle">
                From auspicious morning Muhurthams to glamorous evening receptions, we design
                graceful South Indian bridal transformations that honour your heritage and photograph
                flawlessly.
              </p>
            </div>

            <div className="bridal-list">
              {BRIDAL_OFFERINGS.map((item) => (
                <div key={item.title} className="bridal-item">
                  <Crown size={18} className="bridal-item__icon" aria-hidden="true" />
                  <div>
                    <h3 className="bridal-item__title">{item.title}</h3>
                    <p className="bridal-item__desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a
                href={bridalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Enquire for Bridal Packages
              </a>
              <Link to="/bridal-studio" className="btn btn--outline-ivory">
                Explore Bridal Studio
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="bridal-collage">
            <div className="bridal-photo-card bridal-photo-card--tall">
              <img
                src={bridalRedGreenImg}
                alt="Traditional Tamil bride in red and green silk saree with temple gold necklaces"
                loading="lazy"
              />
            </div>
            <div className="bridal-photo-card">
              <img
                src={bridalPinkCleanImg}
                alt="South Indian bridal makeup with netri chutti and jhumkas"
                loading="lazy"
              />
            </div>
            <div className="bridal-photo-card">
              <img
                src={bridalBannerRightImg}
                alt="Bridal hairstyle adorned with fresh white jasmine flowers"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Magic Touch */}
      <section id="why-choose" className="section section--beige">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">The Magic Touch Promise</span>
            <h2 className="section-title">Why Choose Magic Touch</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Thoughtful artistry, genuine care, and dependable professionalism—every single visit.
            </p>
          </div>

          <div className="features-grid">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="feature-card">
                  <span className="feature-card__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <h3 className="feature-card__title">{item.title}</h3>
                  <p className="feature-card__desc">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Our Gallery */}
      <section id="gallery" className="section section--ivory">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Studio Portfolio</span>
            <h2 className="section-title">Our Gallery</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Browse bridal looks, mehendi artistry, facial care, hair styling, and nail designs.
              Click any photograph to view it in full detail.
            </p>
          </div>

          <Gallery maxItems={12} />

          <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
            <Link to="/gallery" className="btn btn--outline-burgundy">
              View Complete Gallery
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: Special Offers */}
      <section id="offers" className="section section--beige">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Curated Bundles</span>
            <h2 className="section-title">Special Packages &amp; Seasonal Offers</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Package inclusions and seasonal offers vary by date and customisation. Contact
              Gayathri K directly for current availability and personalised package quotes.
            </p>
          </div>

          <div className="offers-grid">
            {SPECIAL_PACKAGES.map((pkg) => {
              const pkgUrl = createWhatsAppUrl(
                `Hello Gayathri K, I would like to enquire about the latest offers for "${pkg.title}" at Magic Touch Beauty Parlour.`
              );
              return (
                <article key={pkg.title} className="offer-card">
                  <div>
                    <span className="offer-card__tag">{pkg.tag}</span>
                    <h3 className="offer-card__title">{pkg.title}</h3>
                    <p className="offer-card__desc">{pkg.desc}</p>
                    <ul className="offer-card__list">
                      {pkg.points.map((point) => (
                        <li key={point}>
                          <span className="offer-card__dot" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={pkgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--burgundy btn--sm"
                  >
                    <Gift size={15} aria-hidden="true" />
                    Enquire for Latest Offers
                  </a>
                </article>
              );
            })}
          </div>

          <div className="offers-footer-cta">
            <a
              href={offersWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--gold"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Enquire for Latest Offers
            </a>
          </div>
        </div>
      </section>

      {/* Section 8: Customer Testimonials (Clearly Labelled Sample Placeholders) */}
      <section id="testimonials" className="section section--ivory">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Client Words</span>
            <h2 className="section-title">Customer Testimonials</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Placeholder layout prepared for verified feedback from brides and regular clients in
              Dindigul.
            </p>
          </div>

          <Testimonial />
        </div>
      </section>

      {/* Section 9: Appointment Booking */}
      <section id="appointment" className="section section--beige">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Reserve Your Time</span>
            <h2 className="section-title">Book an Appointment</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Fill out your details below to send a prefilled WhatsApp booking enquiry directly to{' '}
              {BUSINESS_INFO.owner}.
            </p>
          </div>

          <AppointmentForm key={preselectedService || 'default'} preselectedService={preselectedService} />
        </div>
      </section>

      {/* Section 10: Contact and Location */}
      <section id="contact" className="section section--ivory">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Visit Our Studio</span>
            <h2 className="section-title">Contact &amp; Location in Dindigul</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Conveniently located in Postal Colony, NS Nagar, Dindigul—with Home Service available
              across the city.
            </p>
          </div>

          <LocationSection />
        </div>
      </section>

      {/* Service Detail Modal */}
      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBookService={(title) => scrollToAppointment(title)}
      />
    </>
  );
}
