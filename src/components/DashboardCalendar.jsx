import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DashboardCalendar.css';

const DashboardCalendar = () => {
  const [date, setDate] = useState(new Date());

  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const handlePrevMonth = () => {
    setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1));
  };

  const renderDays = () => {
    const days = [];
    const today = new Date();
    
    // Add empty slots for days before the 1st of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = 
        i === today.getDate() && 
        date.getMonth() === today.getMonth() && 
        date.getFullYear() === today.getFullYear();
        
      const isPast = 
        new Date(date.getFullYear(), date.getMonth(), i) < new Date(today.getFullYear(), today.getMonth(), today.getDate());

      days.push(
        <div 
          key={i} 
          className={`calendar-day ${isToday ? 'today' : ''} ${isPast ? 'past' : ''}`}
        >
          {i}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="dashboard-calendar-card">
      <div className="calendar-header">
        <button onClick={handlePrevMonth} className="cal-nav-btn"><ChevronLeft size={18} /></button>
        <div className="cal-month-year">
          {date.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </div>
        <button onClick={handleNextMonth} className="cal-nav-btn"><ChevronRight size={18} /></button>
      </div>
      <div className="calendar-grid">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="calendar-day-header">{day}</div>
        ))}
        {renderDays()}
      </div>
    </div>
  );
};

export default DashboardCalendar;
