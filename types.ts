export enum UserRole {
  AGENCY = 'AGENCY',   // Public Portfolio View
  CREATOR = 'CREATOR', // Internal CMS View
  ADMIN = 'ADMIN'      // Analytics & Management View
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  likes: number;
  views: number;
  author: string;
  authorAvatar: string;
  tags: string[];
  tools?: string[];
  duration?: string;
  client?: string;
}

export interface Freelancer {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rate: string;
  skills: string[];
  featuredImages: string[];
  verified: boolean;
}

export interface AnalyticsData {
  name: string;
  views: number;
  likes: number;
  projects: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
  status: string;
  access: string;
}

export const MOCK_PROJECTS_DATA: Project[] = [
  { 
    id: '1', 
    title: 'Neo-Tokyo Branding', 
    description: 'Futuristic identity for a tech startup.', 
    imageUrl: 'https://picsum.photos/seed/101/400/300', 
    likes: 1240, 
    views: 5300, 
    author: 'Lynh Agency', 
    authorAvatar: '', 
    tags: ['Branding'],
    tools: ['Illustrator', 'Photoshop', 'Blender'],
    duration: '4 Weeks',
    client: 'NeoTech Systems'
  },
  { 
    id: '2', 
    title: 'Minimalist Coffee Packaging', 
    description: 'Sustainable packaging design.', 
    imageUrl: 'https://picsum.photos/seed/102/400/300', 
    likes: 890, 
    views: 3200, 
    author: 'Lynh Agency', 
    authorAvatar: '', 
    tags: ['Packaging'],
    tools: ['InDesign', 'Illustrator'],
    duration: '2 Weeks',
    client: 'Brew & Bean'
  },
  { 
    id: '3', 
    title: 'Automotive UI Kit', 
    description: 'Dashboard interface for EVs.', 
    imageUrl: 'https://picsum.photos/seed/103/400/300', 
    likes: 2100, 
    views: 8900, 
    author: 'Lynh Agency', 
    authorAvatar: '', 
    tags: ['UI/UX'],
    tools: ['Figma', 'Protopie'],
    duration: '6 Weeks',
    client: 'Volt Motors'
  },
  { 
    id: '4', 
    title: 'Abstract 3D Motion', 
    description: 'Cinema 4D exploration.', 
    imageUrl: 'https://picsum.photos/seed/104/400/300', 
    likes: 3400, 
    views: 12000, 
    author: 'Lynh Agency', 
    authorAvatar: '', 
    tags: ['3D', 'Motion'],
    tools: ['Cinema 4D', 'Octane', 'After Effects'],
    duration: '1 Week',
    client: 'Personal Project'
  },
  { 
    id: '5', 
    title: 'Editorial Layouts 2024', 
    description: 'Magazine spreads.', 
    imageUrl: 'https://picsum.photos/seed/105/400/300', 
    likes: 560, 
    views: 2100, 
    author: 'Lynh Agency', 
    authorAvatar: '', 
    tags: ['Print'],
    tools: ['InDesign'],
    duration: '3 Days',
    client: 'Vogue Tech'
  },
  { 
    id: '6', 
    title: 'Eco Resort Website', 
    description: 'Web design for luxury travel.', 
    imageUrl: 'https://picsum.photos/seed/106/400/300', 
    likes: 1500, 
    views: 6700, 
    author: 'Lynh Agency', 
    authorAvatar: '', 
    tags: ['Web'],
    tools: ['Figma', 'Webflow'],
    duration: '1 Month',
    client: 'GreenEscape'
  },
];