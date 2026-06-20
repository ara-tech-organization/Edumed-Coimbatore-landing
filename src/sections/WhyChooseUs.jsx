import { FiAward, FiCheckCircle, FiBriefcase, FiShield, FiTrendingUp } from 'react-icons/fi';
import whyImg from '../assets/images/whychooseus.jpg';
import './WhyChooseUs.css';

const points = [
  {
    icon: <FiAward />,
    title: 'In-Depth Expert Training',
    desc: 'Learn from highly qualified professionals with decades of hands-on experience.',
  },
  {
    icon: <FiCheckCircle />,
    title: 'Accredited Certification',
    desc: 'Government and internationally recognized certificates for your professional credibility.',
  },
  {
    icon: <FiBriefcase />,
    title: 'Guaranteed Placement',
    desc: 'Placement assistance with a refund policy for complete peace of mind.',
  },
  {
    icon: <FiShield />,
    title: 'Medico-Legal & Vendor Support',
    desc: 'Guidance on legal compliance and connections to trusted medical vendors.',
  },
  {
    icon: <FiTrendingUp />,
    title: 'Business Launch Assistance',
    desc: 'End-to-end support to help you establish and grow your own medical practice.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why" id="why">
      <div className="why__inner container">
        <div className="why__content">
          <h2 className="why__title">Why Choose Us?</h2>
          <p className="why__subtitle">
            What sets Dr. Edumed Academy apart from the rest
          </p>
          <ul className="why__list">
            {points.map((point) => (
              <li className="why__item" key={point.title}>
                <span className="why__icon">{point.icon}</span>
                <div>
                  <h4 className="why__item-title">{point.title}</h4>
                  <p className="why__item-desc">{point.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="why__image">
          <img src={whyImg} alt="Why choose Dr. Edumed Academy" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
