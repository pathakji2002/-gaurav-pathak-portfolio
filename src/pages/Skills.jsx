import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/portfolioData';
import usePageMeta from '../hooks/usePageMeta';

export default function Skills() {
  usePageMeta('Skills', 'Skills of Gaurav Pathak, including Advanced Excel, data handling, system analysis, communication and teamwork.');
  return (
    <div className="container page-content">
      <AnimatedSection className="page-intro">
        <p className="eyebrow">Tools &amp; strengths</p>
        <h1>Skills for the <span>everyday.</span></h1>
        <p className="page-intro__lead">
          A practical mix of computer skills, quality operations experience and collaborative ways of working.
        </p>
      </AnimatedSection>
      <AnimatedSection className="skills-note surface-card">
        <span className="skills-note__accent" />
        <p>Skills built through hands-on work, practice and an ongoing willingness to learn.</p>
      </AnimatedSection>
      <AnimatedSection className="section-space">
        <SectionHeading eyebrow="Areas of capability" title="A considered toolkit" />
        <div className="skills-grid">
          {skills.map((skill, index) => <SkillCard key={skill.label} skill={skill} index={index} />)}
        </div>
      </AnimatedSection>
      <AnimatedSection className="page-bottom-link">
        <span>See how these skills fit my experience.</span>
        <Link to="/experience">View experience <ArrowRight size={16} /></Link>
      </AnimatedSection>
    </div>
  );
}
