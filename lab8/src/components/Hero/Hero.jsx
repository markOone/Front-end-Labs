import { profileData } from '../../data/portfolioData';
import ImagePlaceholder from '../common/ImagePlaceholder';
import { DynamicIcon } from '../icons/Icons';
import Navbar from '../Navbar/Navbar';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <Navbar />

      <div className="container">
        <div className="hero__card">
          <div className="hero__media">
            <ImagePlaceholder
              src={profileData.image}
              alt={profileData.imageAlt}
              className="hero__image"
            />
          </div>

          <div className="hero__content">
            <p className="hero__eyebrow">{profileData.eyebrow}</p>
            <h1 className="hero__title">
              {profileData.nameLines.map((line) => (
                <span key={line} className="hero__title-line">
                  {line}
                </span>
              ))}
            </h1>
            <h2 className="hero__role">{profileData.role}</h2>
            <p className="hero__bio">{profileData.bio}</p>

            <ul className="hero__contacts">
              {profileData.contacts.map((item) => (
                <li key={item.id} className="hero__contact-item">
                  <DynamicIcon name={item.icon} className="hero__contact-icon" />
                  {item.href ? (
                    <a href={item.href} className="hero__contact-link">
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>

            <ul className="hero__socials">
              {profileData.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    className="hero__social-link"
                    aria-label={social.label}
                  >
                    <DynamicIcon name={social.icon} className="hero__social-icon" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
