import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import logoFooter from '../assets/images/logo-footer.webp';
import './Footer.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner container">
        {/* Brand */}
        <div className="footer__brand">
          <img src={logoFooter} alt="Dr. Edumed Academy" className="footer__logo" />
          <p className="footer__about">
            Dr. Edumed Academy, Coimbatore — A premier institution dedicated to
            professional medical aesthetics training with hands-on experience and
            industry-leading faculty.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4 className="footer__heading">Quick Links</h4>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer__col">
          <h4 className="footer__heading">Contact Us</h4>
          <ul className="footer__contact">
            <li>
              <FiMapPin className="footer__icon" />
              <span>
                3rd Floor, 64, Variety Hall Rd,<br />
                Town Hall, Coimbatore - 641001,<br />
                Tamil Nadu
              </span>
            </li>
            <li>
              <FiPhone className="footer__icon" />
              <a href="tel:+919751510000">97515 10000</a>
            </li>
            <li>
              <FiMail className="footer__icon" />
              <a href="mailto:coimbatore@dredumed.com">coimbatore@dredumed.com</a>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div className="footer__col footer__map">
          <h4 className="footer__heading">Find Us</h4>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15829.334545580374!2d76.94503478715818!3d10.998324400000023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85984a3ad0e93%3A0xcc72770a13ad57ac!2sDr.EduMed%20%7C%20aesthetic%20training%20institute%20in%20Coimbatore!5e1!3m2!1sen!2sus!4v1781936558264!5m2!1sen!2sus"
            width="100%"
            height="200"
            style={{ border: 0, borderRadius: '8px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Dr. Edumed Academy Location"
          />
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} Dr. Edumed Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}
