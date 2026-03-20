import { IoFitness, IoBicycle, IoBarbell, IoBody, IoFootsteps } from 'react-icons/io5';
import data from '../dummydata.json';
import './Activity.css';

const iconMap = {
  IoFitness,
  IoBicycle,
  IoBarbell,
  IoBody,
  IoFootsteps
};

export default function Activity() {
  const { filters, timeline } = data.activity;

  return (
    <div className="activity-page page-enter" id="page-activity">
      <div className="activity-page__header">
        <h1 className="activity-page__title">Workouts</h1>
        <p className="activity-page__subtitle">Your exercise history & log</p>
      </div>

      <div className="activity-filters">
        {filters.map((f, i) => (
          <button
            key={f}
            className={`activity-filter ${i === 0 ? 'activity-filter--active' : ''}`}
            id={`filter-${f.toLowerCase()}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="activity-timeline">
        {timeline.map((group, gi) => (
          <div className={`activity-group animate-fade-in-up stagger-${gi + 1}`} key={gi}>
            <div className="activity-group__date">{group.date}</div>
            {group.entries.map((entry, ei) => {
              const Icon = iconMap[entry.icon];
              return (
                <div className="activity-entry glass" key={ei}>
                  <div
                    className="activity-entry__icon"
                    style={{ background: entry.iconBg, color: entry.iconColor }}
                  >
                    {Icon && <Icon />}
                  </div>
                  <div className="activity-entry__content">
                    <div className="activity-entry__title">{entry.title}</div>
                    <div className="activity-entry__desc">{entry.desc}</div>
                    <div className="activity-entry__time">{entry.time}</div>
                  </div>
                  <span className={`activity-entry__badge activity-entry__badge--${entry.badge}`}>
                    {entry.badgeText}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
