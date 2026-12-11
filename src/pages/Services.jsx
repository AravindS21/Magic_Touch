import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import ServiceModal from '../components/ServiceModal';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const paramCat = searchParams.get('category');
  const selectedCategory = SERVICE_CATEGORIES.includes(paramCat) ? paramCat : 'All';
  const [query, setQuery] = useState('');
  const [activeService, setActiveService] = useState(null);

  const handleCategoryChange = (category) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const catMatch = selectedCategory === 'All' || service.category === selectedCategory;
      const textMatch =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="breadcrumb">Home / Services</p>
          <h1 className="page-banner__title">Our Signature Services</h1>
          <p className="page-banner__lead">
            Explore all 19 beauty, skincare, hair, nail, and bridal services offered at Magic Touch
            Beauty Parlour. Contact us directly for tailored service pricing.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              alignItems: 'center',
              marginBottom: '2.5rem',
            }}
          >
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
              <Search
                size={17}
                style={{
                  position: 'absolute',
                  left: '0.95rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#7a646a',
                }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services (e.g. Bridal, Hydrafacial, Saree)..."
                aria-label="Search beauty services"
                className="form-input"
                style={{ paddingLeft: '2.65rem', backgroundColor: '#ffffff' }}
              />
            </div>

            <div className="services-toolbar" style={{ marginBottom: 0 }} role="tablist">
              {SERVICE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(category)}
                    className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="gallery-empty">
              <p style={{ marginBottom: '0.85rem' }}>
                No services matched “{query || selectedCategory}”.
              </p>
              <button
                type="button"
                className="btn btn--outline-burgundy btn--sm"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('All');
                }}
              >
                Reset Filters
              </button>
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

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBookService={() => navigate('/contact#appointment')}
      />
    </>
  );
}
