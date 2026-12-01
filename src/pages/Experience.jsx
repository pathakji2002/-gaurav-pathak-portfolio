import { ArrowRight, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import ExperienceTimeline from '../components/ExperienceTimeline';
import SectionHeading from '../components/SectionHeading';
import usePageMeta from '../hooks/usePageMeta';

export default function Experience() {
  usePageMeta('Experience', 'Professional experience of Gaurav Pathak in quality complaints and data entry operations.');
  return (
    <div className="container page-content">
      <AnimatedSection className="page-intro">
        <p className="eyebrow">Experience & recognition</p>
        <h1>Work that <span>matters.</span></h1>
        <p className="page-intro__lead">
          Experience across customer quality complaints, record keeping and data operations.
        </p>
      </AnimatedSection>
      <AnimatedSection className="experience-summary surface-card">
        <div className="experience-summary__icon"><Trophy size={22} /></div>
        <div>
          <p className="eyebrow">A moment of recognition</p>
          <h2>R&amp;R “Going Extra Mile” Award</h2>
          <p>Recognized at Sakarni Plaster Ind. Pvt. Ltd.</p>
        </div>
      </AnimatedSection>
      <AnimatedSection className="section-space">
        <SectionHeading
          eyebrow="Professional journey"
          title="Experience timeline"
          description="The roles and responsibilities that have shaped my practical experience."
        />
        <ExperienceTimeline />
      </AnimatedSection>
      <AnimatedSection className="page-bottom-link">
        <span>Want to know more about my capabilities?</span>
        <Link to="/skills">Explore my skills <ArrowRight size={16} /></Link>
      </AnimatedSection>
    </div>
  );
}
