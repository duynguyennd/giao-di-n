import React, { useState } from 'react';
import { ChevronDown, Search, Filter } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { MOCK_PROJECTS_DATA, Project } from '../types';

// Extended mock data for Discover view to show more variety
const DISCOVER_DATA: Project[] = [
    ...MOCK_PROJECTS_DATA,
    { id: '7', title: 'Cyberpunk Cityscape', description: 'Digital art concept.', imageUrl: 'https://picsum.photos/seed/107/400/300', likes: 4500, views: 15000, author: 'ArtVibes', authorAvatar: '', tags: ['Illustration'] },
    { id: '8', title: 'Organic Skincare Brand', description: 'Clean packaging design.', imageUrl: 'https://picsum.photos/seed/108/400/300', likes: 820, views: 2300, author: 'Studio Eco', authorAvatar: '', tags: ['Branding'] },
    { id: '9', title: 'Fintech Dashboard', description: 'Dark mode UI.', imageUrl: 'https://picsum.photos/seed/109/400/300', likes: 3100, views: 9200, author: 'UI Master', authorAvatar: '', tags: ['UI/UX'] },
];

const DiscoverView: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="bg-gray-50 min-h-screen">
      {selectedProject && (
        <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
        />
      )}

      {/* Discover Header */}
      <div className="bg-white border-b border-gray-200 pt-8 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Explore the best work</h1>
                    <p className="text-gray-500 text-lg">Curated galleries of the best design work from around the world.</p>
                </div>
                <div className="mt-4 md:mt-0 w-full md:w-auto">
                     <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Search projects..." 
                            className="w-full md:w-64 pl-10 pr-4 py-2 bg-gray-100 border-transparent focus:bg-white focus:border-gray-300 rounded-full text-sm transition outline-none border"
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                     </div>
                </div>
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap gap-2 items-center">
                <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 font-bold text-sm hover:border-gray-800 transition bg-white text-gray-800">
                    <span>Creative Fields</span> <ChevronDown size={14} />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 font-bold text-sm hover:border-gray-800 transition bg-white text-gray-800">
                    <span>Tools</span> <ChevronDown size={14} />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 font-bold text-sm hover:border-gray-800 transition bg-white text-gray-800">
                    <span>Color</span> <ChevronDown size={14} />
                </button>
                 <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 font-bold text-sm hover:border-gray-800 transition bg-white text-gray-800">
                    <span>Location</span> <ChevronDown size={14} />
                </button>

                 <div className="h-6 w-px bg-gray-300 mx-2 hidden sm:block"></div>

                 <span className="text-sm font-bold text-gray-500">Sort:</span>
                 <button className="flex items-center gap-1 text-sm font-bold text-gray-900 hover:text-blue-600 transition">
                    Recommended <ChevronDown size={14} />
                 </button>
            </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-10 animate-in fade-in duration-700">
            {DISCOVER_DATA.map((project) => (
                <ProjectCard key={project.id} project={project} onClick={setSelectedProject} />
            ))}
             {/* Duplicate for demo density */}
             {DISCOVER_DATA.map((project) => (
                <ProjectCard key={`${project.id}-dup`} project={{...project, id: `${project.id}-dup`}} onClick={setSelectedProject} />
            ))}
        </div>
        
        <div className="mt-16 flex justify-center">
            <button className="px-8 py-3 bg-white border border-gray-300 text-gray-900 font-bold rounded-full hover:bg-gray-50 transition shadow-sm text-sm">
                View More Projects
            </button>
        </div>
      </div>
    </div>
  );
};

export default DiscoverView;