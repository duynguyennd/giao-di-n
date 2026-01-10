import React, { useState } from 'react';
import { Bell, Search, Menu, Briefcase, LayoutGrid, Globe, Settings, LogOut, User, HelpCircle, Check } from 'lucide-react';
import { UserRole } from '../types';

export type PublicPage = 'For You' | 'Discover' | 'Hire';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activePage: PublicPage;
  onPageChange: (page: PublicPage) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentRole, onRoleChange, activePage, onPageChange }) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleNotifications = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    setIsProfileOpen(false);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
    setIsNotificationsOpen(false);
  };
  
  const getNavLinkClass = (page: PublicPage) => {
    const isActive = activePage === page && currentRole === UserRole.AGENCY;
    return isActive 
      ? "border-b-2 border-black text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-bold cursor-pointer"
      : "border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 inline-flex items-center px-1 pt-1 text-sm font-medium cursor-pointer transition-colors";
  };

  const NOTIFICATIONS = [
      { id: 1, text: 'Elena Fisher commented on your "Neo-Tokyo" project', time: '5m ago', unread: true },
      { id: 2, text: 'Your project reached 1k views! 🎉', time: '2h ago', unread: true },
      { id: 3, text: 'New job opportunity matching your skills', time: '1d ago', unread: false },
      { id: 4, text: 'System maintenance scheduled for tonight', time: '2d ago', unread: false },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Left Side: Logo & Main Nav */}
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer" 
              onClick={() => {
                onRoleChange(UserRole.AGENCY);
                onPageChange('For You');
              }}
            >
              <span className="text-2xl font-black tracking-tighter">Be<span className="font-light">Agency</span></span>
            </div>
            
            {/* Main Navigation (Visible only in Agency View usually, but kept consistent here) */}
            <div className="hidden md:ml-8 md:flex md:space-x-8">
              <div onClick={() => { onRoleChange(UserRole.AGENCY); onPageChange('For You'); }} className={getNavLinkClass('For You')}>
                For You
              </div>
              <div onClick={() => { onRoleChange(UserRole.AGENCY); onPageChange('Discover'); }} className={getNavLinkClass('Discover')}>
                Discover
              </div>
              <div onClick={() => { onRoleChange(UserRole.AGENCY); onPageChange('Hire'); }} className={getNavLinkClass('Hire')}>
                Hire
              </div>
            </div>
          </div>

          {/* Right Side: Search, Role Switcher, Profile */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-black focus:border-black sm:text-sm transition duration-150 ease-in-out"
                placeholder="Search..."
              />
            </div>

            {/* Role Switcher */}
            <div className="hidden sm:flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onRoleChange(UserRole.AGENCY)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 ${
                  currentRole === UserRole.AGENCY ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Globe size={12} /> Agency
              </button>
              <button
                onClick={() => onRoleChange(UserRole.CREATOR)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 ${
                  currentRole === UserRole.CREATOR ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <LayoutGrid size={12} /> Creator
              </button>
              <button
                onClick={() => onRoleChange(UserRole.ADMIN)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 ${
                  currentRole === UserRole.ADMIN ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Briefcase size={12} /> Admin
              </button>
            </div>

            {/* Notifications */}
            <div className="relative">
                <button 
                    onClick={toggleNotifications}
                    className={`p-2 relative rounded-full transition-colors ${isNotificationsOpen ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    <Bell className="h-6 w-6" />
                    <span className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                </button>

                {isNotificationsOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-0 z-50 animate-in fade-in slide-in-from-top-2 overflow-hidden ring-1 ring-black ring-opacity-5">
                        <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                            <span className="font-bold text-sm text-gray-900">Notifications</span>
                            <button className="text-[10px] font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wide">Mark all read</button>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                            {NOTIFICATIONS.map(note => (
                                <div key={note.id} className={`px-4 py-3 hover:bg-gray-50 cursor-pointer flex gap-3 border-b border-gray-50 last:border-0 transition-colors ${note.unread ? 'bg-blue-50/40' : ''}`}>
                                    <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${note.unread ? 'bg-blue-600' : 'bg-transparent'}`} />
                                    <div>
                                        <p className={`text-sm leading-snug ${note.unread ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>{note.text}</p>
                                        <p className="text-xs text-gray-400 mt-1">{note.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="px-4 py-2 border-t border-gray-100 bg-gray-50 text-center">
                            <button className="text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">View All Activity</button>
                        </div>
                    </div>
                )}
            </div>

            {/* Profile Menu */}
            <div className="relative flex-shrink-0">
              <button 
                onClick={toggleProfile}
                className="flex rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-transform active:scale-95"
              >
                <img
                  className="h-8 w-8 rounded-full border border-gray-200 object-cover"
                  src="https://picsum.photos/id/64/100/100"
                  alt="User Avatar"
                />
              </button>

              {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in slide-in-from-top-2 ring-1 ring-black ring-opacity-5">
                      <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-bold text-gray-900">Alex Designer</p>
                          <p className="text-xs text-gray-500 truncate">alex@lynh.agency</p>
                      </div>
                      
                      <div className="py-1">
                        <button className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                            <User size={16} className="mr-3 text-gray-400" /> My Profile
                        </button>
                        <button className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                            <Settings size={16} className="mr-3 text-gray-400" /> Account Settings
                        </button>
                        <button className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                            <HelpCircle size={16} className="mr-3 text-gray-400" /> Help & Support
                        </button>
                      </div>
                      
                      <div className="border-t border-gray-100 py-1">
                        <button className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium transition-colors">
                            <LogOut size={16} className="mr-3" /> Sign Out
                        </button>
                      </div>
                  </div>
              )}
            </div>
            
            <div className="md:hidden">
                <Menu className="h-6 w-6 text-gray-700" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Role Switcher */}
      <div className="sm:hidden bg-gray-50 border-t border-gray-200 p-2 flex justify-center space-x-2">
         <button
            onClick={() => onRoleChange(UserRole.AGENCY)}
            className={`flex items-center space-x-1 px-3 py-1 text-sm rounded-full ${currentRole === UserRole.AGENCY ? 'bg-black text-white' : 'text-gray-600 bg-gray-200'}`}
         >
            <Globe size={14} /> <span>Agency</span>
         </button>
         <button
            onClick={() => onRoleChange(UserRole.CREATOR)}
            className={`flex items-center space-x-1 px-3 py-1 text-sm rounded-full ${currentRole === UserRole.CREATOR ? 'bg-black text-white' : 'text-gray-600 bg-gray-200'}`}
         >
            <LayoutGrid size={14} /> <span>Creator</span>
         </button>
         <button
            onClick={() => onRoleChange(UserRole.ADMIN)}
             className={`flex items-center space-x-1 px-3 py-1 text-sm rounded-full ${currentRole === UserRole.ADMIN ? 'bg-black text-white' : 'text-gray-600 bg-gray-200'}`}
         >
            <Briefcase size={14} /> <span>Admin</span>
         </button>
      </div>
      
      {/* Mobile Sub Nav */}
      <div className="md:hidden border-t border-gray-200 flex justify-around p-2 bg-white">
         <div onClick={() => { onRoleChange(UserRole.AGENCY); onPageChange('For You'); }} className={`text-sm font-bold ${activePage === 'For You' ? 'text-black' : 'text-gray-500'}`}>For You</div>
         <div onClick={() => { onRoleChange(UserRole.AGENCY); onPageChange('Discover'); }} className={`text-sm font-bold ${activePage === 'Discover' ? 'text-black' : 'text-gray-500'}`}>Discover</div>
         <div onClick={() => { onRoleChange(UserRole.AGENCY); onPageChange('Hire'); }} className={`text-sm font-bold ${activePage === 'Hire' ? 'text-black' : 'text-gray-500'}`}>Hire</div>
      </div>

    </nav>
  );
};

export default Navbar;