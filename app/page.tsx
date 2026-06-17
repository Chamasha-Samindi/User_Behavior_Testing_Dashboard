"use client";

import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Target, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // API එකෙන් දත්ත ලබා ගැනීම
    fetch('/api/metrics')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Charts වලට ගැලපෙන විදිහට දත්ත numbers බවට පත් කිරීම
          const formattedData = data.data.map(item => ({
            name: item.group_name === 'control' ? 'Old Page (Control)' : 'New Page (Treatment)',
            'Conversion Rate (%)': parseFloat(item.conversion_rate_percentage),
            'Total Users': parseInt(item.total_users),
            'Conversions': parseInt(item.total_conversions)
          }));
          setMetrics(formattedData);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-sky-500"></div>
      </div>
    );
  }

  const controlData = metrics.find(m => m.name.includes('Control'));
  const treatmentData = metrics.find(m => m.name.includes('Treatment'));
  const isControlWinner = controlData?.['Conversion Rate (%)'] > treatmentData?.['Conversion Rate (%)'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            UI/UX A/B Testing <span className="text-sky-400">Analysis</span>
          </h1>
          <p className="text-slate-400 text-lg">Real-time conversion metrics from MySQL Database</p>
        </div>

        {/* Top Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          {/* Control Group Card */}
          <div className={`p-6 rounded-2xl border ${isControlWinner ? 'bg-slate-900 border-emerald-500/50' : 'bg-slate-900/50 border-slate-800'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 font-medium mb-1">Control (Old UI)</p>
                <h3 className="text-3xl font-bold text-white">{controlData?.['Conversion Rate (%)']}%</h3>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg text-sky-400"><Target size={24} /></div>
            </div>
            <div className="flex items-center text-sm text-slate-400 mt-4">
              <Users size={16} className="mr-2" />
              <span>{controlData?.['Total Users'].toLocaleString()} Users Tested</span>
            </div>
          </div>

          {/* Treatment Group Card */}
          <div className={`p-6 rounded-2xl border ${!isControlWinner ? 'bg-slate-900 border-emerald-500/50' : 'bg-slate-900/50 border-slate-800'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 font-medium mb-1">Treatment (New UI)</p>
                <h3 className="text-3xl font-bold text-white">{treatmentData?.['Conversion Rate (%)']}%</h3>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg text-sky-400"><Target size={24} /></div>
            </div>
            <div className="flex items-center text-sm text-slate-400 mt-4">
              <Users size={16} className="mr-2" />
              <span>{treatmentData?.['Total Users'].toLocaleString()} Users Tested</span>
            </div>
          </div>

          {/* Conclusion Card */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-center">
            <div className="flex items-center mb-2">
              {isControlWinner ? <TrendingDown className="text-rose-400 mr-2" size={28} /> : <TrendingUp className="text-emerald-400 mr-2" size={28} />}
              <h3 className="text-xl font-bold text-white">Final Verdict</h3>
            </div>
            <p className="text-slate-400 mt-2">
              The <span className="text-white font-semibold">{isControlWinner ? 'Old Design' : 'New Design'}</span> performed better by a margin of 
              <span className="text-sky-400 font-bold ml-1">
                {Math.abs(controlData?.['Conversion Rate (%)'] - treatmentData?.['Conversion Rate (%)']).toFixed(2)}%
              </span>.
            </p>
          </div>
        </div>

        {/* Chart Section */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Conversion Rate Comparison</h2>
            <div className="flex items-center text-amber-400 bg-amber-400/10 px-4 py-2 rounded-full text-sm">
              <AlertCircle size={16} className="mr-2" />
              Action: Do not deploy new UI
            </div>
          </div>
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} domain={[11, 13]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                  itemStyle={{ color: '#38bdf8' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="Conversion Rate (%)" fill="#38bdf8" radius={[6, 6, 0, 0]} maxBarSize={100} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}