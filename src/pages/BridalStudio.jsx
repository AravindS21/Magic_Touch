import { Link } from 'react-router-dom';
import { Crown, MessageCircle, Calendar } from 'lucide-react';
import { createWhatsAppUrl } from '../data/business';
import bridalHeroImg from '../assets/photos/bridal-hero-studio.jpg';
import bridalGreenPinkImg from '../assets/photos/bridal-green-pink.jpg';
import bridalRedGreenImg from '../assets/photos/bridal-red-green.jpg';
import bridalPinkCleanImg from '../assets/photos/bridal-pink-clean.jpg';
import sareeDrapingImg from '../assets/photos/saree-draping.jpg';
import mehendiMainImg from '../assets/photos/mehendi-main.jpg';
import './pages.css';

const BRIDAL_LOOKBOOK = [
  {
    title: 'Traditional South Indian Bridal Makeup',
    image: bridalRedGreenImg,
    desc: 'Rich kohl-lined eyes, luminous skin finish, and classic coordination with Kanjeevaram silks and temple gold ornaments.',
  },
  {
    title: 'HD & Muhurtham Bridal Styling',
    image: bridalHeroImg,
    desc: 'Camera-ready, sweat-resistant HD complexion artistry designed to glow naturally from early morning rituals to evening portraits.',
  },
  {
    title: 'Engagement & Reception Makeup',
    image: bridalPinkCleanImg,
    desc: 'Tailored soft-glam or statement evening looks paired with pastel sarees, reception lehengas, or designer gowns.',
  },
  {
    title: 'Wedding Hairstyle & Flower Making',
    image: bridalGreenPinkImg,
    desc: 'Classic South Indian braided jadas and soft low buns adorned with fresh white malli (jasmine) and rose venis.',
  },
  {
    title: 'Saree Pre-Pleating & Draping',
    image: sareeDrapingImg,
    desc: 'Exact-height box folding and secure Muhurtham draping so heavy silk sarees sit neatly throughout the ceremony.',
  },
  {
    title: 'Bridal Mehendi Artistry',
    image: mehendiMainImg,
    desc: 'Fine, deeply staining bridal henna patterns crafted for hands and feet ahead of your wedding celebration.',
  },
];

const BRIDAL_PROCESS = [
  {
    step: '01',
    title: 'Personal Bridal Consultation',
    desc: 'Discuss your wedding dates, Muhurtham & Reception outfits, jewellery tones, and preferred skin finish directly with Gayathri K.',
  },
  {
    step: '02',
    title: 'Pre-Bridal Skin & Saree Prep',
    desc: 'Optional Hydrafacial, Facial, D-Tan, Mehendi, and Saree Pre-Pleating scheduled comfortably before your wedding day.',
  },
  {
    step: '03',
    title: 'Calm Wedding-Day Execution',
    desc: 'Punctual studio or on-venue Home Service dressing with seamless coordination of makeup, hair, fresh flowers, and saree draping.',
  },
];

export default function BridalStudio() {
  const bridalEnquiryUrl = createWhatsAppUrl(
    'Hello Gayathri K, I would like to enquire about Bridal Packages (Makeup, Saree Draping, Hairstyle & Mehendi) at Magic Touch Beauty Parlour, Dindigul.'
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="breadcrumb">Home / Bridal Studio</p>
          <h1 className="page-banner__title">Your Dream Bridal Look Starts Here</h1>
          <p className="page-banner__lead">
            Dedicated South Indian bridal makeup, HD artistry, wedding hairstyles, fresh floral
            venis, and Kanjeevaram saree draping—crafted with calm precision in Dindigul.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Bridal Specialisations</span>
            <h2 className="section-title">Every Wedding Ceremony, Thoughtfully Styled</h2>
            <div className="gold-rule" />
          </div>

          <div className="studio-lookbook-grid">
            {BRIDAL_LOOKBOOK.map((item) => (
              <article key={item.title} className="lookbook-card">
                <img
                  src={item.image}
                  alt={item.title}
                  className="lookbook-card__img"
                  loading="lazy"
                />
                <div className="lookbook-card__body">
                  <h3>{item.title}</h3>
                  <p style={{ fontSize: '0.92rem' }}>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--burgundy">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Our Bridal Journey</span>
            <h2 className="section-title">How We Prepare for Your Big Day</h2>
            <div className="gold-rule" />
          </div>

          <div className="process-grid">
            {BRIDAL_PROCESS.map((item) => (
              <div key={item.step} className="process-step">
                <span className="process-step__num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.9rem',
              marginTop: '2.75rem',
            }}
          >
            <a
              href={bridalEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--gold"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Enquire for Bridal Packages
            </a>
            <Link to="/contact" className="btn btn--outline-ivory">
              <Calendar size={16} aria-hidden="true" />
              Request Bridal Date Availability
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container" style={{ textAlign: 'center', maxWidth: '680px' }}>
          <Crown size={28} color="#641334" style={{ margin: '0 auto 0.75rem' }} aria-hidden="true" />
          <h2 className="section-title" style={{ fontSize: '2rem' }}>
            On-Venue Bridal Home Service Across Dindigul
          </h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Prefer getting ready at your wedding mandapam or family residence? Our bridal team
            brings full makeup, hair styling, flower making, and saree draping support to your
            location.
          </p>
          <a
            href={bridalEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--burgundy"
          >
            Check Venue Service Availability
          </a>
        </div>
      </section>
    </>
  );
}
