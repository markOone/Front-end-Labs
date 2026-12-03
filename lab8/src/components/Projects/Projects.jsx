import { useState } from 'react';
import { projectCategories, projectsData } from '../../data/portfolioData';
import ImagePlaceholder from '../common/ImagePlaceholder';
import './Projects.css';

function Projects() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects =
    activeCategory === 'ALL'
      ? projectsData.items
      : projectsData.items.filter((project) => project.tags.includes(activeCategory));

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">{projectsData.title}</h2>
          <p className="section-subtitle">{projectsData.subtitle}</p>
        </header>

        <ul className="projects__filters" role="tablist" aria-label="Project categories">
          {projectCategories.map((category) => (
            <li key={category}>
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`projects__filter-btn ${
                  activeCategory === category ? 'projects__filter-btn--active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        <div className="projects__grid">
          {displayedProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__media">
                <ImagePlaceholder
                  src={project.image}
                  alt={project.title}
                  className="project-card__image"
                />
                <div className="project-card__overlay" aria-hidden="true">
                  <span className="project-card__overlay-badge">+</span>
                </div>
              </div>
              <div className="project-card__info">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__category">{project.category}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="projects__actions">
          <button
            type="button"
            className="projects__more-btn"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Show Less Items' : 'Load More Items'}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;
