import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Award, BriefcaseBusiness, Database, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { personalInfo } from '../data/portfolioData';
import usePageMeta from '../hooks/usePageMeta';

export default function Home() {
  const reduceMotion = useReducedMotion();
  usePageMeta(
    'Portfolio',
    'Explore the professional journey, experience, and skills of Gaurav Pathak in quality operations and data management.',
  );

  return (
    <>
      <section className="hero container">
        <div className="hero__ambient hero__ambient--one" aria-hidden="true" />
        <div className="hero__ambient hero__ambient--two" aria-hidden="true" />
        <div className="hero__content">
          <motion.p
            className="eyebrow hero__eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="status-dot" /> Hello, I’m
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            Gaurav
            <span>Pathak<span className="hero__period">.</span></span>
          </motion.h1>
          <motion.p
            className="hero__subtitle"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            Quality &amp; Complaint Operations <span>·</span> Data Management <span>·</span> Advanced Excel
          </motion.p>
          <motion.p
            className="hero__intro"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
          >
            {personalInfo.intro}
          </motion.p>
          <motion.div
            className="hero__actions"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
          >
            <Button to="/experience">Explore My Journey</Button>
            <Button to="/contact" variant="secondary">Contact Me</Button>
            <a className="hero__whatsapp" href={personalInfo.whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp me <ArrowRight size={15} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
        <motion.div
          className="hero__visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.18 }}
        >
          <div className="orbit orbit--outer" aria-hidden="true" />
          <div className="orbit orbit--inner" aria-hidden="true" />
          <motion.div
            className="profile-orb"
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {personalInfo.profileImage ? (
              <img src={personalInfo.profileImage} alt="Gaurav Pathak" />
            ) : (
              <span className="profile-orb__initials" aria-label="Gaurav Pathak initials">GP</span>
            )}
            <span className="profile-orb__spark profile-orb__spark--one" />
            <span className="profile-orb__spark profile-orb__spark--two" />
          </motion.div>
          <div className="floating-label floating-label--top"><BriefcaseBusiness size={15} /> Quality Operations</div>
          <div className="floating-label floating-label--bottom"><MapPin size={15} /> Delhi, India</div>
          <div className="hero__visual-caption">Accuracy in every detail.</div>
        </motion.div>
        <a href="#highlights" className="scroll-cue">
          <span>Scroll to discover</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>

      <AnimatedSection id="highlights" className="highlights-section section-space container">
        <div className="highlights-section__heading">
          <SectionHeading
            eyebrow="A little about my work"
            title="Grounded in care. Driven by clarity."
            description="A professional journey shaped by careful records, customer concerns and the people behind every process."
          />
        </div>
        <div className="highlights-grid">
          <article className="highlight-card surface-card">
            <span className="highlight-card__icon"><BriefcaseBusiness size={21} /></span>
            <span className="highlight-card__label">Current focus</span>
            <h3>Quality &amp; complaint handling</h3>
            <p>Investigating concerns, maintaining records and working alongside quality and production teams.</p>
          </article>
          <article className="highlight-card surface-card">
            <span className="highlight-card__icon"><Database size={21} /></span>
            <span className="highlight-card__label">Working with information</span>
            <h3>Data with accuracy</h3>
            <p>Experience in data entry, record verification, documentation and computer-based work.</p>
          </article>
          <article className="highlight-card surface-card">
            <span className="highlight-card__icon"><Award size={21} /></span>
            <span className="highlight-card__label">Recognition</span>
            <h3>Going the extra mile</h3>
            <p>Recognized with the R&amp;R Going Extra Mile Award at Sakarni Plaster Ind. Pvt. Ltd.</p>
          </article>
        </div>
      </AnimatedSection>

      <AnimatedSection className="home-cta container section-space">
        <div className="home-cta__panel">
          <div>
            <p className="eyebrow">The next chapter</p>
            <h2>Good work starts with a conversation.</h2>
            <p>Explore my experience or get in touch to connect.</p>
          </div>
          <Link className="round-link" to="/contact" aria-label="Go to contact page">
            <ArrowRight size={23} />
          </Link>
        </div>
      </AnimatedSection>
    </>
  );
}
