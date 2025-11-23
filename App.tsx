import React, { useState } from 'react';
import { User, UserRole, Property } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PropertyGrid from './components/PropertyGrid';
import ChatSystem from './components/ChatSystem';
import LandingPage from './components/LandingPage';
import PropertyForm from './components/PropertyForm';
import MaintenanceView from './components/MaintenanceView';
import DocumentsView from './components/DocumentsView';
import ProfileSettings from './components/ProfileSettings';
import TasksView from './components/TasksView';
import { UsersView, PaymentsView, AuditLogsView, MyUnitView } from './components/ModuleViews';
import { MOCK_PROPERTIES, MOCK_USERS, APP_NAME, CURRENCY_SYMBOL } from './constants';
import { login, logout, register } from './services/authService';
import { Bell, Menu, Search, LogIn, CheckCircle, ShieldCheck, Globe, ChevronDown, Check, X, MapPin, Star, Bed, Bath, Maximize, Lock, AlertTriangle, ShieldAlert, UserPlus, ArrowRight, Mail, Home, Plus, Briefcase } from 'lucide-react';

// --- Unauthorized Access Component ---
const UnauthorizedAccess: React.FC<{ onGoBack: () => void }> = ({ onGoBack }) => (
  <div className="flex flex-col items-center justify-center h-[70vh] text-center p-8 animate-fade-in-up">
    <div className="bg-red-50 p-6 rounded-full mb-6 border-4 border-red-100 shadow-sm">
       <ShieldAlert className="w-16 h-16 text-red-500" />
    </div>
    <h2 className="text-3xl font-bold text-slate-800 mb-3">Access Denied</h2>
    <p className="text-slate-500 max-w-md text-lg leading-relaxed mb-8">
      You do not have the required permissions to view this section. 
      This area is restricted to authorized personnel only.
    </p>
    <button 
      onClick={onGoBack}
      className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center"
    >
      Return to Dashboard
    </button>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // App State
  const [showLanding, setShowLanding] = useState(true);
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // Auth Form State
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  
  // Registration specific state
  const [regName, setRegName] = useState('');
  const [regRole, setRegRole] = useState<UserRole>(UserRole.TENANT);

  // RBAC Permission Check
  const hasPermission = (viewId: string): boolean => {
    if (!user) return false;

    // Defined Restricted Areas
    const restrictedViews: Record<string, UserRole[]> = {
      'users': [UserRole.SUPER_ADMIN, UserRole.SYSTEM_ADMIN],
      'audit': [UserRole.SUPER_ADMIN, UserRole.SYSTEM_ADMIN],
      'settings': [UserRole.SUPER_ADMIN, UserRole.SYSTEM_ADMIN],
      'financials': [UserRole.SUPER_ADMIN, UserRole.SYSTEM_ADMIN, UserRole.FINANCIAL_OFFICER, UserRole.FINANCIAL_ANALYST],
    };

    // If the view is restricted, check if user has one of the allowed roles
    if (restrictedViews[viewId]) {
      return restrictedViews[viewId].includes(user.role);
    }

    // Default: Allow access if not explicitly restricted
    return true;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    
    try {
      const authenticatedUser = await login(email, password);
      setUser(authenticatedUser);
      // Reset form
      setEmail('');
      setPassword('');
      setCurrentView('dashboard');
    } catch (err: any) {
      setAuthError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');

    try {
      const newUser = await register(regName, email, password, regRole);
      setUser(newUser);
      // Reset form
      setRegName('');
      setEmail('');
      setPassword('');
      setCurrentView('dashboard');
    } catch (err: any) {
      setAuthError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setLoading(true);
    logout().then(() => {
      setUser(null);
      setCurrentView('dashboard');
      setLoading(false);
      setShowLanding(true); // Return to landing page
      setIsRegistering(false);
    });
  };

  const handleAddProperty = (newProp: Partial<Property>) => {
    setProperties([newProp as Property, ...properties]);
    setShowPropertyForm(false);
  };
  
  const fillDemoCredentials = (role: string) => {
    if (role === 'admin') {
       setEmail('admin@stayspot.co.ke');
       setPassword('admin');
    } else if (role === 'landlord') {
       setEmail('james@properties.co.ke');
       setPassword('james');
    } else if (role === 'tenant') {
       setEmail('sarah@gmail.com');
       setPassword('sarah');
    }
  };

  // --- View Rendering Logic ---

  if (showLanding && !user) {
    return (
      <LandingPage 
        onLoginClick={() => setShowLanding(false)} 
        onSearch={(term) => {
          setShowLanding(false);
          // Auto-trigger "search" behavior by just going to landing login for now
          // In a real app this would route to a public listings page
        }}
        featuredProperties={properties} 
      />
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 bg-cover bg-center" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80")'}}>
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>
        
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex z-10 animate-fade-in-up flex-col md:flex-row">
          
          {/* Left Side - Hero / Info */}
          <div className="md:w-1/2 bg-slate-900 text-white p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-8">
                 <div className="bg-primary-600 p-2 rounded-lg">
                   <Home className="w-6 h-6 text-white" />
                 </div>
                 <span className="text-xl font-bold tracking-tight">STAYSPOT</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">
                {isRegistering ? "Join the Ecosystem" : "Welcome Back"}
              </h2>
              <p className="text-slate-400 leading-relaxed">
                {isRegistering 
                  ? "Create an account to manage properties, pay rent, or find your next dream home in Kenya."
                  : "Sign in to access your dashboard, manage listings, and communicate with your network."}
              </p>
            </div>
            
            <div className="relative z-10 mt-12">
               <div className="flex -space-x-4 mb-4">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://randomuser.me/api/portraits/${i % 2 ? 'women' : 'men'}/${40+i}.jpg`} className="w-10 h-10 rounded-full border-2 border-slate-900" alt="" />
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold">+2k</div>
               </div>
               <p className="text-sm font-medium text-primary-400">Trusted by 2,000+ users</p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="md:w-1/2 p-12 bg-white relative">
             <button onClick={() => setShowLanding(true)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
               <X className="w-6 h-6" />
             </button>

             <h3 className="text-xl font-bold text-slate-800 mb-6">{isRegistering ? 'Create Account' : 'Login to Dashboard'}</h3>

             {authError && (
               <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-start">
                  <AlertTriangle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  {authError}
               </div>
             )}

             <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
                {isRegistering && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                       <UserPlus className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                       <input 
                         type="text" 
                         required 
                         className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" 
                         placeholder="John Doe"
                         value={regName}
                         onChange={(e) => setRegName(e.target.value)}
                       />
                    </div>
                  </div>
                )}

                <div>
                   <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                   <div className="relative">
                      <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                      <input 
                        type="email" 
                        required 
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" 
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                   </div>
                </div>
                
                <div>
                   <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
                   <div className="relative">
                      <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                      <input 
                        type="password" 
                        required 
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                   </div>
                </div>

                {isRegistering && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">I am a...</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                        <select 
                          value={regRole} 
                          onChange={(e) => setRegRole(e.target.value as UserRole)}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none bg-white appearance-none text-slate-700"
                        >
                          <optgroup label="Common Roles">
                              <option value={UserRole.TENANT}>Tenant (Looking to rent)</option>
                              <option value={UserRole.LANDLORD}>Landlord (Property Owner)</option>
                              <option value={UserRole.AGENT}>Agent (Listing Properties)</option>
                          </optgroup>
                          <optgroup label="Management">
                              <option value={UserRole.PROPERTY_MANAGER}>Property Manager</option>
                              <option value={UserRole.COMMUNITY_MANAGER}>Community Manager</option>
                              <option value={UserRole.REGIONAL_MANAGER}>Regional Manager</option>
                          </optgroup>
                          <optgroup label="Specialists">
                              <option value={UserRole.LUXURY_PROPERTY_SPECIALIST}>Luxury Property Specialist</option>
                              <option value={UserRole.RELOCATION_SPECIALIST}>Relocation Specialist</option>
                              <option value={UserRole.LEASING_CONSULTANT}>Leasing Consultant</option>
                              <option value={UserRole.STUDENT_HOUSING_COORDINATOR}>Student Housing Coordinator</option>
                          </optgroup>
                          <optgroup label="Operations & Finance">
                              <option value={UserRole.MAINTENANCE_SUPERVISOR}>Maintenance Supervisor</option>
                              <option value={UserRole.FINANCIAL_OFFICER}>Financial Officer</option>
                              <option value={UserRole.LEGAL_ADVISOR}>Legal Advisor</option>
                              <option value={UserRole.INSPECTOR}>Inspector</option>
                          </optgroup>
                           <optgroup label="External">
                              <option value={UserRole.VENDOR}>Vendor / Contractor</option>
                              <option value={UserRole.BNB_HOST}>BnB Host</option>
                              <option value={UserRole.GUEST}>Guest</option>
                          </optgroup>
                        </select>
                         <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-primary-600 text-white font-bold py-3 rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 disabled:opacity-70 flex justify-center items-center"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    isRegistering ? 'Create Account' : 'Sign In'
                  )}
                </button>
             </form>

             {/* Demo Logins (Only show in Login mode) */}
             {!isRegistering && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 text-center mb-3">QUICK DEMO ACCESS</p>
                  <div className="flex justify-center gap-2">
                    <button onClick={() => fillDemoCredentials('admin')} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-md transition-colors">Admin</button>
                    <button onClick={() => fillDemoCredentials('landlord')} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-md transition-colors">Landlord</button>
                    <button onClick={() => fillDemoCredentials('tenant')} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-md transition-colors">Tenant</button>
                  </div>
                </div>
             )}

             <div className="mt-6 text-center">
                <p className="text-slate-500 text-sm">
                  {isRegistering ? "Already have an account?" : "Don't have an account?"}
                  <button 
                    onClick={() => { setIsRegistering(!isRegistering); setAuthError(''); }}
                    className="ml-1 text-primary-600 font-bold hover:underline"
                  >
                    {isRegistering ? "Sign In" : "Sign Up"}
                  </button>
                </p>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Authenticated Layout ---

  // Check RBAC for the current view
  if (!hasPermission(currentView)) {
    return (
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
        <Sidebar 
          user={user} 
          currentView={currentView} 
          onChangeView={setCurrentView} 
          onLogout={handleLogout}
          isOpen={isSidebarOpen}
        />
        <div className="flex-1 flex flex-col h-full relative overflow-y-auto bg-slate-50/50">
           {/* Header */}
           <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
             <div className="flex items-center">
               <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="mr-4 p-2 rounded-lg hover:bg-slate-100 md:hidden">
                 <Menu className="w-6 h-6 text-slate-600" />
               </button>
               <h1 className="text-2xl font-bold text-slate-800 capitalize tracking-tight">{currentView.replace('-', ' ')}</h1>
             </div>
             <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                   <div className="text-right hidden md:block">
                      <p className="text-sm font-bold text-slate-800">{user.name}</p>
                      <p className="text-xs text-slate-500 font-medium">{user.role}</p>
                   </div>
                   <img src={user.avatarUrl} alt="Profile" className="w-10 h-10 rounded-full border-2 border-slate-100" />
                </div>
             </div>
           </header>
           
           <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
              <UnauthorizedAccess onGoBack={() => setCurrentView('dashboard')} />
           </main>
        </div>
      </div>
    )
  }

  // Render content based on view
  const renderContent = () => {
    switch(currentView) {
      case 'dashboard':
        return <Dashboard user={user} onNavigate={setCurrentView} />;
      case 'properties':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Properties</h2>
                <p className="text-slate-500">Manage listings and view inventory</p>
              </div>
              {user.role !== UserRole.TENANT && (
                <button 
                  onClick={() => setShowPropertyForm(true)}
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg font-bold flex items-center shadow-lg hover:bg-primary-700 transition-colors"
                >
                  <Plus className="w-5 h-5 mr-2" /> Add Property
                </button>
              )}
            </div>
            <PropertyGrid 
              properties={properties} 
              onViewDetails={setSelectedProperty} 
              onMessage={(propId) => setCurrentView('chat')}
            />
          </div>
        );
      case 'chat':
        return <ChatSystem currentUser={user} />;
      case 'users':
        return <UsersView currentUser={user} />;
      case 'financials':
      case 'payments':
        return <PaymentsView />;
      case 'audit':
        return <AuditLogsView />;
      case 'documents':
        return <DocumentsView />;
      case 'maintenance':
        return <MaintenanceView />;
      case 'profile':
      case 'settings':
        return <ProfileSettings user={user} />;
      case 'tasks':
        return <TasksView />;
      case 'my-unit':
        return <MyUnitView />;
      default:
        return <Dashboard user={user} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Sidebar 
        user={user} 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
      />
      
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full relative overflow-y-auto bg-slate-50/50 scrollbar-thin">
         {/* Top Header */}
         <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20 shadow-sm">
           <div className="flex items-center">
             <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="mr-4 p-2 rounded-lg hover:bg-slate-100 md:hidden">
               <Menu className="w-6 h-6 text-slate-600" />
             </button>
             <h1 className="text-2xl font-bold text-slate-800 capitalize tracking-tight">{currentView.replace('-', ' ')}</h1>
           </div>

           <div className="flex items-center space-x-6">
              <div className="relative cursor-pointer group">
                 <Bell className="w-6 h-6 text-slate-400 group-hover:text-primary-600 transition-colors" />
                 <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('profile')}>
                 <div className="text-right hidden md:block">
                    <p className="text-sm font-bold text-slate-800 leading-none mb-1">{user.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{user.role}</p>
                 </div>
                 <img src={user.avatarUrl} alt="Profile" className="w-10 h-10 rounded-full border-2 border-slate-100 shadow-sm" />
                 <ChevronDown className="w-4 h-4 text-slate-400 hidden md:block" />
              </div>
           </div>
         </header>

         {/* View Content */}
         <main className="flex-1 p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
            {renderContent()}
         </main>
      </div>

      {/* Modals */}
      {showPropertyForm && (
        <PropertyForm 
          onClose={() => setShowPropertyForm(false)} 
          onSubmit={handleAddProperty}
          ownerId={user.id} 
        />
      )}
    </div>
  );
};

export default App;