import { experiences } from '../data/portfolioData';
import ExperienceCard from './ExperienceCard';

export default function ExperienceTimeline() {
  return (
    <div className="experience-timeline">
      {experiences.map((experience, index) => (
        <div className="experience-timeline__item" key={experience.company}>
          <span className="experience-timeline__dot" aria-hidden="true" />
          <ExperienceCard experience={experience} index={index} />
        </div>
      ))}
    </div>
  );
}
