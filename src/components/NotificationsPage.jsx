import React, { useState } from 'react';
import { Bell, CheckCircle, AlertCircle, Trash2, Calendar, MessageSquare, CreditCard } from 'lucide-react';
import './NotificationsPage.css';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New lead assigned: Sharma Residence', time: '10 mins ago', type: 'info', category: 'leads', read: false },
    { id: 2, text: 'Payment received for Order #501 (Arjun Mehta)', time: '1 hour ago', type: 'success', category: 'payments', read: false },
    { id: 3, text: 'Follow up required for Draft Quote (Siddharth Roy)', time: '2 hours ago', type: 'warning', category: 'quotations', read: true },
    { id: 4, text: 'Site Measurement scheduled with Mike Johnson', time: '1 day ago', type: 'info', category: 'appointments', read: true },
    { id: 5, text: 'Alex Wong posted a new message in #project-coordination', time: '2 days ago', type: 'info', category: 'team', read: true }
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (category) => {
    switch (category) {
      case 'leads': return <Bell size={18} className="text-blue" />;
      case 'payments': return <CreditCard size={18} className="text-green" />;
      case 'appointments': return <Calendar size={18} className="text-indigo" />;
      case 'team': return <MessageSquare size={18} className="text-purple" />;
      default: return <AlertCircle size={18} className="text-warning" />;
    }
  };

  return (
    <div className="notifications-page">
      <div className="page-header">
        <div>
          <h2>Notifications Center</h2>
          <p>Stay up to date with activity, task assignments, and client milestones</p>
        </div>
        <div className="page-actions">
          <button className="btn-secondary" onClick={markAllAsRead}>Mark all as read</button>
        </div>
      </div>

      <div className="notifications-container-box">
        <div className="notifications-list-wrapper">
          {notifications.length === 0 ? (
            <div className="no-notifications">
              <CheckCircle size={48} className="text-green" />
              <h3>All caught up!</h3>
              <p>You have no notifications right now.</p>
            </div>
          ) : (
            notifications.map(note => (
              <div key={note.id} className={`notification-page-item ${note.read ? 'is-read' : 'is-unread'}`}>
                <div className="note-icon-box">
                  {getIcon(note.category)}
                </div>
                <div className="note-text-details">
                  <p className="note-message-text">{note.text}</p>
                  <span className="note-time-stamp">{note.time}</span>
                </div>
                <div className="note-action-box">
                  <button className="action-icon delete-btn" title="Delete" onClick={() => deleteNotification(note.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
