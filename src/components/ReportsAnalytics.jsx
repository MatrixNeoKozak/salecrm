import React from 'react';
import { BarChart2, TrendingUp, DollarSign, Target, CheckCircle } from 'lucide-react';
import './ReportsAnalytics.css';

const ReportsAnalytics = () => {
  const channelData = [
    { source: 'Website', leads: 48, closed: 18, conversion: '37.5%' },
    { source: 'Referral', leads: 22, closed: 14, conversion: '63.6%' },
    { source: 'Cold Call', leads: 35, closed: 10, conversion: '28.5%' },
    { source: 'LinkedIn', leads: 37, closed: 8, conversion: '21.6%' }
  ];

  return (
    <div className="reports-analytics-page">
      <div className="page-header">
        <div>
          <h2>Reports & Analytics</h2>
          <p>Analyze sales funnel performance, conversion rates, and revenue pipeline</p>
        </div>
      </div>

      <div className="analytics-overview-row">
        <div className="analytics-card">
          <div className="card-top">
            <span>Pipeline Value</span>
            <TrendingUp size={20} className="text-indigo" />
          </div>
          <h3>₹4,88,000</h3>
          <p className="sub-description">Expected value of active opportunities</p>
        </div>
        <div className="analytics-card">
          <div className="card-top">
            <span>Closed Revenue</span>
            <CheckCircle size={20} className="text-green" />
          </div>
          <h3>₹1,40,000</h3>
          <p className="sub-description">Receipts completed this month</p>
        </div>
        <div className="analytics-card">
          <div className="card-top">
            <span>Avg. Conversion Rate</span>
            <Target size={20} className="text-blue" />
          </div>
          <h3>37.8%</h3>
          <p className="sub-description">+2.4% progress vs. last quarter</p>
        </div>
      </div>

      <div className="analytics-split">
        {/* Sales Channel Chart */}
        <div className="analytics-main-panel">
          <div className="panel-header">
            <h3>Lead Sources & Conversions</h3>
          </div>
          <div className="channel-chart-container">
            {channelData.map(ch => (
              <div key={ch.source} className="channel-chart-bar-group">
                <div className="bar-label-info">
                  <span className="source-name">{ch.source}</span>
                  <span className="conversion-ratio">{ch.closed} / {ch.leads} Leads</span>
                </div>
                <div className="bar-visual-track">
                  <div className="bar-visual-fill-total" style={{ width: `${(ch.leads / 50) * 100}%` }}>
                    <div className="bar-visual-fill-closed" style={{ width: `${(ch.closed / ch.leads) * 100}%` }}></div>
                  </div>
                  <span className="ratio-percentage">{ch.conversion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Funnel breakdown */}
        <div className="analytics-side-panel">
          <div className="panel-header">
            <h3>Funnel Stage Count</h3>
          </div>
          <div className="funnel-breakdown">
            <div className="funnel-stage">
              <span className="stage-name">New Leads</span>
              <div className="stage-track"><div className="stage-fill" style={{ width: '100%' }}></div></div>
              <span className="stage-val">142</span>
            </div>
            <div className="funnel-stage">
              <span className="stage-name">Contacted / Warm</span>
              <div className="stage-track"><div className="stage-fill" style={{ width: '68%', backgroundColor: '#6366f1' }}></div></div>
              <span className="stage-val">97</span>
            </div>
            <div className="funnel-stage">
              <span className="stage-name">Quotations Sent</span>
              <div className="stage-track"><div className="stage-fill" style={{ width: '42%', backgroundColor: '#a855f7' }}></div></div>
              <span className="stage-val">60</span>
            </div>
            <div className="funnel-stage">
              <span className="stage-name">Negotiations</span>
              <div className="stage-track"><div className="stage-fill" style={{ width: '18%', backgroundColor: '#ec4899' }}></div></div>
              <span className="stage-val">25</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalytics;
