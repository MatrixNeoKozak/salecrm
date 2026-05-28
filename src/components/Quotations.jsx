import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  FileText,
  CheckCircle,
  XCircle,
  Send,
  Download,
  MoreVertical
} from 'lucide-react';
import './Quotations.css';

const Quotations = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const quotes = [
    { id: 'QT-2026-089', client: 'Sarah Jenkins', amount: '$45,000', date: 'Oct 24', status: 'Sent', project: 'Kitchen Remodel' },
    { id: 'QT-2026-090', client: 'Tom Hardy', amount: '$12,500', date: 'Oct 25', status: 'Draft', project: 'Master Bath' },
    { id: 'QT-2026-085', client: 'Elena Rodriguez', amount: '$85,000', date: 'Oct 20', status: 'Accepted', project: 'Full Home Concept' },
    { id: 'QT-2026-082', client: 'David Thompson', amount: '$32,000', date: 'Oct 15', status: 'Rejected', project: 'Living & Dining 3D' }
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Accepted': return <span className="status-badge success"><CheckCircle size={12} /> Accepted</span>;
      case 'Rejected': return <span className="status-badge error"><XCircle size={12} /> Rejected</span>;
      case 'Sent': return <span className="status-badge primary"><Send size={12} /> Sent</span>;
      default: return <span className="status-badge secondary"><FileText size={12} /> Draft</span>;
    }
  };

  return (
    <div className="quotations-dashboard">
      <div className="page-header">
        <div>
          <h2>Quotations</h2>
          <p>Generate, send, and track project estimates</p>
        </div>
        <div className="actions-group">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search quotes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="btn-icon">
            <Filter size={18} />
            <span>Filter</span>
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            New Quotation
          </button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-label">Total Value (Sent)</span>
          <h3 className="stat-value">$142,500</h3>
        </div>
        <div className="stat-card">
          <span className="stat-label">Accepted (This Month)</span>
          <h3 className="stat-value success">+$85,000</h3>
        </div>
        <div className="stat-card">
          <span className="stat-label">Pending Approval</span>
          <h3 className="stat-value primary">3 Quotes</h3>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Quote ID</th>
              <th>Client</th>
              <th>Project</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map(quote => (
              <tr key={quote.id}>
                <td className="font-medium text-primary">{quote.id}</td>
                <td className="font-medium">{quote.client}</td>
                <td>{quote.project}</td>
                <td className="font-semibold">{quote.amount}</td>
                <td>{quote.date}</td>
                <td>{getStatusBadge(quote.status)}</td>
                <td>
                  <div className="table-actions">
                    <button className="action-btn" title="Download PDF"><Download size={16} /></button>
                    <button className="action-btn" title="More options"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Quotations;
