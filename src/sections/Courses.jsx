import course1 from '../assets/images/courses/1.webp';
import course2 from '../assets/images/courses/2.webp';
import course3 from '../assets/images/courses/3.webp';
import './Courses.css';

const courses = [
  {
    title: 'Fellowship in Clinical Cosmetology',
    desc: 'In-depth training in clinical cosmetology with a focus on advanced skin care, anti-aging treatments, and non-surgical aesthetic techniques. Blends theoretical learning with real-world skills.',

    img: course1,
  },
  {
    title: 'Fellowship in Facial Aesthetics',
    desc: 'Comprehensive program focused on Hair & Skin Science, cosmetic procedures, non-surgical aesthetic techniques, and ethics in practice. Designed for professionals in aesthetic medicine.',

    img: course2,
  },
  {
    title: 'Fellowship in Clinical Trichology',
    desc: 'Specialized training in diagnosis and treatment of hair and scalp disorders. Includes modern trichology techniques and alternative treatments like prosthetics and scalp micropigmentation.',

    img: course3,
  },
];

export default function Courses() {
  return (
    <section className="courses" id="courses">
      <div className="container">
        <h2 className="section-title">Fellowship Courses</h2>
        <p className="section-subtitle">
          Industry-recognized programs to advance your medical career
        </p>

        <div className="courses__grid">
          {courses.map((course) => (
            <div className="course-card" key={course.title}>
              <div className="course-card__img">
                <img src={course.img} alt={course.title} loading="lazy" />
              </div>
              <div className="course-card__body">
                <span className="course-card__tag">Fellowship Courses</span>
                <h3 className="course-card__title">{course.title}</h3>
                <p className="course-card__desc">{course.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
