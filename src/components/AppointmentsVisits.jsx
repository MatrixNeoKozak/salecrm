import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
  User, 
  Filter, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight, 
  Phone, 
  Play, 
  X, 
  Upload, 
  MapPin as MapIcon, 
  FileText,
  ImageIcon
} from 'lucide-react';
import './AppointmentsVisits.css';

const AppointmentsVisits = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  
  // Real YYYY-MM-DD dates for 2026-05-15, 2026-05-20, and 2026-05-21 to align with May calendar view
  const [appointmentsList, setAppointmentsList] = useState([
    {
      id: 1,
      title: 'Site Visit - The Horizon',
      client: 'Arjun Mehta',
      phone: '+91 98765 43210',
      type: 'Site Visit',
      date: '2026-05-20',
      time: '02:00 PM - 03:30 PM',
      location: 'Plot 42, Sector 15',
      status: 'confirmed',
      progressStatus: 'not_started', // 'not_started', 'started', 'completed'
      googleLocation: '',
      startTime: '',
      measurementNote: '',
      measurementImage: null,
      siteImage: null,
      meetingRemarks: ''
    },
    {
      id: 2,
      title: 'Initial Consultation',
      client: 'Priya Sharma',
      phone: '+91 87654 32109',
      type: 'Meeting',
      date: '2026-05-20',
      time: '04:00 PM - 05:00 PM',
      location: 'Main Office',
      status: 'pending',
      progressStatus: 'not_started',
      googleLocation: '',
      startTime: '',
      measurementNote: '',
      measurementImage: null,
      siteImage: null,
      meetingRemarks: ''
    },
    {
      id: 3,
      title: 'Design Finalization',
      client: 'Rahul Gupta',
      phone: '+91 76543 21098',
      type: 'Discussion',
      date: '2026-05-21',
      time: '11:00 AM - 12:30 PM',
      location: 'Virtual',
      status: 'confirmed',
      progressStatus: 'not_started',
      googleLocation: '',
      startTime: '',
      measurementNote: '',
      measurementImage: null,
      siteImage: null,
      meetingRemarks: ''
    },
    {
      id: 4,
      title: 'Structural Planning',
      client: 'Karan Singh',
      phone: '+91 99887 76655',
      type: 'Site Visit',
      date: '2026-05-15',
      time: '10:00 AM - 11:30 AM',
      location: 'Sector 54, Phase 2',
      status: 'confirmed',
      progressStatus: 'not_started',
      googleLocation: '',
      startTime: '',
      measurementNote: '',
      measurementImage: null,
      siteImage: null,
      meetingRemarks: ''
    }
  ]);

  // Modal active IDs
  const [activeStartAptId, setActiveStartAptId] = useState(null);
  const [activeEndAptId, setActiveEndAptId] = useState(null);
  const [activeRescheduleAptId, setActiveRescheduleAptId] = useState(null);
  const [isCreateVisitOpen, setIsCreateVisitOpen] = useState(false);

  // Form Inputs
  const [googleLocation, setGoogleLocation] = useState('');
  const [startTime, setStartTime] = useState(''); // Stores 24h string e.g. "14:00"
  const [measurementNote, setMeasurementNote] = useState('');
  const [meetingRemarks, setMeetingRemarks] = useState('');
  const [measurementImage, setMeasurementImage] = useState(null);
  const [siteImage, setSiteImage] = useState(null);

  // Reschedule Form Inputs
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleStartTime, setRescheduleStartTime] = useState('');
  const [rescheduleEndTime, setRescheduleEndTime] = useState('');

  // Create Visit Plan Inputs
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  // Calendar Filter State (Defaults to May 2026 to showcase the mockup entries)
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date(2026, 4, 1));
  const [filterStartDate, setFilterStartDate] = useState(null); // format: YYYY-MM-DD
  const [filterEndDate, setFilterEndDate] = useState(null); // format: YYYY-MM-DD

  // Metrics dynamic counts calculations
  const totalApptsCount = 42 + appointmentsList.filter(apt => apt.type !== 'Site Visit' && apt.id > 4).length;
  const totalVisitsPlannedCount = 18 + appointmentsList.filter(apt => apt.type === 'Site Visit' && apt.id > 4).length;
  const completedApptsCount = 28 + appointmentsList.filter(apt => apt.type !== 'Site Visit' && apt.progressStatus === 'completed').length;
  const completedVisitsCount = 12 + appointmentsList.filter(apt => apt.type === 'Site Visit' && apt.progressStatus === 'completed').length;

  const metricsCards = [
    {
      title: "Total Appointment",
      value: String(totalApptsCount),
      sub: "Scheduled this month",
      color: "#eff6ff",
      textColor: "#1d4ed8",
      icon: <CalendarIcon size={18} />
    },
    {
      title: "Total visit planned",
      value: String(totalVisitsPlannedCount),
      sub: "Planned site visits",
      color: "#f5f3ff",
      textColor: "#6d28d9",
      icon: <MapPin size={18} />
    },
    {
      title: "Completed Appointment",
      value: String(completedApptsCount),
      sub: "+5 Completed Today",
      color: "#f0fdf4",
      textColor: "#15803d",
      icon: <CheckCircle size={18} />
    },
    {
      title: "Total Visit completed",
      value: String(completedVisitsCount),
      sub: "Done this week",
      color: "#fff7ed",
      textColor: "#ea580c",
      icon: <CheckCircle size={18} />
    }
  ];

  // Helper: Format HTML 24h Time (e.g. "14:30") to beautiful 12h AM/PM format
  const formatTime12h = (time24) => {
    if (!time24) return '';
    const [hoursStr, minutesStr] = time24.split(':');
    let hours = parseInt(hoursStr, 10);
    const minutes = minutesStr;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
  };

  // Helper: Get Current Time in 24h HTML format
  const getCurrentTime24 = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Auto-fill Current Time in Start modal
  const handleAutoFillStartTime = () => {
    setStartTime(getCurrentTime24());
  };

  // Image upload handling
  const handleMeasurementUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setMeasurementImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSiteImageUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSiteImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Submit functions
  const handleStartSubmit = (e) => {
    e.preventDefault();
    setAppointmentsList(prev => prev.map(apt => {
      if (apt.id === activeStartAptId) {
        const timeToSave = startTime || getCurrentTime24();
        return {
          ...apt,
          progressStatus: 'started',
          googleLocation,
          startTime: `${formatTime12h(timeToSave)}`
        };
      }
      return apt;
    }));
    setActiveStartAptId(null);
  };

  const handleEndSubmit = (e) => {
    e.preventDefault();
    setAppointmentsList(prev => prev.map(apt => {
      if (apt.id === activeEndAptId) {
        return {
          ...apt,
          progressStatus: 'completed',
          measurementNote,
          meetingRemarks,
          measurementImage,
          siteImage
        };
      }
      return apt;
    }));
    setActiveEndAptId(null);
  };

  const handleRescheduleSubmit = (e) => {
    e.preventDefault();
    setAppointmentsList(prev => prev.map(apt => {
      if (apt.id === activeRescheduleAptId) {
        const updatedTitle = apt.title.toLowerCase().includes('site visit') 
          ? apt.title 
          : `Site Visit - ${apt.title}`;
        return {
          ...apt,
          title: updatedTitle,
          type: 'Site Visit',
          date: rescheduleDate,
          time: `${formatTime12h(rescheduleStartTime)} - ${formatTime12h(rescheduleEndTime)}`
        };
      }
      return apt;
    }));
    setActiveRescheduleAptId(null);
    setActiveTab('past');
  };

  const handleCreateVisitSubmit = (e) => {
    e.preventDefault();
    const newId = appointmentsList.length + 1;
    const newVisit = {
      id: newId,
      title: `Site Visit - ${newLocation}`,
      client: newCustomerName,
      phone: '',
      type: 'Site Visit',
      date: newDate || new Date().toISOString().split('T')[0],
      time: newTime || '10:00 AM - 11:30 AM',
      location: newLocation,
      status: 'confirmed',
      progressStatus: 'not_started',
      googleLocation: '',
      startTime: '',
      measurementNote: '',
      measurementImage: null,
      siteImage: null,
      meetingRemarks: ''
    };
    setAppointmentsList(prev => [...prev, newVisit]);
    setIsCreateVisitOpen(false);
  };

  // Format YYYY-MM-DD string to relative labels "Today", "Tomorrow" or readable date format
  const getDisplayDate = (dateStr) => {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    if (dateStr === todayStr) return 'Today';
    if (dateStr === tomorrowStr) return 'Tomorrow';

    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('default', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  // Filter listings by active tab & date range selection
  const filteredList = appointmentsList.filter(apt => {
    // 1. Filter by Tab
    let matchesTab = false;
    if (activeTab === 'upcoming') {
      matchesTab = apt.type !== 'Site Visit' && apt.progressStatus === 'not_started';
    } else {
      matchesTab = apt.type === 'Site Visit' || apt.progressStatus === 'started' || apt.progressStatus === 'completed';
    }

    if (!matchesTab) return false;

    // 2. Filter by Date range
    if (filterStartDate) {
      if (filterEndDate) {
        return apt.date >= filterStartDate && apt.date <= filterEndDate;
      } else {
        return apt.date === filterStartDate;
      }
    }

    return true;
  });

  const activeStartItem = appointmentsList.find(apt => apt.id === activeStartAptId);
  const activeEndItem = appointmentsList.find(apt => apt.id === activeEndAptId);
  const activeRescheduleItem = appointmentsList.find(apt => apt.id === activeRescheduleAptId);

  // Calendar Day Click Handler
  const handleCalendarDayClick = (dayNum) => {
    const clickedDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), dayNum);
    const formatLocalDate = (d) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    const clickedStr = formatLocalDate(clickedDate);

    if (!filterStartDate || (filterStartDate && filterEndDate)) {
      setFilterStartDate(clickedStr);
      setFilterEndDate(null);
    } else {
      const start = new Date(filterStartDate);
      if (clickedDate < start) {
        setFilterStartDate(clickedStr);
      } else {
        setFilterEndDate(clickedStr);
      }
    }
  };

  const handlePrevMonth = () => {
    setCurrentCalendarDate(new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentCalendarDate(new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 1));
  };

  const renderCalendarDays = () => {
    const days = [];
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    const daysInMonth = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 1).getDay();

    // Empty spaces before first day
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<span key={`empty-${i}`} className="empty-day"></span>);
    }

    // Days in Month
    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), i);
      const year = dateObj.getFullYear();
      const month = String(dateObj.getMonth() + 1).padStart(2, '0');
      const day = String(dateObj.getDate()).padStart(2, '0');
      const dayStr = `${year}-${month}-${day}`;

      const isCurrentToday = dayStr === todayStr;
      
      const inRange = filterStartDate && filterEndDate && dayStr >= filterStartDate && dayStr <= filterEndDate;
      const isStart = filterStartDate === dayStr;
      const isEnd = filterEndDate === dayStr;

      // Check if there is any scheduled event on this day
      const hasEvent = appointmentsList.some(apt => apt.date === dayStr);

      let dayClasses = "";
      if (isCurrentToday) dayClasses += " active-day";
      if (inRange) dayClasses += " in-range";
      if (isStart) dayClasses += " range-start";
      if (isEnd) dayClasses += " range-end";
      if (hasEvent && !isCurrentToday && !isStart && !isEnd) dayClasses += " has-event";

      days.push(
        <span 
          key={i} 
          className={dayClasses} 
          onClick={() => handleCalendarDayClick(i)}
        >
          {i}
        </span>
      );
    }

    return days;
  };

  return (
    <div className="appointments-visits-page">
      {/* HEADER SECTION */}
      <div className="page-header">
        <div className="header-title">
          <h1>Appointments & Visits</h1>
          <p>Manage your schedule and upcoming client meetings</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => {
            setIsCreateVisitOpen(true);
            setNewCustomerName('');
            setNewLocation('');
            setNewDate(new Date().toISOString().split('T')[0]);
            setNewTime('10:00 AM - 11:30 AM');
          }}>
            <Plus size={16} />
            Create Visit Plan
          </button>
        </div>
      </div>

      {/* METRICS SECTION */}
      <div className="metrics-row-mockup" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {metricsCards.map((c, i) => (
          <div key={i} style={{
            backgroundColor: c.color,
            borderRadius: '12px',
            padding: '20px',
            border: `1px solid ${c.textColor}22`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '130px'
          }}>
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
                Appointment
              </button>
              <button 
                className={`tab ${activeTab === 'past' ? 'active' : ''}`}
                onClick={() => setActiveTab('past')}
              >
                Visits
              </button>
            </div>
            <div className="agenda-tools">
              {filterStartDate && (
                <button 
                  onClick={() => { setFilterStartDate(null); setFilterEndDate(null); }}
                  style={{
                    backgroundColor: '#fee2e2',
                    color: '#ef4444',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    marginRight: '8px'
                  }}
                >
                  Clear Date Range
                </button>
              )}

            </div>
          </div>

          <div className="appointments-list">
            {filteredList.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
                No active records found for the selected date range.
              </div>
            ) : (
              filteredList.map(apt => (
                <div className="appointment-card-large" key={apt.id}>
                  <div className="apt-time-column" style={{ minWidth: '150px' }}>
                    <span className="apt-date">{getDisplayDate(apt.date)}</span>
                    <span className="apt-time" style={{ fontSize: '13px', color: '#1e1b4b', display: 'block', marginTop: '4px' }}>{apt.time}</span>
                  </div>
                  <div className="apt-details-column">
                    <div className="apt-title-row">
                      <h4>{apt.title}</h4>
                      <span className={`status-badge ${apt.status}`}>
                        {apt.status === 'confirmed' ? 'ASSIGNED' : 'WAITING'}
                      </span>
                    </div>
                    <div className="apt-meta-row">
                      <span className="meta-item"><User size={14} /> {apt.client}</span>
                      {apt.phone && <span className="meta-item"><Phone size={14} /> {apt.phone}</span>}
                      <span className="meta-item"><MapPin size={14} /> {apt.location}</span>
                    </div>

                    {/* Render started/completed info inline if active */}
                    {apt.progressStatus === 'started' && (
                      <div className="apt-status-info">
                        <div>📍 <strong>Google Location:</strong> {apt.googleLocation || 'Not specified'}</div>
                        <div>⏱️ <strong>Start Time:</strong> {apt.startTime}</div>
                      </div>
                    )}

                    {apt.progressStatus === 'completed' && (
                      <div className="apt-status-info" style={{ backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' }}>
                        <div>📐 <strong>Measurement Note:</strong> {apt.measurementNote} Sq.ft</div>
                        {apt.meetingRemarks && <div>💬 <strong>Remarks:</strong> {apt.meetingRemarks}</div>}
                        <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                          {apt.measurementImage && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                              <img src={apt.measurementImage} alt="Measurement" style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover', border: '1px solid #cbd5e1' }} />
                              <span style={{ fontSize: '9px', color: '#64748b' }}>Measurement</span>
                            </div>
                          )}
                          {apt.siteImage && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                              <img src={apt.siteImage} alt="Site" style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover', border: '1px solid #cbd5e1' }} />
                              <span style={{ fontSize: '9px', color: '#64748b' }}>Site Image</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="apt-actions-column" style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '150px', alignItems: 'stretch' }}>
                    {apt.progressStatus === 'not_started' && (
                      <>
                        <button 
                          className="btn-outline-small"
                          onClick={() => {
                            setActiveRescheduleAptId(apt.id);
                            setRescheduleDate(apt.date);
                            setRescheduleStartTime('14:00');
                            setRescheduleEndTime('15:30');
                          }}
                        >
                          Reschedule
                        </button>
                        <button 
                          className="btn-primary-small"
                          onClick={() => {
                            setActiveStartAptId(apt.id);
                            setGoogleLocation(apt.location || '');
                            setStartTime(getCurrentTime24());
                          }}
                        >
                          {apt.type === 'Site Visit' ? 'Start Visit' : 'Appointment Start'}
                        </button>
                      </>
                    )}

                    {apt.progressStatus === 'started' && (
                      <>
                        <span style={{ fontSize: '12px', color: '#4f46e5', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}>
                          <span style={{ display: 'inline-block', width: '8px', height: '8px', backgroundColor: '#4f46e5', borderRadius: '50%', animation: 'pulse 1.5s infinite' }}></span>
                          IN PROGRESS
                        </span>
                        <button 
                          className="btn-primary-small"
                          style={{ backgroundColor: '#dc2626' }}
                          onClick={() => {
                            setActiveEndAptId(apt.id);
                            setMeasurementNote('');
                            setMeetingRemarks('');
                            setMeasurementImage(null);
                            setSiteImage(null);
                          }}
                        >
                          {apt.type === 'Site Visit' ? 'End Visit' : 'End Appointment'}
                        </button>
                      </>
                    )}

                    {apt.progressStatus === 'completed' && (
                      <span style={{ color: '#166534', fontWeight: 'bold', fontSize: '13px', textAlign: 'center', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'center' }}>
                        ✓ COMPLETED
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* CALENDAR WIDGET */}
        <div className="calendar-widget-section">
          <div className="calendar-header">
            <h3>Calendar View</h3>
            <div className="month-controls" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                type="button" 
                onClick={handlePrevMonth} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-secondary)' }}
              >
                <ChevronLeft size={16} />
              </button>
              <span className="month-display" style={{ margin: 0, fontWeight: '700' }}>
                {currentCalendarDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </span>
              <button 
                type="button" 
                onClick={handleNextMonth} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-secondary)' }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="calendar-body">
            <div className="actual-calendar">
              <div className="calendar-weekdays">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
              </div>
              <div className="calendar-days">
                {renderCalendarDays()}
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

      {/* CREATE VISIT PLAN MODAL */}
      {isCreateVisitOpen && (
        <div className="modal-overlay">
          <form className="modal-content" onSubmit={handleCreateVisitSubmit}>
            <div className="modal-header">
              <h3>Create Visit Plan</h3>
              <button type="button" className="modal-close-btn" onClick={() => setIsCreateVisitOpen(false)}>
                <X size={18} />
              </button>
            </div>
            
            <div className="form-group">
              <label>Customer Name</label>
              <input 
                type="text" 
                placeholder="Enter client's full name" 
                className="form-input"
                value={newCustomerName}
                onChange={(e) => setNewCustomerName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input 
                type="text" 
                placeholder="Enter site location or project address" 
                className="form-input"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Date</label>
              <input 
                type="date" 
                className="form-input"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Time / Duration</label>
              <input 
                type="text" 
                placeholder="e.g. 10:00 AM - 11:30 AM" 
                className="form-input"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                required
              />
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-modal-cancel" onClick={() => setIsCreateVisitOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-modal-submit">
                Create Visit Plan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* START APPOINTMENT / VISIT FORM MODAL */}
      {activeStartAptId !== null && activeStartItem && (
        <div className="modal-overlay">
          <form className="modal-content" onSubmit={handleStartSubmit}>
            <div className="modal-header">
              <h3>{activeStartItem.type === 'Site Visit' ? 'Start Visit' : 'Start Appointment'}</h3>
              <button type="button" className="modal-close-btn" onClick={() => setActiveStartAptId(null)}>
                <X size={18} />
              </button>
            </div>
            
            <div className="form-group">
              <label>Google Location URL / Address</label>
              <input 
                type="text" 
                placeholder="Paste Google Maps link or enter location" 
                className="form-input"
                value={googleLocation}
                onChange={(e) => setGoogleLocation(e.target.value)}
                disabled
              />
            </div>

            <div className="form-group">
              <label>Start Time</label>
              <div className="time-input-container">
                <input 
                  type="time" 
                  className="form-input"
                  style={{ flex: 1 }}
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
                <button 
                  type="button" 
                  className="btn-time-autofill"
                  onClick={handleAutoFillStartTime}
                >
                  Current Time
                </button>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-modal-cancel" onClick={() => setActiveStartAptId(null)}>
                Cancel
              </button>
              <button type="submit" className="btn-modal-submit">
                {activeStartItem.type === 'Site Visit' ? 'Start Visit' : 'Start Appointment'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* END APPOINTMENT / VISIT FORM MODAL */}
      {activeEndAptId !== null && activeEndItem && (
        <div className="modal-overlay">
          <form className="modal-content" onSubmit={handleEndSubmit}>
            <div className="modal-header">
              <h3>{activeEndItem.type === 'Site Visit' ? 'End Visit Details' : 'End Appointment Details'}</h3>
              <button type="button" className="modal-close-btn" onClick={() => setActiveEndAptId(null)}>
                <X size={18} />
              </button>
            </div>
            
            <div className="form-group">
              <label>Measurement Note (calculated in Sq.ft)</label>
              <input 
                type="number" 
                placeholder="Enter measurement value in square feet" 
                className="form-input"
                value={measurementNote}
                onChange={(e) => setMeasurementNote(e.target.value)}
                required
              />
            </div>

            <div className="uploader-cards-container">
              {/* Measurement Image */}
              <div className="form-group">
                <label>Measurement Image</label>
                <label className="uploader-card">
                  <Upload size={24} style={{ color: '#4f46e5' }} />
                  <span>{measurementImage ? 'Image Loaded' : 'Upload Measurement'}</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleMeasurementUpload}
                  />
                  {measurementImage && (
                    <img src={measurementImage} alt="Measurement Preview" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', marginTop: '4px' }} />
                  )}
                </label>
              </div>

              {/* Site Image */}
              <div className="form-group">
                <label>Site Image</label>
                <label className="uploader-card">
                  <Upload size={24} style={{ color: '#4f46e5' }} />
                  <span>{siteImage ? 'Image Loaded' : 'Upload Site Image'}</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleSiteImageUpload}
                  />
                  {siteImage && (
                    <img src={siteImage} alt="Site Preview" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', marginTop: '4px' }} />
                  )}
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>Remarks</label>
              <textarea 
                placeholder="Enter feedback and remarks..." 
                className="form-input"
                style={{ minHeight: '80px', resize: 'vertical' }}
                value={meetingRemarks}
                onChange={(e) => setMeetingRemarks(e.target.value)}
                required
              />
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-modal-cancel" onClick={() => setActiveEndAptId(null)}>
                Cancel
              </button>
              <button type="submit" className="btn-modal-submit" style={{ backgroundColor: '#dc2626' }}>
                {activeEndItem.type === 'Site Visit' ? 'End Visit' : 'End Appointment'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* RESCHEDULE FORM MODAL */}
      {activeRescheduleAptId !== null && activeRescheduleItem && (
        <div className="modal-overlay">
          <form className="modal-content" onSubmit={handleRescheduleSubmit}>
            <div className="modal-header">
              <h3>Reschedule {activeRescheduleItem.type === 'Site Visit' ? 'Visit' : 'Appointment'}</h3>
              <button type="button" className="modal-close-btn" onClick={() => setActiveRescheduleAptId(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="form-group">
              <label>New Date</label>
              <input 
                type="date" 
                className="form-input"
                value={rescheduleDate}
                onChange={(e) => setRescheduleDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Time Duration</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  type="time" 
                  className="form-input"
                  style={{ flex: 1 }}
                  value={rescheduleStartTime}
                  onChange={(e) => setRescheduleStartTime(e.target.value)}
                  required
                />
                <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>to</span>
                <input 
                  type="time" 
                  className="form-input"
                  style={{ flex: 1 }}
                  value={rescheduleEndTime}
                  onChange={(e) => setRescheduleEndTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-modal-cancel" onClick={() => setActiveRescheduleAptId(null)}>
                Cancel
              </button>
              <button type="submit" className="btn-modal-submit">
                Confirm Reschedule
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AppointmentsVisits;
