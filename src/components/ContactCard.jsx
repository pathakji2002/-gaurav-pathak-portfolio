import { ArrowUpRight } from 'lucide-react';

export default function ContactCard({ icon: Icon, label, value, href, external = false }) {
  return (
    <a
      className="contact-card surface-card"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <span className="contact-card__icon"><Icon size={21} aria-hidden="true" /></span>
      <span className="contact-card__text">
        <span>{label}</span>
        <strong>{value}</strong>
      </span>
      <ArrowUpRight className="contact-card__arrow" size={18} aria-hidden="true" />
    </a>
  );
}
