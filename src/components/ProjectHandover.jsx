import React, { useState } from 'react';
import { Key, CheckSquare, Square, Calendar, ShieldCheck, Star, Users, MessageSquare } from 'lucide-react';
import './ProjectHandover.css';

const ProjectHandover = () => {
  const [handovers, setHandovers] = useState([
    {
      id: 'HO-901',
      client: 'Arjun Mehta',
      project: 'The Horizon Penthouse',
      handoverDate: 'July 20, 2026',
      checklist: {
        payment: true,
        snagging: true,
        cleaning: false,
        signoff: false,
        feedback: false
      },
      warrantyStatus: 'Pending Sign-off'
    },
    {
      id: 'HO-902',
      client: 'Rahul Gupta',
      project: 'DLF Phase 5 Villa',
      handoverDate: 'August 15, 2026',
      checklist: {
        payment: false,
        snagging: false,
        cleaning: false,
        signoff: false,
        feedback: false
      },
      warrantyStatus: 'Not Started'
    },
    {
      id: 'HO-903',
      client: 'Karan Malhotra',
      project: 'CyberCity Corporate Suite',
      handoverDate: 'May 24, 2026',
      checklist: {
        payment: true,
        snagging: true,
        cleaning: true,
        signoff: true,
        feedback: true
      },
      warrantyStatus: 'Active (5-Year)'
    }
  ]);

  const toggleChecklist = (handoverId, key) => {
    setHandovers(handovers.map(ho => {
      if (ho.id === handoverId) {
        const updatedChecklist = { ...ho.checklist, [key]: !ho.checklist[key] };
        
        // Auto-update warranty status if all items are checked
        const allChecked = Object.values(updatedChecklist).every(val => val === true);
        const warrantyStatus = allChecked ? 'Active (5-Year)' : ho.warrantyStatus === 'Active (5-Year)' ? 'Pending Sign-off' : ho.warrantyStatus;

        return { ...ho, checklist: updatedChecklist, warrantyStatus };
      }
      return ho;
    }));
  };

  return (
    <div className="project-handover-page">
      <div className="page-header">
        <div>
          <h2>Project Handover</h2>
          <p>Manage final snags, checklist approvals, and certificate handovers to clients</p>
        </div>
      </div>

      <div className="handovers-grid">
        {handovers.map(ho => (
          <div key={ho.id} className="handover-card">
            <div className="handover-card-header">
              <div>
                <h3>{ho.client}</h3>
                <span className="project-name">{ho.project}</span>
              </div>
              <span className={`warranty-badge status-${ho.warrantyStatus.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
                {ho.warrantyStatus}
              </span>
            </div>

            <div className="handover-date-info">
              <Calendar size={16} />
              <span>Target Date: <strong>{ho.handoverDate}</strong></span>
            </div>

            <div className="checklist-section">
              <h4>Handover Checklist</h4>
              <div className="checklist-items">
                <div className="checklist-item" onClick={() => toggleChecklist(ho.id, 'payment')}>
                  {ho.checklist.payment ? <CheckSquare size={18} className="icon-checked" /> : <Square size={18} />}
                  <span className={ho.checklist.payment ? 'checked' : ''}>Final Payment Clearance</span>
                </div>
                <div className="checklist-item" onClick={() => toggleChecklist(ho.id, 'snagging')}>
                  {ho.checklist.snagging ? <CheckSquare size={18} className="icon-checked" /> : <Square size={18} />}
                  <span className={ho.checklist.snagging ? 'checked' : ''}>Snag List Rectification</span>
                </div>
                <div className="checklist-item" onClick={() => toggleChecklist(ho.id, 'cleaning')}>
                  {ho.checklist.cleaning ? <CheckSquare size={18} className="icon-checked" /> : <Square size={18} />}
                  <span className={ho.checklist.cleaning ? 'checked' : ''}>Deep Cleaning & Polish</span>
                </div>
                <div className="checklist-item" onClick={() => toggleChecklist(ho.id, 'signoff')}>
                  {ho.checklist.signoff ? <CheckSquare size={18} className="icon-checked" /> : <Square size={18} />}
                  <span className={ho.checklist.signoff ? 'checked' : ''}>Signed Handover Protocol</span>
                </div>
                <div className="checklist-item" onClick={() => toggleChecklist(ho.id, 'feedback')}>
                  {ho.checklist.feedback ? <CheckSquare size={18} className="icon-checked" /> : <Square size={18} />}
                  <span className={ho.checklist.feedback ? 'checked' : ''}>Client Review & Rating</span>
                </div>
              </div>
            </div>

            <div className="handover-card-footer">
              <button className="btn-secondary handover-btn-icon"><MessageSquare size={14} /> Notes</button>
              <button className="btn-primary handover-btn-icon"><ShieldCheck size={14} /> Issue Warranty</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectHandover;
