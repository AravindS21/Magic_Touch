import AppointmentForm from '../components/AppointmentForm';
import LocationSection from '../components/LocationSection';

export default function Contact() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="breadcrumb">Home / Contact &amp; Booking</p>
          <h1 className="page-banner__title">Contact &amp; Appointment Enquiry</h1>
          <p className="page-banner__lead">
            Visit Magic Touch Beauty Parlour in NS Nagar, Dindigul or request a Home Service
            appointment directly via WhatsApp with Gayathri K.
          </p>
        </div>
      </section>

      <section id="appointment" className="section section--beige">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Appointment Enquiry</span>
            <h2 className="section-title">Book Your Session</h2>
            <div className="gold-rule" />
            <p className="section-subtitle">
              Complete the form below to send your preferred date, time, and service details straight
              to our WhatsApp desk.
            </p>
          </div>
          <AppointmentForm />
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Dindigul Studio</span>
            <h2 className="section-title">Find Us in NS Nagar</h2>
            <div className="gold-rule" />
          </div>
          <LocationSection />
        </div>
      </section>
    </>
  );
}
