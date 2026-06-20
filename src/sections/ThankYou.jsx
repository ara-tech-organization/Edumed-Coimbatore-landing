import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiPhone, FiMail } from 'react-icons/fi';
import './ThankYou.css';

export default function ThankYou() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'form_submission',
      page: '/thankyou',
    });
  }, []);

  return (
    <section className="thankyou">
      <div className="thankyou__card">
        <div className="thankyou__icon">
          <FiCheckCircle />
        </div>
        <h1 className="thankyou__title">Thank You!</h1>
        <p className="thankyou__text">
          Your consultation has been booked successfully. Our team from
          Dr. Edumed Academy, Coimbatore will contact you shortly.
        </p>

        <div className="thankyou__contact">
          <a href="tel:+919751510000" className="thankyou__link">
            <FiPhone /> 97515 10000
          </a>
          <a href="mailto:coimbatore@dredumed.com" className="thankyou__link">
            <FiMail /> coimbatore@dredumed.com
          </a>
        </div>

        <Link to="/" className="thankyou__btn">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
