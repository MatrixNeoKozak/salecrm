import React, { useState } from 'react';
import { Target, CalendarDays, TrendingUp, CheckCircle2, Wallet, AlertTriangle, Users, ChevronRight } from 'lucide-react';
import StatCard from './StatCard';
import SiteVisitCard from './SiteVisitCard';
import LeadTemperature from './LeadTemperature';
import CollectionRiskMatrix from './CollectionRiskMatrix';
import './Dashboard.css';

const Dashboard = ({ setActivePage }) => {
  const getTodayString = () => new Date().toISOString().split('T')[0];
  
  const [fromDate, setFromDate] = useState(getTodayString());
  const [toDate, setToDate] = useState(getTodayString());

  return (
    <div className="dashboard">
      
      {/* DATE FILTER STRIP */}
      <div className="dashboard-date-filters" style={{ 
        display: 'flex', 
        justifyContent: 'center',
        gap: '1.5rem', 
        padding: '1rem 1.5rem', 
        alignItems: 'center',
        marginBottom: '1.5rem',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid var(--border-color)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
      }}>
        <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <label htmlFor="fromDate" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>From:</label>
          <input 
            type="date" 
            id="fromDate" 
            value={fromDate} 
            onChange={(e) => setFromDate(e.target.value)}
            style={{ 
              padding: '0.5rem 0.75rem', 
              borderRadius: '8px', 
              border: '1px solid var(--border-color)', 
              backgroundColor: '#ffffff', 
              color: 'var(--text-primary)',
              outline: 'none',
              fontFamily: 'inherit'
            }}
          />
        </div>
        <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <label htmlFor="toDate" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>To:</label>
          <input 
            type="date" 
            id="toDate" 
            value={toDate} 
            onChange={(e) => setToDate(e.target.value)}
            style={{ 
              padding: '0.5rem 0.75rem', 
              borderRadius: '8px', 
              border: '1px solid var(--border-color)', 
              backgroundColor: '#ffffff', 
              color: 'var(--text-primary)',
              outline: 'none',
              fontFamily: 'inherit'
            }}
          />
        </div>
      </div>

      {/* SECTION 2 — KPI METRIC STRIP */}
      <div className="dashboard-sections">
        <div className="stats-grid">
          {/* KPI 1 - Appointment completed */}
          <StatCard 
            title="Appointment completed" 
            icon={<CheckCircle2 size={18} />} 
            value="8 / 10" 
            subtext="Appointments done today"
            chart={
              <div className="radial-progress-container">
                <div className="radial-ring">
                  <span className="radial-percentage">80%</span>
                </div>
                <div className="donut-text">Daily<br/>Target</div>
              </div>
            }
          />

          {/* KPI 2 - Total Visits today */}
          <StatCard 
            title="Total Visits today" 
            icon={<CalendarDays size={18} />} 
            value="14" 
            subtext="Site visits scheduled today"
            chart={
              <div className="timeline-preview">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <span className="timeline-text">5 completed</span>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot upcoming"></div>
                  <span className="timeline-text">9 upcoming site visits</span>
                </div>
              </div>
            }
          />

          {/* KPI 3 - Sales pipeline value */}
          <StatCard 
            title="Sales pipeline value" 
            icon={<TrendingUp size={18} />} 
            value="₹12,50,000" 
            subtext="New Pipeline Today"
            chart={
              <div className="sparkline-container">
                <svg viewBox="0 0 100 30" className="sparkline-svg" preserveAspectRatio="none">
                  <path d="M0,25 L15,15 L25,22 L40,8 L55,20 L70,5 L85,12 L100,0" fill="none" stroke="var(--primary-color)" strokeWidth="2" />
                  <path d="M0,25 L15,15 L25,22 L40,8 L55,20 L70,5 L85,12 L100,0 L100,30 L0,30 Z" fill="var(--primary-color)" opacity="0.1" />
                </svg>
              </div>
            }
          />

          {/* KPI 4 - Total Order closed */}
          <StatCard 
            title="Total Order closed" 
            icon={<Target size={18} />} 
            value={
              <div className="flex-value">
                <span>3</span>
                <span className="sub-value">/ 5 Target</span>
              </div>
            } 
            chart={
              <div className="progress-meter-container">
                <div className="progress-meter-bg">
                  <div className="progress-meter-fill" style={{ width: '60%' }}></div>
                </div>
                <div className="progress-labels">
                  <span>3 Closed</span>
                  <span>60% Conv.</span>
                </div>
              </div>
            }
          />

          {/* KPI 5 - Total Collection Done */}
          <StatCard 
            title="Total Collection Done" 
            icon={<Wallet size={18} color="var(--success-green)" />} 
            value={<span className="green-text">₹2,20,000</span>} 
            subtext="Revenue Collected Today"
            variant="collection"
          />

          {/* KPI 6 - Pending Payments */}
          <StatCard 
            title="Pending Payments" 
            icon={<AlertTriangle size={18} color="var(--alert-red)" />} 
            value={<span className="red-text">₹1,40,000</span>} 
            badge={{ type: 'red', text: 'Overdue Today' }}
            variant="pending"
          />
        </div>
      </div>

      {/* SECTION 3 — MAIN WORKSPACE LAYOUT (70% / 30%) */}
      <div className="dashboard-main-grid">
        
        {/* LEFT PANEL — OPERATIONAL WORKSPACE (70%) */}
        <div className="left-panel">

          <div className="bottom-cards-grid" style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '24px' }}>
            {/* COMPONENT B — TODAY'S APPOINTMENTS */}
          <div className="appointments-section" style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div className="appointments-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>Today's Appointments</h2>
              <button onClick={() => setActivePage && setActivePage('appointments')} style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'transparent', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', fontWeight: '600' }}>View Calendar</button>
            </div>
            
            <div className="appointments-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              <div className="appointment-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: '#ffffff' }}>
                <div className="appointment-info">
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '6px', fontSize: '15px' }}>10:00 AM — Site Visit</div>
                  <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500' }}>
                    <Users size={14} style={{ marginRight: '6px' }} />
                    Mr. Kumar
                  </div>
                </div>
                <div className="appointment-badge" style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#dcfce7', color: '#166534', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  CONFIRMED
                </div>
              </div>

              <div className="appointment-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: '#ffffff' }}>
                <div className="appointment-info">
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '6px', fontSize: '15px' }}>02:30 PM — Quotation Discussion</div>
                  <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500' }}>
                    <Users size={14} style={{ marginRight: '6px' }} />
                    ABC Builders
                  </div>
                </div>
                <div className="appointment-badge" style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#fef3c7', color: '#92400e', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  PENDING
                </div>
              </div>

            </div>
          </div>

          {/* COMPONENT C — QUOTATION OVERVIEW */}
          <div className="quotation-overview-section" style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div className="quotation-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>Quotation Overview</h2>
              <button onClick={() => setActivePage && setActivePage('quotations')} style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'transparent', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', fontWeight: '600' }}>View All</button>
            </div>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr>
                  <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>Client</th>
                  <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>Amount</th>
                  <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)', fontWeight: '600', color: 'var(--text-primary)', fontSize: '14px' }}>Globex Inc</td>
                  <td style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '14px' }}>₹12.5L</td>
                  <td style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
                    <span style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#fef3c7', color: '#92400e', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>PENDING APPROVAL</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '16px 0', fontWeight: '600', color: 'var(--text-primary)', fontSize: '14px' }}>Stark Ind.</td>
                  <td style={{ padding: '16px 0', color: 'var(--text-secondary)', fontSize: '14px' }}>₹45L</td>
                  <td style={{ padding: '16px 0' }}>
                    <span style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#dcfce7', color: '#166534', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>APPROVED</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="two-col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* COMPONENT D — PAYMENT COLLECTION */}
          <div className="payment-collection-section" style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div className="payment-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>Payment Collection</h2>
              <button onClick={() => setActivePage && setActivePage('payments')} style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'transparent', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', fontWeight: '600' }}>View All</button>
            </div>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr>
                  <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>Client</th>
                  <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>Amount</th>
                  <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '600' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)', fontWeight: '600', color: 'var(--text-primary)', fontSize: '14px' }}>Wayne Ent.</td>
                  <td style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '14px' }}>₹5L</td>
                  <td style={{ padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
                    <span style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#dcfce7', color: '#166534', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>ADVANCE RECEIVED</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '16px 0', fontWeight: '600', color: 'var(--text-primary)', fontSize: '14px' }}>Daily Planet</td>
                  <td style={{ padding: '16px 0', color: 'var(--text-secondary)', fontSize: '14px' }}>₹2.1L</td>
                  <td style={{ padding: '16px 0' }}>
                    <span style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#fee2e2', color: '#991b1b', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>OVERDUE</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* COMPONENT E — PROJECT FILING STATUS */}
          <div className="project-filing-section" style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-color)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div className="project-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>Project Filing Status</h2>
              <button onClick={() => setActivePage && setActivePage('handover')} style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'transparent', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', fontWeight: '600' }}>View All</button>
            </div>
            
            <div className="project-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              <div className="project-card" onClick={() => setActivePage && setActivePage('handover')} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: '#ffffff', cursor: 'pointer' }}>
                <div className="project-info">
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px', fontSize: '14px' }}>Office Renovation</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                    Client: Acme Corp
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="project-badge" style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#dcfce7', color: '#166534', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    PROJECT HANDOVER COMPLETED
                  </div>
                  <ChevronRight size={16} color="var(--text-secondary)" />
                </div>
              </div>

              <div className="project-card" onClick={() => setActivePage && setActivePage('handover')} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: '#ffffff', cursor: 'pointer' }}>
                <div className="project-info">
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px', fontSize: '14px' }}>Residential Villa</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                    Client: Mr. Kumar
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="project-badge" style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: '#fef3c7', color: '#92400e', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    HANDOVER PENDING
                  </div>
                  <ChevronRight size={16} color="var(--text-secondary)" />
                </div>
              </div>

            </div>
          </div>
          </div>
        </div>
        </div>
        
        {/* RIGHT PANEL — ANALYTICS SIDEBAR (30%) */}
        <div className="right-panel">
          {/* COMPONENT A — LEAD TEMPERATURE FUNNEL */}
          <LeadTemperature />
          
          {/* COMPONENT B — COLLECTION RISK MATRIX */}
          <div className="risk-matrix-wrapper">
             <CollectionRiskMatrix />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
