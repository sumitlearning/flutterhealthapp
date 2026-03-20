import { HiHome, HiChartBar, HiLightningBolt, HiUser, HiChat } from 'react-icons/hi';
import './Navbar.css';

const tabs = [
  { id: 'dashboard', label: 'Home', icon: HiHome },
  { id: 'analytics', label: 'Stats', icon: HiChartBar },
  { id: 'activity', label: 'Workouts', icon: HiLightningBolt },
  { id: 'profile', label: 'Profile', icon: HiUser },
  { id: 'contact', label: 'Contact', icon: HiChat },
];

export default function Navbar({ activePage, onNavigate }) {
  return (
    <nav className="navbar" id="main-navbar">
      <ul className="navbar__list">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <button
              className={`navbar__item ${activePage === tab.id ? 'navbar__item--active' : ''}`}
              onClick={() => onNavigate(tab.id)}
              id={`nav-${tab.id}`}
              aria-label={tab.label}
            >
              <tab.icon className="navbar__icon" />
              <span className="navbar__label">{tab.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
