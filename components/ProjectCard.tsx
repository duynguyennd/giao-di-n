import React, { useState } from 'react';
import { ThumbsUp, Eye, Folder, Tag, ArrowRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick?: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const [liked, setLiked] = useState(false);

  const handleCardClick = () => {
    if (onClick) {
        onClick(project);
    }
  };

  const handleSaveProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert(`Saved project: ${project.title}`);
  };

  const handleLike = (e: React.MouseEvent) => {
      e.stopPropagation();
      setLiked(!liked);
  };

  return (
    <div className="group flex flex-col bg-transparent" onClick={handleCardClick}>
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-200 cursor-pointer border border-transparent shadow-sm transition-all duration-500 ease-out group-hover:shadow-2xl group-hover:-translate-y-1.5 group-hover:border-gray-300">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Darker Overlay on Hover for better text contrast */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Action Overlay Content */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
           {/* Top Right: Save Button */}
           <div className="flex justify-end transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
              <button 
                onClick={handleSaveProject}
                className="bg-black/60 hover:bg-black/80 text-white px-3 py-2 rounded-full text-xs font-bold backdrop-blur-md flex items-center gap-2 transition-all hover:scale-105 shadow-sm border border-white/20"
              >
                 <Folder size={14} className="text-white" />
                 <span>Save</span>
              </button>
           </div>

           {/* Center: Prominent View Project Button */}
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <button 
                    className="bg-white text-gray-900 px-6 py-3 rounded-full font-bold text-sm shadow-xl transform translate-y-4 scale-95 opacity-0 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-100 pointer-events-auto hover:bg-gray-50 hover:scale-105 flex items-center gap-2"
                >
                    View Project <ArrowRight size={16} className="text-gray-500" />
                </button>
           </div>
           
           {/* Bottom Left: Tags Badge */}
           <div className="flex justify-start transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                <div 
                    title={project.tags.length > 0 ? project.tags.join(', ') : 'No tags'}
                    className="bg-black/60 text-white px-2.5 py-1 rounded-md text-[10px] font-semibold backdrop-blur-md flex items-center gap-1.5 border border-white/20 cursor-help hover:bg-black/80 transition-colors"
                >
                    <Tag size={12} className="text-gray-200" />
                    <span>{project.tags.length} {project.tags.length === 1 ? 'Tag' : 'Tags'}</span>
                </div>
           </div>
        </div>
      </div>

      {/* Meta Data */}
      <div className="mt-3 flex justify-between items-start px-1">
        <div className="flex-1 min-w-0 pr-2">
            <h3 className="text-base font-bold text-gray-900 truncate group-hover:underline decoration-2 underline-offset-2 cursor-pointer transition-colors group-hover:text-black">
                {project.title}
            </h3>
            <p className="text-xs text-gray-500 truncate mt-1 hover:text-gray-700 cursor-pointer">
                by <span className="font-semibold text-gray-700">{project.author}</span>
            </p>
        </div>
        
        <div className="flex items-center space-x-3 text-xs text-gray-500 font-medium pt-1">
            <div 
                onClick={handleLike}
                className={`flex items-center space-x-1 cursor-pointer transition-colors ${liked ? 'text-blue-600' : 'hover:text-gray-900'}`}
            >
                <ThumbsUp size={12} fill={liked ? "currentColor" : "none"} />
                <span>{project.likes + (liked ? 1 : 0)}</span>
            </div>
            <div className="flex items-center space-x-1 hover:text-gray-900 cursor-pointer transition-colors">
                <Eye size={12} />
                <span>{project.views}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;