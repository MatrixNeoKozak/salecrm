import React, { useState } from 'react';
import { Search, Bell, Clock, History, FileText, User as UserIcon, MapPin, Phone, Command, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-left">
        <div className="company-logo">
          <div className="logo-box">S</div>
          <span className="logo-text">SalesCRM</span>
        </div>
      </div>

      <div className="header-center">
        <div className={`global-search ${isSearchOpen ? 'active' : ''}`}>
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search leads, clients, phones, locations..." 
            onFocus={() => setIsSearchOpen(true)}
            onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)}
          />
          <div className="keyboard-shortcut">
            <Command size={14} /> K
          </div>

          {isSearchOpen && (
            <div className="search-dropdown">
              <div className="search-section">
                <span className="section-label">Recent Searches</span>
                <ul>
                  <li><History size={14}/> Aditi Sharma - 3BHK</li>
                  <li><History size={14}/> +91 98765 43210</li>
                  <li><History size={14}/> The Horizon Plot 42</li>
                </ul>
              </div>
              <div className="search-section">
                <span className="section-label">Search Types</span>
                <div className="search-tags">
                  <span className="search-tag"><UserIcon size={12}/> Leads</span>
                  <span className="search-tag"><UserIcon size={12}/> Clients</span>
                  <span className="search-tag"><Phone size={12}/> Phones</span>
                  <span className="search-tag"><MapPin size={12}/> Locations</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="header-right">
        <div className="notification-center">
          <button className="icon-btn notification-btn" onClick={() => setIsNotifOpen(!isNotifOpen)}>
            <Bell size={20} />
            <span className="badge"></span>
          </button>
          
          {isNotifOpen && (
            <>
              <div className="notif-backdrop" onClick={() => setIsNotifOpen(false)}></div>
              <div className="notif-dropdown-overlay">
                <div className="panel-header">
                  <h3>Notifications</h3>
                  <button className="close-btn" onClick={() => setIsNotifOpen(false)}><X size={18}/></button>
                </div>
                <div className="panel-content">
                  <div className="notif-item unread">
                    <div className="notif-icon bg-blue"><FileText size={16}/></div>
                    <div className="notif-details">
                      <p><strong>Design uploaded</strong> for Aditi Sharma</p>
                      <span>10 mins ago</span>
                    </div>
                  </div>
                  <div className="notif-item unread">
                    <div className="notif-icon bg-yellow"><FileText size={16}/></div>
                    <div className="notif-details">
                      <p><strong>Quote revised</strong> for Riverside Appt 3B</p>
                      <span>1 hour ago</span>
                    </div>
                  </div>
                  <div className="notif-item">
                    <div className="notif-icon bg-red"><Clock size={16}/></div>
                    <div className="notif-details">
                      <p><strong>Payment overdue</strong> for Mr. Gupta</p>
                      <span>2 days ago</span>
                    </div>
                  </div>
                  <div className="notif-item">
                    <div className="notif-icon bg-green"><UserIcon size={16}/></div>
                    <div className="notif-details">
                      <p><strong>Client viewed proposal</strong> (Horizon Plot 42)</p>
                      <span>Yesterday</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="user-profile">
          <div className="profile-info">
            <span className="user-name">Rahul Verma</span>
            <span className="user-role">Sales Manager</span>
          </div>
          <div className="profile-pic-container">
            <img src="https://i.pravatar.cc/150?img=11" alt="User" />
            <div className="online-status"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
