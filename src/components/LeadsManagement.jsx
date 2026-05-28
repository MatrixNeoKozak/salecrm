import React, { useState } from 'react';
import { Users, Flame, ThermometerSun, Snowflake, Search, Filter, Plus, UploadCloud, ChevronDown, Phone, Mail, Edit3, Trash2, X, Clock, Calendar, CheckCircle, History } from 'lucide-react';
import StatCard from './StatCard';
import './LeadsManagement.css';

const LeadsManagement = () => {
  const [statusModalLead, setStatusModalLead] = useState(null);
  const [historyModalLead, setHistoryModalLead] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showManagerAlert, setShowManagerAlert] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    source: 'Website',
    services: '',
    phone: '',
    status: 'WARM',
    assignTo: 'Unassigned',
    quotationStatus: 'Draft'
  });

  const [leadsData, setLeadsData] = useState([
    { 
      id: 1, date: "Oct 24, 2026", leadId: "LD-1029", name: "John Doe", source: "Website", services: "Commercial Interior", phone: "+1 234 567 8900", status: "HOT", assignTo: "Sarah Smith", quotationStatus: "Approved",
      history: [
        { date: "Oct 24, 2026 - 10:00 AM", event: "Lead created from Website form" },
        { date: "Oct 24, 2026 - 10:30 AM", event: "Assigned to Sarah Smith" },
        { date: "Oct 24, 2026 - 11:15 AM", event: "Status changed to HOT" }
      ]
    },
    { 
      id: 2, date: "Oct 23, 2026", leadId: "LD-1030", name: "Acme Corp", source: "Referral", services: "Office Renovation", phone: "+1 987 654 3210", status: "SCHEDULED", assignTo: "Mike Johnson", quotationStatus: "Pending",
      history: [
        { date: "Oct 23, 2026 - 09:00 AM", event: "Lead created from Referral" },
        { date: "Oct 23, 2026 - 09:30 AM", event: "Assigned to Mike Johnson" },
        { date: "Oct 24, 2026 - 02:00 PM", event: "Appointment Fixed (SCHEDULED)" }
      ]
    },
    { 
      id: 3, date: "Oct 21, 2026", leadId: "LD-1031", name: "Globex Inc", source: "Cold Call", services: "Residential Villa", phone: "+1 555 123 4567", status: "WARM", assignTo: "Sarah Smith", quotationStatus: "Sent",
      history: [
        { date: "Oct 21, 2026 - 11:00 AM", event: "Lead added manually (Cold Call)" },
        { date: "Oct 21, 2026 - 11:05 AM", event: "Assigned to Sarah Smith" },
        { date: "Oct 22, 2026 - 04:00 PM", event: "Status changed to WARM after initial call" }
      ]
    },
    { 
      id: 4, date: "Oct 18, 2026", leadId: "LD-1032", name: "Stark Industries", source: "LinkedIn", services: "Warehouse Build", phone: "+1 444 987 1234", status: "COLD", assignTo: "Alex Wong", quotationStatus: "Draft",
      history: [
        { date: "Oct 18, 2026 - 01:00 PM", event: "Lead imported from LinkedIn" },
        { date: "Oct 18, 2026 - 01:30 PM", event: "Assigned to Alex Wong" },
        { date: "Oct 25, 2026 - 09:00 AM", event: "Status changed to COLD (Not responsive)" }
      ]
    },
  ]);

  const openStatusModal = (lead) => {
    setStatusModalLead(lead);
    setSelectedStatus(lead.status);
    setShowManagerAlert(false);
  };

  const handleSaveStatus = () => {
    if (selectedStatus === 'SCHEDULED') {
      setShowManagerAlert(true);
      setTimeout(() => {
        setShowManagerAlert(false);
        setStatusModalLead(null);
      }, 3000);
    } else {
      setStatusModalLead(null);
    }
  };

  const handleAddLead = (e) => {
    e.preventDefault();
    const nextId = leadsData.length > 0 ? Math.max(...leadsData.map(l => l.id)) + 1 : 1;
    const nextLeadId = `LD-${1028 + nextId}`;
    
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const formattedDate = new Date().toLocaleDateString('en-US', options);

    const leadToAdd = {
      id: nextId,
      leadId: nextLeadId,
      date: formattedDate,
      ...newLead,
      history: [
        { date: `${formattedDate} - ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`, event: `Lead created manually (Source: ${newLead.source})` }
      ]
    };

    setLeadsData([leadToAdd, ...leadsData]);
    setShowAddModal(false);
    setNewLead({
      name: '',
      source: 'Website',
      services: '',
      phone: '',
      status: 'WARM',
      assignTo: 'Unassigned',
      quotationStatus: 'Draft'
    });
  };

  return (
    <div className="leads-page">
      {/* Header Area */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Leads Management</h1>
          <span className="page-subtitle">Coordinator Workflow: Manage assignments and schedule appointments</span>
        </div>
        <div className="page-actions">
          <button className="btn-secondary">
            <UploadCloud size={16}/> Import CSV
          </button>
          <button className="btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={16}/> Add New Lead
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="leads-kpi-grid">
        <StatCard 
          title="Total Active Leads" 
          icon={<Users size={18} />} 
          value="142" 
          badge={{ type: 'blue', text: '+12 this week' }}
        />
        <StatCard 
          title="Hot Leads" 
          icon={<Flame size={18} color="var(--alert-red)" />} 
          value="14" 
          subtext="High probability of closing"
        />
        <StatCard 
          title="Follow-ups Today" 
          icon={<Phone size={18} />} 
          value="24" 
          subtext="Calls scheduled for today"
        />
        <StatCard 
          title="Conversion Rate" 
          icon={<ThermometerSun size={18} />} 
          value="40%" 
          chart={
            <div className="progress-meter-container">
              <div className="progress-meter-bg">
                <div className="progress-meter-fill" style={{ width: '40%' }}></div>
              </div>
            </div>
          }
        />
      </div>

      {/* Data Table Area */}
      <div className="leads-workspace">
        <div className="workspace-header">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div className="table-search-bar">
              <Search size={16} />
              <input type="text" placeholder="Search by name, phone, or email..." />
            </div>
            <button className="filter-btn"><Filter size={14}/> Filter</button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="enterprise-table new-leads-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Lead ID</th>
                <th>Customer Name</th>
                <th>Services</th>
                <th>Quotation Status</th>
                <th>Phone No</th>
                <th>Status</th>
                <th>Assign To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leadsData.map(lead => (
                <tr key={lead.id}>
                  <td className="text-muted">{lead.date}</td>
                  <td className="lead-id-text">{lead.leadId}</td>
                  <td>
                    <div className="customer-name-cell">
                      <strong>{lead.name}</strong>
                      <span>{lead.source}</span>
                    </div>
                  </td>
                  <td className="text-dark">{lead.services}</td>
                  <td>
                    <span className={`quotation-badge q-status-${lead.quotationStatus.toLowerCase()}`}>
                      {lead.quotationStatus}
                    </span>
                  </td>
                  <td className="text-muted">{lead.phone}</td>
                  <td>
                    <div className={`status-dropdown-badge status-${lead.status.toLowerCase()}`} onClick={() => openStatusModal(lead)}>
                      <span>{lead.status}</span>
                      <ChevronDown size={14} />
                    </div>
                  </td>
                  <td>
                    <div className="assign-to-dropdown">
                      <span>{lead.assignTo}</span>
                      <ChevronDown size={14} />
                    </div>
                  </td>
                  <td>
                    <div className="table-actions-row">
                      <button className="action-icon" title="History" onClick={() => setHistoryModalLead(lead)}><History size={16}/></button>
                      <button className="action-icon" title="Call"><Phone size={16}/></button>
                      <button className="action-icon" title="Email"><Mail size={16}/></button>
                      <button className="action-icon" title="Edit"><Edit3 size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Placeholder */}
        <div className="table-pagination">
          <span className="pagination-info">Showing 1 to 4 of 142 entries</span>
          <div className="pagination-controls">
            <button disabled>Previous</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>Next</button>
          </div>
        </div>
      </div>

      {/* History Modal */}
      {historyModalLead && (
        <div className="modal-overlay">
          <div className="modal-content history-modal">
            <div className="modal-header">
              <h2>Lead History - {historyModalLead.name}</h2>
              <button className="close-btn" onClick={() => setHistoryModalLead(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <div className="history-timeline">
                {historyModalLead.history.map((item, index) => (
                  <div key={index} className="timeline-event">
                    <div className="timeline-dot"></div>
                    <div className="timeline-details">
                      <span className="timeline-date">{item.date}</span>
                      <p className="timeline-text">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Lead Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Lead</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddLead}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="form-group">
                  <label>Customer Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    placeholder="Enter customer name"
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Phone No</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    placeholder="Enter phone number"
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Services</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    placeholder="e.g. Commercial Interior, Office Renovation"
                    value={newLead.services}
                    onChange={(e) => setNewLead({ ...newLead, services: e.target.value })}
                  />
                </div>
                <div className="appointment-grid" style={{ marginBottom: 0 }}>
                  <div className="form-group">
                    <label>Lead Source</label>
                    <select 
                      className="form-select"
                      value={newLead.source}
                      onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                    >
                      <option value="Website">Website</option>
                      <option value="Referral">Referral</option>
                      <option value="Cold Call">Cold Call</option>
                      <option value="LinkedIn">LinkedIn</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Quotation Status</label>
                    <select 
                      className="form-select"
                      value={newLead.quotationStatus}
                      onChange={(e) => setNewLead({ ...newLead, quotationStatus: e.target.value })}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Sent">Sent</option>
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                    </select>
                  </div>
                </div>
                <div className="appointment-grid" style={{ marginBottom: 0 }}>
                  <div className="form-group">
                    <label>Status</label>
                    <select 
                      className="form-select"
                      value={newLead.status}
                      onChange={(e) => setNewLead({ ...newLead, status: e.target.value })}
                    >
                      <option value="HOT">HOT</option>
                      <option value="WARM">WARM</option>
                      <option value="COLD">COLD</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Assign To</label>
                    <select 
                      className="form-select"
                      value={newLead.assignTo}
                      onChange={(e) => setNewLead({ ...newLead, assignTo: e.target.value })}
                    >
                      <option value="Unassigned">Unassigned</option>
                      <option value="Sarah Smith">Sarah Smith</option>
                      <option value="Mike Johnson">Mike Johnson</option>
                      <option value="Alex Wong">Alex Wong</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Add Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Status Change & Appointment Modal */}
      {statusModalLead && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Update Lead Status - {statusModalLead.name}</h2>
              <button className="close-btn" onClick={() => setStatusModalLead(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              {showManagerAlert ? (
                <div className="manager-alert-success">
                  <CheckCircle size={24} />
                  <div>
                    <h4>Appointment Scheduled!</h4>
                    <p>Meeting notification has been automatically sent to the Manager.</p>
                  </div>
                </div>
              ) : (
                <>
                  <label>Current Status: <span className={`status-dropdown-badge status-${statusModalLead.status.toLowerCase()}`} style={{ width: 'auto', marginLeft: '8px' }}>{statusModalLead.status}</span></label>
                  <div className="form-group" style={{ marginTop: '20px' }}>
                    <label>New Status</label>
                    <select 
                      className="form-select" 
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                      <option value="HOT">HOT</option>
                      <option value="WARM">WARM</option>
                      <option value="COLD">COLD</option>
                      <option value="SCHEDULED">Appointment Fix (SCHEDULED)</option>
                    </select>
                  </div>

                  {selectedStatus === 'SCHEDULED' && (
                    <div className="appointment-overlay-form">
                      <h4 className="appointment-title"><Calendar size={16} /> Schedule Appointment</h4>
                      <div className="appointment-grid">
                        <div className="form-group">
                          <label>Date</label>
                          <input type="date" className="form-input" />
                        </div>
                        <div className="form-group">
                          <label>Time</label>
                          <input type="time" className="form-input" />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Meeting Link / Location</label>
                        <input type="text" className="form-input" placeholder="e.g. Zoom link or Office address" />
                      </div>
                      <div className="form-group">
                        <label>Notify Manager</label>
                        <select className="form-select">
                          <option>Select Manager...</option>
                          <option>Regional Manager - North</option>
                          <option>Sales Director</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="form-group" style={{ marginTop: '16px' }}>
                    <label>Add Note (Optional)</label>
                    <textarea className="form-textarea" placeholder="Enter details about this status change..."></textarea>
                  </div>
                </>
              )}
            </div>
            {!showManagerAlert && (
              <div className="modal-footer">
                <button className="btn-secondary" onClick={() => setStatusModalLead(null)}>Cancel</button>
                <button className="btn-primary" onClick={handleSaveStatus}>
                  {selectedStatus === 'SCHEDULED' ? 'Schedule & Notify Manager' : 'Save Changes'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadsManagement;
