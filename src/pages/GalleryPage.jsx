import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import Gallery from '../components/Gallery';

export default function GalleryPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="breadcrumb">Home / Gallery</p>
          <h1 className="page-banner__title">Our Portfolio Gallery</h1>
          <p className="page-banner__lead">
            Explore bridal makeup, hair styling, facial treatments, nail art, intricate mehendi, and
            beauty transformations from Magic Touch Beauty Parlour.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <Gallery />

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/contact" className="btn btn--gold">
              <Calendar size={16} aria-hidden="true" />
              Book Your Look
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
