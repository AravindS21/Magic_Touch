import { Quote, Info } from 'lucide-react';
import './Testimonial.css';

const SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    clientLabel: 'Sample Client A — Dindigul',
    service: 'Sample Placeholder · Bridal Makeup & Saree Draping',
    quote:
      'Placeholder review illustrating feedback on natural skin finish, comfortable saree draping, and calm wedding-morning coordination.',
  },
  {
    id: 'sample-2',
    clientLabel: 'Sample Client B — NS Nagar',
    service: 'Sample Placeholder · Hydrafacial & Party Makeup',
    quote:
      'Placeholder review illustrating client experience with pre-event facial care, gentle consultation, and long-lasting party makeup.',
  },
  {
    id: 'sample-3',
    clientLabel: 'Sample Client C — Home Service',
    service: 'Sample Placeholder · Sangeet Makeup & Flower Making',
    quote:
      'Placeholder review illustrating convenience of home service, fresh jasmine floral hair styling, and punctual preparation.',
  },
];

export default function Testimonial() {
  return (
    <div>
      <div className="testimonials-notice" role="note">
        <Info size={16} aria-hidden="true" />
        <span>
          <strong>Sample Placeholder Section:</strong> Verified client testimonials from Magic Touch
          Beauty Parlour customers will be published here once supplied.
        </span>
      </div>

      <div className="testimonials-grid">
        {SAMPLE_TESTIMONIALS.map((item) => (
          <article key={item.id} className="testimonial-card">
            <div>
              <div className="testimonial-card__header">
                <Quote size={26} className="testimonial-card__quote-icon" aria-hidden="true" />
                <span className="testimonial-card__badge">Sample Placeholder</span>
              </div>
              <p className="testimonial-card__text">“{item.quote}”</p>
            </div>

            <div className="testimonial-card__footer">
              <p className="testimonial-card__name">{item.clientLabel}</p>
              <p className="testimonial-card__service">{item.service}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
