import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderOpen, Search, Sparkles, Star, Heart, ExternalLink, Code, 
  Terminal, Monitor, HelpCircle, Eye, Globe, Share2, Compass 
} from 'lucide-react';
import { ARMORY } from '../data';
import { ArmoryItem } from '../types';

export default function Armory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Development' | 'Design' | 'Productivity' | 'Learning' | 'Inspiration'>('All');
  
  // Local saves dictionary to track bookmark interaction
  const [saves, setSaves] = useState<Record<string, { count: number; active: boolean }>>(() => {
    const dict: Record<string, { count: number; active: boolean }> = {};
    ARMORY.forEach(item => {
      dict[item.id] = { count: item.saveCount, active: false };
    });
    return dict;
  });

  const handleToggleSave = (id: string) => {
    setSaves(prev => {
      const current = prev[id];
      if (!current) return prev;
      return {
        ...prev,
        [id]: {
          count: current.active ? current.count - 1 : current.count + 1,
          active: !current.active
        }
      };
    });
  };

  const categories = ['All', 'Development', 'Design', 'Productivity', 'Learning', 'Inspiration'] as const;

  // Search filter + tab selection logic
  const filteredItems = ARMORY.filter(item => {
    const matchesTab = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div id="armory-section-wrapper" className="min-h-[calc(100vh-92px)] text-white py-8 max-w-7xl mx-auto px-6">
      
      {/* Badge + Header */}
      <div className="flex flex-col items-center justify-center text-center space-y-3 mb-10">
        <div className="px-3.5 py-1 rounded-full bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-xs font-semibold uppercase tracking-widest">
          Curated Developer Armory
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white relative">
          The Armory <span className="text-pink-500">弹药库</span>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
        </h2>
        <p className="text-sm text-slate-400 font-light max-w-md pt-2">
          精选的高效率开发、交互灵感设计、命令行工具以及各种能大幅解放创造力的一流资源。
        </p>
      </div>

      {/* Filter and Search Bar Tools Wrapper (Horizontal Layout) */}
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-8">
        
        {/* Category selector capsules */}
        <div className="flex bg-slate-950/60 p-1 border border-slate-800/80 rounded-2xl gap-1 overflow-x-auto w-full lg:w-auto scrollbar-none py-1.5 px-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all z-10 whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeArmoryCatBg"
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/60 via-fuchsia-500/60 to-pink-500/60 rounded-xl -z-10 shadow-md"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
                <span>{cat === 'All' ? '🎨 全部' : cat}</span>
              </button>
            );
          })}
        </div>

        {/* Instantly matching Search field */}
        <div className="relative w-full lg:max-w-xs pointer-events-auto">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resources..."
            className="w-full bg-slate-950/60 hover:bg-slate-950/95 border border-slate-800/80 hover:border-slate-700/80 focus:border-purple-500 focus:outline-none rounded-xl py-2.5 pl-10 pr-4 text-white text-xs sm:text-sm font-mono placeholder-slate-600 transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Armory items Grid with Framer Motion Layout animations */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => {
            const saveState = saves[item.id] || { count: item.saveCount, active: false };

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl border border-slate-800/80 bg-slate-950/30 hover:border-purple-500/25 p-6 shadow-md hover:shadow-purple-500/[0.02] flex flex-col justify-between transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Card head: category label + recommendation tag badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-slate-900 border border-slate-800 rounded-md px-2 py-0.5 text-purple-400 font-mono uppercase tracking-wider">
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] bg-pink-950/50 border border-pink-500/30 text-pink-300 px-2.5 py-0.5 rounded-full font-bold">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Document Title & Description */}
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-base text-white group-hover:text-purple-300 transition-colors line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-5 mt-5 border-t border-slate-900">
                  {/* Metrics bar and link callbacks */}
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    
                    {/* Interactive Heart Saver count button */}
                    <button 
                      onClick={() => handleToggleSave(item.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border transition-all ${
                        saveState.active 
                          ? 'text-pink-400 border-pink-500/30 bg-pink-950/20 shadow-inner' 
                          : 'text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${saveState.active ? 'fill-pink-500 text-pink-500' : 'text-slate-400'}`} />
                      <span>{saveState.count} 保存</span>
                    </button>

                    {/* Source link trigger */}
                    <a 
                      href={item.link} 
                      target="_blank" 
                      referrerPolicy="no-referrer"
                      className="inline-flex items-center gap-1 hover:text-pink-400 text-slate-400 font-mono tracking-wider text-[11px] transition-colors"
                    >
                      <span>打开网站</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Fallback empty view when entries are completely filtered */}
        {filteredItems.length === 0 && (
          <div className="col-span-full py-16 text-center space-y-3">
            <HelpCircle className="w-12 h-12 text-slate-600 mx-auto animate-pulse" />
            <h4 className="text-sm font-bold text-slate-400 font-mono">弹药库搜寻未果...</h4>
            <p className="text-xs text-slate-500 font-light max-w-xs mx-auto">
              尝试使用其他关键词，或在分类标签下重新查询相关的开发、设计或效率资源条目。
            </p>
          </div>
        )}
      </motion.div>

    </div>
  );
}
