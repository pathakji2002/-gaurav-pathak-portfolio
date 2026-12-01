import { BookOpenCheck } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import EducationCard from '../components/EducationCard';
import SectionHeading from '../components/SectionHeading';
import { education } from '../data/portfolioData';
import usePageMeta from '../hooks/usePageMeta';

export default function Education() {
  usePageMeta('Education', 'Education and training of Gaurav Pathak, including BCA, an IoT course, and MCA appearing.');
  return (
    <div className="container page-content">
      <AnimatedSection className="page-intro">
        <p className="eyebrow">Learning &amp; education</p>
        <h1>Knowledge in <span>progress.</span></h1>
        <p className="page-intro__lead">
          Formal education and technical learning that support my professional development.
        </p>
      </AnimatedSection>
      <AnimatedSection className="education-note">
        <span className="education-note__icon"><BookOpenCheck size={20} /></span>
        <span>Learning is an ongoing part of my professional journey.</span>
      </AnimatedSection>
      <AnimatedSection className="education-list section-space">
        <SectionHeading eyebrow="Academic journey" title="Education & training" />
        <div className="education-grid">
          {education.map((item, index) => <EducationCard key={item.title} item={item} index={index} />)}
        </div>
      </AnimatedSection>
    </div>
  );
}
