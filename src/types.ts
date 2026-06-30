export interface Quest {
  id: string;
  title: string;
  description: string;
  rewards: string;
  status: 'completed' | 'in-progress' | 'locked';
  difficulty: 'S' | 'A' | 'B' | 'C';
  percentage?: number;
  date?: string;
  icon?: string;
  type?: 'main' | 'side';
}

export interface DayLifeItem {
  id: string;
  time: string;
  category: 'sport' | 'food' | 'code' | 'reading' | 'chill';
  title: string;
  content: string;
  mood: string;
}

export interface SkillItem {
  name: string;
  level: number;
  category: string;
  displayLevel?: string;
  description?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  likes: string;
  comments: string;
  shares: string;
  views: string;
  publishDate: string;
  coverUrl?: string;
  coverText?: string; // Cover title overlaid on the video cover image
  coverSubtext?: string;
  coverStyleType?: 'yellow-box' | 'chat-bubble' | 'file-transfer' | 'none';
  embedUrl?: string; // Links if any, otherwise mock beautiful interface
  modalId?: string;  // Authentic Douyin video ID for direct click links
  tags: string[];
  description: string;
}

export interface WorkItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  imageUrl?: string;
  vibeFactor: string; // e.g. "Hyper-interactive Canvas", "Cyberpunk Synth"
}

export interface ArmoryItem {
  id: string;
  title: string;
  category: 'Development' | 'Design' | 'Productivity' | 'Learning' | 'Inspiration';
  description: string;
  link: string;
  badge?: string; // e.g. "Core Recommendation", "Free Tool"
  saveCount: number;
}
