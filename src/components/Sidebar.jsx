import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  UserCheck, 
  FileText, 
  FolderGit, 
  Wallet,
  BarChart2, 
  Settings, 
  Bell
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activePage = 'dashboard', setActivePage = () => {} }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-text">
          <h1>SalesCRM</h1>
          <span>Construction Workflow</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li 
            className={activePage === 'dashboard' ? 'active' : ''} 
            onClick={() => setActivePage('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </li>
          <li 
            className={activePage === 'leads' ? 'active' : ''} 
            onClick={() => setActivePage('leads')}
          >
            <Users size={20} />
            <span>Lead Management</span>
          </li>
          <li
            className={activePage === 'appointments' ? 'active' : ''} 
            onClick={() => setActivePage('appointments')}
          >
            <CalendarCheck size={20} />
            <span>Appointments</span>
          </li>
          <li
            className={activePage === 'quotations' ? 'active' : ''} 
            onClick={() => setActivePage('quotations')}
          >
            <FileText size={20} />
            <span>Quotations</span>
          </li>
          <li
            className={activePage === 'projects' ? 'active' : ''} 
            onClick={() => setActivePage('projects')}
          >
            <FolderGit size={20} />
            <span>Project Filing</span>
          </li>
          <li
            className={activePage === 'payments' ? 'active' : ''} 
            onClick={() => setActivePage('payments')}
          >
            <Wallet size={20} />
            <span>Payment Collection</span>
          </li>
          <li
            className={activePage === 'analytics' ? 'active' : ''} 
            onClick={() => setActivePage('analytics')}
          >
            <BarChart2 size={20} />
            <span>Reports</span>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <ul className="footer-links">
          <li
            className={activePage === 'notifications' ? 'active' : ''} 
            onClick={() => setActivePage('notifications')}
          >
            <Bell size={18} />
            <span>Notifications</span>
          </li>
          <li
            className={activePage === 'settings' ? 'active' : ''} 
            onClick={() => setActivePage('settings')}
          >
            <Settings size={18} />
            <span>Settings</span>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
