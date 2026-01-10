import React, { useState } from 'react';
import Navbar, { PublicPage } from './components/Navbar';
import AgencyDashboard from './components/AgencyDashboard';
import CreatorDashboard from './components/CreatorDashboard';
import AdminDashboard from './components/AdminDashboard';
import DiscoverView from './components/DiscoverView';
import HireView from './components/HireView';
import { UserRole } from './types';

const App: React.FC = () => {
  // State to manage the current view/role. 
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.AGENCY);
  
  // State to manage sub-navigation for Agency/Public view
  const [publicPage, setPublicPage] = useState<PublicPage>('For You');

  const renderDashboard = () => {
    switch (currentRole) {
      case UserRole.AGENCY:
        // Inside Agency/Public view, we switch based on sub-nav
        switch (publicPage) {
            case 'For You':
                return <AgencyDashboard />;
            case 'Discover':
                return <DiscoverView />;
            case 'Hire':
                return <HireView />;
            default:
                return <AgencyDashboard />;
        }
      case UserRole.CREATOR:
        return <CreatorDashboard />;
      case UserRole.ADMIN:
        return <AdminDashboard />;
      default:
        return <AgencyDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar 
        currentRole={currentRole} 
        onRoleChange={setCurrentRole} 
        activePage={publicPage}
        onPageChange={setPublicPage}
      />
      
      <main>
        {renderDashboard()}
      </main>

      {/* Simple Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          <p>&copy; 2024 Lynh Creative Agency Platform. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-gray-600">Privacy</a>
            <a href="#" className="hover:text-gray-600">Terms</a>
            <a href="#" className="hover:text-gray-600">Help</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;