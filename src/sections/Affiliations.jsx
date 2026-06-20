import logo1 from '../assets/images/logos/1.webp';
import logo2 from '../assets/images/logos/2.webp';
import logo3 from '../assets/images/logos/3.webp';
import logo4 from '../assets/images/logos/4.webp';
import logo5 from '../assets/images/logos/5.webp';
import './Affiliations.css';

const logos = [
  { src: logo1, alt: 'KAB - Korea Accreditation Board' },
  { src: logo2, alt: 'ISO 21001:2018 Certified' },
  { src: logo3, alt: 'ISO 9001:2015 Certified' },
  { src: logo4, alt: 'Interglobal Business Process' },
  { src: logo5, alt: 'International Accreditation Forum' },
];

export default function Affiliations() {
  return (
    <section className="affiliations">
      <div className="container">
        <h2 className="affiliations__title">Affiliation & Accreditation</h2>
        <div className="affiliations__line"></div>

        <div className="affiliations__grid">
          {logos.map((logo, index) => (
            <div className="affiliations__card" key={index}>
              <img src={logo.src} alt={logo.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
