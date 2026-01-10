import React, { useState } from 'react';
import { MapPin, Link as LinkIcon, Users, Layers, Grid, Heart, Check, MessageSquare } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import MessageModal from './MessageModal';
import { Project, TeamMember, MOCK_PROJECTS_DATA } from '../types';

const TEAM: TeamMember[] = [
    { id: '1', name: 'Sarah L.', role: 'Art Director', avatar: 'https://picsum.photos/seed/u1/100/100', email: 'sarah@lynh.agency', status: 'Active', access: 'Admin' },
    { id: '2', name: 'Mike R.', role: '3D Artist', avatar: 'https://picsum.photos/seed/u2/100/100', email: 'mike@lynh.agency', status: 'Active', access: 'Editor' },
    { id: '3', name: 'Jenny K.', role: 'UX Designer', avatar: 'https://picsum.photos/seed/u3/100/100', email: 'jenny@lynh.agency', status: 'On Leave', access: 'Viewer' },
];

type TabType = 'Work' | 'Moodboards' | 'Appreciations' | 'Insights';

const AgencyDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('Work');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Interaction States
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(1200); // 1.2k base
  const [showMessageModal, setShowMessageModal] = useState(false);

  const handleFollowToggle = () => {
      setIsFollowing(!isFollowing);
      setFollowerCount(prev => isFollowing ? prev - 1 : prev + 1);
  };

  const formatFollowers = (count: number) => {
      if (count >= 1000) {
          return (count / 1000).toFixed(1) + 'k';
      }
      return count;
  };

  const renderContent = () => {
    switch (activeTab) {
        case 'Work':
            return (
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {MOCK_PROJECTS_DATA.map(project => (
                            <ProjectCard 
                                key={project.id} 
                                project={project} 
                                onClick={setSelectedProject}
                            />
                        ))}
                    </div>
                     <div className="mt-12 text-center">
                        <button className="px-8 py-3 bg-gray-100 text-gray-900 font-bold rounded-full hover:bg-gray-200 transition text-sm">
                            Load More Projects
                        </button>
                    </div>
                </div>
            );
        case 'Moodboards':
            return (
                <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Layers className="text-gray-400" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">No Moodboards Publicly Available</h3>
                    <p className="text-gray-500 mt-2 max-w-md">The agency hasn't shared any moodboards yet. Check back later for inspiration collections.</p>
                </div>
            );
        case 'Appreciations':
             return (
                <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
                        <Heart className="text-red-400" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Appreciated Work</h3>
                    <p className="text-gray-500 mt-2 max-w-md">Projects that Lynh Creative Agency has liked from other creators will appear here.</p>
                </div>
            );
        default:
            return (
                <div className="py-20 text-center text-gray-500 animate-in fade-in duration-300">
                    Content currently unavailable for {activeTab}.
                </div>
            );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Modal Lightbox */}
      {selectedProject && (
        <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
        />
      )}

      {/* Message Modal */}
      {showMessageModal && (
        <MessageModal 
            recipientName="Lynh Creative Agency"
            onClose={() => setShowMessageModal(false)}
        />
      )}

      {/* Hero / Header Section */}
      <div className="bg-white border-b border-gray-200">
        {/* Banner Image (Behance Style) */}
        <div className="h-64 md:h-80 w-full bg-gradient-to-r from-gray-900 to-black relative overflow-hidden group">
            <img 
                src="https://picsum.photos/seed/cover/1600/600" 
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000" 
                alt="Cover" 
            />
            <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
           {/* Profile Info Container - Shifted up to overlap banner */}
           <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-20 mb-8 relative z-10">
              {/* Agency Logo */}
              <div className="w-36 h-36 md:w-40 md:h-40 rounded-full bg-white p-1.5 shadow-xl">
                 <img 
                    src="https://picsum.photos/id/180/200/200" 
                    alt="Agency Logo" 
                    className="w-full h-full rounded-full object-cover border border-gray-100"
                 />
              </div>

              {/* Agency Info */}
              <div className="flex-1 text-center md:text-left mt-4 md:mt-0 md:mb-4">
                 <h1 className="text-4xl font-black text-gray-900 leading-tight">Lynh Creative Agency</h1>
                 <p className="text-lg text-gray-600 font-medium mt-1">Digital experiences that matter. Branding, UI/UX, and Motion.</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mb-4 md:mb-4">
                    <button 
                        onClick={handleFollowToggle}
                        className={`px-8 py-2.5 rounded-full font-bold transition-all shadow-md text-sm tracking-wide flex items-center gap-2 ${
                            isFollowing 
                            ? 'bg-white text-gray-900 border border-gray-200 hover:border-gray-400' 
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                    >
                        {isFollowing && <Check size={16} />}
                        {isFollowing ? 'Following' : 'Follow'}
                    </button>
                    <button 
                        onClick={() => setShowMessageModal(true)}
                        className="bg-white text-gray-900 px-6 py-2.5 rounded-full font-bold hover:bg-gray-50 transition-all border border-gray-200 text-sm shadow-sm flex items-center gap-2"
                    >
                        <MessageSquare size={16} />
                        Message
                    </button>
               </div>
           </div>

           {/* Stats & Details Bar */}
           <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-t border-gray-100">
                <div className="flex flex-wrap justify-center sm:justify-start gap-6 text-sm text-gray-500 font-medium">
                    <span className="flex items-center hover:text-blue-600 cursor-pointer transition"><MapPin size={16} className="mr-1"/> Ho Chi Minh City, Vietnam</span>
                    <span className="flex items-center hover:text-blue-600 cursor-pointer transition"><LinkIcon size={16} className="mr-1"/> lynh-agency.com</span>
                </div>
                
                <div className="flex justify-center sm:justify-end gap-10 mt-6 sm:mt-0">
                    <div className="text-center group cursor-pointer">
                        <span className="block font-black text-xl text-gray-900 group-hover:text-blue-600 transition">142</span>
                        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Project Views</span>
                    </div>
                     <div className="text-center group cursor-pointer">
                        <span className="block font-black text-xl text-gray-900 group-hover:text-blue-600 transition">12.5k</span>
                        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Appreciations</span>
                    </div>
                     <div className="text-center group cursor-pointer">
                        <span className="block font-black text-xl text-gray-900 group-hover:text-blue-600 transition">{formatFollowers(followerCount)}</span>
                        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Followers</span>
                    </div>
                </div>
           </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex space-x-8 overflow-x-auto custom-scrollbar">
                {(['Work', 'Moodboards', 'Appreciations', 'Insights'] as TabType[]).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`border-b-2 pb-4 text-sm font-bold transition whitespace-nowrap px-1 ${
                            activeTab === tab 
                            ? 'border-black text-gray-900' 
                            : 'border-transparent text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
             </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
         
         {/* Sidebar (Team & About) */}
         <div className="hidden lg:block space-y-8 order-2 lg:order-1">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-24">
                <h3 className="font-bold text-gray-900 mb-4 text-xs uppercase tracking-widest">About Us</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 font-light">
                    We are a collective of thinkers and tinkerers. We build brands that stand out in the noise through strategic design and digital innovation.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {['Branding', 'UI/UX', 'Motion', '3D', 'Strategy'].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium hover:bg-gray-200 cursor-pointer transition">{tag}</span>
                    ))}
                </div>
                
                <div className="border-t border-gray-100 pt-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-gray-900 text-xs uppercase tracking-widest">Team</h3>
                        <span className="text-xs text-blue-600 font-semibold cursor-pointer hover:underline">View All</span>
                    </div>
                    <div className="space-y-4">
                        {TEAM.map(member => (
                            <div key={member.id} className="flex items-center gap-3 group cursor-pointer">
                                <img src={member.avatar} alt={member.name} className="w-9 h-9 rounded-full grayscale group-hover:grayscale-0 transition duration-300 ring-2 ring-transparent group-hover:ring-blue-100" />
                                <div>
                                    <div className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition">{member.name}</div>
                                    <div className="text-xs text-gray-500">{member.role}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
         </div>

         {/* Dynamic Content Column */}
         <div className="lg:col-span-3 order-1 lg:order-2">
            {renderContent()}
         </div>
      </div>
    </div>
  );
};

export default AgencyDashboard;