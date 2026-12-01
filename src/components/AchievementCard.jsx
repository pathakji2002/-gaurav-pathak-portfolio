export default function AchievementCard({ title, icon: Icon }) {
  return (
    <div className="achievement-card">
      <span className="achievement-card__icon">
        <Icon size={18} aria-hidden="true" />
      </span>
      <span>
        <span className="achievement-card__label">Recognition</span>
        <strong>{title}</strong>
      </span>
    </div>
  );
}
