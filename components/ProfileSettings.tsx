import React, { useState } from 'react';
import { User } from '../types';
import { Bell, Shield, Mail, Phone, MapPin, Lock, Save, Eye, EyeOff } from 'lucide-react';

interface ProfileSettingsProps {
  user: User;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('general');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary-600 to-indigo-700"></div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
             <div className="flex items-end">
                <div className="relative">
                  <img src={user.avatarUrl} alt="Profile" className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-white" />
                  <button className="absolute bottom-0 right-0 bg-slate-900 text-white p-1.5 rounded-full border-2 border-white">
                    <Lock className="w-3 h-3" />
                  </button>
                </div>
                <div className="ml-4 mb-2">
                   <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
                   <p className="text-slate-500 font-medium">{user.role}</p>
                </div>
             </div>
             <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-slate-50 mb-2 transition-colors">
               Edit Profile
             </button>
          </div>

          <div className="flex space-x-6 border-b border-slate-100">
             <button 
                onClick={() => setActiveTab('general')}
                className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'general' ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
             >
                General Info
             </button>
             <button 
                onClick={() => setActiveTab('security')}
                className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'security' ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
             >
                Security & Password
             </button>
          </div>
        </div>
      </div>

      {activeTab === 'general' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-4">
               <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Contact Information</h3>
               <div className="space-y-4 pt-2">
                  <div className="flex items-center text-slate-600">
                     <Mail className="w-5 h-5 mr-3 text-slate-400" />
                     {user.email}
                  </div>
                  <div className="flex items-center text-slate-600">
                     <Phone className="w-5 h-5 mr-3 text-slate-400" />
                     +254 712 345 678
                  </div>
                  <div className="flex items-center text-slate-600">
                     <MapPin className="w-5 h-5 mr-3 text-slate-400" />
                     {user.location || 'Nairobi, Kenya'}
                  </div>
               </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-4">
               <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Preferences</h3>
               <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center text-slate-600">
                        <Bell className="w-5 h-5 mr-3 text-slate-400" />
                        Email Notifications
                     </div>
                     <div className="w-10 h-5 bg-green-500 rounded-full relative cursor-pointer"><div className="w-3 h-3 bg-white rounded-full absolute right-1 top-1"></div></div>
                  </div>
                  <div className="flex items-center justify-between opacity-50 cursor-not-allowed" title="Contact Admin to change">
                     <div className="flex items-center text-slate-600">
                        <Shield className="w-5 h-5 mr-3 text-slate-400" />
                        Role
                     </div>
                     <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">{user.role}</span>
                  </div>
               </div>
            </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                 <Lock className="w-5 h-5 mr-2 text-primary-600" /> Change Password
              </h3>
              <form className="space-y-4">
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Current Password</label>
                    <input type="password" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">New Password</label>
                    <div className="relative">
                       <input type={showPassword ? "text" : "password"} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                       <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600">
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                       </button>
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Confirm New Password</label>
                    <input type="password" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                 </div>
                 <div className="pt-2">
                    <button type="button" className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm shadow hover:bg-slate-800 flex items-center">
                       <Save className="w-4 h-4 mr-2" /> Update Password
                    </button>
                 </div>
              </form>
           </div>

           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                 <Shield className="w-5 h-5 mr-2 text-primary-600" /> Two-Factor Authentication
              </h3>
              <p className="text-sm text-slate-500 mb-6">Add an extra layer of security to your account by enabling 2FA.</p>
              
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                 <div>
                    <p className="font-bold text-slate-700 text-sm">Authenticator App</p>
                    <p className="text-xs text-slate-500">Use Google Authenticator or Authy</p>
                 </div>
                 <button className="text-sm font-bold text-primary-600 hover:underline">Setup</button>
              </div>

              <div className="mt-4 flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                 <div>
                    <p className="font-bold text-slate-700 text-sm">SMS Verification</p>
                    <p className="text-xs text-slate-500">Code sent to +254 *** **678</p>
                 </div>
                 <div className="w-10 h-5 bg-slate-300 rounded-full relative cursor-pointer"><div className="w-3 h-3 bg-white rounded-full absolute left-1 top-1"></div></div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default ProfileSettings;