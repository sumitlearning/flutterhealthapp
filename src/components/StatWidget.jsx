import { HiArrowUp, HiArrowDown } from 'react-icons/hi';
import { IoFootsteps, IoFlame, IoNavigate, IoTimer } from 'react-icons/io5';
import data from '../dummydata.json';
import './StatWidget.css';

const iconMap = {
  IoFootsteps,
  IoFlame,
  IoNavigate,
  IoTimer
};

export default function StatWidgets() {
  const widgets = data.dashboard.widgets;

  return (
    <div className="stat-widgets" id="stat-widgets">
      {widgets.map((w, i) => {
        const Icon = iconMap[w.icon];
        return (
          <div
            key={w.id}
            className={`stat-widget glass animate-fade-in-up stagger-${i + 1} stat-widget--${w.variant}`}
            id={`widget-${w.id}`}
          >
            <div className="stat-widget__icon-wrap">
              {Icon && <Icon />}
            </div>
            <div className="stat-widget__value">{w.value}</div>
            <div className="stat-widget__label">{w.label}</div>
            <span className={`stat-widget__trend stat-widget__trend--${w.trendDir}`}>
              {w.trendDir === 'up' ? <HiArrowUp /> : <HiArrowDown />}
              {w.trend}
            </span>
          </div>
        );
      })}
    </div>
  );
}
