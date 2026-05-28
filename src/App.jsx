import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LeadsManagement from './components/LeadsManagement';
import AppointmentsVisits from './components/AppointmentsVisits';
import SiteMeasurements from './components/SiteMeasurements';
import DesignCoordination from './components/DesignCoordination';
import Quotations from './components/Quotations';
import NegotiationCenter from './components/NegotiationCenter';
import OrdersConfirmations from './components/OrdersConfirmations';
import Payments from './components/Payments';
import ProjectHandover from './components/ProjectHandover';
import TeamCollaboration from './components/TeamCollaboration';
import ReportsAnalytics from './components/ReportsAnalytics';
import NotificationsPage from './components/NotificationsPage';
import SettingsPage from './components/SettingsPage';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">
        <Header />
        <div className="dashboard-scroll">
          {activePage === 'dashboard' && <Dashboard setActivePage={setActivePage} />}
          {activePage === 'leads' && <LeadsManagement />}
          {activePage === 'appointments' && <AppointmentsVisits />}
          {activePage === 'measurements' && <SiteMeasurements />}
          {activePage === 'design' && <DesignCoordination />}
          {activePage === 'quotations' && <Quotations />}
          {activePage === 'negotiation' && <NegotiationCenter />}
          {activePage === 'orders' && <OrdersConfirmations />}
          {activePage === 'payments' && <Payments />}
          {activePage === 'handover' && <ProjectHandover />}
          {activePage === 'team' && <TeamCollaboration />}
          {activePage === 'analytics' && <ReportsAnalytics />}
          {activePage === 'notifications' && <NotificationsPage />}
          {activePage === 'settings' && <SettingsPage />}
        </div>
      </div>
    </div>
  );
}

export default App;
