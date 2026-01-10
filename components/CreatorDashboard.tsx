import React, { useState } from 'react';
import { Plus, Image as ImageIcon, X, Edit2, Trash2, Filter, Search, BarChart2, Eye, Heart, Sparkles, MoreVertical, ArrowUpRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { Project, MOCK_PROJECTS_DATA } from '../types';

const CreatorDashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS_DATA);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'All' | 'Published' | 'Drafts'>('All');
  
  // Manual Input States
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newTagInput, setNewTagInput] = useState('');
  const [newTags, setNewTags] = useState<string[]>([]);

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTagInput.trim()) {
        e.preventDefault();
        if (!newTags.includes(newTagInput.trim())) {
            setNewTags([...newTags, newTagInput.trim()]);
        }
        setNewTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setNewTags(newTags.filter(tag => tag !== tagToRemove));
  };

  const handleCreateProject = () => {
    if (!newTitle || !newDescription) return;
    
    const newProject: Project = {
        id: Date.now().toString(),
        title: newTitle,
        description: newDescription,
        imageUrl: `https://picsum.photos/seed/${Date.now()}/400/300`,
        likes: 0,
        views: 0,
        author: 'Lynh Agency',
        authorAvatar: '',
        tags: newTags
    };

    setProjects([newProject, ...projects]);
    
    // Reset and Close
    setIsModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    setNewTags([]);
    setNewTagInput('');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* CMS Header */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-gray-900 tracking-tight">Creator Studio</h1>
                    <p className="text-sm text-gray-500 font-medium">Manage portfolio, analyze performance, and create.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-gray-800 transition shadow-lg shadow-black/20"
                    >
                        <Plus size={18} /> New Project
                    </button>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         {/* Stats Row */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between group hover:border-blue-200 transition-all">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <BarChart2 size={20} />
                    </div>
                    <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        <ArrowUpRight size={12} className="mr-1" /> 12%
                    </span>
                </div>
                <div>
                    <div className="text-3xl font-black text-gray-900">{projects.length}</div>
                    <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Total Projects</span>
                </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between group hover:border-purple-200 transition-all">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <Eye size={20} />
                    </div>
                    <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        <ArrowUpRight size={12} className="mr-1" /> 24%
                    </span>
                </div>
                <div>
                    <div className="text-3xl font-black text-gray-900">45.2k</div>
                    <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Total Views</span>
                </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between group hover:border-red-200 transition-all">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-red-50 text-red-600 rounded-lg group-hover:bg-red-600 group-hover:text-white transition-colors">
                        <Heart size={20} />
                    </div>
                    <span className="flex items-center text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        0%
                    </span>
                </div>
                <div>
                    <div className="text-3xl font-black text-gray-900">890</div>
                    <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Avg. Appreciation</span>
                </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-900 to-black p-5 rounded-2xl shadow-lg text-white flex flex-col justify-between relative overflow-hidden">
                <div className="relative z-10">
                    <div className="p-2 bg-white/20 w-fit rounded-lg mb-4 backdrop-blur-sm">
                        <Sparkles size={20} className="text-yellow-300" />
                    </div>
                    <h3 className="font-bold text-lg leading-tight">Upgrade to Pro</h3>
                    <p className="text-xs text-gray-400 mt-1">Unlock advanced analytics.</p>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            </div>
         </div>

         {/* Toolbar */}
         <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <div className="flex bg-gray-200/50 p-1 rounded-lg">
                {(['All', 'Published', 'Drafts'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-1.5 text-sm font-bold rounded-md transition-all ${
                            activeTab === tab 
                            ? 'bg-white text-black shadow-sm' 
                            : 'text-gray-500 hover:text-gray-900'
                        }`}
                    >
                        {tab} Projects
                    </button>
                ))}
            </div>

            <div className="relative w-full md:w-64">
                <input 
                    type="text" 
                    placeholder="Search your work..."
                    className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
         </div>

         {/* Editable Grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Create New Card Placeholder */}
            <div 
                onClick={() => setIsModalOpen(true)}
                className="aspect-[4/3] rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-500 bg-gray-50 hover:bg-blue-50/30 transition-all cursor-pointer flex flex-col items-center justify-center text-gray-400 hover:text-blue-600 group"
            >
                <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 group-hover:shadow-md transition duration-300">
                    <Plus size={24} />
                </div>
                <span className="text-sm font-bold">Create New Project</span>
            </div>

            {projects.map(project => (
                <div key={project.id} className="relative group">
                    <div className="pointer-events-none">
                         <ProjectCard project={project} />
                    </div>
                    
                    {/* Management Overlay - High contrast for Creator View */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg pointer-events-none" />
                    
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-200 pointer-events-auto">
                        <button className="bg-white hover:bg-gray-100 text-gray-900 p-2.5 rounded-full shadow-lg border border-gray-100 transition-transform hover:scale-105" title="Edit Details">
                            <Edit2 size={16} />
                        </button>
                        <button className="bg-white hover:bg-red-50 text-red-500 p-2.5 rounded-full shadow-lg border border-gray-100 transition-transform hover:scale-105" title="Delete Project">
                            <Trash2 size={16} />
                        </button>
                    </div>
                    
                    <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-200">
                         <span className="bg-black/75 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10">
                            {activeTab === 'Drafts' ? 'Draft' : 'Published'}
                         </span>
                    </div>
                </div>
            ))}
         </div>
      </div>

      {/* Manual Upload Modal - Enhanced */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[60] p-4 transition-opacity">
            <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden transform transition-all scale-100 flex flex-col md:flex-row max-h-[90vh]">
                
                {/* Left Column: Media Upload */}
                <div className="w-full md:w-5/12 bg-gray-50 border-r border-gray-100 p-6 flex flex-col">
                    <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Project Media</h3>
                    <div className="flex-1 border-2 border-dashed border-gray-300 rounded-xl bg-white hover:bg-blue-50/50 hover:border-blue-400 transition-all cursor-pointer flex flex-col items-center justify-center text-gray-400 group relative overflow-hidden">
                         <div className="relative z-10 flex flex-col items-center">
                            <div className="p-4 bg-gray-100 rounded-full mb-3 group-hover:scale-110 transition duration-300">
                                <ImageIcon size={32} className="text-gray-500 group-hover:text-blue-500" />
                            </div>
                            <span className="text-sm font-bold text-gray-700">Upload Cover Image</span>
                            <span className="text-xs text-gray-400 mt-1 max-w-[200px] text-center">Drag & drop or click to browse (1600x1200 recommended)</span>
                         </div>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="aspect-square rounded-lg bg-gray-200 border border-gray-300 flex items-center justify-center text-gray-400 hover:bg-white hover:border-blue-400 cursor-pointer transition">
                                <Plus size={16} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Details */}
                <div className="flex-1 flex flex-col bg-white">
                    <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
                        <h3 className="text-xl font-bold text-gray-900">Project Details</h3>
                        <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition">
                            <X size={24} />
                        </button>
                    </div>
                    
                    <div className="p-8 space-y-6 overflow-y-auto custom-scrollbar">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Title</label>
                            <input 
                                type="text" 
                                className="w-full border-b-2 border-gray-200 px-0 py-2 text-xl font-bold text-gray-900 focus:border-black focus:outline-none transition placeholder-gray-300"
                                placeholder="Give your project a name"
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                            />
                        </div>
                        
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Description</label>
                                <button className="text-[10px] font-bold text-purple-600 flex items-center gap-1 hover:bg-purple-50 px-2 py-1 rounded transition">
                                    <Sparkles size={10} /> AI Assist
                                </button>
                            </div>
                            <textarea 
                                className="w-full border border-gray-200 rounded-lg p-4 focus:ring-2 focus:ring-black/5 focus:border-black outline-none h-40 resize-none transition text-sm text-gray-700 leading-relaxed bg-gray-50/50 focus:bg-white"
                                placeholder="Tell the story behind your project..."
                                value={newDescription}
                                onChange={(e) => setNewDescription(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Tags</label>
                            <div className="bg-gray-50/50 border border-gray-200 rounded-lg p-2 focus-within:ring-2 focus-within:ring-black/5 focus-within:border-black transition focus-within:bg-white">
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {newTags.map(tag => (
                                        <span key={tag} className="bg-black text-white pl-2.5 pr-1 py-1 rounded-md text-xs font-medium flex items-center gap-1">
                                            {tag}
                                            <button onClick={() => removeTag(tag)} className="hover:text-gray-300 p-0.5"><X size={12}/></button>
                                        </span>
                                    ))}
                                </div>
                                <input 
                                    type="text" 
                                    className="w-full bg-transparent outline-none text-sm px-1"
                                    placeholder={newTags.length === 0 ? "Add tags..." : ""}
                                    value={newTagInput}
                                    onChange={(e) => setNewTagInput(e.target.value)}
                                    onKeyDown={handleAddTag}
                                />
                            </div>
                            <p className="text-[10px] text-gray-400 mt-1.5">Press Enter to add a tag. Max 5 tags.</p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="px-8 py-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 items-center mt-auto">
                        <span className="text-xs text-gray-400 mr-auto">Auto-saved 2m ago</span>
                        <button 
                            onClick={() => setIsModalOpen(false)}
                            className="px-5 py-2.5 text-gray-600 font-bold text-sm hover:text-gray-900 transition"
                        >
                            Save Draft
                        </button>
                        <button 
                            onClick={handleCreateProject}
                            disabled={!newTitle || !newDescription}
                            className={`px-6 py-2.5 bg-black text-white font-bold text-sm rounded-lg hover:bg-gray-800 transition shadow-lg ${(!newTitle || !newDescription) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Publish Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default CreatorDashboard;