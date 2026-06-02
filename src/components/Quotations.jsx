import React, { useState } from 'react';
import { 
  Plus, 
  FileText,
  CheckCircle,
  XCircle,
  Send,
  Download,
  Clock
} from 'lucide-react';
import './Quotations.css';

const Quotations = () => {
  const [quotesList, setQuotesList] = useState([
    { id: 1, leadId: 'LD-2026-089', customerName: 'Sarah Jenkins', approvals: 'Approved', quotationStatus: 'Sent' },
    { id: 2, leadId: 'LD-2026-090', customerName: 'Tom Hardy', approvals: null, quotationStatus: 'Draft' },
    { id: 3, leadId: 'LD-2026-085', customerName: 'Elena Rodriguez', approvals: 'Approved', quotationStatus: 'Accepted' },
    { id: 4, leadId: 'LD-2026-082', customerName: 'David Thompson', approvals: 'Pending', quotationStatus: 'Rejected' },
    { id: 5, leadId: 'LD-2026-077', customerName: 'Bruce Wayne', approvals: null, quotationStatus: 'Draft' }
  ]);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Accepted': return <span className="status-badge success"><CheckCircle size={12} /> Accepted</span>;
      case 'Rejected': return <span className="status-badge error"><XCircle size={12} /> Rejected</span>;
      case 'Sent': return <span className="status-badge primary"><Send size={12} /> Sent</span>;
      default: return <span className="status-badge secondary"><FileText size={12} /> Draft</span>;
    }
  };

  const getApprovalBadge = (appStatus) => {
    if (appStatus === 'Approved') {
      return (
        <span className="status-badge success" style={{ background: '#dcfce7', color: '#15803d' }}>
          <CheckCircle size={12} /> Approved
        </span>
      );
    } else if (appStatus === 'Pending') {
      return (
        <span className="status-badge warning" style={{ background: '#fef3c7', color: '#d97706' }}>
          <Clock size={12} /> In progress
        </span>
      );
    } else {
      // Render nothing for null / unrequested status
      return null;
    }
  };

  const metricsCards = [
    {
      title: "Requested Quotation",
      value: "12",
      sub: "New requests this week",
      color: "#eff6ff",
      textColor: "#1d4ed8",
      icon: <FileText size={18} />
    },
    {
      title: "Pending Quotation",
      value: "3",
      sub: "Awaiting approval",
      color: "#fff7ed",
      textColor: "#ea580c",
      icon: <Clock size={18} />
    },
    {
      title: "Approved Quotation",
      value: "8",
      sub: "Signed this month",
      color: "#f0fdf4",
      textColor: "#15803d",
      icon: <CheckCircle size={18} />
    }
  ];

  // Transition: null -> Pending (In progress) -> Approved after 2s delay
  const handleRequestClick = (id) => {
    setQuotesList(prev => prev.map(q => {
      if (q.id === id && !q.approvals) {
        // Trigger automated simulated approval after 2 seconds
        setTimeout(() => {
          setQuotesList(current => current.map(item => {
            if (item.id === id) {
              return { ...item, approvals: 'Approved' };
            }
            return item;
          }));
        }, 2000);

        return { ...q, approvals: 'Pending' };
      }
      return q;
    }));
  };

  // Download Click
  const handleDownloadClick = (quote) => {
    if (quote.approvals === 'Approved') {
      alert(`Downloading quote document for ${quote.customerName} (${quote.leadId})...`);
    }
  };

  // Filter listings by search
  const filteredQuotes = quotesList;

  return (
    <div className="quotations-dashboard">
      <div className="page-header">
        <div>
          <h2>Quotations</h2>
          <p>Generate, send, and track project estimates</p>
        </div>
        <div className="actions-group">
          <button className="btn-primary">
            <Plus size={18} />
            New Quotation Request
          </button>
        </div>
      </div>

      {/* METRICS SECTION */}
      <div className="metrics-row-mockup" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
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

      {/* DATA TABLE */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Lead ID</th>
              <th>Customer name</th>
              <th>Approvals</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredQuotes.map(quote => (
              <tr key={quote.id}>
                <td className="font-medium text-primary">{quote.leadId}</td>
                <td className="font-medium">{quote.customerName}</td>
                <td style={{ minHeight: '34px' }}>{getApprovalBadge(quote.approvals)}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {/* Action Button */}
                    <button 
                      onClick={() => handleRequestClick(quote.id)}
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        fontWeight: '600',
                        borderRadius: '6px',
                        cursor: (quote.approvals === 'Approved' || quote.approvals === 'Pending') ? 'default' : 'pointer',
                        border: '1px solid #cbd5e1',
                        backgroundColor: quote.approvals === 'Approved' 
                          ? '#f1f5f9' 
                          : quote.approvals === 'Pending' 
                            ? '#f8fafc' 
                            : '#3b82f6', 
                        color: (quote.approvals === 'Approved' || quote.approvals === 'Pending') ? '#94a3b8' : 'white',
                        transition: 'all 0.2s',
                        minWidth: '76px'
                      }}
                      disabled={quote.approvals === 'Approved' || quote.approvals === 'Pending'}
                    >
                      {quote.approvals === 'Approved' 
                        ? 'Approved' 
                        : quote.approvals === 'Pending' 
                          ? 'Requested' 
                          : 'Request'}
                    </button>

                    {/* Download Button */}
                    <button 
                      onClick={() => handleDownloadClick(quote)}
                      title={quote.approvals === 'Approved' ? "Download PDF" : "Approval Required to Download"}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '6px',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        backgroundColor: quote.approvals === 'Approved' ? '#f0fdf4' : '#f8fafc',
                        color: quote.approvals === 'Approved' ? '#166534' : '#94a3b8',
                        cursor: quote.approvals === 'Approved' ? 'pointer' : 'not-allowed',
                        opacity: quote.approvals === 'Approved' ? 1 : 0.5,
                        transition: 'all 0.2s'
                      }}
                      disabled={quote.approvals !== 'Approved'}
                    >
                      <Download size={14} />
                    </button>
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
