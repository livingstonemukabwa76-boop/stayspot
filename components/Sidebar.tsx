import React from 'react';
import { User, UserRole } from '../types';
import { 
  LayoutDashboard, 
  Home, 
  Key, 
  CreditCard, 
  Wrench, 
  MessageSquare, 
  FileText, 
  Users, 
  Settings,
  LogOut,
  ShieldAlert,
  PieChart,
  Briefcase,
  Map,
  ClipboardCheck,
  Building
} from 'lucide-react';
import { APP_NAME } from '../constants';

interface SidebarProps {
  user: User;
  currentView: string;
  onChangeView: (view: string) => void;
  onLogout: () => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ user, currentView, onChangeView, onLogout, isOpen }) => {
  
  const getMenuItems = (role: UserRole) => {
    const common = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'profile', label: 'My Profile', icon: Users },
      { id: 'chat', label: 'Messages', icon: MessageSquare },
    ];

    const adminMenu = [
      { id: 'users', label: 'User Management', icon: Users },
      { id: 'properties', label: 'All Properties', icon: Home },
      { id: 'financials', label: 'Financial Overview', icon: PieChart },
      { id: 'audit', label: 'Audit Logs', icon: ShieldAlert },
      { id: 'reports', label: 'System Reports', icon: FileText },
      { id: 'settings', label: 'Global Settings', icon: Settings },
    ];

    const landlordMenu = [
      { id: 'properties', label: 'My Properties', icon: Home },
      { id: 'leases', label: 'Lease Agreements', icon: Key },
      { id: 'payments', label: 'Rent Payments', icon: CreditCard },
      { id: 'maintenance', label: 'Maintenance Requests', icon: Wrench },
      { id: 'reports', label: 'Performance Reports', icon: FileText },
    ];

    const tenantMenu = [
      { id: 'my-unit', label: 'My Home', icon: Home },
      { id: 'payments', label: 'Pay Rent', icon: CreditCard },
      { id: 'maintenance', label: 'Request Repair', icon: Wrench },
      { id: 'documents', label: 'My Documents', icon: FileText },
    ];

    const maintenanceMenu = [
      { id: 'maintenance', label: 'Work Orders', icon: Wrench },
      { id: 'schedule', label: 'Schedule', icon: ClipboardCheck },
      { id: 'inventory', label: 'Inventory', icon: Briefcase },
    ];

    const agentMenu = [
      { id: 'properties', label: 'Listings', icon: Building },
      { id: 'leads', label: 'Leads & CRM', icon: Users },
      { id: 'showings', label: 'Showings', icon: Map },
    ];

    const financeMenu = [
      { id: 'payments', label: 'Transactions', icon: CreditCard },
      { id: 'invoices', label: 'Invoicing', icon: FileText },
      { id: 'reports', label: 'Financial Reports', icon: PieChart },
    ];

    switch (role) {
      case UserRole.SUPER_ADMIN:
      case UserRole.SYSTEM_ADMIN:
        return [...common, ...adminMenu];
      case UserRole.LANDLORD:
      case UserRole.PROPERTY_MANAGER:
      case UserRole.BNB_HOST:
        return [...common, ...landlordMenu];
      case UserRole.TENANT:
      case UserRole.GUEST:
        return [...common, ...tenantMenu];
      case UserRole.MAINTENANCE_STAFF:
      case UserRole.MAINTENANCE_SUPERVISOR:
      case UserRole.INSPECTOR:
      case UserRole.VENDOR:
        return [...common, ...maintenanceMenu];
      case UserRole.AGENT:
      case UserRole.LEASING_CONSULTANT:
      case UserRole.LUXURY_PROPERTY_SPECIALIST:
      case UserRole.RELOCATION_SPECIALIST:
        return [...common, ...agentMenu];
      case UserRole.FINANCIAL_OFFICER:
      case UserRole.FINANCIAL_ANALYST:
        return [...common, ...financeMenu];
      default:
        // Default for other specialist roles like Legal, Insurance, Marketing, etc.
        return [...common, { id: 'tasks', label: 'Tasks', icon: ClipboardCheck }];
    }
  };

  const menuItems = getMenuItems(user.role);

  return (
    <div className={`
      fixed inset-y-0 left-0 z-30 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      md:relative md:translate-x-0 flex flex-col h-full shadow-2xl
    `}>
      {/* Brand */}
      <div className="flex items-center px-6 h-20 border-b border-slate-800 bg-slate-950">
        <div className="flex items-center space-x-3">
          <div className="bg-primary-600 p-2 rounded-lg shadow-lg shadow-primary-900/50">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="block text-lg font-bold tracking-wide leading-none">STAYSPOT</span>
            <span className="block text-[10px] text-slate-400 font-medium tracking-widest uppercase">Global</span>
          </div>
        </div>
      </div>

      {/* User Info Card */}
      <div className="p-6 border-b border-slate-800 bg-slate-800/50">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img src={user.avatarUrl} alt="User" className="w-12 h-12 rounded-full border-2 border-primary-500 shadow-md" />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-800 rounded-full"></span>
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-bold text-white truncate">{user.name}</h4>
            <p className="text-xs text-primary-400 truncate font-medium">{user.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 custom-scrollbar">
        <div className="px-4 mb-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Main Menu</p>
        </div>
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onChangeView(item.id)}
                className={`
                  flex items-center w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200
                  ${currentView === item.id 
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/40 translate-x-1' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1'}
                `}
              >
                <item.icon className={`w-5 h-5 mr-3 ${currentView === item.id ? 'text-white' : 'text-slate-500'}`} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-slate-800 bg-slate-950">
        <button 
          onClick={onLogout}
          className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-xl transition-colors border border-red-500/20"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Secure Logout
        </button>
        <p className="text-[10px] text-center text-slate-600 mt-3">v2.5.0 | {APP_NAME}</p>
      </div>
    </div>
  );
};

export default Sidebar;
