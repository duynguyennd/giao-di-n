import React from 'react';
import { MapPin, CheckCircle, Mail, Star, Filter } from 'lucide-react';
import { Freelancer } from '../types';

const FREELANCERS: Freelancer[] = [
    {
        id: 'f1',
        name: 'Elena Fisher',
        role: 'Senior UI/UX Designer',
        location: 'London, UK',
        avatar: 'https://picsum.photos/seed/f1/100/100',
        rate: '$80/hr',
        skills: ['Figma', 'Prototyping', 'Mobile Apps'],
        featuredImages: ['https://picsum.photos/seed/w1/200/150', 'https://picsum.photos/seed/w2/200/150', 'https://picsum.photos/seed/w3/200/150'],
        verified: true
    },
    {
        id: 'f2',
        name: 'Marcus Chen',
        role: '3D Motion Artist',
        location: 'Toronto, Canada',
        avatar: 'https://picsum.photos/seed/f2/100/100',
        rate: '$120/hr',
        skills: ['Cinema 4D', 'Redshift', 'After Effects'],
        featuredImages: ['https://picsum.photos/seed/w4/200/150', 'https://picsum.photos/seed/w5/200/150', 'https://picsum.photos/seed/w6/200/150'],
        verified: true
    },
     {
        id: 'f3',
        name: 'Sophia Rossi',
        role: 'Brand Identity Specialist',
        location: 'Milan, Italy',
        avatar: 'https://picsum.photos/seed/f3/100/100',
        rate: '$95/hr',
        skills: ['Illustrator', 'Packaging', 'Typography'],
        featuredImages: ['https://picsum.photos/seed/w7/200/150', 'https://picsum.photos/seed/w8/200/150', 'https://picsum.photos/seed/w9/200/150'],
        verified: false
    },
     {
        id: 'f4',
        name: 'David Kim',
        role: 'Web Developer & Designer',
        location: 'Seoul, South Korea',
        avatar: 'https://picsum.photos/seed/f4/100/100',
        rate: '$100/hr',
        skills: ['React', 'Tailwind', 'Webflow'],
        featuredImages: ['https://picsum.photos/seed/w10/200/150', 'https://picsum.photos/seed/w11/200/150', 'https://picsum.photos/seed/w12/200/150'],
        verified: true
    }
];

const HireView: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* Hire Header */}
      <div className="bg-[#191919] text-white py-12 px-4 sm:px-6 lg:px-8">
         <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4">Hire the world's top creatives</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">Find the perfect freelance services for your business. From branding to web development, we have you covered.</p>
            
            <div className="max-w-2xl mx-auto flex bg-white rounded-full p-2 shadow-lg">
                <input 
                    type="text" 
                    placeholder="What capability are you looking for?" 
                    className="flex-1 pl-6 bg-transparent text-gray-900 outline-none placeholder-gray-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition">
                    Search
                </button>
            </div>
         </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-20 shadow-sm">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between overflow-x-auto">
             <div className="flex gap-4">
                <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-md text-sm font-bold text-gray-700 hover:bg-gray-50">
                    <Filter size={14} /> All Filters
                </button>
                <div className="h-8 w-px bg-gray-200"></div>
                <button className="px-3 py-1.5 bg-black text-white rounded-full text-sm font-bold">Recommended</button>
                <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-bold transition">Most Recent</button>
                <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-bold transition">High Rated</button>
             </div>
             <div className="text-sm font-medium text-gray-500 whitespace-nowrap hidden md:block">
                 Showing 4 of 1,230 results
             </div>
         </div>
      </div>

      {/* Freelancer List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
         {FREELANCERS.map(freelancer => (
             <div key={freelancer.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col lg:flex-row gap-6">
                
                {/* Profile Info */}
                <div className="flex-shrink-0 w-full lg:w-64 flex flex-col items-center lg:items-start text-center lg:text-left border-b lg:border-b-0 lg:border-r border-gray-100 pb-6 lg:pb-0 lg:pr-6">
                    <div className="relative mb-3">
                        <img src={freelancer.avatar} alt={freelancer.name} className="w-20 h-20 rounded-full object-cover" />
                        {freelancer.verified && (
                            <div className="absolute bottom-0 right-0 bg-white rounded-full p-0.5" title="Verified Pro">
                                <CheckCircle size={18} className="text-blue-500 fill-white" />
                            </div>
                        )}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{freelancer.name}</h3>
                    <p className="text-sm font-medium text-blue-600 mb-1">{freelancer.role}</p>
                    <div className="flex items-center text-xs text-gray-500 mb-4">
                        <MapPin size={12} className="mr-1" /> {freelancer.location}
                    </div>
                    
                    <div className="text-sm font-bold text-gray-900 mb-4">{freelancer.rate}</div>

                    <div className="flex gap-2 w-full">
                        <button className="flex-1 bg-blue-600 text-white py-2 rounded-full font-bold text-sm hover:bg-blue-700 transition">Hire Me</button>
                        <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 text-gray-600">
                            <Mail size={16} />
                        </button>
                    </div>
                </div>

                {/* Portfolio Preview */}
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex flex-wrap gap-2">
                            {freelancer.skills.map(skill => (
                                <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-medium">{skill}</span>
                            ))}
                        </div>
                        <div className="flex items-center text-xs font-bold text-yellow-500">
                             <Star size={12} fill="currentColor" className="mr-1"/> 5.0
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                        {freelancer.featuredImages.map((img, idx) => (
                            <div key={idx} className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 cursor-pointer group relative">
                                <img src={img} alt="Work" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                            </div>
                        ))}
                    </div>
                </div>

             </div>
         ))}
      </div>
    </div>
  );
};

export default HireView;