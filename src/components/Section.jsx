import { useState } from 'react';
import { HiLightningBolt } from 'react-icons/hi';
import { IoFitness, IoBicycle, IoBarbell, IoBody } from 'react-icons/io5';
import data from '../dummydata.json';
import './Section.css';

const iconMap = {
  IoFitness,
  HiLightningBolt,
  IoBicycle,
  IoBody,
  IoBarbell
};

/* ---- Section 1: Today's Workouts ---- */
export function RecentActivity({ stagger }) {
  const workoutItems = data.dashboard.todayWorkouts;

  return (
    <div className={`section animate-fade-in-up stagger-${stagger}`} id="section-activity">
      <div className="section__card glass">
        <div className="section__header">
          <h2 className="section__title">Today's Workouts</h2>
          <button className="section__action">See All</button>
        </div>
        <div className="activity-list">
          {workoutItems.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <div className="activity-item" key={i}>
                <div
                  className="activity-item__avatar"
                  style={{ background: item.color }}
                >
                  {Icon && <Icon />}
                </div>
                <div className="activity-item__content">
                  <div className="activity-item__text">{item.text}</div>
                  <div className="activity-item__time">{item.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---- Section 2: Weekly Progress Chart ---- */
const chartPoints = data.dashboard.weeklyChart.points;
const chartStats = data.dashboard.weeklyChart.stats;

const chartMax = 13000;
const chartW = 320;
const chartH = 160;
const padL = 38;
const padR = 10;
const padT = 10;
const padB = 28;
const plotW = chartW - padL - padR;
const plotH = chartH - padT - padB;

function toX(i) { return padL + (i / (chartPoints.length - 1)) * plotW; }
function toY(v) { return padT + plotH - (v / chartMax) * plotH; }

const linePath = chartPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(p.value).toFixed(1)}`).join(' ');
const areaPath = `${linePath} L${toX(chartPoints.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${padL},${(padT + plotH).toFixed(1)} Z`;

const yTicks = [0, 4000, 8000, 12000];

export function PerformanceChart({ stagger }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className={`section animate-fade-in-up stagger-${stagger}`} id="section-chart">
      <div className="section__card glass">
        <div className="section__header">
          <h2 className="section__title">Weekly Steps</h2>
          <button className="section__action">This Week</button>
        </div>

        <div className="perf-chart">
          <svg viewBox={`0 0 ${chartW} ${chartH}`} className="perf-chart__svg">
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00b894" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#00cec9" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00b894" />
                <stop offset="100%" stopColor="#00cec9" />
              </linearGradient>
            </defs>

            {yTicks.map(v => (
              <line key={v} x1={padL} y1={toY(v)} x2={chartW - padR} y2={toY(v)}
                stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
            ))}

            {yTicks.map(v => (
              <text key={v} x={padL - 6} y={toY(v) + 3}
                fill="#5a5e78" fontSize="8" textAnchor="end" fontFamily="Inter, sans-serif">
                {v >= 1000 ? `${v / 1000}k` : v}
              </text>
            ))}

            <path d={areaPath} fill="url(#areaGrad)" />
            <path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" />

            {chartPoints.map((p, i) => (
              <g key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer' }}>
                <circle cx={toX(i)} cy={toY(p.value)} r="12" fill="transparent" />
                <circle cx={toX(i)} cy={toY(p.value)}
                  r={hovered === i ? 5 : 3}
                  fill={hovered === i ? '#00cec9' : '#00b894'}
                  stroke={hovered === i ? 'rgba(0,206,201,0.3)' : 'none'}
                  strokeWidth="4"
                  style={{ transition: 'all 0.2s ease' }} />
                {hovered === i && (
                  <>
                    <line x1={toX(i)} y1={toY(p.value) + 8} x2={toX(i)} y2={padT + plotH}
                      stroke="rgba(0,206,201,0.2)" strokeWidth="1" strokeDasharray="3 2" />
                    <rect x={toX(i) - 28} y={toY(p.value) - 24} width="56" height="18"
                      rx="4" fill="rgba(15,18,37,0.9)" stroke="rgba(0,206,201,0.3)"
                      strokeWidth="0.5" />
                    <text x={toX(i)} y={toY(p.value) - 12}
                      fill="#00cec9" fontSize="9" fontWeight="600" textAnchor="middle"
                      fontFamily="Inter, sans-serif">
                      {p.value.toLocaleString()}
                    </text>
                  </>
                )}
              </g>
            ))}

            {chartPoints.map((p, i) => (
              <text key={i} x={toX(i)} y={chartH - 4}
                fill="#5a5e78" fontSize="8" textAnchor="middle" fontFamily="Inter, sans-serif">
                {p.day}
              </text>
            ))}
          </svg>
        </div>

        <div className="perf-chart__stats">
          {chartStats.map((stat, i) => (
            <div className="perf-chart__stat" key={i}>
              <span className={`perf-chart__stat-value ${stat.isTrend && stat.trendDir === 'up' ? 'perf-chart__stat-value--up' : ''}`}>
                {stat.value}
              </span>
              <span className="perf-chart__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- Section 3: Quick Start ---- */
export function QuickActions({ stagger }) {
  const quickWorkouts = data.dashboard.quickStart;

  return (
    <div className={`section animate-fade-in-up stagger-${stagger}`} id="section-actions">
      <div className="section__card glass">
        <div className="section__header">
          <h2 className="section__title">Quick Start</h2>
        </div>
        <div className="quick-actions">
          {quickWorkouts.map((action, i) => {
            const Icon = iconMap[action.icon];
            return (
              <button className="quick-action" key={i} id={`action-${action.label.toLowerCase()}`}>
                <div
                  className="quick-action__icon"
                  style={{ background: action.bg, color: action.color }}
                >
                  {Icon && <Icon />}
                </div>
                <span className="quick-action__label">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---- Section 4: Health Tips ---- */
export function Notifications({ stagger }) {
  const healthTips = data.dashboard.healthTips;

  return (
    <div className={`section animate-fade-in-up stagger-${stagger}`} id="section-notifications">
      <div className="section__card glass">
        <div className="section__header">
          <h2 className="section__title">Health Tips</h2>
          <button className="section__action">Dismiss All</button>
        </div>
        <div className="notification-list">
          {healthTips.map((n, i) => (
            <div className="notification-item" key={i}>
              <div className={`notification-item__dot notification-item__dot--${n.type}`}></div>
              <div className="notification-item__content">
                <div className="notification-item__title">{n.title}</div>
                <div className="notification-item__desc">{n.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
