import React, { useState } from 'react';
import { 
  Users, 
  PhoneCall, 
  Flame, 
  Clock, 
  Activity, 
  Trash2, 
  CalendarDays, 
  FileText, 
  Wallet,
  ChevronRight 
} from 'lucide-react';
import './Dashboard.css';

import DateRangePicker from './DateRangePicker';

const Dashboard = ({ setActivePage }) => {
  const getTodayString = () => new Date().toISOString().split('T')[0];
  
  const [fromDate, setFromDate] = useState('2026-05-02');
  const [toDate, setToDate] = useState('2026-06-01');
  const [calendarFilter, setCalendarFilter] = useState('June');

  const monthsMap = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handleFromDateChange = (val) => {
    setFromDate(val);
    if (val) {
      const dateObj = new Date(val);
      if (!isNaN(dateObj.getTime())) {
        setCalendarFilter(monthsMap[dateObj.getMonth()]);
      }
    }
  };

  const handleToDateChange = (val) => {
    setToDate(val);
    if (val) {
      const dateObj = new Date(val);
      if (!isNaN(dateObj.getTime())) {
        setCalendarFilter(monthsMap[dateObj.getMonth()]);
      }
    }
  };

  // Multi-colored card list layout with 9 requested cards
  const cards = [
    { 
      title: "Total Appointment", 
      value: "42", 
      sub: "Scheduled this month", 
      color: "#eff6ff", 
      textColor: "#1d4ed8", 
      icon: <CalendarDays size={18} />,
      page: 'appointments'
    },
    { 
      title: "Total visit Planned", 
      value: "18", 
      sub: "Planned site visits", 
      color: "#f5f3ff", 
      textColor: "#6d28d9", 
      icon: <Activity size={18} />,
      page: 'appointments'
    },
    { 
      title: "Appointment complete", 
      value: "28", 
      sub: "+5 Completed Today", 
      color: "#f0fdf4", 
      textColor: "#15803d", 
      icon: <Users size={18} />,
      page: 'appointments'
    },
    { 
      title: "Sales pipeline value", 
      value: "₹12.5L", 
      sub: "Active opportunities", 
      color: "#fff7ed", 
      textColor: "#ea580c", 
      icon: <FileText size={18} />,
      page: 'quotations'
    },
    { 
      title: "order closed", 
      value: "8", 
      sub: "+2 Closed Today", 
      color: "#fffde7", 
      textColor: "#a16207", 
      icon: <Flame size={18} />,
      page: 'projects'
    },
    { 
      title: "Total Collection done", 
      value: "₹8.4L", 
      sub: "Revenue received", 
      color: "#f0fdf4", 
      textColor: "#15803d", 
      icon: <Wallet size={18} />,
      page: 'payments'
    },
    { 
      title: "Pending payment", 
      value: "₹2.1L", 
      sub: "Awaiting clearance", 
      color: "#fef2f2", 
      textColor: "#dc2626", 
      icon: <Clock size={18} />,
      page: 'payments'
    },
    { 
      title: "New lead generated", 
      value: "150", 
      sub: "+20 New Today", 
      color: "#eff6ff", 
      textColor: "#1d4ed8", 
      icon: <Users size={18} />,
      page: 'leads'
    },
    { 
      title: "Rescheduled Appointment", 
      value: "4", 
      sub: "Needs follow-up", 
      color: "#f1f5f9", 
      textColor: "#475569", 
      icon: <Clock size={18} />,
      page: 'appointments'
    }
  ];

  return (
    <div className="dashboard">
      
      {/* Date Filter Bar */}
      <div className="date-strip" style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '16px',
        width: 'fit-content',
        margin: '0 auto 16px auto'
      }}>
        <DateRangePicker 
          fromDate={fromDate} 
          toDate={toDate} 
          onApply={(from, to) => {
            // Convert "DD/MM/YYYY" back to "YYYY-MM-DD" for dashboard states
            const toISO = (dateStr) => {
              const [d, m, y] = dateStr.split('/');
              return `${y}-${m}-${d}`;
            };
            const fISO = toISO(from);
            const tISO = toISO(to);
            setFromDate(fISO);
            setToDate(tISO);
            
            const monthsMap = [
              "January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December"
            ];
            const dateObj = new Date(fISO);
            if (!isNaN(dateObj.getTime())) {
              setCalendarFilter(monthsMap[dateObj.getMonth()]);
            }
          }} 
        />
      </div>

      {/* 9 Metric Cards Grid showing 5 in a row */}
      <div className="metrics-grid-mockup" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {cards.map((c, i) => (
          <div 
            key={i} 
            onClick={() => c.page && setActivePage(c.page)}
            style={{
              backgroundColor: c.color,
              borderRadius: '12px',
              padding: '20px',
              border: `1px solid ${c.textColor}22`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '130px',
              cursor: c.page ? 'pointer' : 'default'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>{c.title}</span>
              <div style={{ color: c.textColor }}>{c.icon}</div>
            </div>
            <div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', margin: '4px 0' }}>{c.value}</div>
              <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>{c.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 2x2 Clean Grid of Operational Modules */}
      <div className="operational-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '24px'
      }}>
        
        {/* Card 1: Today's Appointments */}
        <div className="op-card" style={{ background: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>Today's Appointments</h3>
            <button onClick={() => setActivePage('appointments')} style={{ fontSize: '12px', color: '#64748b', border: '1px solid #cbd5e1', padding: '4px 10px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
              View All
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>10:00 AM — Site Visit</h4>
                <span style={{ fontSize: '12px', color: '#64748b' }}>👤 Mr. Kumar</span>
              </div>
              <span style={{ fontSize: '11px', fontWeight: '700', background: '#dcfce7', color: '#15803d', padding: '4px 8px', borderRadius: '12px' }}>
                CONFIRMED
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>02:30 PM — Quotation Discussion</h4>
                <span style={{ fontSize: '12px', color: '#64748b' }}>👤 ABC Builders</span>
              </div>
              <span style={{ fontSize: '11px', fontWeight: '700', background: '#fef3c7', color: '#d97706', padding: '4px 8px', borderRadius: '12px' }}>
                PENDING
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Quotation Overview */}
        <div className="op-card" style={{ background: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>Quotation Overview</h3>
            <button onClick={() => setActivePage('quotations')} style={{ fontSize: '12px', color: '#64748b', border: '1px solid #cbd5e1', padding: '4px 10px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
              View All
            </button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontWeight: '600', textAlign: 'left' }}>
                <th style={{ paddingBottom: '8px' }}>Client</th>
                <th style={{ paddingBottom: '8px' }}>Amount</th>
                <th style={{ paddingBottom: '8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 0', fontWeight: '600' }}>Globex Inc</td>
                <td style={{ padding: '12px 0', color: '#64748b' }}>₹12.5L</td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', background: '#fef3c7', color: '#d97706', padding: '4px 8px', borderRadius: '12px' }}>
                    PENDING APPROVAL
                  </span>
                </td>
              </tr>
              <tr>
                <td style={{ padding: '12px 0', fontWeight: '600' }}>Stark Ind.</td>
                <td style={{ padding: '12px 0', color: '#64748b' }}>₹45L</td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', background: '#dcfce7', color: '#15803d', padding: '4px 8px', borderRadius: '12px' }}>
                    APPROVED
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Card 3: Payment Collection Table */}
        <div className="op-card" style={{ background: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>Payment Collection</h3>
            <button onClick={() => setActivePage('payments')} style={{ fontSize: '12px', color: '#64748b', border: '1px solid #cbd5e1', padding: '4px 10px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
              View All
            </button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontWeight: '600', textAlign: 'left' }}>
                <th style={{ paddingBottom: '8px' }}>Client</th>
                <th style={{ paddingBottom: '8px' }}>Amount</th>
                <th style={{ paddingBottom: '8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 0', fontWeight: '600' }}>Wayne Ent.</td>
                <td style={{ padding: '12px 0', color: '#64748b' }}>₹5L</td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', background: '#dcfce7', color: '#15803d', padding: '4px 8px', borderRadius: '12px' }}>
                    ADVANCE RECEIVED
                  </span>
                </td>
              </tr>
              <tr>
                <td style={{ padding: '12px 0', fontWeight: '600' }}>Daily Planet</td>
                <td style={{ padding: '12px 0', color: '#64748b' }}>₹2.1L</td>
                <td style={{ padding: '12px 0' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', background: '#fee2e2', color: '#b91c1c', padding: '4px 8px', borderRadius: '12px' }}>
                    OVERDUE
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Card 4: Project Filing Status */}
        <div className="op-card" style={{ background: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>Project Filing Status</h3>
            <button onClick={() => setActivePage('projects')} style={{ fontSize: '12px', color: '#64748b', border: '1px solid #cbd5e1', padding: '4px 10px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
              View All
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Office Renovation</h4>
                <span style={{ fontSize: '12px', color: '#64748b' }}>Client: Acme Corp</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: '700', background: '#dcfce7', color: '#15803d', padding: '4px 8px', borderRadius: '12px' }}>
                  PROJECT FILE CREATED
                </span>
                <ChevronRight size={16} style={{ color: '#94a3b8' }} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Residential Villa</h4>
                <span style={{ fontSize: '12px', color: '#64748b' }}>Client: Mr. Kumar</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: '700', background: '#fef3c7', color: '#d97706', padding: '4px 8px', borderRadius: '12px' }}>
                  HANDOVER PENDING
                </span>
                <ChevronRight size={16} style={{ color: '#94a3b8' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
