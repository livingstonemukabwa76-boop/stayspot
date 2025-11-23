import React from 'react';
import { User, UserRole } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { DollarSign, Users, Home, AlertCircle, ArrowUp, ArrowDown, Wrench, FileText, CheckCircle, Clock, Shield, Briefcase, Calendar, PieChart } from 'lucide-react';
import { FINANCIAL_DATA, MOCK_AUDIT_LOGS } from '../constants';

interface DashboardProps {
  user: User;
  onNavigate: (view: string) => void;
}

const StatCard: React.FC<{ title: string; value: string; trend?: string; icon: React.ElementType; color: string; bg: string }> = ({ title, value, trend, icon: Icon, color, bg }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between hover:shadow-md transition-all">
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      {trend && (
        <div className={`flex items-center mt-2 text-xs font-semibold ${trend.startsWith('+') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} inline-flex px-2 py-0.5 rounded-full`}>
          {trend.startsWith('+') ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
          {trend}
        </div>
      )}
    </div>
    <div className={`p-3 rounded-xl ${bg} ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  
  const renderAdminDashboard = () => (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue (YTD)" value="KES 45.2M" trend="+12.5%" icon={DollarSign} color="text-green-600" bg="bg-green-100" />
        <StatCard title="Total Properties" value="1,245" trend="+3.2%" icon={Home} color="text-blue-600" bg="bg-blue-100" />
        <StatCard title="Active Tenants" value="3,890" trend="+5.1%" icon={Users} color="text-indigo-600" bg="bg-indigo-100" />
        <StatCard title="Security Alerts" value="2" trend="-50%" icon={Shield} color="text-red-600" bg="bg-red-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-bold text-slate-800">Financial Performance Overview</h3>
             <select className="text-sm border-slate-200 rounded-lg text-slate-500">
                <option>Last 6 Months</option>
                <option>This Year</option>
             </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={FINANCIAL_DATA}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} tickFormatter={(value) => `${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="income" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
                <Area type="monotone" dataKey="expense" stroke="#cbd5e1" fillOpacity={0} fill="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Audit Logs */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-slate-400" />
            Recent Security Logs
          </h3>
          <div className="space-y-4">
            {MOCK_AUDIT_LOGS.map((log) => (
              <div key={log.id} className="flex items-start p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="mt-1">
                   <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-semibold text-slate-800">{log.action}</p>
                  <p className="text-xs text-slate-500 mb-1">{log.details}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide">{log.timestamp} • {log.ipAddress}</p>
                </div>
              </div>
            ))}
            <button onClick={() => onNavigate('audit')} className="w-full text-center text-sm text-primary-600 font-medium py-2 hover:bg-primary-50 rounded-lg transition-colors">View All Logs</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLandlordDashboard = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-indigo-900 text-white p-8 rounded-2xl shadow-xl bg-hero-pattern">
         <div>
            <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}</h2>
            <p className="text-indigo-200">Here is what's happening with your properties today.</p>
         </div>
         <div className="hidden md:block">
            <button onClick={() => onNavigate('reports')} className="bg-white text-indigo-900 px-6 py-2 rounded-lg font-bold hover:bg-indigo-50 transition-colors">Generate Report</button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Monthly Income" value="KES 450,000" trend="+2.4%" icon={DollarSign} color="text-green-600" bg="bg-green-100" />
        <StatCard title="Occupancy Rate" value="92%" trend="+1%" icon={Users} color="text-blue-600" bg="bg-blue-100" />
        <StatCard title="Pending Requests" value="3" icon={Wrench} color="text-amber-600" bg="bg-amber-100" />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-bold text-slate-800">Rent Collection Overview</h3>
             <div className="flex space-x-2">
                <span className="flex items-center text-xs text-slate-500"><span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span> Collected</span>
                <span className="flex items-center text-xs text-slate-500"><span className="w-2 h-2 bg-slate-300 rounded-full mr-1"></span> Expected</span>
             </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FINANCIAL_DATA} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
      </div>
    </div>
  );

  const renderTenantDashboard = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg">
        <div className="relative z-10 max-w-lg">
          <h2 className="text-3xl font-bold mb-3">Hello, {user.name}!</h2>
          <p className="text-primary-100 mb-6 text-lg">Your rent for <strong>Westlands Apartment</strong> is paid up for this month. Next due date is <span className="font-semibold text-white">Dec 1st</span>.</p>
          <div className="flex space-x-3">
             <button onClick={() => onNavigate('payments')} className="bg-white text-primary-700 px-6 py-2.5 rounded-lg font-bold hover:bg-primary-50 transition-colors shadow-lg">
               Pay Rent
             </button>
             <button onClick={() => onNavigate('documents')} className="bg-primary-700 text-white border border-primary-500 px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
               View Lease
             </button>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-1/4 translate-x-1/4">
          <Home size={350} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-bold text-slate-800 flex items-center">
               <Wrench className="w-5 h-5 mr-2 text-amber-500" />
               Maintenance
             </h3>
             <button onClick={() => onNavigate('maintenance')} className="text-sm text-primary-600 font-medium hover:underline">History</button>
          </div>
          
          <div className="flex items-center justify-center py-10 flex-col bg-slate-50 rounded-lg border border-slate-100 border-dashed">
             <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                <CheckCircle className="w-6 h-6 text-green-500" />
             </div>
             <p className="text-slate-600 font-medium">No open requests</p>
             <p className="text-slate-400 text-sm mb-4">Everything looks good!</p>
             <button onClick={() => onNavigate('maintenance')} className="text-sm bg-white border border-slate-200 px-4 py-2 rounded-lg font-medium text-slate-600 hover:text-primary-600 hover:border-primary-200 transition-colors">Report New Issue</button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-blue-500" />
            Quick Access
          </h3>
          <div className="space-y-3">
             <div onClick={() => onNavigate('documents')} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
               <div className="flex items-center">
                 <div className="p-2 bg-red-100 rounded-lg mr-3 group-hover:bg-red-200">
                    <FileText className="w-4 h-4 text-red-600" />
                 </div>
                 <div>
                    <p className="text-sm font-semibold text-slate-700">Lease Agreement</p>
                    <p className="text-xs text-slate-400">PDF • 2.4 MB</p>
                 </div>
               </div>
               <ArrowDown className="w-4 h-4 text-slate-300 group-hover:text-slate-600" />
             </div>
             <div onClick={() => onNavigate('payments')} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
               <div className="flex items-center">
                 <div className="p-2 bg-green-100 rounded-lg mr-3 group-hover:bg-green-200">
                    <DollarSign className="w-4 h-4 text-green-600" />
                 </div>
                 <div>
                    <p className="text-sm font-semibold text-slate-700">Payment Receipt - Oct</p>
                    <p className="text-xs text-slate-400">PDF • 1.2 MB</p>
                 </div>
               </div>
               <ArrowDown className="w-4 h-4 text-slate-300 group-hover:text-slate-600" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMaintenanceDashboard = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <StatCard title="Open Requests" value="12" icon={AlertCircle} color="text-red-600" bg="bg-red-100" />
           <StatCard title="In Progress" value="5" icon={Clock} color="text-amber-600" bg="bg-amber-100" />
           <StatCard title="Completed (Today)" value="8" icon={CheckCircle} color="text-green-600" bg="bg-green-100" />
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-4">Work Order Queue</h3>
           <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium">
                 <tr>
                    <th className="px-4 py-3 rounded-l-lg">ID</th>
                    <th className="px-4 py-3">Property</th>
                    <th className="px-4 py-3">Issue</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3 rounded-r-lg">Status</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                 <tr>
                    <td className="px-4 py-3 font-mono text-slate-500">#MN-204</td>
                    <td className="px-4 py-3 font-medium">Unit 4B, Westlands</td>
                    <td className="px-4 py-3">Leaking Sink</td>
                    <td className="px-4 py-3"><span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-semibold">High</span></td>
                    <td className="px-4 py-3 text-slate-600">Open</td>
                 </tr>
                 <tr>
                    <td className="px-4 py-3 font-mono text-slate-500">#MN-203</td>
                    <td className="px-4 py-3 font-medium">Karen Villa 2</td>
                    <td className="px-4 py-3">Gate Remote Battery</td>
                    <td className="px-4 py-3"><span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">Low</span></td>
                    <td className="px-4 py-3 text-amber-600">In Progress</td>
                 </tr>
              </tbody>
           </table>
           <button onClick={() => onNavigate('maintenance')} className="w-full mt-4 text-center text-sm text-primary-600 font-medium py-2 hover:bg-primary-50 rounded-lg transition-colors">View All Orders</button>
        </div>
    </div>
  );

  const renderAgentDashboard = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="New Leads" value="24" trend="+8%" icon={Users} color="text-purple-600" bg="bg-purple-100" />
          <StatCard title="Showings Today" value="5" icon={Calendar} color="text-blue-600" bg="bg-blue-100" />
          <StatCard title="Active Listings" value="12" icon={Home} color="text-green-600" bg="bg-green-100" />
       </div>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Upcoming Showings</h3>
          <div className="space-y-4">
             {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                   <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold mr-4">
                      {10 + i}:00
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-800">Luxury Apt, Kilimani</h4>
                      <p className="text-xs text-slate-500">Client: John Doe • 0712 345 678</p>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );

  const renderFinanceDashboard = () => (
    <div className="space-y-6 animate-fade-in">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Revenue" value="KES 12.4M" trend="+15%" icon={PieChart} color="text-emerald-600" bg="bg-emerald-100" />
          <StatCard title="Pending Invoices" value="8" icon={FileText} color="text-amber-600" bg="bg-amber-100" />
          <StatCard title="Expenses" value="KES 2.1M" icon={DollarSign} color="text-red-600" bg="bg-red-100" />
       </div>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
         <h3 className="text-lg font-bold text-slate-800 mb-4">Financial Overview</h3>
         <p className="text-slate-500">Full detailed report available in Reports section.</p>
       </div>
    </div>
  );

  const renderGenericDashboard = () => (
    <div className="flex flex-col items-center justify-center h-[50vh] text-center p-8 animate-fade-in">
       <div className="bg-primary-50 p-6 rounded-full mb-6">
          <Briefcase className="w-16 h-16 text-primary-600" />
       </div>
       <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome, {user.name}</h2>
       <p className="text-slate-500 max-w-md">
          You are logged in as <span className="font-bold text-slate-700">{user.role}</span>. 
          Use the sidebar to access your specific tools and tasks.
       </p>
    </div>
  );

  // Strict Routing Logic
  switch (user.role) {
    case UserRole.SUPER_ADMIN:
    case UserRole.SYSTEM_ADMIN:
      return renderAdminDashboard();
    
    case UserRole.LANDLORD:
    case UserRole.PROPERTY_MANAGER:
    case UserRole.BNB_HOST:
      return renderLandlordDashboard();
    
    case UserRole.TENANT:
    case UserRole.GUEST:
      return renderTenantDashboard();
    
    case UserRole.MAINTENANCE_SUPERVISOR:
    case UserRole.MAINTENANCE_STAFF:
    case UserRole.INSPECTOR:
      return renderMaintenanceDashboard();

    case UserRole.AGENT:
    case UserRole.LEASING_CONSULTANT:
    case UserRole.LUXURY_PROPERTY_SPECIALIST:
      return renderAgentDashboard();

    case UserRole.FINANCIAL_OFFICER:
    case UserRole.FINANCIAL_ANALYST:
      return renderFinanceDashboard();

    default:
      return renderGenericDashboard();
  }
};

export default Dashboard;