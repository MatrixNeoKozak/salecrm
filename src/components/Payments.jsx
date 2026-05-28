import React, { useState } from 'react';
import { CreditCard, DollarSign, ArrowUpRight, ArrowDownRight, Clock, CheckCircle, Search, Filter } from 'lucide-react';
import StatCard from './StatCard';
import './Payments.css';

const Payments = () => {
  const [payments, setPayments] = useState([
    { id: 'PAY-701', client: 'Arjun Mehta', project: 'The Horizon', amount: 50000, date: 'Today, 11:20 AM', mode: 'Bank Transfer', status: 'Success' },
    { id: 'PAY-702', client: 'Priya Sharma', project: 'Gourmet Kitchen', amount: 15000, date: 'Yesterday', mode: 'Credit Card', status: 'Success' },
    { id: 'PAY-703', client: 'Rahul Gupta', project: 'DLF Phase 5 Villa', amount: 80000, date: 'May 20, 2026', mode: 'Cheque', status: 'Pending Approval' },
    { id: 'PAY-704', client: 'Siddharth Roy', project: 'Co-working Office', amount: 25000, date: 'May 15, 2026', mode: 'UPI', status: 'Success' }
  ]);

  const [milestones, setMilestones] = useState([
    { id: 'MS-801', client: 'Arjun Mehta', stage: 'Material Delivery Sign-off', amount: 35000, dueDate: 'June 05, 2026' },
    { id: 'MS-802', client: 'Priya Sharma', stage: 'Post-Installation Final', amount: 11000, dueDate: 'June 25, 2026' }
  ]);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="payments-page">
      <div className="page-header">
        <div>
          <h2>Payments & Billing</h2>
          <p>Monitor collection milestones, client receipts, and pending invoices</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="leads-kpi-grid" style={{ marginTop: '24px' }}>
        <StatCard title="Total Invoiced" icon={<CreditCard size={18} />} value={formatCurrency(488000)} />
        <StatCard title="Collections Received" icon={<ArrowDownRight size={18} color="var(--success-green)" />} value={formatCurrency(140000)} subtext="Last 30 days" />
        <StatCard title="Outstanding Balances" icon={<Clock size={18} color="var(--warning-yellow)" />} value={formatCurrency(348000)} subtext="Across all milestones" />
      </div>

      <div className="payments-split">
        {/* Recent Transactions */}
        <div className="payments-main-panel">
          <div className="panel-header">
            <h3>Recent Transactions</h3>
          </div>
          <div className="table-wrapper">
            <table className="enterprise-table">
              <thead>
                <tr>
                  <th>Receipt ID</th>
                  <th>Client</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Payment Mode</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(pay => (
                  <tr key={pay.id}>
                    <td><strong className="text-dark">{pay.id}</strong></td>
                    <td>
                      <div className="customer-name-cell">
                        <strong>{pay.client}</strong>
                        <span>{pay.project}</span>
                      </div>
                    </td>
                    <td className="payment-amount">{formatCurrency(pay.amount)}</td>
                    <td>{pay.date}</td>
                    <td>{pay.mode}</td>
                    <td>
                      <span className={`transaction-badge status-${pay.status === 'Success' ? 'success' : 'pending'}`}>
                        {pay.status === 'Success' ? <CheckCircle size={12} /> : <Clock size={12} />}
                        {pay.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Milestone Schedule */}
        <div className="payments-side-panel">
          <div className="panel-header">
            <h3>Upcoming Milestones</h3>
          </div>
          <div className="milestones-list">
            {milestones.map(ms => (
              <div key={ms.id} className="milestone-card-item">
                <div className="ms-main-info">
                  <h4>{ms.client}</h4>
                  <p>{ms.stage}</p>
                </div>
                <div className="ms-value-info">
                  <span className="ms-amount">{formatCurrency(ms.amount)}</span>
                  <span className="ms-date">Due: {ms.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;
