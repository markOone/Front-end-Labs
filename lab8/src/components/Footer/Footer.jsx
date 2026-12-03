import { useState } from 'react';
import { footerData } from '../../data/portfolioData';
import { ArrowRightIcon, DynamicIcon } from '../icons/Icons';
import './Footer.css';

function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="footer">
      <div className="container footer__grid">
        <div className="footer__col">
          <h3 className="footer__heading">{footerData.aboutTitle}</h3>
          <p className="footer__text footer__about-text">{footerData.aboutText}</p>
          <p className="footer__copyright">
            {footerData.copyrightText} <span className="footer__heart">♡</span> by{' '}
            <a href="#home" className="footer__brand-link">
              {footerData.copyrightAuthor}
            </a>
          </p>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">{footerData.newsletterTitle}</h3>
          <p className="footer__text">{footerData.newsletterSubtitle}</p>

          <form className="footer__form" onSubmit={handleSubmit}>
            <input
              type="email"
              className="footer__input"
              placeholder="Enter email address"
              aria-label="Email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (submitted) {
                  setSubmitted(false);
                }
              }}
              required
            />
            <button
              type="submit"
              className="footer__submit"
              aria-label="Subscribe to newsletter"
            >
              <ArrowRightIcon className="footer__submit-icon" />
            </button>
          </form>

          {submitted && (
            <p className="footer__feedback" role="status">
              Thanks for subscribing!
            </p>
          )}
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">{footerData.followTitle}</h3>
          <p className="footer__text">{footerData.followSubtitle}</p>
          <ul className="footer__socials">
            {footerData.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  className="footer__social-link"
                  aria-label={social.label}
                >
                  <DynamicIcon name={social.icon} className="footer__social-icon" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
