import React from 'react';
import { MOCK_USERS, MOCK_PAYMENTS, MOCK_AUDIT_LOGS } from '../constants';
import { UserRole, PaymentStatus, User } from '../types';
import { Search, MoreVertical, Shield, Download, Filter, Trash2, Edit, AlertCircle } from 'lucide-react';

interface ModuleViewProps {
  currentUser?: User;
}

export const UsersView: React.FC<ModuleViewProps> = ({ currentUser }) => {
  const canDelete = currentUser?.privileges.includes('DELETE_USERS');
  const canManage = currentUser?.privileges.includes('MANAGE_USERS');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">User Management</h2>
          <p className="text-slate-500">Manage all 25+ roles and permissions</p>
        </div>
        {canManage && (
          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg font-bold shadow hover:bg-primary-700 transition-colors">
            Add User
          </button>
        )}
      </div>

      {!canManage && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg flex items-center">
          <AlertCircle className="w-5 h-5 mr-2" />
          <span className="text-sm">You have <strong>Read Only</strong> access to this module.</span>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
         <div className="p-4 border-b border-slate-100 bg-slate-50 flex gap-4">
            <div className="relative flex-1 max-w-sm">
               <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
               <input type="text" placeholder="Search users..." className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
         </div>
         <table className="w-full text-left">
           <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
             <tr>
               <th className="px-6 py-4">User</th>
               <th className="px-6 py-4">Role</th>
               <th className="px-6 py-4">Status</th>
               <th className="px-6 py-4 text-right">Actions</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-slate-100">
              {MOCK_USERS.map(u => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                   <td className="px-6 py-4 flex items-center">
                     <img src={u.avatarUrl} className="w-9 h-9 rounded-full mr-3 shadow-sm" alt="" />
                     <div>
                       <div className="font-semibold text-slate-800">{u.name}</div>
                       <div className="text-xs text-slate-500 font-normal">{u.email}</div>
                     </div>
                   </td>
                   <td className="px-6 py-4">
                     <span className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-bold border border-blue-100">
                       {u.role}
                     </span>
                   </td>
                   <td className="px-6 py-4">
                     <span className={`text-xs font-bold flex items-center ${u.status === 'Active' ? 'text-green-600' : 'text-slate-400'}`}>
                       <span className={`w-2 h-2 rounded-full mr-2 ${u.status === 'Active' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                       {u.status}
                     </span>
                   </td>
                   <td className="px-6 py-4 text-right">
                     <div className="flex items-center justify-end space-x-2">
                       {canManage && (
                         <button className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors" title="Edit">
                           <Edit className="w-4 h-4" />
                         </button>
                       )}
                       {canDelete ? (
                         <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Delete">
                           <Trash2 className="w-4 h-4" />
                         </button>
                       ) : (
                         <button className="p-1.5 text-slate-300 cursor-not-allowed" title="No Permission">
                           <Shield className="w-4 h-4" />
                         </button>
                       )}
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

export const PaymentsView: React.FC = () => (
   <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div><h2 className="text-2xl font-bold text-slate-800">Financial Transactions</h2><p className="text-slate-500">Track rent, deposits, and fees</p></div>
      <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold shadow hover:bg-green-700 flex items-center transition-colors"><Download className="w-4 h-4 mr-2" /> Export CSV</button>
    </div>
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <table className="w-full text-left text-sm">
         <thead className="bg-slate-50 text-slate-500 font-medium"><tr><th className="px-6 py-4">Ref Code</th><th className="px-6 py-4">Tenant</th><th className="px-6 py-4">Type</th><th className="px-6 py-4">Amount</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Date</th></tr></thead>
         <tbody className="divide-y divide-slate-100">
            {MOCK_PAYMENTS.map(p => (
               <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-500">{p.referenceCode}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">Tenant #{p.tenantId}</td>
                  <td className="px-6 py-4">{p.type}</td>
                  <td className="px-6 py-4 font-bold">KES {p.amount.toLocaleString()}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-bold ${p.status === PaymentStatus.PAID ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{p.status}</span></td>
                  <td className="px-6 py-4 text-slate-500">{p.date}</td>
               </tr>
            ))}
         </tbody>
      </table>
    </div>
   </div>
);

export const AuditLogsView: React.FC = () => (
   <div className="space-y-6">
      <div className="flex items-center"><Shield className="w-6 h-6 mr-2 text-slate-800" /><h2 className="text-2xl font-bold text-slate-800">System Audit Logs</h2></div>
      <div className="bg-slate-900 text-slate-300 rounded-xl p-6 font-mono text-sm shadow-xl border border-slate-800">
         {MOCK_AUDIT_LOGS.map(log => (
            <div key={log.id} className="mb-3 border-b border-slate-800 pb-2 last:border-0 last:pb-0">
               <span className="text-primary-400">[{log.timestamp}]</span> <span className="text-white font-bold">{log.action}</span> by <span className="text-amber-400">{log.userId}</span> from {log.ipAddress} <br/>
               <span className="text-slate-500 ml-4">↳ {log.details}</span>
            </div>
         ))}
      </div>
   </div>
);

export const MyUnitView: React.FC = () => (
   <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
      <div className="bg-primary-50 p-6 rounded-full mb-6 ring-4 ring-primary-50/50"><Shield className="w-12 h-12 text-primary-600" /></div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">My Unit Details</h2>
      <p className="text-slate-500 max-w-md">You are currently viewing the demo. In a live environment, this would show your specific apartment details, lease status, and utility readings.</p>
   </div>
);