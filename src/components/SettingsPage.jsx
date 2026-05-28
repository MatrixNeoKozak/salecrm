import React, { useState } from 'react';
import { Settings, User, Bell, Shield, Palette, Save } from 'lucide-react';
import './SettingsPage.css';

const SettingsPage = () => {
  const [profile, setProfile] = useState({
    name: 'Administrator',
    email: 'admin@studiopro.com',
    role: 'Lead Coordinator'
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    desktopAlerts: true,
    weeklyDigest: false
  });

  const [theme, setTheme] = useState('standard');

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p>Configure your workspace, notifications, profile credentials, and system settings</p>
        </div>
      </div>

      <div className="settings-container-grid">
        {/* Left Side: General Profile Settings */}
        <div className="settings-box">
          <div className="panel-header">
            <h3><User size={18} /> User Profile</h3>
          </div>
          <div className="settings-body">
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>System Role</label>
              <input type="text" className="form-input" disabled value={profile.role} />
            </div>
          </div>
        </div>

        {/* Right Side: Preference Settings */}
        <div className="settings-box">
          <div className="panel-header">
            <h3><Bell size={18} /> Preferences & Theme</h3>
          </div>
          <div className="settings-body">
            <div className="settings-preference-item">
              <div>
                <h4>Email Alerts</h4>
                <p>Receive summaries of newly assigned leads</p>
              </div>
              <input 
                type="checkbox" 
                className="ios-switch" 
                checked={notifications.emailAlerts}
                onChange={(e) => setNotifications({ ...notifications, emailAlerts: e.target.checked })}
              />
            </div>

            <div className="settings-preference-item">
              <div>
                <h4>Desktop Notifications</h4>
                <p>Show desktop banners for urgent chat mentions</p>
              </div>
              <input 
                type="checkbox" 
                className="ios-switch" 
                checked={notifications.desktopAlerts}
                onChange={(e) => setNotifications({ ...notifications, desktopAlerts: e.target.checked })}
              />
            </div>

            <div className="form-group" style={{ marginTop: '20px' }}>
              <label><Palette size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> Theme Mode</label>
              <select className="form-select" value={theme} onChange={(e) => setTheme(e.target.value)}>
                <option value="standard">StudioPro Navy (Default)</option>
                <option value="emerald">Classic Emerald</option>
                <option value="dark">Deep Space (Dark Theme)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="settings-save-row" style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn-primary" style={{ gap: '8px' }}>
          <Save size={16} /> Save Configuration
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
