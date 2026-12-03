import { testimonialsData } from '../../data/portfolioData';
import { StarIcon } from '../icons/Icons';
import './Testimonials.css';

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">{testimonialsData.title}</h2>
          <p className="section-subtitle">{testimonialsData.subtitle}</p>
        </header>

        <div className="testimonials__grid">
          {testimonialsData.items.map((item) => (
            <article key={item.id} className="testimonial-card">
              <p className="testimonial-card__quote">{item.quote}</p>
              <h3 className="testimonial-card__author">{item.author}</h3>
              <div className="testimonial-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, index) => (
                  <StarIcon key={index} className="testimonial-card__star" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
