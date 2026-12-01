import { motion } from 'framer-motion';
import {
  Brain, ClipboardList, Database, Heart, MessageCircle, Monitor, Settings2, Table2, Users,
} from 'lucide-react';

const icons = {
  table: Table2,
  monitor: Monitor,
  database: Database,
  clipboard: ClipboardList,
  settings: Settings2,
  messages: MessageCircle,
  brain: Brain,
  users: Users,
  heart: Heart,
};

export default function SkillCard({ skill, index }) {
  const Icon = icons[skill.icon] || Settings2;
  return (
    <motion.article
      className="skill-card surface-card"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      whileHover={{ y: -5 }}
    >
      <span className="skill-card__icon"><Icon size={21} aria-hidden="true" /></span>
      <div>
        <h3>{skill.label}</h3>
        <p>{skill.category}</p>
      </div>
    </motion.article>
  );
}
