import { BookOpen, Cpu, GraduationCap } from 'lucide-react';

const icons = { graduation: GraduationCap, cpu: Cpu, book: BookOpen };

export default function EducationCard({ item, index }) {
  const Icon = icons[item.icon] || GraduationCap;
  return (
    <article className="education-card surface-card">
      <span className="education-card__number">0{index + 1}</span>
      <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
      <div className="education-card__body">
        <span className="education-card__type">{item.shortTitle}</span>
        <h3>{item.title}</h3>
        {item.institution && <p className="education-card__institution">{item.institution}</p>}
        {item.duration && <p className="education-card__duration">{item.duration}</p>}
        {item.result && <span className="education-card__result">{item.result}</span>}
      </div>
    </article>
  );
}
