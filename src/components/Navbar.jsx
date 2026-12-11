import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import logoImg from '../assets/brand/logo-transparent.png';
import { BUSINESS_INFO } from '../data/business';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/', sectionId: 'top' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Bridal Studio', to: '/bridal-studio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Offers', to: '/#offers', sectionId: 'offers' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [openForRoute, setOpenForRoute] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const routeKey = `${location.pathname}${location.hash}`;
  const menuOpen = openForRoute === routeKey;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (location.pathname === '/') {
        const offersEl = document.getElementById('offers');
        if (offersEl) {
          const rect = offersEl.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveHash('#offers');
            return;
          }
        }
        setActiveHash('');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenForRoute(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (item, event) => {
    setOpenForRoute(null);
    if (item.sectionId === 'offers') {
      event.preventDefault();
      if (location.pathname === '/') {
        const target = document.getElementById('offers');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/#offers');
      }
      return;
    }

    if (item.to === '/' && location.pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookClick = (event) => {
    event.preventDefault();
    setOpenForRoute(null);
    if (location.pathname === '/') {
      const target = document.getElementById('appointment');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#appointment');
  };

  const isItemActive = (item) => {
    if (item.sectionId === 'offers') {
      return location.pathname === '/' && (activeHash === '#offers' || location.hash === '#offers');
    }
    if (item.to === '/') {
      return location.pathname === '/' && activeHash !== '#offers' && location.hash !== '#offers';
    }
    return location.pathname === item.to;
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__brand"
          onClick={(e) => handleNavClick({ to: '/' }, e)}
          aria-label="Magic Touch Beauty Parlour Home"
        >
          <img
            src={logoImg}
            alt="Magic Touch Beauty Parlour emblem"
            className="navbar__logo"
            width="46"
            height="46"
          />
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">{BUSINESS_INFO.shortName}</span>
            <span className="navbar__brand-sub">{BUSINESS_INFO.subtitle}</span>
          </span>
        </Link>

        <nav className="navbar__desktop" aria-label="Main navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href="/#appointment"
            onClick={handleBookClick}
            className="btn btn--gold navbar__cta"
          >
            <Calendar size={15} aria-hidden="true" />
            Book Appointment
          </a>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setOpenForRoute((prev) => (prev === routeKey ? null : routeKey))}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="navbar__mobile-inner">
          <div className="navbar__mobile-list">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`navbar__mobile-link ${active ? 'navbar__mobile-link--active' : ''}`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <a
              href="/#appointment"
              onClick={handleBookClick}
              className="btn btn--gold navbar__mobile-cta"
            >
              <Calendar size={16} aria-hidden="true" />
              Book Appointment
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
