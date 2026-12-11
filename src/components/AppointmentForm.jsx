import { useState } from 'react';
import {
  Calendar,
  Clock,
  Home,
  Store,
  MessageCircle,
  CheckCircle2,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/business';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import './AppointmentForm.css';

const TIME_SLOTS = [
  '09:00 AM – 10:30 AM',
  '10:30 AM – 12:00 PM',
  '12:00 PM – 01:30 PM',
  '02:30 PM – 04:00 PM',
  '04:00 PM – 05:30 PM',
  '05:30 PM – 07:00 PM',
  'Early Morning Bridal Slot (On Request)',
];

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function AppointmentForm({ preselectedService = '' }) {
  const todayISO = getTodayISO();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: preselectedService || 'Bridal Makeup',
    date: '',
    time: '',
    visitType: 'Salon Visit',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    const normalizedTen =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly.length === 11 && digitsOnly.startsWith('0')
          ? digitsOnly.slice(1)
          : digitsOnly;

    if (!/^[6-9]\d{9}$/.test(normalizedTen)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!form.service) {
      nextErrors.service = 'Please select a service or package.';
    }

    if (!form.date) {
      nextErrors.date = 'Please choose your preferred date.';
    } else if (form.date < todayISO) {
      nextErrors.date = 'Past dates cannot be selected. Choose today or an upcoming date.';
    }

    if (!form.time) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl('');
      return;
    }

    const text = [
      `Hello ${BUSINESS_INFO.owner},`,
      `I would like to request an appointment enquiry at ${BUSINESS_INFO.name}:`,
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Preferred Date: ${form.date}`,
      `Preferred Time: ${form.time}`,
      `Visit Preference: ${form.visitType}`,
      form.message.trim() ? `Notes: ${form.message.trim()}` : null,
      '',
      'Kindly confirm slot availability and share pricing details. Thank you!',
    ]
      .filter(Boolean)
      .join('\n');

    const url = createWhatsAppUrl(text);
    setSubmittedUrl(url);
    setSubmittedSummary({
      name: form.name.trim(),
      service: form.service,
      date: form.date,
      time: form.time,
      visitType: form.visitType,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const groupedCategories = SERVICE_CATEGORIES.filter((c) => c !== 'All');

  return (
    <div className="appointment-wrap">
      <aside className="appointment-aside">
        <span className="eyebrow">Personalised Consultation</span>
        <h3 className="appointment-aside__title">Request Your Beauty or Bridal Slot</h3>
        <p className="appointment-aside__lead">
          Share your preferred date, service, and whether you would like to visit our NS Nagar
          studio in Dindigul or book our convenient Home Service.
        </p>

        <ul className="appointment-aside__list">
          <li className="appointment-aside__item">
            <Sparkles size={18} className="appointment-aside__icon" aria-hidden="true" />
            <span>Direct WhatsApp enquiry sent straight to {BUSINESS_INFO.owner}</span>
          </li>
          <li className="appointment-aside__item">
            <Home size={18} className="appointment-aside__icon" aria-hidden="true" />
            <span>Home Service available for bridal &amp; beauty appointments in Dindigul</span>
          </li>
          <li className="appointment-aside__item">
            <Phone size={18} className="appointment-aside__icon" aria-hidden="true" />
            <span>Call or WhatsApp: {BUSINESS_INFO.phoneFull}</span>
          </li>
        </ul>

        <p className="appointment-aside__note">
          Note: Submitting this form prepares your enquiry in WhatsApp. Your appointment is confirmed
          only after {BUSINESS_INFO.owner} reviews and replies with slot availability.
        </p>
      </aside>

      <form className="appointment-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="appt-name" className="form-label">
              Customer Name <span className="form-required">*</span>
            </label>
            <input
              id="appt-name"
              type="text"
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange('name')}
              required
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="appt-phone" className="form-label">
              Phone Number <span className="form-required">*</span>
            </label>
            <input
              id="appt-phone"
              type="tel"
              inputMode="numeric"
              className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange('phone')}
              required
            />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="appt-service" className="form-label">
              Select Service <span className="form-required">*</span>
            </label>
            <select
              id="appt-service"
              className={`form-select ${errors.service ? 'form-input--error' : ''}`}
              value={form.service}
              onChange={handleChange('service')}
              required
            >
              <optgroup label="Special Packages">
                <option value="Bridal Package Enquiry">Bridal Package Enquiry</option>
                <option value="Festival Beauty Package Enquiry">Festival Beauty Package Enquiry</option>
                <option value="Makeup Combo Enquiry">Makeup Combo Enquiry</option>
                <option value="Skin Care Package Enquiry">Skin Care Package Enquiry</option>
              </optgroup>
              {groupedCategories.map((cat) => (
                <optgroup key={cat} label={cat}>
                  {SERVICES.filter((s) => s.category === cat).map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {errors.service && <span className="form-error">{errors.service}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="appt-date" className="form-label">
              Preferred Date <span className="form-required">*</span>
            </label>
            <input
              id="appt-date"
              type="date"
              min={todayISO}
              className={`form-input ${errors.date ? 'form-input--error' : ''}`}
              value={form.date}
              onChange={handleChange('date')}
              required
            />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="appt-time" className="form-label">
              Preferred Time <span className="form-required">*</span>
            </label>
            <select
              id="appt-time"
              className={`form-select ${errors.time ? 'form-input--error' : ''}`}
              value={form.time}
              onChange={handleChange('time')}
              required
            >
              <option value="">Select a preferred time</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.time && <span className="form-error">{errors.time}</span>}
          </div>

          <div className="form-field form-field--full">
            <span className="form-label">
              Home Service or Salon Visit <span className="form-required">*</span>
            </span>
            <div className="visit-toggle" role="radiogroup" aria-label="Home Service or Salon Visit">
              <button
                type="button"
                role="radio"
                aria-checked={form.visitType === 'Salon Visit'}
                onClick={() => setForm((prev) => ({ ...prev, visitType: 'Salon Visit' }))}
                className={`visit-option ${form.visitType === 'Salon Visit' ? 'visit-option--active' : ''}`}
              >
                <Store size={16} aria-hidden="true" />
                Salon Visit
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={form.visitType === 'Home Service'}
                onClick={() => setForm((prev) => ({ ...prev, visitType: 'Home Service' }))}
                className={`visit-option ${form.visitType === 'Home Service' ? 'visit-option--active' : ''}`}
              >
                <Home size={16} aria-hidden="true" />
                Home Service
              </button>
            </div>
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="appt-message" className="form-label">
              Additional Message (Optional)
            </label>
            <textarea
              id="appt-message"
              rows={3}
              className="form-textarea"
              placeholder="Share event details, bridal venue area in Dindigul, skin preferences, or questions..."
              value={form.message}
              onChange={handleChange('message')}
            />
          </div>
        </div>

        <div className="form-submit-row">
          <button type="submit" className="btn btn--gold">
            <MessageCircle size={17} aria-hidden="true" />
            Send Enquiry via WhatsApp
          </button>
        </div>

        {submittedUrl && submittedSummary && (
          <div className="form-feedback" role="status" aria-live="polite">
            <CheckCircle2 size={20} className="form-feedback__icon" aria-hidden="true" />
            <div>
              <p>
                <strong>Enquiry prepared for {submittedSummary.name}:</strong> Your request for{' '}
                <strong>{submittedSummary.service}</strong> ({submittedSummary.visitType}) on{' '}
                <Calendar size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
                {submittedSummary.date} at{' '}
                <Clock size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
                {submittedSummary.time} has been opened in WhatsApp.
              </p>
              <p style={{ marginTop: '0.35rem' }}>
                Please send the prefilled WhatsApp message to {BUSINESS_INFO.owner}. Your slot will
                be confirmed once she responds.
              </p>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="form-feedback__link"
              >
                Open WhatsApp Message Again
              </a>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
