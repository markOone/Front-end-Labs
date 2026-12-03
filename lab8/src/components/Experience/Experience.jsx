import { useState } from 'react';
import { timelineData } from '../../data/portfolioData';
import './Experience.css';

function Experience() {
  const [activeTab, setActiveTab] = useState('experiences');
  const items = timelineData[activeTab];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="experience__tabs" role="tablist" aria-label="Career and education">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'experiences'}
            className={`experience__tab ${
              activeTab === 'experiences' ? 'experience__tab--active' : ''
            }`}
            onClick={() => setActiveTab('experiences')}
          >
            My Experiences
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'education'}
            className={`experience__tab ${
              activeTab === 'education' ? 'experience__tab--active' : ''
            }`}
            onClick={() => setActiveTab('education')}
          >
            My Education
          </button>
        </div>

        <div className="timeline">
          <ul className="timeline__list">
            {items.map((item) => (
              <li key={item.id} className="timeline__item">
                <div className="timeline__period">{item.period}</div>
                <div className="timeline__marker" aria-hidden="true">
                  <span className="timeline__dot" />
                </div>
                <div className="timeline__details">
                  <h3 className="timeline__org">{item.organization}</h3>
                  <p className="timeline__meta">{item.role}</p>
                  <p className="timeline__meta">{item.location}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Experience;
