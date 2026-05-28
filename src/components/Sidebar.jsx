import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  Ruler, 
  PenTool, 
  FileText, 
  Briefcase, 
  ClipboardCheck, 
  CreditCard, 
  Key, 
  MessageSquare, 
  BarChart2, 
  Settings, 
  Bell
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activePage = 'dashboard', setActivePage = () => {} }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-box">SP</div>
        <div className="logo-text">
          <h1>StudioPro CRM</h1>
          <span>Enterprise Edition</span>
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
            <span>Leads Management</span>
          </li>
          <li
            className={activePage === 'appointments' ? 'active' : ''} 
            onClick={() => setActivePage('appointments')}
          >
            <CalendarCheck size={20} />
            <span>Appointments & Visits</span>
          </li>
          <li
            className={activePage === 'measurements' ? 'active' : ''} 
            onClick={() => setActivePage('measurements')}
          >
            <Ruler size={20} />
            <span>Site Measurement</span>
          </li>
          <li
            className={activePage === 'design' ? 'active' : ''} 
            onClick={() => setActivePage('design')}
          >
            <PenTool size={20} />
            <span>Design Coordination</span>
          </li>
          <li
            className={activePage === 'quotations' ? 'active' : ''} 
            onClick={() => setActivePage('quotations')}
          >
            <FileText size={20} />
            <span>Quotations</span>
          </li>
          <li
            className={activePage === 'negotiation' ? 'active' : ''} 
            onClick={() => setActivePage('negotiation')}
          >
            <Briefcase size={20} />
            <span>Negotiation Center</span>
          </li>
          <li
            className={activePage === 'orders' ? 'active' : ''} 
            onClick={() => setActivePage('orders')}
          >
            <ClipboardCheck size={20} />
            <span>Orders & Confirmations</span>
          </li>
          <li
            className={activePage === 'payments' ? 'active' : ''} 
            onClick={() => setActivePage('payments')}
          >
            <CreditCard size={20} />
            <span>Payments</span>
          </li>
          <li
            className={activePage === 'handover' ? 'active' : ''} 
            onClick={() => setActivePage('handover')}
          >
            <Key size={20} />
            <span>Project Handover</span>
          </li>
          <li
            className={activePage === 'team' ? 'active' : ''} 
            onClick={() => setActivePage('team')}
          >
            <MessageSquare size={20} />
            <span>Team Collaboration</span>
          </li>
          <li
            className={activePage === 'analytics' ? 'active' : ''} 
            onClick={() => setActivePage('analytics')}
          >
            <BarChart2 size={20} />
            <span>Reports & Analytics</span>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="support-divider">
          Support
        </div>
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
