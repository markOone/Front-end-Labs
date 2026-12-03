import { aboutData } from '../../data/portfolioData';
import { DynamicIcon } from '../icons/Icons';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <div className="about__info">
          <h2 className="about__title">{aboutData.title}</h2>
          <p className="about__description">{aboutData.description}</p>

          <div className="about__stats">
            {aboutData.stats.map((stat) => (
              <div key={stat.id} className="stat-card">
                <DynamicIcon name={stat.icon} className="stat-card__icon" />
                <strong className="stat-card__value">{stat.value}</strong>
                <span className="stat-card__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about__skills">
          {aboutData.skills.map((skill) => (
            <div key={skill.id} className="skill-item">
              <div className="skill-item__header">
                <span className="skill-item__name">{skill.name}</span>
                <span className="skill-item__percent">{skill.percent}%</span>
              </div>
              <div
                className="skill-item__track-outer"
                role="progressbar"
                aria-valuenow={skill.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={skill.name}
              >
                <div className="skill-item__track-inner">
                  <div
                    className="skill-item__fill"
                    style={{ width: `${skill.percent}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
