import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Activity from './pages/Activity';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import './App.css';

const pages = {
  dashboard: Dashboard,
  analytics: Analytics,
  activity: Activity,
  profile: Profile,
  contact: Contact,
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const ActiveComponent = pages[activePage];

  return (
    <div className="app" id="app-root">
      <div className="app__content">
        <ActiveComponent key={activePage} />
      </div>
      <Navbar activePage={activePage} onNavigate={setActivePage} />
    </div>
  );
}
