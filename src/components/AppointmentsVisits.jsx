import React, { useState } from 'react';
import { Plus, Search, Calendar as CalendarIcon, MapPin, Clock, User, Filter, CheckCircle, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import './AppointmentsVisits.css';

const AppointmentsVisits = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const appointments = [
    {
      id: 1,
      title: 'Site Visit - The Horizon',
      client: 'Arjun Mehta',
      type: 'Site Visit',
      date: 'Today',
      time: '14:00 - 15:30',
      location: 'Plot 42, Sector 15',
      status: 'confirmed'
    },
    {
      id: 2,
      title: 'Initial Consultation',
      client: 'Priya Sharma',
      type: 'Meeting',
      date: 'Today',
      time: '16:00 - 17:00',
      location: 'Main Office',
      status: 'pending'
    },
    {
      id: 3,
      title: 'Design Finalization',
      client: 'Rahul Gupta',
      type: 'Discussion',
      date: 'Tomorrow',
      time: '11:00 - 12:30',
      location: 'Virtual',
      status: 'confirmed'
    }
  ];

  return (
    <div className="appointments-visits-page">
      {/* HEADER SECTION */}
      <div className="page-header">
        <div className="header-title">
          <h1>Appointments & Visits</h1>
          <p>Manage your schedule and upcoming client meetings</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <Plus size={16} />
            New Appointment
          </button>
        </div>
      </div>

      {/* METRICS SECTION */}
      <div className="metrics-row">
        <div className="metric-card">
          <div className="metric-info">
            <h3>Total Appointments</h3>
            <span className="metric-value">42</span>
          </div>
          <div className="metric-icon bg-purple-light">
            <CalendarIcon size={24} className="text-purple" />
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h3>Total Visits Planned</h3>
            <span className="metric-value">15</span>
          </div>
          <div className="metric-icon bg-indigo-light">
            <MapPin size={24} className="text-indigo" />
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h3>Today's Visits</h3>
            <span className="metric-value">4</span>
          </div>
          <div className="metric-icon bg-blue-light">
            <MapPin size={24} className="text-blue" />
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h3>Pending Approvals</h3>
            <span className="metric-value">2</span>
          </div>
          <div className="metric-icon bg-yellow-light">
            <Clock size={24} className="text-yellow" />
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-info">
            <h3>Completed This Week</h3>
            <span className="metric-value">18</span>
          </div>
          <div className="metric-icon bg-green-light">
            <CheckCircle size={24} className="text-green" />
          </div>
        </div>
      </div>

      {/* MAIN CONTENT SPLIT */}
      <div className="main-split">
        {/* AGENDA LIST */}
        <div className="agenda-section">
          <div className="agenda-header">
            <div className="tabs">
              <button 
                className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
                onClick={() => setActiveTab('upcoming')}
              >
                Upcoming
              </button>
              <button 
                className={`tab ${activeTab === 'past' ? 'active' : ''}`}
                onClick={() => setActiveTab('past')}
              >
                Past
              </button>
            </div>
            <div className="agenda-tools">
              <div className="search-bar">
                <Search size={16} />
                <input type="text" placeholder="Search appointments..." />
              </div>
              <button className="btn-icon">
                <Filter size={18} />
              </button>
            </div>
          </div>

          <div className="appointments-list">
            {appointments.map(apt => (
              <div className="appointment-card-large" key={apt.id}>
                <div className="apt-time-column">
                  <span className="apt-date">{apt.date}</span>
                  <span className="apt-time">{apt.time}</span>
                </div>
                <div className="apt-details-column">
                  <div className="apt-title-row">
                    <h4>{apt.title}</h4>
                    <span className={`status-badge ${apt.status}`}>{apt.status}</span>
                  </div>
                  <div className="apt-meta-row">
                    <span className="meta-item"><User size={14} /> {apt.client}</span>
                    <span className="meta-item"><MapPin size={14} /> {apt.location}</span>
                  </div>
                </div>
                <div className="apt-actions-column">
                  <button className="btn-outline-small">Reschedule</button>
                  <button className="btn-primary-small">Complete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CALENDAR WIDGET */}
        <div className="calendar-widget-section">
          <div className="calendar-header">
            <h3>Calendar View</h3>
            <div className="month-controls" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-secondary)' }}><ChevronLeft size={16} /></button>
              <span className="month-display" style={{ margin: 0 }}>May 2026</span>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-secondary)' }}><ChevronRight size={16} /></button>
            </div>
          </div>
          <div className="calendar-body">
            <div className="actual-calendar">
              <div className="calendar-weekdays">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
              </div>
              <div className="calendar-days">
                <span className="empty-day"></span><span className="empty-day"></span><span className="empty-day"></span><span className="empty-day"></span><span className="empty-day"></span>
                <span>1</span><span>2</span>
                <span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>
                <span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span className="has-event">15</span><span>16</span>
                <span>17</span><span>18</span><span>19</span><span className="active-day">20</span><span>21</span><span>22</span><span>23</span>
                <span>24</span><span>25</span><span>26</span><span>27</span><span>28</span><span>29</span><span>30</span>
                <span>31</span>
              </div>
            </div>
            
            <div className="upcoming-summary">
              <h4>Quick Summary</h4>
              <ul>
                <li><strong>Tomorrow:</strong> 3 Site Visits</li>
                <li><strong>Friday:</strong> 1 Office Meeting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsVisits;
