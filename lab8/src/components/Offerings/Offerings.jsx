import { offeringsData } from '../../data/portfolioData';
import { DynamicIcon } from '../icons/Icons';
import './Offerings.css';

function Offerings() {
  return (
    <section id="services" className="offerings">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">{offeringsData.title}</h2>
          <p className="section-subtitle">{offeringsData.subtitle}</p>
        </header>

        <div className="offerings__grid">
          {offeringsData.items.map((item) => (
            <article key={item.id} className="offering-card">
              <div className="offering-card__icon-wrap">
                <DynamicIcon name={item.icon} className="offering-card__icon" />
              </div>
              <h3 className="offering-card__title">{item.title}</h3>
              <p className="offering-card__description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Offerings;
