import React, { useState } from 'react';
import { 
  Users, Sparkles, Flame, Thermometer, Snowflake, Calendar, 
  FileText, Edit3, CheckCircle, Trash2, Search, Filter, Plus, 
  ChevronDown, ChevronRight, X, CalendarCheck, Clock, Phone, Send
} from 'lucide-react';
import './LeadsManagement.css';
import DateRangePicker from './DateRangePicker';

const LeadsManagement = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('03/05/2026');
  const [dateTo, setDateTo] = useState('02/06/2026');
  const [selectedLeadForHistory, setSelectedLeadForHistory] = useState(null);
  const [serviceFilter, setServiceFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [assigneeFilter, setAssigneeFilter] = useState('All');
  const [editingLead, setEditingLead] = useState(null);

  const [newLead, setNewLead] = useState({
    name: '',
    source: 'WEBSITE ENQUIRY',
    services: '',
    phone: '',
    status: 'WARM',
    assignTo: 'Sarah Smith'
  });

  const [leadsData, setLeadsData] = useState([
    { 
      id: 1, date: "Oct 24, 2026", leadId: "LD-1029", name: "John Doe", source: "WEBSITE ENQUIRY", services: "Commercial Interior", phone: "+1 234 567 8900", status: "HOT", assignTo: "Sarah Smith",
      history: [
        { date: "Oct 24, 2026 - 10:00 AM", event: "Lead created from Website form" },
        { date: "Oct 24, 2026 - 11:15 AM", event: "Status changed to HOT" }
      ]
    },
    { 
      id: 2, date: "Oct 23, 2026", leadId: "LD-1030", name: "Acme Corp", source: "REFERRAL", services: "Office Renovation", phone: "+1 987 654 3210", status: "APPT FIXED", assignTo: "Mike Johnson",
      history: [
        { date: "Oct 23, 2026 - 09:00 AM", event: "Lead created from Referral" },
        { date: "Oct 24, 2026 - 02:00 PM", event: "Appointment Fixed" }
      ]
    },
    { 
      id: 3, date: "Oct 21, 2026", leadId: "LD-1031", name: "Globex Inc", source: "COLD CALLING", services: "Residential Villa", phone: "+1 555 123 4567", status: "WARM", assignTo: "Sarah Smith",
      history: [
        { date: "Oct 21, 2026 - 11:00 AM", event: "Lead added from Cold Call" }
      ]
    },
    { 
      id: 4, date: "Oct 18, 2026", leadId: "LD-1032", name: "Stark Industries", source: "LINKEDIN LEADS", services: "Warehouse Build", phone: "+1 444 987 1234", status: "COLD", assignTo: "Alex Wong",
      history: [
        { date: "Oct 18, 2026 - 01:00 PM", event: "Lead imported from LinkedIn" }
      ]
    },
    { 
      id: 5, date: "Oct 25, 2026", leadId: "LD-1033", name: "Jane Smith", source: "WEBSITE ENQUIRY", services: "Commercial Interior", phone: "+1 234 567 8911", status: "NEW", assignTo: "Sarah Smith",
      history: [
        { date: "Oct 25, 2026 - 09:30 AM", event: "Lead created from Website Contact Form" }
      ]
    },
    { 
      id: 6, date: "Oct 22, 2026", leadId: "LD-1034", name: "Lex Corp", source: "REFERRAL", services: "Office Renovation", phone: "+1 987 654 3212", status: "QUOTATION SEND", assignTo: "Mike Johnson",
      history: [
        { date: "Oct 22, 2026 - 11:00 AM", event: "Quotation created and sent to client" }
      ]
    },
    { 
      id: 7, date: "Oct 20, 2026", leadId: "LD-1035", name: "Wayne Enterprises", source: "COLD CALLING", services: "Residential Villa", phone: "+1 555 123 4568", status: "NEGOTIATION", assignTo: "Sarah Smith",
      history: [
        { date: "Oct 20, 2026 - 03:00 PM", event: "Price negotiation started with procurement" }
      ]
    },
    { 
      id: 8, date: "Oct 19, 2026", leadId: "LD-1036", name: "Oscorp", source: "LINKEDIN LEADS", services: "Warehouse Build", phone: "+1 444 987 1235", status: "ORDER CONFIRMED", assignTo: "Alex Wong",
      history: [
        { date: "Oct 19, 2026 - 04:30 PM", event: "Order signed and confirmed by client" }
      ]
    },
    { 
      id: 9, date: "Oct 17, 2026", leadId: "LD-1037", name: "Umbrella Corp", source: "WEBSITE ENQUIRY", services: "Commercial Interior", phone: "+1 234 567 8913", status: "JUNK", assignTo: "Sarah Smith",
      history: [
        { date: "Oct 17, 2026 - 05:00 PM", event: "Marked as JUNK (Invalid phone number and spam message)" }
      ]
    }
  ]);

  const getTimelineIconAndColor = (eventText) => {
    const text = eventText.toLowerCase();
    if (text.includes('created') || text.includes('website')) {
      return {
        icon: <Send size={14} />,
        bgColor: '#eff6ff',
        iconColor: '#1d4ed8',
        category: 'Inbound Lead'
      };
    } else if (text.includes('status')) {
      return {
        icon: <Flame size={14} />,
        bgColor: '#fff5f5',
        iconColor: '#e53e3e',
        category: 'Status Update'
      };
    } else if (text.includes('assign')) {
      return {
        icon: <User size={14} />,
        bgColor: '#f5f3ff',
        iconColor: '#6d28d9',
        category: 'Assignment'
      };
    } else if (text.includes('phone') || text.includes('call')) {
      return {
        icon: <Phone size={14} />,
        bgColor: '#f0fdf4',
        iconColor: '#15803d',
        category: 'Phone Call'
      };
    } else if (text.includes('quotation')) {
      return {
        icon: <FileText size={14} />,
        bgColor: '#fffbeb',
        iconColor: '#d97706',
        category: 'Quotation'
      };
    } else {
      return {
        icon: <Edit3 size={14} />,
        bgColor: '#f1f5f9',
        iconColor: '#475569',
        category: 'Update'
      };
    }
  };

  const handleUpdateLeadField = (id, field, value) => {
    setLeadsData(prev => prev.map(lead => {
      if (lead.id === id) {
        if (lead[field] === value) return lead;
        const newHistory = lead.history ? [...lead.history] : [];
        newHistory.push({
          date: new Date().toLocaleString(),
          event: `Updated ${field} to: ${value}`
        });
        return { ...lead, [field]: value, history: newHistory };
      }
      return lead;
    }));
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
        { date: `${formattedDate} - ${new Date().toLocaleTimeString()}`, event: `Lead created manually (Source: ${newLead.source})` }
      ]
    };

    setLeadsData([leadToAdd, ...leadsData]);
    setShowAddModal(false);
    setNewLead({
      name: '',
      source: 'WEBSITE ENQUIRY',
      services: '',
      phone: '',
      status: 'WARM',
      assignTo: 'Sarah Smith'
    });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setLeadsData(prev => prev.map(lead => {
      if (lead.id === editingLead.id) {
        const changes = [];
        if (lead.name !== editingLead.name) changes.push(`Name to: ${editingLead.name}`);
        if (lead.phone !== editingLead.phone) changes.push(`Phone to: ${editingLead.phone}`);
        if (lead.services !== editingLead.services) changes.push(`Services to: ${editingLead.services}`);
        if (lead.source !== editingLead.source) changes.push(`Source to: ${editingLead.source}`);
        if (lead.status !== editingLead.status) changes.push(`Status to: ${editingLead.status}`);
        if (lead.assignTo !== editingLead.assignTo) changes.push(`Assignee to: ${editingLead.assignTo}`);

        const newHistory = lead.history ? [...lead.history] : [];
        if (changes.length > 0) {
          const options = { year: 'numeric', month: 'short', day: 'numeric' };
          const formattedDate = new Date().toLocaleDateString('en-US', options);
          newHistory.push({
            date: `${formattedDate} - ${new Date().toLocaleTimeString()}`,
            event: `Edited details: ${changes.join(', ')}`
          });
        }
        return {
          ...editingLead,
          history: newHistory
        };
      }
      return lead;
    }));
    setEditingLead(null);
  };

  const handleDeleteLeadClick = (id) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      setLeadsData(prev => prev.filter(l => l.id !== id));
    }
  };

  // Card calculation
  const totalLeads = leadsData.length;
  const newLeads = leadsData.filter(l => l.status === 'NEW').length;
  const hotLeads = leadsData.filter(l => l.status === 'HOT').length;
  const warmLeads = leadsData.filter(l => l.status === 'WARM').length;
  const coldLeads = leadsData.filter(l => l.status === 'COLD').length;
  const apptFixedLeads = leadsData.filter(l => l.status === 'APPT FIXED').length;
  const quotationSendLeads = leadsData.filter(l => l.status === 'QUOTATION SEND').length;
  const negotiationLeads = leadsData.filter(l => l.status === 'NEGOTIATION').length;
  const orderConfirmedLeads = leadsData.filter(l => l.status === 'ORDER CONFIRMED').length;
  const junkLeads = leadsData.filter(l => l.status === 'JUNK').length;

  const filteredLeads = leadsData.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.leadId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.services.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery);
      
    const matchesService = serviceFilter === 'All' || lead.services === serviceFilter;
    const matchesSource = sourceFilter === 'All' || lead.source === sourceFilter;
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    const matchesAssignee = assigneeFilter === 'All' || lead.assignTo === assigneeFilter;
    
    return matchesSearch && matchesService && matchesSource && matchesStatus && matchesAssignee;
  });

  return (
    <div className="leads-page">
      {/* Top action header aligned with mockup */}
      <div className="leads-header-section">
        <h1 className="leads-section-title">Lead Management</h1>
        <div className="leads-header-controls">
          <div className="leads-header-search">
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Search leads..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="leads-filter-btn">
            <Filter size={16} />
            <span>Filters</span>
          </button>
          <button className="leads-add-btn" onClick={() => setShowAddModal(true)}>
            Add New Lead
          </button>
        </div>
      </div>

      {/* Overview and Date Filter */}
      <div className="leads-overview-section">
        <h2 className="overview-title">Overview</h2>
        <DateRangePicker 
          fromDate={dateFrom} 
          toDate={dateTo} 
          onApply={(from, to) => {
            setDateFrom(from);
            setDateTo(to);
          }} 
        />
      </div>

      {/* Grid of 10 Cards to match screenshot */}
      <div className="leads-cards-grid">
        <div 
          className={`lead-kpi-card purple-theme ${statusFilter === 'All' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('All')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Total Leads</span>
              <span className="card-value">{totalLeads}</span>
            </div>
            <div className="card-icon-box">
              <Users size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">All leads in system</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card blue-theme ${statusFilter === 'NEW' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('NEW')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">New Leads</span>
              <span className="card-value">{newLeads}</span>
            </div>
            <div className="card-icon-box">
              <Sparkles size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">Freshly received</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card pink-theme ${statusFilter === 'HOT' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('HOT')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Hot Leads</span>
              <span className="card-value">{hotLeads}</span>
            </div>
            <div className="card-icon-box">
              <Flame size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">High conversion chance</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card orange-theme ${statusFilter === 'WARM' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('WARM')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Warm Leads</span>
              <span className="card-value">{warmLeads}</span>
            </div>
            <div className="card-icon-box">
              <Thermometer size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">Nurturing in progress</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card ice-theme ${statusFilter === 'COLD' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('COLD')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Cold Leads</span>
              <span className="card-value">{coldLeads}</span>
            </div>
            <div className="card-icon-box">
              <Snowflake size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">Need re-engagement</span>
          </div>
        </div>

        {/* Row 2 */}
        <div 
          className={`lead-kpi-card green-theme ${statusFilter === 'APPT FIXED' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('APPT FIXED')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Appt. Fixed</span>
              <span className="card-value">{apptFixedLeads}</span>
            </div>
            <div className="card-icon-box">
              <CalendarCheck size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">Meetings scheduled</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card light-purple-theme ${statusFilter === 'QUOTATION SEND' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('QUOTATION SEND')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Quotation Send</span>
              <span className="card-value">{quotationSendLeads}</span>
            </div>
            <div className="card-icon-box">
              <FileText size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">Awaiting response</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card soft-yellow-theme ${statusFilter === 'NEGOTIATION' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('NEGOTIATION')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Negotiation</span>
              <span className="card-value">{negotiationLeads}</span>
            </div>
            <div className="card-icon-box">
              <Edit3 size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">In discussion</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card lime-green-theme ${statusFilter === 'ORDER CONFIRMED' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('ORDER CONFIRMED')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Order Confirmed</span>
              <span className="card-value">{orderConfirmedLeads}</span>
            </div>
            <div className="card-icon-box">
              <CheckCircle size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">Successfully closed</span>
          </div>
        </div>

        <div 
          className={`lead-kpi-card slate-theme ${statusFilter === 'JUNK' ? 'active-filter' : ''}`}
          onClick={() => setStatusFilter('JUNK')}
        >
          <div className="card-top">
            <div className="card-info">
              <span className="card-label">Junk</span>
              <span className="card-value">{junkLeads}</span>
            </div>
            <div className="card-icon-box">
              <Trash2 size={20} />
            </div>
          </div>
          <div className="card-bottom">
            <span className="card-subtext">Unqualified leads</span>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="leads-table-container">
        <table className="leads-mock-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>History</th>
              <th>Date</th>
              <th>Lead ID</th>
              <th>Customer Name</th>
              <th>
                <select 
                  className="header-filter-select" 
                  value={serviceFilter} 
                  onChange={(e) => setServiceFilter(e.target.value)}
                >
                  <option value="All">Services</option>
                  <option value="Commercial Interior">Commercial Interior</option>
                  <option value="Office Renovation">Office Renovation</option>
                  <option value="Residential Villa">Residential Villa</option>
                  <option value="Warehouse Build">Warehouse Build</option>
                </select>
              </th>
              <th>Phone Number</th>
              <th>
                <select 
                  className="header-filter-select" 
                  value={sourceFilter} 
                  onChange={(e) => setSourceFilter(e.target.value)}
                >
                  <option value="All">Lead Source</option>
                  <option value="WEBSITE ENQUIRY">WEBSITE ENQUIRY</option>
                  <option value="REFERRAL">REFERRAL</option>
                  <option value="COLD CALLING">COLD CALLING</option>
                  <option value="LINKEDIN LEADS">LINKEDIN LEADS</option>
                </select>
              </th>
              <th>
                <select 
                  className="header-filter-select" 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">Status</option>
                  <option value="NEW">NEW</option>
                  <option value="HOT">HOT</option>
                  <option value="WARM">WARM</option>
                  <option value="COLD">COLD</option>
                  <option value="APPT FIXED">APPT FIXED</option>
                  <option value="QUOTATION SEND">QUOTATION SEND</option>
                  <option value="NEGOTIATION">NEGOTIATION</option>
                  <option value="ORDER CONFIRMED">ORDER CONFIRMED</option>
                  <option value="JUNK">JUNK</option>
                </select>
              </th>
              <th>
                <select 
                  className="header-filter-select" 
                  value={assigneeFilter} 
                  onChange={(e) => setAssigneeFilter(e.target.value)}
                >
                  <option value="All">Assign To</option>
                  <option value="Sarah Smith">Sarah Smith</option>
                  <option value="Mike Johnson">Mike Johnson</option>
                  <option value="Alex Wong">Alex Wong</option>
                </select>
              </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map(lead => {
              return (
                <React.Fragment key={lead.id}>
                  <tr className={selectedLeadForHistory?.id === lead.id ? 'row-expanded-header' : ''}>
                    <td>
                      <button 
                        className={`row-history-btn ${selectedLeadForHistory?.id === lead.id ? 'active' : ''}`} 
                        onClick={() => setSelectedLeadForHistory(lead)}
                        title="View Timeline"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#6366f1',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '6px',
                          borderRadius: '6px',
                          transition: 'all 0.2s'
                        }}
                      >
                        <Clock size={16} />
                      </button>
                    </td>
                    <td className="date-cell">{lead.date}</td>
                    <td className="lead-id-cell">{lead.leadId}</td>
                    <td className="customer-name-cell"><strong>{lead.name}</strong></td>
                    <td className="services-cell">{lead.services}</td>
                    <td className="phone-cell">{lead.phone}</td>
                    <td>
                      <div className="select-container source-container">
                        <select 
                          className={`source-dropdown select-source-${lead.source.toLowerCase().replace(/ /g, '-')}`}
                          value={lead.source}
                          onChange={(e) => handleUpdateLeadField(lead.id, 'source', e.target.value)}
                        >
                          <option value="WEBSITE ENQUIRY">WEBSITE ENQUIRY</option>
                          <option value="REFERRAL">REFERRAL</option>
                          <option value="COLD CALLING">COLD CALLING</option>
                          <option value="LINKEDIN LEADS">LINKEDIN LEADS</option>
                        </select>
                        <ChevronDown className="select-chevron" size={12} />
                      </div>
                    </td>
                    <td>
                      <div className="select-container status-container">
                        <select 
                          className={`status-dropdown select-status-${lead.status.toLowerCase().replace(/ /g, '-')}`}
                          value={lead.status}
                          onChange={(e) => handleUpdateLeadField(lead.id, 'status', e.target.value)}
                        >
                          <option value="HOT">HOT</option>
                          <option value="APPT FIXED">APPT FIXED</option>
                          <option value="WARM">WARM</option>
                          <option value="COLD">COLD</option>
                          <option value="NEW">NEW</option>
                          <option value="QUOTATION SEND">QUOTATION SEND</option>
                          <option value="NEGOTIATION">NEGOTIATION</option>
                          <option value="ORDER CONFIRMED">ORDER CONFIRMED</option>
                          <option value="JUNK">JUNK</option>
                        </select>
                        <ChevronDown className="select-chevron" size={12} />
                      </div>
                    </td>
                    <td>
                      <div className="select-container assignee-container">
                        <select 
                          className="assignee-dropdown"
                          value={lead.assignTo}
                          onChange={(e) => handleUpdateLeadField(lead.id, 'assignTo', e.target.value)}
                        >
                          <option value="Sarah Smith">Sarah Smith</option>
                          <option value="Mike Johnson">Mike Johnson</option>
                          <option value="Alex Wong">Alex Wong</option>
                          <option value="Unassigned">Unassigned</option>
                        </select>
                        <ChevronDown className="select-chevron" size={12} />
                      </div>
                    </td>
                    <td>
                      <div className="action-buttons-cell" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <button 
                          className="btn-icon-action edit-btn" 
                          onClick={() => setEditingLead({ ...lead })}
                          style={{ background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', display: 'inline-flex', padding: '4px', borderRadius: '4px', transition: 'background-color 0.2s' }}
                          title="Edit Lead"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button 
                          className="btn-icon-action delete-btn" 
                          onClick={() => handleDeleteLeadClick(lead.id)}
                          style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', display: 'inline-flex', padding: '4px', borderRadius: '4px', transition: 'background-color 0.2s' }}
                          title="Delete Lead"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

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
                <div className="form-group">
                  <label>Lead Source</label>
                  <select 
                    className="form-select"
                    value={newLead.source}
                    onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
                  >
                    <option value="WEBSITE ENQUIRY">WEBSITE ENQUIRY</option>
                    <option value="REFERRAL">REFERRAL</option>
                    <option value="COLD CALLING">COLD CALLING</option>
                    <option value="LINKEDIN LEADS">LINKEDIN LEADS</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select 
                    className="form-select"
                    value={newLead.status}
                    onChange={(e) => setNewLead({ ...newLead, status: e.target.value })}
                  >
                    <option value="HOT">HOT</option>
                    <option value="APPT FIXED">APPT FIXED</option>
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
                    <option value="Sarah Smith">Sarah Smith</option>
                    <option value="Mike Johnson">Mike Johnson</option>
                    <option value="Alex Wong">Alex Wong</option>
                  </select>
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
      {/* Edit Lead Modal */}
      {editingLead && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Edit Lead details</h2>
              <button className="close-btn" onClick={() => setEditingLead(null)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="form-group">
                  <label>Customer Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    placeholder="Enter customer name"
                    value={editingLead.name}
                    onChange={(e) => setEditingLead({ ...editingLead, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Phone No</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    placeholder="Enter phone number"
                    value={editingLead.phone}
                    onChange={(e) => setEditingLead({ ...editingLead, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Services</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    placeholder="e.g. Commercial Interior, Office Renovation"
                    value={editingLead.services}
                    onChange={(e) => setEditingLead({ ...editingLead, services: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Lead Source</label>
                  <select 
                    className="form-select"
                    value={editingLead.source}
                    onChange={(e) => setEditingLead({ ...editingLead, source: e.target.value })}
                  >
                    <option value="WEBSITE ENQUIRY">WEBSITE ENQUIRY</option>
                    <option value="REFERRAL">REFERRAL</option>
                    <option value="COLD CALLING">COLD CALLING</option>
                    <option value="LINKEDIN LEADS">LINKEDIN LEADS</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select 
                    className="form-select"
                    value={editingLead.status}
                    onChange={(e) => setEditingLead({ ...editingLead, status: e.target.value })}
                  >
                    <option value="HOT">HOT</option>
                    <option value="APPT FIXED">APPT FIXED</option>
                    <option value="WARM">WARM</option>
                    <option value="COLD">COLD</option>
                    <option value="NEW">NEW</option>
                    <option value="QUOTATION SEND">QUOTATION SEND</option>
                    <option value="NEGOTIATION">NEGOTIATION</option>
                    <option value="ORDER CONFIRMED">ORDER CONFIRMED</option>
                    <option value="JUNK">JUNK</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Assign To</label>
                  <select 
                    className="form-select"
                    value={editingLead.assignTo}
                    onChange={(e) => setEditingLead({ ...editingLead, assignTo: e.target.value })}
                  >
                    <option value="Sarah Smith">Sarah Smith</option>
                    <option value="Mike Johnson">Mike Johnson</option>
                    <option value="Alex Wong">Alex Wong</option>
                    <option value="Unassigned">Unassigned</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setEditingLead(null)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
      {/* Right side history/timeline drawer */}
      <div className={`history-drawer ${selectedLeadForHistory ? 'open' : ''}`}>
        {selectedLeadForHistory && (
          <div className="drawer-inner">
            <div className="drawer-header">
              <div className="drawer-title-area">
                <h3>Timeline</h3>
                <span className="drawer-lead-info">
                  {selectedLeadForHistory.leadId} — {selectedLeadForHistory.name}
                </span>
              </div>
              <button className="drawer-close-btn" onClick={() => setSelectedLeadForHistory(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="drawer-body">
              <div className="timeline-meta">
                <span className="timeline-date-header">OCTOBER 2026</span>
                <span className="timeline-activity-count">
                  {selectedLeadForHistory.history?.length || 0} activities
                </span>
              </div>
              
              <div className="timeline-vertical-flow">
                {(selectedLeadForHistory.history || []).slice().reverse().map((h, index) => {
                  const timeStr = h.date.split(' - ')[1] || '09:00 AM';
                  const iconInfo = getTimelineIconAndColor(h.event);
                  
                  return (
                    <div className="timeline-event-card" key={index}>
                      <div className="timeline-left-column">
                        <span className="timeline-time">{timeStr}</span>
                        <div className="timeline-icon-line-wrapper">
                          <div 
                            className="timeline-icon-badge" 
                            style={{ backgroundColor: iconInfo.bgColor, color: iconInfo.iconColor }}
                          >
                            {iconInfo.icon}
                          </div>
                          {index < selectedLeadForHistory.history.length - 1 && (
                            <div className="timeline-vertical-line"></div>
                          )}
                        </div>
                      </div>
                      
                      <div className="timeline-right-column">
                        <div className="timeline-event-header">
                          <span className="timeline-event-user">
                            {selectedLeadForHistory.assignTo || 'System Coordinator'}
                          </span>
                          <button className="timeline-more-btn">
                            <span style={{ fontSize: '16px', color: '#94a3b8' }}>⋮</span>
                          </button>
                        </div>
                        <span className="timeline-event-category">
                          {iconInfo.category}
                        </span>
                        <p className="timeline-event-description">
                          {h.event}
                        </p>
                        <div className="timeline-event-author">
                          <User size={10} style={{ marginRight: '4px' }} />
                          <span>By {selectedLeadForHistory.assignTo || 'Akash'}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadsManagement;
