import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, Home } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import logoImg from '../assets/brand/logo-transparent.png';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/business';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Bridal Studio', to: '/bridal-studio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

const FEATURED_SERVICES = [
  { label: 'Bridal Makeup', to: '/services?category=Makeup' },
  { label: 'HD & Sangeet Makeup', to: '/services?category=Makeup' },
  { label: 'Hydrafacial & D-Tan', to: '/services?category=Skin%20Care' },
  { label: 'Hair Spa & Treatment', to: '/services?category=Hair%20Care' },
  { label: 'Saree Pre-Pleating & Draping', to: '/services?category=Bridal%20Special' },
  { label: 'Mehendi & Nail Art', to: '/services?category=Bridal%20Special' },
];

export default function Footer() {
  const whatsappHref = createWhatsAppUrl(
    'Hello Gayathri K, I visited the Magic Touch Beauty Parlour website and would like to enquire about an appointment.'
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-row">
              <img
                src={logoImg}
                alt="Magic Touch Beauty Parlour logo"
                className="footer__logo"
                width="52"
                height="52"
              />
              <div>
                <p className="footer__title">{BUSINESS_INFO.name}</p>
                <p className="footer__sub">{BUSINESS_INFO.subtitle}</p>
              </div>
            </div>
            <p className="footer__tagline">“{BUSINESS_INFO.tagline}”</p>
            <p className="footer__desc">
              Dindigul’s dedicated bridal and beauty studio led by {BUSINESS_INFO.owner}, offering
              personalised salon rituals and convenient home service.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Our Services</h3>
            <ul className="footer__list">
              {FEATURED_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Visit &amp; Connect</h3>
            <div className="footer__contact-item">
              <MapPin size={17} className="footer__contact-icon" aria-hidden="true" />
              <span>{BUSINESS_INFO.addressFull}</span>
            </div>
            <div className="footer__contact-item">
              <Phone size={17} className="footer__contact-icon" aria-hidden="true" />
              <a href={BUSINESS_INFO.phoneHref} className="footer__link">
                {BUSINESS_INFO.phoneFull} ({BUSINESS_INFO.owner})
              </a>
            </div>
            <div className="footer__contact-item">
              <Home size={17} className="footer__contact-icon" aria-hidden="true" />
              <span>{BUSINESS_INFO.homeServiceNote}</span>
            </div>

            <div className="footer__socials">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
              >
                <InstagramIcon size={15} />
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {CURRENT_YEAR} {BUSINESS_INFO.name}, Dindigul. All rights reserved.
          </p>
          <p>Proprietor: {BUSINESS_INFO.owner} &middot; {BUSINESS_INFO.city}</p>
        </div>
      </div>
    </footer>
  );
}
