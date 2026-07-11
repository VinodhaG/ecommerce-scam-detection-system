'use client';

import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

type ScanLog = {
  risk_level: string;
  tfidf_prediction: string;
  scam_score: number;
};

export default function SummaryPage() {
  const [logs, setLogs] = useState<ScanLog[]>([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/scan-logs')
      .then(res => res.json())
      .then(data => setLogs(data))
      .catch(err => console.error('Error loading summary:', err));
  }, []);

  const totalScans = logs.length;
  const highRisk = logs.filter(log => log.risk_level.includes('High')).length;
  const legit = logs.filter(log => log.tfidf_prediction === 'legit').length;
  const avgScamScore = totalScans === 0 ? 0 : logs.reduce((acc, log) => acc + log.scam_score, 0) / totalScans;

  const pieData = {
    labels: ['High Risk', 'Moderate Risk', 'Safe'],
    datasets: [
      {
        label: 'Risk Distribution',
        data: [
          logs.filter(log => log.risk_level.includes('High')).length,
          logs.filter(log => log.risk_level.includes('Moderate')).length,
          logs.filter(log => log.risk_level.includes('Safe')).length
        ],
        backgroundColor: ['#dc2626', '#facc15', '#22c55e'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Scan Summary</h1>

      {/* Summary Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <p className="text-gray-500 text-sm">Total Scans</p>
          <p className="text-2xl font-bold text-[#6D28D9]">{totalScans}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <p className="text-gray-500 text-sm">High Risk Count</p>
          <p className="text-2xl font-bold text-red-600">{highRisk}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <p className="text-gray-500 text-sm">Legit Count</p>
          <p className="text-2xl font-bold text-green-600">{legit}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
          <p className="text-gray-500 text-sm">Avg Scam Score</p>
          <p className="text-2xl font-bold text-blue-600">{(avgScamScore * 100).toFixed(1)}%</p>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 w-full max-w-md mx-auto">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Risk Level Distribution</h2>
        <Pie data={pieData} />
      </div>
    </div>
  );
}
