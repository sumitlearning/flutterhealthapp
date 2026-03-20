import { HiArrowUp, HiArrowDown } from 'react-icons/hi';
import { IoFootsteps, IoFlame, IoTimer, IoBody } from 'react-icons/io5';
import data from '../dummydata.json';
import './Analytics.css';

const iconMap = {
  IoFootsteps,
  IoFlame,
  IoTimer,
  IoBody
};

export default function Analytics() {
  const { periods, metrics, chartData, topWorkouts, bodyMetrics } = data.analytics;

  return (
    <div className="analytics-page page-enter" id="page-analytics">
      <div className="analytics-page__header">
        <h1 className="analytics-page__title">Fitness Stats</h1>
        <p className="analytics-page__subtitle">Track your progress & performance</p>
      </div>

      <div className="analytics-tabs">
        {periods.map((p, i) => (
          <button
            key={p}
            className={`analytics-tab ${i === 1 ? 'analytics-tab--active' : ''}`}
            id={`tab-${p.toLowerCase().replace(' ', '-')}`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="analytics-metrics">
        {metrics.map((m, i) => (
          <div key={i} className={`analytics-metric glass animate-fade-in-up stagger-${i + 1}`}>
            <div className="analytics-metric__label">{m.label}</div>
            <div className="analytics-metric__value">{m.value}</div>
            <span className={`analytics-metric__change analytics-metric__change--${m.dir}`}>
              {m.dir === 'up' ? <HiArrowUp /> : <HiArrowDown />}
              {m.change}
            </span>
          </div>
        ))}
      </div>

      <div className="analytics-chart glass animate-fade-in-up stagger-5">
        <h2 className="analytics-chart__title">Calories Burned This Week</h2>
        <div className="analytics-chart__bars">
          {chartData.map((d, i) => (
            <div className="analytics-chart__bar-group" key={i}>
              <div
                className="analytics-chart__bar"
                style={{
                  height: `${d.height}%`,
                  background: d.color,
                  opacity: 0.85,
                }}
              />
              <span className="analytics-chart__bar-label">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="analytics-pages glass animate-fade-in-up stagger-6">
        <h2 className="analytics-pages__title">Top Workouts by Calories</h2>
        {topWorkouts.map((workout, i) => (
          <div className="analytics-page-row" key={i}>
            <div className="analytics-page-row__left">
              <span className="analytics-page-row__rank">{i + 1}</span>
              <span className="analytics-page-row__name">{workout.name}</span>
            </div>
            <span className="analytics-page-row__views">{workout.views}</span>
          </div>
        ))}
      </div>

      <div className="analytics-sources glass animate-fade-in-up stagger-7">
        <h2 className="analytics-sources__title">Daily Goals Progress</h2>
        {bodyMetrics.map((src, i) => {
          const Icon = iconMap[src.icon];
          return (
            <div className="analytics-source" key={i}>
              <div className="analytics-source__icon" style={{ background: src.bg, color: src.color }}>
                {Icon && <Icon />}
              </div>
              <div className="analytics-source__info">
                <div className="analytics-source__name">{src.name}</div>
                <div className="analytics-source__bar-bg">
                  <div
                    className="analytics-source__bar-fill"
                    style={{ width: `${src.pct}%`, background: src.color }}
                  />
                </div>
              </div>
              <span className="analytics-source__pct">{src.pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
