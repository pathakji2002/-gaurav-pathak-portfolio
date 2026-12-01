import { motion } from 'framer-motion';
import { Building2, CalendarDays, Check, Factory, Database, Trophy } from 'lucide-react';
import AchievementCard from './AchievementCard';

const icons = { factory: Factory, database: Database };

export default function ExperienceCard({ experience, index }) {
  const OrganizationIcon = icons[experience.icon] || Building2;
  return (
    <motion.article
      className="experience-card surface-card"
      initial={{ opacity: 0, x: index % 2 === 0 ? -12 : 12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div className="experience-card__top">
        <div className="icon-tile">
          <OrganizationIcon size={22} aria-hidden="true" />
        </div>
        <span className="experience-card__index">0{index + 1}</span>
      </div>
      <h3>{experience.company}</h3>
      <p className="experience-card__role">{experience.department}</p>
      <p className="experience-card__duration">
        <CalendarDays size={15} aria-hidden="true" />
        {experience.duration}
      </p>
      <ul className="experience-card__list">
        {experience.responsibilities.map((responsibility) => (
          <li key={responsibility}>
            <Check size={15} aria-hidden="true" />
            <span>{responsibility}</span>
          </li>
        ))}
      </ul>
      {experience.achievement && (
        <AchievementCard title={experience.achievement} icon={Trophy} />
      )}
    </motion.article>
  );
}
