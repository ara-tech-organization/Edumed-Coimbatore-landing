import { useState } from 'react';
import heroBg from '../assets/images/hero-section.jpg';
import './Hero.css';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

export default function Hero() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const now = new Date();
      const date = now.toISOString().split('T')[0];
      const time = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

      const res = await fetch('https://dredumedcoimbatore.com/api/email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          date,
          time,
          treatment: 'N/A',
          source: 'Website Contact Form',
        }),
      });

      const data = await res.json();

      if (data.success) {
        // Push lead event to GTM dataLayer
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'lead_form_submit',
          formName: 'hero_consultation',
        });

        setForm(initialForm);
        window.location.href = '/aesthetictraining/thankyou';
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch {
      alert('Failed to submit. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="hero" id="home" style={{ backgroundImage: `url(${heroBg})` }}>
      {/* Background overlay handled via CSS */}
      <div className="hero__inner container">
        {/* Left form */}
        <div className="hero__form-wrapper">
          <form className="hero__form" onSubmit={handleSubmit}>
            <h3 className="hero__form-title">Book your Consultation</h3>
            <p className="hero__form-sub">Dr. Edumed Coimbatore</p>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows="3"
            />

            <button type="submit" className="hero__form-btn" disabled={loading}>
              {loading ? 'Submitting...' : 'Book Your Consultation'}
            </button>
          </form>
        </div>

        {/* Right content */}
        <div className="hero__content">
          <h1 className="hero__title">
            Transform Your Career in <span>Medical Aesthetics</span>
          </h1>
          <p className="hero__subtitle">
            Join Dr. Edumed Academy, Coimbatore — India's trusted institution for
            hands-on training in Facial Aesthetics, Fillers, Threads & more.
          </p>
          <div className="hero__badges">
            <span className="hero__badge">Hands-on Training</span>
            <span className="hero__badge">Expert Faculty</span>
            <span className="hero__badge">Flexible Timings</span>
          </div>
        </div>
      </div>
    </section>
  );
}
