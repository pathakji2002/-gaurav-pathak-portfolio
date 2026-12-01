import { motion } from 'framer-motion';
import { Compass, Eye, HeartHandshake, Lightbulb, Target } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import { careerObjective, personalInfo, strengths } from '../data/portfolioData';
import usePageMeta from '../hooks/usePageMeta';

const approach = [
  { icon: Eye, title: 'Notice the details', text: 'Work carefully with records and quality information, so important details are not overlooked.' },
  { icon: HeartHandshake, title: 'Work together', text: 'Coordinate with colleagues and communicate clearly when addressing customer concerns.' },
  { icon: Lightbulb, title: 'Keep learning', text: 'Stay open to new responsibilities and build skills through practical experience.' },
];

export default function About() {
  usePageMeta('About', 'Learn about Gaurav Pathak, his career objective, professional strengths, and approach to work.');

  return (
    <div className="container page-content">
      <AnimatedSection className="page-intro">
        <p className="eyebrow">A little context</p>
        <h1>About <span>me.</span></h1>
        <p className="page-intro__lead">
          A detail-focused professional bringing together experience in quality complaint handling and data operations.
        </p>
      </AnimatedSection>

      <AnimatedSection className="about-overview surface-card">
        <div className="about-overview__mark">GP<span>.</span></div>
        <div>
          <p className="eyebrow">About me</p>
          <h2>Careful work. Clear communication. Room to grow.</h2>
          <p>
            I’m Gaurav Pathak, based in {personalInfo.location}. My professional experience includes supporting
            customer quality complaints, maintaining records and carrying out data-entry work. I value accuracy,
            teamwork, practical problem-solving and continuous learning.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="objective-section section-space">
        <div className="objective-section__icon"><Target size={23} /></div>
        <div>
          <SectionHeading eyebrow="Where I’m headed" title="Career objective" />
          <p className="objective-section__text">{careerObjective}</p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-space">
        <SectionHeading
          eyebrow="What I bring"
          title="Professional strengths"
          description="Practical strengths I value and bring to the way I work."
        />
        <div className="strengths-grid">
          {strengths.map((strength, index) => (
            <motion.div
              className="strength-chip"
              key={strength}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <span>0{index + 1}</span>{strength}
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-space">
        <SectionHeading
          eyebrow="How I work"
          title="My approach to work"
          description="A thoughtful approach that keeps people, accuracy and steady improvement in view."
        />
        <div className="approach-grid">
          {approach.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              className="approach-card surface-card"
              key={title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <span className="icon-tile"><Icon size={21} /></span>
              <span className="approach-card__number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
