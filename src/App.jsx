import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import BridalStudio from './pages/BridalStudio';
import GalleryPage from './pages/GalleryPage';
import Contact from './pages/Contact';

const ROUTE_TITLES = {
  '/': 'Magic Touch Beauty Parlour | Bridal & Beauty Studio in Dindigul',
  '/about': 'About Us | Magic Touch Beauty Parlour, Dindigul',
  '/services': 'Our Signature Services | Magic Touch Beauty Parlour',
  '/bridal-studio': 'Bridal Studio | Magic Touch Beauty Parlour, Dindigul',
  '/gallery': 'Portfolio Gallery | Magic Touch Beauty Parlour',
  '/contact': 'Contact & Book Appointment | Magic Touch Beauty Parlour',
};

function ScrollAndMetaHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title =
      ROUTE_TITLES[pathname] || 'Magic Touch Beauty Parlour | Beauty & Bridal Studio';

    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndMetaHandler />
      <div className="app-shell">
        <Navbar />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/bridal-studio" element={<BridalStudio />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}
