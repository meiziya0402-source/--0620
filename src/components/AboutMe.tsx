import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Coffee, Award, Globe, Gamepad2, Briefcase, Mail, MapPin, 
  CheckCircle2, Flame, RefreshCw, Lock, Sparkles, Trophy, Download, Heart
} from 'lucide-react';
import { MAIN_QUESTS, SIDE_QUESTS, TODAY_LIFE, SKILLS } from '../data';

export default function AboutMe() {
  const [activeSubTab, setActiveSubTab] = useState<'resume' | 'life' | 'skills' | 'quests'>('resume');

  const subTabs = [
    { id: 'resume', label: '个人简历', icon: User },
    { id: 'life', label: '今日生活', icon: Coffee },
    { id: 'skills', label: '我的技能', icon: Award },
    { id: 'quests', label: '地球Online进度', icon: Globe },
  ] as const;

  // Work experience timeline (described under "个人简历" / Image 5)
  const workExperience = [
    {
      role: '高级前端工程师 / 交互架构创意师',
      company: 'Tech Innovations Inc. (上海创新科技研发部)',
      period: '2021 - 至今',
      desc: '负责领导创意前端开发团队构建新一代全栈数字体验及交互分析沙盒。利用 WebGL / Three.js、定制 Shader 开发多款荣获行业创意大奖（Awwwards）的高互动网页。重构系统内部动作链，将复杂动画执行帧率从 45fps 稳固提升至满帧 60fps。',
    },
    {
      role: '全栈开发工程师 / 主创动效师',
      company: 'Digital Solutions Co. (北京数字媒介工作室)',
      period: '2019 - 2021',
      desc: '独立运用 React 与 TypeScript 完成包含多屏联动协作的高级生产力应用的前端实现。开发并开源了轻量级流体碰撞物理动画库，被社区多次转载应用。设计并践行前端与设计系统无缝交付自动化工作流。',
    },
    {
      role: '网页界面设计师与开发师',
      company: 'Creative Agency (深圳智绘多媒体空间)',
      period: '2017 - 2019',
      desc: '针对品牌客户的高定展示需求，手写深度重定制视差滚动（Parallax Grid）及响应式布局网格。紧密协同交互设计师调试微交互及转场延时。',
    }
  ];

  return (
    <div id="about-me-section-wrapper" className="min-h-[calc(100vh-92px)] text-white py-8 max-w-7xl mx-auto px-6">
      
      {/* Visual Badge + Glow heading */}
      <div className="flex flex-col items-center justify-center text-center space-y-3 mb-10">
        <div className="px-3.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-200 text-xs font-semibold uppercase tracking-widest">
          My Background and Journey
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white relative">
          About Me <span className="text-pink-500">关于我</span>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
        </h2>
      </div>

      {/* Styled Interactive Sub-navigation Capsule */}
      <div id="about-subtabs-capsule-container" className="flex justify-center mb-10 overflow-x-auto py-1.5 px-0.5">
        <div className="flex bg-slate-950/60 p-1 border border-slate-800/80 rounded-2xl gap-1">
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all z-10 whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSubTabBg"
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/85 to-pink-500/85 rounded-xl -z-10 shadow-lg shadow-purple-500/10"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-purple-400/80'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Contents Frame */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45 }}
          >
            
            {/* 1. Resume & Timeline Sub-tab */}
            {activeSubTab === 'resume' && (
              <div id="subtab-resume-panel" className="space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Avatar & Brief Panel (Image 2 representation) */}
                  <div className="lg:col-span-5 flex flex-col space-y-6">
                    <div id="resume-photo-card" className="relative group rounded-3xl overflow-hidden aspect-square border border-slate-800 bg-slate-950/40 p-4 shadow-xl">
                      <div className="w-full h-full rounded-2xl overflow-hidden relative border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col items-center justify-center">
                        
                        {/* Abstract visual avatar */}
                        <div id="avatar-geometric-glow" className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-purple-500/20 via-fuchsia-500/20 to-pink-500/20 blur-2xl group-hover:scale-110 transition-transform duration-1000" />
                        
                        <div className="w-28 h-28 rounded-full border-4 border-slate-800 bg-slate-900 flex items-center justify-center relative p-1 z-10 shadow-lg shadow-purple-500/5 group-hover:border-purple-500/40 transition-all duration-300">
                          <div className="w-full h-full rounded-full bg-gradient-to-tr from-purple-500/30 to-pink-500/30 flex items-center justify-center text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-300">
                            MZY
                          </div>
                        </div>

                        <div className="text-center mt-4 space-y-1 z-10">
                          <h3 className="text-xl font-extrabold text-white">MeiZiYa (梅子呀)</h3>
                          <p className="text-xs text-purple-400 font-mono tracking-wider">CREATIVE DEVELOPER / INTERACTIVE CRAFTSMAN</p>
                        </div>
                        
                        <div className="absolute bottom-5 left-5 flex items-center gap-2 px-3 py-1 bg-emerald-950/50 border border-emerald-500/40 rounded-full">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-[10px] text-emerald-300 font-mono font-medium tracking-wide">Available for Work</span>
                        </div>
                      </div>
                    </div>

                    {/* Fast Key Fields (Image 2 bottom details) */}
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/20 p-6 space-y-4 font-sans text-sm">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-slate-500 text-xs">Name</p>
                          <p className="text-white font-bold font-mono">MeiZiYa</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs">Email</p>
                          <p className="text-white font-bold font-mono text-[11px] truncate">meiziya0402@gmail.com</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs">Location</p>
                          <p className="text-white font-semibold flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-purple-400" />
                            <span>Digital Nomad / China</span>
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs">Availability</p>
                          <p className="text-emerald-400 font-bold">Open to opportunities</p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-900">
                        <a
                          id="btn-fake-download-resume"
                          href="#download-pdf"
                          onClick={(e) => { e.preventDefault(); alert("简历正在生成！欢迎在「联系我」页直接给我来信 :)"); }}
                          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-800 hover:border-purple-500/40 hover:bg-purple-950/10 text-slate-300 hover:text-white transition-all text-xs font-semibold"
                        >
                          <Download className="w-3.5 h-3.5 text-pink-400" />
                          <span>Download Resume (PDF)</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Intro Description + Work Timeline (Image 2 right + Image 5 timeline) */}
                  <div className="lg:col-span-7 space-y-8">
                    
                    {/* Bio Section Card */}
                    <div className="rounded-3xl border border-slate-800/60 bg-slate-950/30 p-6 sm:p-8 space-y-4">
                      <p className="text-slate-200 text-base leading-relaxed font-light">
                        我是一名极具热忱的<strong className="text-purple-300 font-semibold">创意开发全栈工程师（Creative Developer）</strong>。喜欢把冰密的数学逻辑和热烈的感性视觉相结合，擅长使用 Canvas 粒子算法、音频频率分析和多碰撞体公式开发令人舒适的交互艺术。
                      </p>
                      <p className="text-slate-300 text-sm leading-relaxed font-light">
                        在我的技术追求里，写好一段逻辑干净、性能极致的代码只是基础。真正的匠心，在于精准地在浏览器里通过合理的负空间（Margin Padding）、优雅的字体排版和顺滑无感知的物理缓动，创造出能够触动人心的视觉情绪（Vibe）。
                      </p>
                    </div>

                    {/* Timeline Container (Image 5 representation) */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-2.5 px-1">
                        <Briefcase className="w-5 h-5 text-purple-400" />
                        <h3 className="text-lg font-bold text-slate-100 uppercase tracking-widest font-mono">Work Experience</h3>
                      </div>

                      <div id="resume-timeline-main-lane" className="relative pl-6 border-l-2 border-slate-800/80 space-y-8 py-2">
                        {workExperience.map((exp, index) => (
                          <div key={index} className="relative group">
                            
                            {/* Dot indicator on timeline */}
                            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-pink-500 bg-slate-950 group-hover:bg-pink-500 transition-colors duration-300" />
                            
                            {/* Timeline Card */}
                            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-5 sm:p-6 shadow-md hover:border-purple-500/30 transition-all duration-300">
                              <span className="text-xs font-mono font-bold text-purple-400 bg-purple-950/40 px-2.5 py-1 rounded-md">
                                {exp.period}
                              </span>
                              <h4 className="text-base sm:text-lg font-bold text-white mt-2 group-hover:text-pink-400 transition-colors">
                                {exp.role}
                              </h4>
                              <p className="text-xs text-slate-400 mt-0.5 tracking-tight font-mono">
                                {exp.company}
                              </p>
                              <p className="text-xs sm:text-sm text-slate-300 mt-3 font-light leading-relaxed">
                                {exp.desc}
                              </p>
                            </div>

                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            )}

            {/* 2. Today's Life Log Sub-tab */}
            {activeSubTab === 'life' && (
              <div id="subtab-lifelog-panel" className="max-w-3xl mx-auto space-y-6">
                <div className="rounded-2xl border border-slate-800/50 bg-slate-950/20 p-5 text-center mb-8">
                  <p className="text-xs text-slate-400 font-mono">📅 LAST UPDATED: {new Date().toLocaleDateString()} / 2026</p>
                  <p className="text-sm text-slate-200 font-light mt-1">这里是我近期的生活流水志，展示我在代码之外的步履呼吸与情绪常温。</p>
                </div>

                <div className="relative pl-6 sm:pl-8 border-l border-slate-800/80 space-y-8 py-2">
                  {TODAY_LIFE.map((item) => {
                    const iconMap = {
                      sport: { label: '运动', icon: Flame, color: 'text-amber-400 border-amber-900/30 bg-amber-950/20' },
                      food: { label: '饮食', icon: Heart, color: 'text-rose-400 border-rose-900/30 bg-rose-950/20' },
                      code: { label: '心心流', icon: Sparkles, color: 'text-purple-400 border-purple-900/30 bg-purple-950/20' },
                      reading: { label: '阅读', icon: BookOpenComponent, color: 'text-emerald-400 border-emerald-900/30 bg-emerald-950/20' },
                      chill: { label: '放松', icon: Coffee, color: 'text-sky-400 border-sky-900/30 bg-sky-950/20' },
                    };

                    const cfg = iconMap[item.category] || iconMap.chill;
                    const ItemIcon = cfg.icon;

                    return (
                      <div key={item.id} className="relative group">
                        
                        {/* Timeline category indicator */}
                        <div className={`absolute -left-[43px] sm:-left-[51px] top-1.5 w-8 h-8 rounded-full border border-slate-800 bg-slate-950 flex items-center justify-center p-1.5 transition-all text-purple-400 group-hover:scale-105 group-hover:border-purple-500`}>
                          <ItemIcon className="w-4 h-4" />
                        </div>

                        {/* Vlog item block */}
                        <div className="rounded-2xl border border-slate-800/80 bg-slate-950/30 p-5 sm:p-6 space-y-3 shadow-md hover:border-slate-800 transition-all duration-300">
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            <span className="text-xs font-mono font-bold text-pink-400 bg-pink-950/40 px-2 py-0.5 rounded-full">
                              {item.time}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${cfg.color}`}>
                                {cfg.label}
                              </span>
                              <span className="text-xs bg-slate-900 text-slate-300 px-2 py-0.5 rounded-full border border-slate-800/60 font-mono">
                                {item.mood}
                              </span>
                            </div>
                          </div>

                          <h4 className="text-base font-extrabold text-white group-hover:text-purple-300 transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-sm text-slate-300 font-light leading-relaxed">
                            {item.content}
                          </p>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. My Skills Progress Bar Grid Sub-tab (Image 3 representation) */}
            {activeSubTab === 'skills' && (
              <div id="subtab-skills-panel" className="space-y-10">
                <div className="rounded-2xl border border-slate-800/50 bg-slate-950/20 p-5 text-center max-w-2xl mx-auto">
                  <p className="text-sm text-slate-200 font-light">
                    我坚信，技术深度与广度应当有机交融。以下是我核心技能的等级自评和常用应用广度：
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {SKILLS.map((skill, idx) => (
                    <div 
                      key={idx} 
                      className="rounded-2xl border border-slate-800/60 bg-slate-950/30 p-5 shadow-lg relative group overflow-hidden"
                    >
                      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-pink-500/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                      
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="text-sm sm:text-base font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] tracking-wider text-slate-500 font-mono uppercase bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md">
                            {skill.category}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold font-mono text-pink-400">
                            {skill.level}%
                          </span>
                        </div>
                      </div>

                      {/* Custom aesthetic gradient progress bar matching Image 3 */}
                      <div className="w-full h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden relative p-[1px]">
                        <motion.div 
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.35)]"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: idx * 0.05 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Earth Online Quest Dashboard Sub-tab */}
            {activeSubTab === 'quests' && (
              <div id="subtab-earthquests-panel" className="space-y-8">
                <div className="rounded-2xl border border-slate-800/50 bg-slate-950/20 p-5 text-center max-w-2xl mx-auto">
                  <div className="flex items-center justify-center gap-1.5 text-pink-400 mb-1.5">
                    <Gamepad2 className="w-5 h-5 animate-pulse" />
                    <span className="text-xs font-mono uppercase tracking-widest font-bold">Gamified Progress Deck</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-100">地球Online (Earth Online) 活跃任务日志</h3>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    将生活与技术研习趣味化为「主线任务」与「支线任务」，以此驱动自我成长与挑战边界。
                  </p>
                </div>

                {/* Left hand side (主线任务) meets Right hand side (支线任务) Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  
                  {/* Left Column: 主线任务 */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-2 pt-1 border-b border-purple-500/20 pb-3">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-amber-400" />
                        <h4 className="font-extrabold text-base tracking-wide text-slate-100">主线任务 (Main Quests)</h4>
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">CORE PROGRESSION</span>
                    </div>

                    <div className="space-y-4">
                      {MAIN_QUESTS.map((quest) => (
                        <div 
                          key={quest.id}
                          className={`rounded-2xl border p-5 shadow-lg space-y-4 transition-all duration-300 relative group overflow-hidden ${
                            quest.status === 'completed' 
                              ? 'border-emerald-500/20 bg-emerald-950/5' 
                              : quest.status === 'in-progress'
                              ? 'border-purple-500/25 bg-slate-950/30 hover:border-purple-500/40'
                              : 'border-slate-900 bg-slate-950/60 opacity-60'
                          }`}
                        >
                          {/* Quest Header */}
                          <div className="flex gap-3 justify-between items-start">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className={`text-xs font-mono font-black border rounded px-1.5 py-0.5 tracking-wider ${
                                  quest.difficulty === 'S' 
                                    ? 'text-red-400 border-red-900/40 bg-red-950/10' 
                                    : 'text-amber-400 border-amber-900/40 bg-amber-950/10'
                                }`}>
                                  RANK {quest.difficulty}
                                </span>
                                <h5 className="font-extrabold text-sm sm:text-base text-white group-hover:text-purple-300 transition-colors">
                                  {quest.title}
                                </h5>
                              </div>
                              <p className="text-xs text-slate-300 font-light leading-relaxed pr-10">
                                {quest.description}
                              </p>
                            </div>

                            {/* Status tag */}
                            <div className="shrink-0 flex items-center justify-center">
                              {quest.status === 'completed' ? (
                                <div className="flex items-center gap-1 bg-emerald-950 border border-emerald-500/55 px-2 py-0.5 rounded-full text-emerald-300 font-mono text-[9px] uppercase font-bold tracking-wider">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>DONE</span>
                                </div>
                              ) : quest.status === 'in-progress' ? (
                                <div className="flex items-center gap-1 bg-purple-950 border border-purple-500/40 px-2 py-0.5 rounded-full text-purple-300 font-mono text-[9px] uppercase font-bold tracking-wider animate-pulse">
                                  <RefreshCw className="w-2.5 h-2.5 animate-spin duration-3000" />
                                  <span>FLOWING</span>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full text-slate-500 font-mono text-[9px] uppercase font-bold tracking-wider">
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>LOCKED</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Reward display */}
                          <div className="pt-3 border-t border-slate-900 text-xs">
                            <span className="text-pink-400 font-mono text-[10px] uppercase font-bold block tracking-widest mb-1">QUEST REWARD (完成通关奖励)：</span>
                            <span className="text-slate-400 font-light pr-2 font-sans leading-relaxed block">{quest.rewards}</span>
                          </div>

                          {/* Quest Progress bar */}
                          {quest.percentage !== undefined && (
                            <div className="space-y-1.5 pt-1">
                              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                                <span>COMPLETION RATE (当前执行度)</span>
                                <span className={quest.status === 'completed' ? 'text-emerald-400' : 'text-purple-400'}>{quest.percentage}%</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden relative">
                                <motion.div 
                                  className={`h-full rounded-full ${quest.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.3)]' : 'bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.35)]'}`}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${quest.percentage}%` }}
                                  transition={{ duration: 1.0 }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: 支线任务 */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-2 pt-1 border-b border-pink-500/20 pb-3">
                      <div className="flex items-center gap-2">
                        <Gamepad2 className="w-5 h-5 text-pink-400" />
                        <h4 className="font-extrabold text-base tracking-wide text-slate-100">支线任务 (Side Quests)</h4>
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">OPTIONAL DRILLS</span>
                    </div>

                    <div className="space-y-4">
                      {SIDE_QUESTS.map((quest) => (
                        <div 
                          key={quest.id}
                          className={`rounded-2xl border p-5 shadow-lg space-y-4 transition-all duration-300 relative group overflow-hidden ${
                            quest.status === 'completed' 
                              ? 'border-emerald-500/20 bg-emerald-950/5' 
                              : quest.status === 'in-progress'
                              ? 'border-pink-500/25 bg-slate-950/30 hover:border-pink-500/40'
                              : 'border-slate-900 bg-slate-950/60 opacity-60'
                          }`}
                        >
                          {/* Quest Header */}
                          <div className="flex gap-3 justify-between items-start">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-mono font-bold border rounded px-1.5 py-0.5 tracking-wider ${
                                  quest.difficulty === 'S' 
                                    ? 'text-red-400 border-red-900/40 bg-red-950/10' 
                                    : quest.difficulty === 'A'
                                    ? 'text-amber-400 border-amber-900/40 bg-amber-950/10'
                                    : 'text-sky-400 border-sky-900/40 bg-sky-950/10'
                                }`}>
                                  RANK {quest.difficulty}
                                </span>
                                <h5 className="font-extrabold text-sm sm:text-base text-white group-hover:text-pink-300 transition-colors">
                                  {quest.title}
                                </h5>
                              </div>
                              <p className="text-xs text-slate-300 font-light leading-relaxed pr-10">
                                {quest.description}
                              </p>
                            </div>

                            {/* Status tag */}
                            <div className="shrink-0 flex items-center justify-center">
                              {quest.status === 'completed' ? (
                                <div className="flex items-center gap-1 bg-emerald-950 border border-emerald-500/55 px-2 py-0.5 rounded-full text-emerald-300 font-mono text-[9px] uppercase font-bold tracking-wider">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>DONE</span>
                                </div>
                              ) : quest.status === 'in-progress' ? (
                                <div className="flex items-center gap-1 bg-pink-950 border border-pink-500/40 px-2 py-0.5 rounded-full text-pink-300 font-mono text-[9px] uppercase font-bold tracking-wider animate-pulse">
                                  <RefreshCw className="w-2.5 h-2.5 animate-spin duration-3000" />
                                  <span>DRILLING</span>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full text-slate-500 font-mono text-[9px] uppercase font-bold tracking-wider">
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>LOCKED</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Reward display */}
                          <div className="pt-3 border-t border-slate-900 text-xs">
                            <span className="text-purple-400 font-mono text-[10px] uppercase font-bold block tracking-widest mb-1">REWARD (支线通关奖励)：</span>
                            <span className="text-slate-400 font-light pr-2 font-sans leading-relaxed block">{quest.rewards}</span>
                          </div>

                          {/* Quest Progress bar */}
                          {quest.percentage !== undefined && (
                            <div className="space-y-1.5 pt-1">
                              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                                <span>COMPLETION RATE (当前执行度)</span>
                                <span className={quest.status === 'completed' ? 'text-emerald-400' : 'text-pink-400'}>{quest.percentage}%</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden relative">
                                <motion.div 
                                  className={`h-full rounded-full ${quest.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.3)]' : 'bg-pink-500 shadow-[0_0_6px_rgba(236,72,153,0.35)]'}`}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${quest.percentage}%` }}
                                  transition={{ duration: 1.0 }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}

// Quick nested import helper for lucide-react if Webpack fails on dynamic ones.
function BookOpenComponent(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
