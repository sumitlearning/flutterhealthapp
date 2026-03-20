import DashboardHeader from '../components/DashboardHeader';
import StatWidgets from '../components/StatWidget';
import { RecentActivity, PerformanceChart, QuickActions, Notifications } from '../components/Section';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <main className="dashboard-page page-enter" id="page-dashboard">
      <DashboardHeader />

      <div className="dashboard-page__widgets">
        <StatWidgets />
      </div>

      <div className="dashboard-page__sections">
        <RecentActivity stagger={5} />
        <PerformanceChart stagger={6} />
        <QuickActions stagger={7} />
        <Notifications stagger={8} />
      </div>
    </main>
  );
}
