import React, { useState } from 'react';
import { Search, Bell, X, User } from 'lucide-react';
import './Header.css';

const Header = ({ activePage = 'dashboard' }) => {
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const getBreadcrumbs = () => {
    switch (activePage) {
      case 'leads':
        return { parent: 'Pages / Leads', active: 'Leads' };
      case 'calling':
        return { parent: 'Pages / Calling', active: 'Calling Updates' };
      case 'appointments':
        return { parent: 'Pages / Appointments', active: 'Appointments' };
      case 'quotations':
        return { parent: 'Pages / Quotations', active: 'Quotations' };
      case 'projects':
        return { parent: 'Pages / Projects', active: 'Project Filing' };
      case 'payments':
        return { parent: 'Pages / Payments', active: 'Payment Collection' };
      case 'analytics':
        return { parent: 'Pages / Reports', active: 'Reports' };
      case 'notifications':
        return { parent: 'Pages / Notifications', active: 'Notifications' };
      case 'settings':
        return { parent: 'Pages / Settings', active: 'Settings' };
      default:
        return { parent: 'Pages / Dashboard', active: 'Dashboard' };
    }
  };

  const { parent, active } = getBreadcrumbs();

  return (
    <header className="header">
      {/* Breadcrumb Navigation on the Left */}
      <div className="header-left">
        <div className="breadcrumb">
          <span className="breadcrumb-parent">{parent}</span>
          <h2 className="breadcrumb-active">{active}</h2>
        </div>
      </div>

      {/* Action Controls on the Right */}
      <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="notification-center">
          <button className="icon-btn notification-btn" onClick={() => setIsNotifOpen(!isNotifOpen)}>
            <Bell size={20} />
            <span className="badge" style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              width: '8px',
              height: '8px',
              backgroundColor: '#ef4444',
              borderRadius: '50%',
              border: '2px solid white'
            }}></span>
          </button>
          
          {isNotifOpen && (
            <>
              <div className="notif-backdrop" onClick={() => setIsNotifOpen(false)} style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'transparent',
                zIndex: 999
              }}></div>
              <div className="notif-dropdown-overlay" style={{
                position: 'absolute',
                top: '50px',
                right: 0,
                width: '320px',
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                padding: '16px',
                zIndex: 1000,
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                  <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>Notifications</h4>
                  <button onClick={() => setIsNotifOpen(false)} style={{ color: '#94a3b8', cursor: 'pointer' }}><X size={16}/></button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ padding: '8px', borderRadius: '8px', background: '#eff6ff', fontSize: '12px' }}>
                    <strong>New Lead Assigned:</strong> globex Inc has been assigned to Stark Ind.
                    <div style={{ fontSize: '10px', color: '#64748b', marginTop: '4px' }}>5 mins ago</div>
                  </div>
                  <div style={{ padding: '8px', borderRadius: '8px', background: '#f0fdf4', fontSize: '12px' }}>
                    <strong>Appointment Confirmed:</strong> Site Visit with Mr. Kumar at 10:00 AM.
                    <div style={{ fontSize: '10px', color: '#64748b', marginTop: '4px' }}>1 hour ago</div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div style={{ width: '1px', height: '24px', backgroundColor: '#e2e8f0' }}></div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          <div className="header-avatar-circle" style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: '#312e81',
            color: '#c7d2fe',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '700',
            fontSize: '13px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            AK
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '13.5px', fontWeight: '600', color: '#0f172a', lineHeight: '1.2' }}>Akash</span>
            <span style={{ fontSize: '10.5px', color: '#64748b', marginTop: '2px' }}>Sales Coordinator</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
