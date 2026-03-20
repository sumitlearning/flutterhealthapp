import { HiBell } from 'react-icons/hi';
import data from '../dummydata.json';
import './DashboardHeader.css';

export default function DashboardHeader() {
  const now = new Date();
  const hour = now.getHours();
  let greeting = 'Good Morning';
  let emoji = '🌅';
  if (hour >= 12 && hour < 17) { greeting = 'Good Afternoon'; emoji = '☀️'; }
  else if (hour >= 17) { greeting = 'Good Evening'; emoji = '🌙'; }

  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="dashboard-header" id="dashboard-header">
      <div className="dashboard-header__left">
        <h1 className="dashboard-header__greeting">{greeting} {emoji}</h1>
        <p className="dashboard-header__date">{dateStr} • Let's crush your goals!</p>
      </div>
      <div className="dashboard-header__right">
        <button className="dashboard-header__notification" id="notification-btn" aria-label="Notifications">
          <HiBell />
          <span className="dashboard-header__badge"></span>
        </button>
        <div className="dashboard-header__avatar" id="user-avatar">
          {data.user.initials}
        </div>
      </div>
    </header>
  );
}
