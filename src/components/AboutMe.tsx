import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Coffee, Award, Globe, Gamepad2, Briefcase, Mail, MapPin, 
  CheckCircle2, Flame, RefreshCw, Lock, Sparkles, Trophy, Download, Heart,
  Rocket, BarChart2, GraduationCap, Code, TrendingDown, Tv, Store, ChevronUp
} from 'lucide-react';
import { MAIN_QUESTS, SIDE_QUESTS, TODAY_LIFE, SKILLS } from '../data';

export default function AboutMe() {
  const [activeSubTab, setActiveSubTab] = useState<'resume' | 'skills' | 'quests'>('resume');

  const subTabs = [
    { id: 'resume', label: '个人简历', icon: User },
    { id: 'skills', label: '我的技能', icon: Award },
    { id: 'quests', label: '地球Online进度', icon: Globe },
  ] as const;

  // Work experience timeline (described under "个人简历" / Image 5)
  const workExperience = [
    {
      role: '🤖 AI 产品探索者',
      company: '个人创意项目与数字资产探索',
      period: '2025.7 - 至今',
      desc: '借助 AI 的力量，将想法转化为真实产品，构建属于自己的项目宇宙与数字资产，并持续输出记录学习与成长过程。',
    },
    {
      role: '📡 To C 硬件产品经理',
      company: '出行终端方向',
      period: '2024.3 - 至今',
      desc: '专注 IoT 与智能硬件产品方向，探索硬件、软件与用户场景的结合方式。',
    },
    {
      role: '🚀 To B 硬件产品经理',
      company: '手持终端方向',
      period: '2020.7 - 2024.2',
      desc: '进入科技行业，从产品培训生成长为独立项目的产品经理。积累了产品规划、项目管理与跨团队协作经验。',
    },
    {
      role: '🎓 湖北大学',
      company: '电子与通信工程专业',
      period: '2017.9 - 2020.6',
      desc: '电子与通信工程专业，关注互联网、智能硬件与科技产品的发展趋势，并对产品设计与用户体验产生兴趣。',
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
                        
                        {/* Avatar Image representing stylized creative PM */}
                        <img 
                          src="/src/assets/images/头像.jpeg" 
                          alt="穆有用" 
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 z-0"
                        />
                        
                        {/* Cosmic Dark Gradient Overlay for optimal text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-90 z-10" />
                        
                        {/* User Identity Banner (Glassmorphism overlay card) */}
                        <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md border border-slate-800/80 rounded-2xl p-4 flex flex-col items-center text-center z-20 shadow-xl shadow-black/50">
                          <h3 className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-pink-200">
                            穆有用 (Mu Youyong)
                          </h3>
                        </div>
                        
                        {/* Status Capsule */}
                        <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 bg-slate-950/80 backdrop-blur-sm border border-emerald-500/30 rounded-full z-20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-[10px] text-emerald-300 font-sans font-semibold tracking-wide">探索新机会</span>
                        </div>
                      </div>
                    </div>

                    {/* Fast Key Fields (Image 2 bottom details) */}
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/20 p-6 space-y-4 font-sans text-sm">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-slate-500 text-xs">名字</p>
                          <p className="text-white font-bold font-mono">穆有用</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs">电子邮箱</p>
                          <p className="text-white font-bold font-mono text-[11px] truncate">meiziya0402@gmail.com</p>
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
                          <span>下载个人简历 (PDF)</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Intro Description + Work Timeline (Image 2 right + Image 5 timeline) */}
                  <div className="lg:col-span-7 space-y-8">
                    
                    {/* Bio Section Card */}
                    <div className="rounded-3xl border border-slate-800/60 bg-slate-950/30 p-6 sm:p-8 space-y-4">
                      <p className="text-slate-100 text-base leading-relaxed font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
                        <span>欢迎来到我的<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 font-extrabold">地球 Online</span>。</span>
                      </p>
                      <p className="text-slate-350 text-[14px] leading-relaxed font-light">
                        我不是什么技术大神，也不是连续创业者，就是一个喜欢把想法变成现实的人。
                      </p>
                      <p className="text-slate-350 text-[14px] leading-relaxed font-light font-sans">
                        白天做产品，晚上折腾 <strong className="text-pink-400 font-semibold">AI</strong>。想到什么就去试，觉得有意思就做出来，踩坑了也顺手记下来。
                      </p>
                      <p className="text-slate-350 text-[14px] leading-relaxed font-light font-sans">
                        这里放着我的作品、视频、工具，还有一路走来的各种尝试。如果你也正在学习 <strong className="text-purple-300 font-semibold">AI</strong>，或者也想做点自己的东西，希望这里能给你一点灵感。
                      </p>
                    </div>

                    {/* Timeline Container (Image 5 representation) */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-2.5 px-1">
                        <Briefcase className="w-5 h-5 text-purple-400" />
                        <h3 className="text-lg font-bold text-slate-100 uppercase tracking-widest font-sans">个人经历</h3>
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



            {/* 3. My Skills Progress Bar Grid Sub-tab (Image 3 representation) */}
            {activeSubTab === 'skills' && (
              <div id="subtab-skills-panel" className="space-y-10">
                <div className="rounded-2xl border border-slate-800/50 bg-slate-950/20 p-5 text-center max-w-2xl mx-auto">
                  <p className="text-sm text-slate-200 font-light">
                    以下数值仅供参考，实际战斗力会受到咖啡、睡眠和 AI 在线状态影响。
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
                            {skill.displayLevel || `${skill.level}%`}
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
              <div id="subtab-earthquests-panel" className="space-y-12">
                
                {/* Highly Stylized Comic-Style Header (from the screenshot) */}
                <div className="text-center space-y-4">
                  <div className="inline-flex flex-wrap items-center justify-center gap-2">
                    <h2 className="text-[20px] font-extrabold text-white tracking-tight font-sans">
                      主线用来扎根，支线用来生长。
                    </h2>
                    <div className="inline-block bg-pink-500 text-slate-950 px-4 py-1.5 font-bold text-lg sm:text-lg border-2 border-black -skew-x-6 rotate-1 shadow-[3px_3px_0px_#000] rounded">
                      开放游戏进度
                    </div>
                  </div>
                </div>

                {/* Main grid paper container with dotted retro blueprint feel */}
                <div 
                  className="rounded-3xl border-2 border-slate-850 bg-slate-950/20 p-6 sm:p-10 relative overflow-hidden"
                  style={{
                    backgroundImage: 'radial-gradient(ellipse at top, rgba(244,244,245,0.03), transparent), radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 20px 20px'
                  }}
                >
                  
                  {/* Column headers (Desktop) */}
                  <div className="hidden lg:grid grid-cols-[1fr_80px_1fr] gap-0 items-center justify-center mb-8 pb-4 border-b border-slate-900">
                    <div className="flex justify-end pr-10">
                      <div className="border-2 border-black px-4 py-1 font-bold uppercase tracking-widest text-white bg-slate-900 shadow-[3px_3px_0px_#3b82f6] -skew-x-6 text-[20px] rounded">
                        主线任务
                      </div>
                    </div>
                    <div className="flex justify-center items-center">
                      <div className="w-8 h-8 rounded border-2 border-slate-700 bg-slate-950 text-slate-400 flex items-center justify-center font-bold shadow-[2px_2px_0px_rgba(255,255,255,0.05)]">
                        <ChevronUp className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="flex justify-start pl-10">
                      <div className="border-2 border-black px-4 py-1 font-bold uppercase tracking-widest text-white bg-slate-900 shadow-[3px_3px_0px_#ec4899] -skew-x-6 text-[20px] rounded">
                        支线任务
                      </div>
                    </div>
                  </div>

                  {/* Interleaved Timeline Items */}
                  <div className="space-y-4 lg:space-y-0 relative">
                    {(() => {
                      const combinedQuests = [
                        ...MAIN_QUESTS.map(q => ({ ...q, type: 'main' as const })),
                        ...SIDE_QUESTS.map(q => ({ ...q, type: 'side' as const }))
                      ].sort((a, b) => {
                        const aDate = a.date || '';
                        const bDate = b.date || '';
                        return bDate.localeCompare(aDate);
                      });

                      const getQuestIcon = (iconName?: string) => {
                        switch (iconName) {
                          case 'rocket': return Rocket;
                          case 'barchart': return BarChart2;
                          case 'graduation': return GraduationCap;
                          case 'code': return Code;
                          case 'chart-down': return TrendingDown;
                          case 'tv': return Tv;
                          case 'shop': return Store;
                          case 'briefcase': return Briefcase;
                          case 'sparkles': return Sparkles;
                          case 'flame': return Flame;
                          default: return Globe;
                        }
                      };

                      const getQuestTheme = (questId: string, isMain: boolean) => {
                        if (isMain) {
                          if (questId === 'm1') {
                            return {
                              border: 'border-blue-500/50 hover:border-blue-400',
                              bg: 'bg-slate-950/80',
                              shadow: 'shadow-[4px_4px_0px_rgba(59,130,246,0.8)]',
                              iconBg: 'bg-blue-600',
                              dotColor: 'bg-blue-400',
                              iconColor: 'text-white'
                            };
                          } else if (questId === 'm2') {
                            return {
                              border: 'border-pink-500/50 hover:border-pink-400',
                              bg: 'bg-slate-950/80',
                              shadow: 'shadow-[4px_4px_0px_rgba(236,72,153,0.8)]',
                              iconBg: 'bg-pink-500',
                              dotColor: 'bg-pink-400',
                              iconColor: 'text-white'
                            };
                          } else {
                            return {
                              border: 'border-emerald-500/50 hover:border-emerald-400',
                              bg: 'bg-slate-950/80',
                              shadow: 'shadow-[4px_4px_0px_rgba(16,185,129,0.8)]',
                              iconBg: 'bg-emerald-550',
                              dotColor: 'bg-emerald-400',
                              iconColor: 'text-white'
                            };
                          }
                        } else {
                          // Side quests s1 through s7
                          if (questId === 's1' || questId === 's5') {
                            return {
                              border: 'border-pink-500/50 hover:border-pink-400',
                              bg: 'bg-slate-950/80',
                              shadow: 'shadow-[4px_4px_0px_rgba(236,72,153,0.8)]',
                              iconBg: 'bg-pink-550',
                              dotColor: 'bg-pink-400',
                              iconColor: 'text-white'
                            };
                          } else if (questId === 's2' || questId === 's6') {
                            return {
                              border: 'border-purple-500/50 hover:border-purple-400',
                              bg: 'bg-slate-950/80',
                              shadow: 'shadow-[4px_4px_0px_rgba(168,85,247,0.8)]',
                              iconBg: 'bg-purple-600',
                              dotColor: 'bg-purple-400',
                              iconColor: 'text-white'
                            };
                          } else if (questId === 's3' || questId === 's7') {
                            return {
                              border: 'border-yellow-550/50 hover:border-yellow-450',
                              bg: 'bg-slate-950/80',
                              shadow: 'shadow-[4px_4px_0px_rgba(234,179,8,0.8)]',
                              iconBg: 'bg-yellow-500',
                              dotColor: 'bg-yellow-400',
                              iconColor: 'text-slate-950'
                            };
                          } else {
                            return {
                              border: 'border-blue-500/50 hover:border-blue-400',
                              bg: 'bg-slate-950/80',
                              shadow: 'shadow-[4px_4px_0px_rgba(59,130,246,0.8)]',
                              iconBg: 'bg-blue-600',
                              dotColor: 'bg-blue-400',
                              iconColor: 'text-white'
                            };
                          }
                        }
                      };

                      return combinedQuests.map((quest) => {
                        const Icon = getQuestIcon(quest.icon);
                        const theme = getQuestTheme(quest.id, quest.type === 'main');
                        const isMain = quest.type === 'main';

                        return (
                          <div key={quest.id} className="relative group">
                            
                            {/* Desktop Timeline Row (Symmetrical) */}
                            <div className="hidden lg:grid grid-cols-[1fr_80px_1fr] gap-0 items-center relative py-5">
                              
                              {/* Left column (Main quests align center) */}
                              <div className="flex justify-end pr-8 relative">
                                {isMain ? (
                                  <motion.div 
                                    initial={{ opacity: 0, x: -15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={`p-5 rounded-xl border-2 ${theme.border} ${theme.bg} ${theme.shadow} transition-all duration-300 w-full max-w-[420px] relative hover:scale-[1.02] cursor-default`}
                                  >
                                    {/* Symmetrical horizontal dash timeline connector */}
                                    <div className="absolute right-0 top-1/2 -mr-8 w-8 border-t-2 border-dashed border-slate-800 -translate-y-1/2 group-hover:border-slate-650 transition-colors" />

                                    <div className="flex gap-4 items-center">
                                      {/* Left side: Icon inside rounded block with subtle black outline */}
                                      <div className={`w-11 h-11 rounded-lg ${theme.iconBg} border border-slate-950/30 flex items-center justify-center shrink-0 shadow-md`}>
                                        <Icon className={`w-5.5 h-5.5 ${theme.iconColor}`} />
                                      </div>
                                      
                                      {/* Right side: Badge, date and text details */}
                                      <div className="flex-1 space-y-1 text-left">
                                        <div className="flex items-center gap-1.5">
                                          <span className="bg-blue-600 border border-black text-[9px] font-black tracking-wide text-white px-1.5 py-0.5 rounded shadow-[1px_1px_0px_hsla(0,0%,0%,0.9)]">主线</span>
                                          <span className="font-mono text-xs font-black text-slate-400">{quest.date}</span>
                                        </div>
                                        <h4 className="text-white font-extrabold text-[15px] sm:text-base leading-snug tracking-wide">{quest.title}</h4>
                                        {quest.description && (
                                          <p className="text-xs text-slate-400 font-light mt-1.5 leading-relaxed">{quest.description}</p>
                                        )}
                                      </div>
                                    </div>
                                  </motion.div>
                                ) : (
                                  <div className="w-full max-w-[420px]" />
                                )}
                              </div>

                              {/* Center timeline connector & circle dot */}
                              <div className="flex justify-center items-center h-full relative">
                                <div className="absolute top-0 bottom-0 w-0.5 border-l-2 border-dashed border-slate-850" />
                                <div className="w-6 h-6 rounded-full bg-slate-950 border-4 border-slate-850 flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-125 group-hover:border-slate-600 shadow-md">
                                  <div className={`w-1.5 h-1.5 rounded-full ${theme.dotColor} animate-pulse`} />
                                </div>
                              </div>

                              {/* Right column (Side quests align center) */}
                              <div className="flex justify-start pl-8 relative">
                                {!isMain ? (
                                  <motion.div 
                                    initial={{ opacity: 0, x: 15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={`p-5 rounded-xl border-2 ${theme.border} ${theme.bg} ${theme.shadow} transition-all duration-300 w-full max-w-[420px] relative hover:scale-[1.02] cursor-default`}
                                  >
                                    {/* Symmetrical horizontal dash timeline connector */}
                                    <div className="absolute left-0 top-1/2 -ml-8 w-8 border-t-2 border-dashed border-slate-880 -translate-y-1/2 group-hover:border-slate-650 transition-colors" />

                                    <div className="flex gap-4 items-center justify-between">
                                      {/* Left part: badges and title */}
                                      <div className="flex-1 space-y-1 text-left">
                                        <div className="flex items-center gap-1.5">
                                          <span className="font-mono text-xs font-black text-slate-400">{quest.date}</span>
                                          <span className="bg-pink-600 border border-black text-[9px] font-black tracking-wide text-white px-1.5 py-0.5 rounded shadow-[1px_1px_0px_hsla(0,0%,0%,0.9)]">支线</span>
                                        </div>
                                        <h4 className="text-white font-extrabold text-[15px] sm:text-base leading-snug tracking-wide">{quest.title}</h4>
                                        {quest.description && (
                                          <p className="text-xs text-slate-400 font-light mt-1.5 leading-relaxed">{quest.description}</p>
                                        )}
                                      </div>

                                      {/* Right part: Icon inside rounded block */}
                                      <div className={`w-11 h-11 rounded-lg ${theme.iconBg} border border-slate-950/30 flex items-center justify-center shrink-0 shadow-md`}>
                                        <Icon className={`w-5.5 h-5.5 ${theme.iconColor}`} />
                                      </div>
                                    </div>
                                  </motion.div>
                                ) : (
                                  <div className="w-full max-w-[420px]" />
                                )}
                              </div>

                            </div>

                            {/* Responsive Mobile Timeline Row (Stacked) */}
                            <div className="lg:hidden flex relative pl-8 pb-6">
                              <div className="absolute left-3.5 top-0 bottom-0 w-0.5 border-l-2 border-dashed border-slate-850" />
                              <div className="absolute left-[8px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-850 flex items-center justify-center z-10">
                                <span className={`w-1.5 h-1.5 rounded-full ${theme.dotColor}`} />
                              </div>

                              <motion.div 
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={`p-4 rounded-xl border-2 ${theme.border} ${theme.bg} ${theme.shadow} transition-all duration-300 w-full relative`}
                              >
                                <div className="flex gap-3 items-start">
                                  <div className={`w-10 h-10 rounded-lg ${theme.iconBg} flex items-center justify-center shrink-0 shadow-md`}>
                                    <Icon className={`w-5 h-5 ${theme.iconColor}`} />
                                  </div>
                                  <div className="flex-1 space-y-1 text-left">
                                    <div className="flex items-center gap-1.5">
                                      <span className={`border border-black text-[9px] font-black tracking-wide text-white px-1.5 py-0.5 rounded shadow-[1px_1px_0px_#000] ${isMain ? 'bg-blue-600' : 'bg-pink-600'}`}>
                                        {isMain ? '主线' : '支线'}
                                      </span>
                                      <span className="font-mono text-xs font-black text-slate-400">{quest.date}</span>
                                    </div>
                                    <h4 className="text-white font-extrabold text-[14px] leading-snug tracking-wide">{quest.title}</h4>
                                    {quest.description && (
                                      <p className="text-xs text-slate-400 font-light mt-1 leading-relaxed">{quest.description}</p>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            </div>

                          </div>
                        );
                      });
                    })()}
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
