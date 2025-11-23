import React, { useState } from 'react';
import { MaintenanceRequest } from '../types';
import { MOCK_MAINTENANCE_REQUESTS } from '../constants';
import { Wrench, Clock, CheckCircle, AlertCircle, Filter, Plus } from 'lucide-react';

const MaintenanceView: React.FC = () => {
  const [filter, setFilter] = useState('All');
  
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Open': return 'bg-red-100 text-red-700';
      case 'In Progress': return 'bg-amber-100 text-amber-700';
      case 'Resolved': return 'bg-green-100 text-green-700';
      case 'Scheduled': return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const filtered = filter === 'All' 
    ? MOCK_MAINTENANCE_REQUESTS 
    : MOCK_MAINTENANCE_REQUESTS.filter(r => r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Maintenance & Repairs</h2>
          <p className="text-slate-500">Track and manage property issues</p>
        </div>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg font-bold flex items-center shadow-lg hover:bg-primary-700">
           <Plus className="w-5 h-5 mr-2" /> New Request
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center">
           <div className="p-3 bg-red-50 text-red-600 rounded-lg mr-4"><AlertCircle /></div>
           <div><p className="text-2xl font-bold">12</p><p className="text-xs text-slate-500">Open Tickets</p></div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center">
           <div className="p-3 bg-amber-50 text-amber-600 rounded-lg mr-4"><Clock /></div>
           <div><p className="text-2xl font-bold">5</p><p className="text-xs text-slate-500">In Progress</p></div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center">
           <div className="p-3 bg-green-50 text-green-600 rounded-lg mr-4"><CheckCircle /></div>
           <div><p className="text-2xl font-bold">128</p><p className="text-xs text-slate-500">Resolved YTD</p></div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center">
           <div className="p-3 bg-blue-50 text-blue-600 rounded-lg mr-4"><Wrench /></div>
           <div><p className="text-2xl font-bold">4</p><p className="text-xs text-slate-500">Scheduled</p></div>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
           <Filter className="w-5 h-5 text-slate-400" />
           {['All', 'Open', 'In Progress', 'Resolved'].map(s => (
             <button 
               key={s} 
               onClick={() => setFilter(s)}
               className={`text-sm font-medium px-3 py-1 rounded-full transition-colors ${filter === s ? 'bg-slate-800 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
             >
               {s}
             </button>
           ))}
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium text-sm">
            <tr>
              <th className="px-6 py-4">Request Details</th>
              <th className="px-6 py-4">Property</th>
              <th className="px-6 py-4">Priority</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(req => (
              <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-800">{req.title}</p>
                  <p className="text-xs text-slate-500 truncate max-w-xs">{req.description}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">Unit 4B, Westlands</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-bold ${req.priority === 'High' || req.priority === 'Emergency' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                    {req.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-bold ${getStatusColor(req.status)}`}>
                    {req.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{req.dateReported}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">Manage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaintenanceView;