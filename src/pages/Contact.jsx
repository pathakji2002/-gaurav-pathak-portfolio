import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ContactCard from '../components/ContactCard';
import SectionHeading from '../components/SectionHeading';
import { personalInfo } from '../data/portfolioData';
import usePageMeta from '../hooks/usePageMeta';

export default function Contact() {
  usePageMeta('Contact', 'Contact Gaurav Pathak by phone, email, or WhatsApp. Based in Nangloi, Delhi, India.');
  return (
    <div className="container page-content">
      <AnimatedSection className="page-intro">
        <p className="eyebrow">Let’s connect</p>
        <h1>Start a <span>conversation.</span></h1>
        <p className="page-intro__lead">
          For professional conversations or to learn more about my work, reach me through any of the options below.
        </p>
      </AnimatedSection>
      <AnimatedSection className="contact-layout section-space">
        <div className="contact-layout__details">
          <SectionHeading eyebrow="Contact details" title="I’m easy to reach." />
          <div className="contact-grid">
            <ContactCard icon={Phone} label="Phone" value={personalInfo.phone} href={personalInfo.phoneHref} />
            <ContactCard icon={Mail} label="Email" value={personalInfo.email} href={personalInfo.emailHref} />
            <ContactCard
              icon={MessageCircle}
              label="WhatsApp"
              value="Message me on WhatsApp"
              href={personalInfo.whatsappHref}
              external
            />
            <div className="contact-card contact-card--static surface-card">
              <span className="contact-card__icon"><MapPin size={21} /></span>
              <span className="contact-card__text">
                <span>Location</span>
                <strong>{personalInfo.location}</strong>
              </span>
            </div>
          </div>
        </div>
        <div className="contact-side">
          <div className="contact-side__orb" aria-hidden="true">GP<span>.</span></div>
          <p className="eyebrow">Gaurav Pathak</p>
          <h2>Let’s Connect &amp; Build Something Meaningful</h2>
          <p>Thoughtful work begins with understanding people, details and the problem at hand.</p>
          <a className="contact-side__email" href={personalInfo.emailHref}>
            Send an email <span aria-hidden="true">↗</span>
          </a>
        </div>
      </AnimatedSection>
    </div>
  );
}
