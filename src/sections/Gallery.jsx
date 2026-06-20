import clinic2 from '../assets/images/clinic/2.png';
import clinic3 from '../assets/images/clinic/3.png';
import clinic4 from '../assets/images/clinic/4.png';
import clinic5 from '../assets/images/clinic/5.png';
import clinic6 from '../assets/images/clinic/6.png';
import clinic7 from '../assets/images/clinic/7.png';
import './Gallery.css';

const images = [
  { src: clinic2, alt: 'Hands-on training session' },
  { src: clinic3, alt: 'Advanced equipment' },
  { src: clinic4, alt: 'Student practical session' },
  { src: clinic5, alt: 'Clinic interior' },
  { src: clinic6, alt: 'Faculty demonstration' },
  { src: clinic7, alt: 'Training facility' },
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title">Our Clinic & Training Facility</h2>
        <p className="section-subtitle">
          State-of-the-art infrastructure for hands-on learning
        </p>

        <div className="gallery__grid">
          {images.map((img, index) => (
            <div className="gallery__item" key={index}>
              <div className="gallery__placeholder">
                <img src={img.src} alt={img.alt} loading="lazy" />
                <div className="gallery__overlay">
                  <span>{img.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
