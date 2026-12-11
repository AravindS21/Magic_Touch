import { useEffect, useMemo, useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import './Gallery.css';

export default function Gallery({ maxItems = null, initialCategory = 'All' }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
    return maxItems ? base.slice(0, maxItems) : base;
  }, [selectedCategory, maxItems]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      <div className="gallery-filters" role="tablist" aria-label="Filter gallery by category">
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredItems.length === 0 ? (
        <div className="gallery-empty">
          <p>No portfolio photographs found under {selectedCategory} right now.</p>
        </div>
      ) : (
        <div className="gallery-masonry">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile gallery-tile--${item.aspect}`}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title} in lightbox`}
            >
              <img
                src={item.image}
                alt={item.caption}
                className="gallery-tile__img"
                loading="lazy"
              />
              <div className="gallery-tile__overlay">
                <span className="gallery-tile__zoom" aria-hidden="true">
                  <Expand size={15} />
                </span>
                <span className="gallery-tile__cat">{item.category}</span>
                <span className="gallery-tile__title">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>

            <div className="lightbox__stage">
              <img src={activeItem.image} alt={activeItem.caption} className="lightbox__img" />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--prev"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--next"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev + 1) % filteredItems.length)
                    }
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox__footer">
              <div>
                <p className="lightbox__title">{activeItem.title}</p>
                <p className="lightbox__caption">{activeItem.caption}</p>
              </div>
              <span className="lightbox__count">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
