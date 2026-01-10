import React, { useState } from 'react';
import { X, Heart, MessageCircle, Share2, MoreHorizontal, UserPlus, Briefcase, Clock, PenTool } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { user: 'Alex D.', text: 'Incredible usage of color here!', time: '2h ago' },
    { user: 'Sarah M.', text: 'Love the typography choices.', time: '5h ago' }
  ]);

  const handleLike = () => setIsLiked(!isLiked);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      setComments([{ user: 'You', text: comment, time: 'Just now' }, ...comments]);
      setComment('');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white w-full max-w-6xl h-[90vh] rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button (Mobile fixed) */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full md:hidden"
        >
          <X size={20} />
        </button>

        {/* Left Side: Image/Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto bg-gray-100 custom-scrollbar relative">
           <div className="min-h-full flex items-center justify-center p-4 md:p-8">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-auto shadow-sm rounded-sm" 
              />
           </div>
           {/* Mock additional content blocks to make it look like a case study */}
           <div className="max-w-3xl mx-auto p-8 space-y-8">
              <div className="h-64 bg-gray-200 rounded animate-pulse" />
              <div className="grid grid-cols-2 gap-4">
                 <div className="h-48 bg-gray-200 rounded animate-pulse" />
                 <div className="h-48 bg-gray-200 rounded animate-pulse" />
              </div>
              <p className="text-gray-500 text-center italic">End of presentation.</p>
           </div>
        </div>

        {/* Right Side: Sidebar (Info & Comments) */}
        <div className="w-full md:w-96 bg-white border-l border-gray-200 flex flex-col h-full">
           
           {/* Header / Actions */}
           <div className="p-6 border-b border-gray-100 flex justify-between items-start">
              <div className="flex items-center gap-3">
                 <img src={project.authorAvatar || `https://ui-avatars.com/api/?name=${project.author}&background=0D8ABC&color=fff`} className="w-10 h-10 rounded-full" alt="Author" />
                 <div>
                    <h3 className="font-bold text-gray-900 text-sm">{project.title}</h3>
                    <p className="text-xs text-gray-500">{project.author}</p>
                 </div>
              </div>
              <button onClick={onClose} className="hidden md:block text-gray-400 hover:text-gray-600">
                 <X size={24} />
              </button>
           </div>

           {/* Scrollable Details */}
           <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              
              {/* Actions Bar */}
              <div className="flex gap-2">
                 <button 
                    onClick={handleLike}
                    className={`flex-1 py-2 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition ${isLiked ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                 >
                    <Heart size={16} fill={isLiked ? "currentColor" : "none"} />
                    {isLiked ? 'Appreciated' : 'Appreciate'}
                 </button>
                 <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-700">
                    <Share2 size={18} />
                 </button>
              </div>

              {/* Description */}
              <div>
                 <h4 className="font-bold text-gray-900 text-sm mb-2">About this project</h4>
                 <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
              </div>

              {/* Project Stats / Info Section */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-3 border border-gray-100">
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-500 gap-2">
                        <Briefcase size={14} />
                        <span>Client</span>
                    </div>
                    <span className="font-semibold text-gray-900 truncate max-w-[150px]">{project.client || 'Personal Project'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-500 gap-2">
                        <Clock size={14} />
                        <span>Duration</span>
                    </div>
                    <span className="font-semibold text-gray-900">{project.duration || 'Ongoing'}</span>
                </div>
                <div className="pt-2 border-t border-gray-200/50">
                    <div className="flex items-center text-gray-500 gap-2 mb-2 text-sm">
                        <PenTool size={14} />
                        <span>Tools Used</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {(project.tools || ['Figma', 'Adobe CC']).map(tool => (
                            <span key={tool} className="text-[10px] font-bold bg-white border border-gray-200 px-2 py-1 rounded text-gray-700">
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                 {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded hover:bg-gray-200 cursor-pointer transition">
                       #{tag}
                    </span>
                 ))}
              </div>

              <hr className="border-gray-100" />

              {/* Comments Section */}
              <div>
                 <h4 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
                    <MessageCircle size={16} /> Comments ({comments.length})
                 </h4>
                 
                 <div className="space-y-4 mb-4">
                    {comments.map((c, i) => (
                       <div key={i} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gray-500">
                             {c.user.charAt(0)}
                          </div>
                          <div>
                             <div className="flex items-baseline gap-2">
                                <span className="text-sm font-bold text-gray-900">{c.user}</span>
                                <span className="text-xs text-gray-400">{c.time}</span>
                             </div>
                             <p className="text-sm text-gray-600">{c.text}</p>
                          </div>
                       </div>
                    ))}
                 </div>

                 <form onSubmit={handleCommentSubmit} className="relative">
                    <input 
                       type="text" 
                       placeholder="Add a comment..." 
                       className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-3 pr-10 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                       value={comment}
                       onChange={(e) => setComment(e.target.value)}
                    />
                    <button type="submit" className="absolute right-2 top-2 text-blue-600 text-xs font-bold uppercase disabled:opacity-50" disabled={!comment}>
                       Post
                    </button>
                 </form>
              </div>
           </div>

           {/* Footer Tools */}
           <div className="p-4 border-t border-gray-100 bg-gray-50 text-center text-xs text-gray-500">
               &copy; 2024 {project.author}. All rights reserved.
           </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectModal;