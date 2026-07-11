'use client';

import { useEffect, useState } from 'react';

type ScanLog = {
  id: string;
  url: string;
  blacklist_status: string;
  scam_score: number;
  risk_level: string;
  tfidf_prediction: string;
  confidence_score: number;
  scam_keywords_triggered: string;
  reasons: string;
  timestamp: string;
};

const getRowBgColor = (riskLevel: string) => {
  if (riskLevel.includes('Red')) return 'bg-red-300';
  if (riskLevel.includes('Yellow')) return 'bg-yellow-200';
  if (riskLevel.includes('Green')) return 'bg-green-300';
  return '';
};

// ✅ Export to CSV
const handleExportCSV = (logs: ScanLog[]) => {
  const headers = [
    'URL',
    'Blacklist Status',
    'Scam Score',
    'Risk Level',
    'NLP Prediction',
    'NLP Confidence',
    'Scam Keywords',
    'Reasons',
    'Timestamp',
  ];

  const rows = logs.map(log => [
    log.url,
    log.blacklist_status,
    (log.scam_score * 100).toFixed(1) + '%',
    log.risk_level,
    log.tfidf_prediction,
    (log.confidence_score * 100).toFixed(1) + '%',
    `"${log.scam_keywords_triggered.replace(/"/g, '""')}"`,
    `"${log.reasons.replace(/"/g, '""')}"`,
    log.timestamp,
  ]);

  const csvContent = [headers, ...rows].map(e => e.join(',')).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'scan_logs.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function AdminDashboardPage() {
  const [logs, setLogs] = useState<ScanLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [nlpFilter, setNlpFilter] = useState('All');
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/scan-logs')
      .then(res => res.json())
      .then(data => {
        setLogs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching scan logs:', err);
        setLoading(false);
      });
  }, []);

  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.url.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk =
      riskFilter === 'All' ||
      (riskFilter === 'High' && log.risk_level.includes('High')) ||
      (riskFilter === 'Moderate' && log.risk_level.includes('Moderate')) ||
      (riskFilter === 'Safe' && log.risk_level.includes('Safe'));
    const matchesNLP =
      nlpFilter === 'All' || log.tfidf_prediction.toLowerCase() === nlpFilter.toLowerCase();
    const matchesDate =
      !filterDate || log.timestamp.slice(0, 10) === filterDate;

    return matchesSearch && matchesRisk && matchesNLP && matchesDate;
  });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Dashboard</h1>

      {loading ? (
        <p className="text-gray-700">Loading scan logs...</p>
      ) : logs.length === 0 ? (
        <p className="text-gray-700">No logs found.</p>
      ) : (
        <>
          {/* 🔍 Filters + Export */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
            <input
              type="text"
              placeholder="Search by URL..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-[#6D28D9] bg-white text-gray-900 focus:ring-2 focus:ring-[#6D28D9] px-4 pr-8 py-2 rounded-md text-sm w-full sm:w-1/2 shadow-sm"
            />

            <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto">
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                className="border border-[#6D28D9] bg-white text-gray-900 focus:ring-2 focus:ring-[#6D28D9] px-3 pr-8 py-2 rounded-md text-sm shadow-sm"
              >
                <option value="All">All Risk Levels</option>
                <option value="High">High Risk</option>
                <option value="Moderate">Moderate Risk</option>
                <option value="Safe">Safe</option>
              </select>

              <select
                value={nlpFilter}
                onChange={(e) => setNlpFilter(e.target.value)}
                className="border border-[#6D28D9] bg-white text-gray-900 focus:ring-2 focus:ring-[#6D28D9] px-3 pr-8 py-2 rounded-md text-sm shadow-sm"
              >
                <option value="All">All Predictions</option>
                <option value="scam">Scam</option>
                <option value="legit">Legit</option>
              </select>

              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="border border-[#6D28D9] bg-white text-gray-900 focus:ring-2 focus:ring-[#6D28D9] px-3 py-2 rounded-md text-sm shadow-sm"
              />

              <button
                onClick={() => handleExportCSV(filteredLogs)}
                className="bg-[#6D28D9] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#5a1cc4] shadow-sm"
              >
                Export as CSV
              </button>
            </div>
          </div>

          {/* 📋 Scrollable Table */}
          <div className="overflow-x-auto border rounded-lg bg-white shadow-md max-h-[600px] overflow-y-scroll">
            <table className="min-w-full text-sm text-gray-800 text-left border-collapse">
              <thead className="bg-gray-700 text-white text-sm font-semibold">
                <tr>
                  <th className="px-4 py-3 border border-gray-300">URL</th>
                  <th className="px-4 py-3 border border-gray-300">Blacklist Status</th>
                  <th className="px-4 py-3 border border-gray-300">Scam Score</th>
                  <th className="px-4 py-3 border border-gray-300">Risk Level</th>
                  <th className="px-4 py-3 border border-gray-300">NLP Prediction</th>
                  <th className="px-4 py-3 border border-gray-300">NLP Confidence</th>
                  <th className="px-4 py-3 border border-gray-300">Scam Keywords</th>
                  <th className="px-4 py-3 border border-gray-300">Reasons</th>
                  <th className="px-4 py-3 border border-gray-300">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log, idx) => (
                  <tr key={idx} className={`${getRowBgColor(log.risk_level)} border border-gray-300`}>
                    <td className="px-4 py-2 border border-gray-300 break-all">{log.url}</td>
                    <td className="px-4 py-2 border border-gray-300">
                      {log.blacklist_status.toLowerCase().includes('not') ? 'Not blacklisted' : 'Blacklisted'}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 font-medium">
                      {(log.scam_score * 100).toFixed(1)}%
                    </td>
                    <td className="px-4 py-2 border border-gray-300 font-semibold">
                      {log.risk_level.replace(/^[^\w\s]+/, '').replace(/\s?\(.*?\)/, '').trim()}
                    </td>
                    <td className="px-4 py-2 border border-gray-300">{log.tfidf_prediction}</td>
                    <td className="px-4 py-2 border border-gray-300">
                      {(log.confidence_score * 100).toFixed(1)}%
                    </td>
                    <td className="px-4 py-2 border border-gray-300">
                      {log.scam_keywords_triggered.trim() === '' ? (
                        <span className="text-gray-500 italic text-xs">N/A</span>
                      ) : (
                        log.scam_keywords_triggered
                          .split(',')
                          .filter(k => k.trim() !== '')
                          .map((kw, i) => (
                            <span
                              key={i}
                              className="inline-block bg-white text-black text-xs px-2 py-1 rounded-md border border-gray-300 shadow-sm mr-1 mb-1"
                            >
                              {kw.trim()}
                            </span>
                          ))
                      )}
                    </td>
                    <td className="px-4 py-2 border border-gray-300">
                      {log.reasons
                        .split('\n')
                        .filter(r => r.trim() !== '')
                        .map((r, i) => (
                          <span
                            key={i}
                            className="inline-block bg-white text-black text-xs px-2 py-1 rounded-md border border-gray-300 shadow-sm mr-1 mb-1"
                          >
                            {r.trim()}
                          </span>
                        ))}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 text-sm">{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
