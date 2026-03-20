import { HiChevronRight, HiLogout } from 'react-icons/hi';
import { IoFitness, IoBody, IoScale, IoCalendar, IoNotifications, IoMoon, IoShareSocial, IoHeart } from 'react-icons/io5';
import data from '../dummydata.json';
import './Profile.css';

const iconMap = {
  IoFitness,
  IoBody,
  IoScale,
  IoCalendar,
  IoNotifications,
  IoMoon,
  IoShareSocial,
  IoHeart
};

export default function Profile() {
  const { user, profile } = data;

  return (
    <div className="profile-page page-enter" id="page-profile">
      {/* Profile Card */}
      <div className="profile-card glass">
        <div className="profile-card__avatar">{user.initials}</div>
        <h1 className="profile-card__name">{user.name}</h1>
        <p className="profile-card__role">{user.role}</p>
        <div className="profile-card__stats">
          <div className="profile-stat">
            <div className="profile-stat__value">🔥 {user.stats.dayStreak}</div>
            <div className="profile-stat__label">Day Streak</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat__value">{user.stats.workouts}</div>
            <div className="profile-stat__label">Workouts</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat__value">{user.stats.calBurned}</div>
            <div className="profile-stat__label">Cal Burned</div>
          </div>
        </div>
      </div>

      {/* Body Stats */}
      <div className="profile-section glass animate-fade-in-up stagger-1">
        <h2 className="profile-section__title">Body Stats & Goals</h2>
        {profile.personalInfo.map((item, i) => {
          const Icon = iconMap[item.icon];
          return (
            <div className="profile-row" key={i}>
              <div className="profile-row__left">
                <div className="profile-row__icon" style={{ background: item.bg, color: item.color }}>
                  {Icon && <Icon />}
                </div>
                <div className="profile-row__info">
                  <span className="profile-row__label">{item.label}</span>
                  <span className="profile-row__value">{item.value}</span>
                </div>
              </div>
              <HiChevronRight className="profile-row__chevron" />
            </div>
          );
        })}
      </div>

      {/* Preferences */}
      <div className="profile-section glass animate-fade-in-up stagger-2">
        <h2 className="profile-section__title">Preferences</h2>
        {profile.preferences.map((pref, i) => {
          const Icon = iconMap[pref.icon];
          return (
            <div className="profile-row" key={i}>
              <div className="profile-row__left">
                <div className="profile-row__icon" style={{ background: pref.bg, color: pref.color }}>
                  {Icon && <Icon />}
                </div>
                <div className="profile-row__info">
                  <span className="profile-row__label">{pref.label}</span>
                </div>
              </div>
              <button className={`profile-toggle ${pref.on ? 'profile-toggle--on' : ''}`} aria-label={pref.label}>
                <div className="profile-toggle__knob" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Logout */}
      <button className="profile-logout animate-fade-in-up stagger-3" id="logout-btn">
        <HiLogout style={{ marginRight: '8px', verticalAlign: 'middle' }} />
        Sign Out
      </button>
    </div>
  );
}
