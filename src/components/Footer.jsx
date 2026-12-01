import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigation, personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__intro">
            <Link className="brand" to="/" aria-label="Gaurav Pathak home">
              GP<span>.</span>
            </Link>
            <p className="footer__name">Gaurav Pathak</p>
            <p className="footer__copy">
              Quality and complaint operations, data management, and a commitment to accuracy and learning.
            </p>
          </div>
          <div className="footer__navigation">
            <h2>Explore</h2>
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="footer__contact">
            <h2>Get in touch</h2>
            <a href={personalInfo.emailHref}>
              <Mail size={16} aria-hidden="true" />
              {personalInfo.email}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={personalInfo.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Gaurav Pathak. All rights reserved.</span>
          <span>Made with care, focused on what matters.</span>
        </div>
      </div>
    </footer>
  );
}
