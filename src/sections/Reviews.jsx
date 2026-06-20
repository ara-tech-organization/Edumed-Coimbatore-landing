import { useState } from 'react';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import './Reviews.css';

const reviews = [
  {
    name: 'Dharshini Priya',
    rating: 5,
    time: '4 months ago',
    text: `My professional training at Dr.EduMed – Coimbatore, and it was a very good learning experience. The academy provided excellent hands-on training with clear theoretical guidance, and the Trainers were knowledgeable and supportive. This training helped me gain confidence and improve my professional skills in medical aesthetics.`,
  },
  {
    name: 'Anitha Murugesan',
    rating: 5,
    time: '2 months ago',
    text: `The best place to learn cosmetology! Dr.Edumed institution is well-equipped with the latest technology, and the curriculum is very comprehensive. Dr. Harshini ensures that every student gets individual attention and masters each technique. Highly recommended for anyone serious about a career in aesthetics.`,
  },
  {
    name: 'Godwin TS',
    rating: 5,
    time: '10 months ago',
    text: `I had a great experience with Dr.Edumed Medical and Aesthetic Training Academy — immersive hands-on experience with everything. Special thanks to Dr.Dharshini and Dr.Harshini for excellent teaching and helping with hands-on practice. Ecstatic to be a part of this esteemed institute. I took Diploma in Aesthetic Skin Technician and got placement too.`,
  },
  {
    name: 'Akshay Sabale',
    rating: 5,
    time: '10 months ago',
    text: `Dr. Edumed Aesthetic Academy offers not just training, but transformation. I took the Fellowship in Clinical Cosmetology — their blend of theory and practical knowledge boosted my confidence and skills. Special thanks to Dr. Dharshini & Dr. Harshini for their exceptional guidance throughout the course.`,
  },
];

function StarRating({ count }) {
  return (
    <div className="review__stars">
      {Array.from({ length: 5 }, (_, i) =>
        i < count ? (
          <FaStar key={i} className="star filled" />
        ) : (
          <FiStar key={i} className="star" />
        )
      )}
    </div>
  );
}

function ReviewCard({ review }) {
  const initials = review.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="review-card">
      <div className="review-card__header">
        <div className="review-card__avatar">{initials}</div>
        <div>
          <h4 className="review-card__name">{review.name}</h4>
          <div className="review-card__meta">
            <StarRating count={review.rating} />
            <span className="review-card__time">{review.time}</span>
            {review.badge && <span className="review-card__badge">{review.badge}</span>}
          </div>
        </div>
      </div>
      <p className="review-card__text">{review.text}</p>
    </div>
  );
}

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const totalPages = Math.ceil(reviews.length / 2);

  const prev = () => {
    setCurrent((c) => (c === 0 ? totalPages - 1 : c - 1));
  };

  const next = () => {
    setCurrent((c) => (c === totalPages - 1 ? 0 : c + 1));
  };

  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <h2 className="section-title">What Our Students Say</h2>
        <p className="section-subtitle">
          Real reviews from our students on Google
        </p>

        <div className="reviews__carousel">
          <button className="reviews__arrow reviews__arrow--left" onClick={prev} aria-label="Previous reviews">
            <FiChevronLeft />
          </button>

          <div className="reviews__track-wrapper">
            <div
              className="reviews__track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {Array.from({ length: totalPages }, (_, pageIndex) => (
                <div className="reviews__slide" key={pageIndex}>
                  <div className="reviews__pair">
                    {reviews.slice(pageIndex * 2, pageIndex * 2 + 2).map((review) => (
                      <ReviewCard key={review.name} review={review} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="reviews__arrow reviews__arrow--right" onClick={next} aria-label="Next reviews">
            <FiChevronRight />
          </button>
        </div>

        {/* Dots */}
        <div className="reviews__dots">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`reviews__dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
