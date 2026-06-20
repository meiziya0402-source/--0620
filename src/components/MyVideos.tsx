import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, MessageCircle, Share2, Eye, Play, Film, Calendar, Clock, 
  X, Check, Sparkles, Volume2, Plus, VolumeX, ExternalLink, RefreshCcw
} from 'lucide-react';
import { VIDEOS } from '../data';
import { VideoItem } from '../types';

export default function MyVideos() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [visibleCount, setVisibleCount] = useState(6);

  // User's actual Douyin profile
  const douyinProfileUrl = "https://www.douyin.com/user/MS4wLjABAAAAfKydFXK1AC26Hbeq7hSksVO-I-5WSqkhnnXEtZDIH0RCAWyiLDf6OLz4HteA-qkl";

  // Copy share link helper - pointing to real profile
  const handleCopyLink = (video: VideoItem, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(douyinProfileUrl).then(() => {
      setCopiedId(video.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div id="my-videos-section-wrapper" className="min-h-[calc(100vh-92px)] text-white py-8 max-w-7xl mx-auto px-6">
      
      {/* Badge + Header */}
      <div className="flex flex-col items-center justify-center text-center space-y-3 mb-12">
        <div className="px-3.5 py-1 rounded-full bg-pink-950/40 border border-pink-500/30 text-pink-200 text-xs font-semibold uppercase tracking-widest animate-pulse">
          REAL DOUYIN UPDATES · 抖音动态同步
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white relative">
          My Videos <span className="text-pink-500">我的视频</span>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
        </h2>
        <p className="text-sm text-slate-400 font-light max-w-xl pt-2 leading-relaxed">
          点击下方视频卡片或文字，不仅可阅览创作复盘沙盒指标，更可直接超链接到我的抖音主页观看相应精美长视频。
        </p>
      </div>

      {/* Grid of Video Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {VIDEOS.slice(0, visibleCount).map((video) => {
          return (
            <a 
              key={video.id}
              href={video.modalId ? `https://www.douyin.com/user/MS4wLjABAAAAfKydFXK1AC26Hbeq7hSksVO-I-5WSqkhnnXEtZDIH0RCAWyiLDf6OLz4HteA-qkl?modal_id=${video.modalId}` : douyinProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-slate-800/80 bg-slate-950/40 hover:border-pink-500/40 overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between text-left"
            >
              {/* Cover Media slot */}
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden flex items-center justify-center p-2 border-b border-slate-900">
                
                {/* Visual illustrated patterns representing each of the 14 videos */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
                  
                  {/* Neon Glow patterns matching topics */}
                  <div className="absolute inset-0 bg-[#06040a] opacity-50" />
                  
                  {/* Personalized custom graphic layout per video */}
                  {video.id === 'v1' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="w-24 h-14 rounded-lg bg-slate-900/80 border border-pink-500/30 p-2 flex flex-col justify-between shadow-lg">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        </div>
                        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full w-2/3 bg-pink-500" />
                        </div>
                        <div className="text-[7px] font-mono text-slate-500">MZY_UI_KIT_v4</div>
                      </div>
                      <span className="text-[10px] font-mono text-pink-400 mt-2 tracking-widest uppercase">Pixel Shadows</span>
                    </div>
                  )}

                  {video.id === 'v2' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15),transparent_70%)] flex flex-col items-center justify-center font-mono">
                      <div className="flex gap-1 text-[8px] text-emerald-400/80 leading-tight">
                        <span className="animate-pulse">0101</span>
                        <span>1010</span>
                        <span className="animate-pulse">0110</span>
                      </div>
                      <div className="text-xl font-bold text-emerald-400 font-mono tracking-widest animate-pulse my-1">
                        HACKER
                      </div>
                      <span className="text-[9px] text-emerald-500 tracking-wider">Canvas Coordinates</span>
                    </div>
                  )}

                  {video.id === 'v3' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="relative flex flex-col items-center">
                        {/* Sunset Mountains representation */}
                        <div className="w-20 h-8 overflow-hidden flex items-end justify-center gap-0.5 mb-1.5">
                          <span className="w-6 h-6 rounded-full bg-orange-500/30 border border-orange-500/40 relative -bottom-2" />
                          <span className="w-4 h-4 rounded-full bg-yellow-500/20 border border-yellow-500/30 relative -bottom-2 -left-3" />
                        </div>
                        <span className="text-[10px] font-mono text-orange-400 tracking-widest uppercase">Nomad Travel Vlog</span>
                      </div>
                    </div>
                  )}

                  {video.id === 'v4' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="grid grid-cols-4 gap-1 w-20 bg-slate-900 border border-slate-800 p-1 rounded-md shadow-inner mb-2">
                        <div className="h-5 rounded bg-purple-500/10 border border-purple-500/30 flex items-center justify-center font-mono text-[7px] text-purple-400">Ctrl</div>
                        <div className="h-5 rounded bg-purple-500/10 border border-purple-500/30 flex items-center justify-center font-mono text-[7px] text-purple-400">Esc</div>
                        <div className="h-5 rounded bg-pink-500/20 border border-pink-500/40 col-span-2 flex items-center justify-center font-mono text-[7px] text-pink-400">Fn</div>
                      </div>
                      <span className="text-[10px] font-mono text-purple-400 tracking-widest uppercase">Mechanical Suite</span>
                    </div>
                  )}

                  {video.id === 'v5' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.13),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="w-12 h-12 rounded-full border border-pink-500/30 bg-pink-500/5 flex items-center justify-center text-pink-400 animate-spin duration-7000 mb-1.5">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-pink-400 tracking-widest uppercase text-center">AI Intuitive Design</span>
                    </div>
                  )}

                  {video.id === 'v6' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="flex items-end gap-1 h-10 mb-2">
                        <span className="w-1 h-4 bg-teal-400 rounded animate-bounce delay-100" />
                        <span className="w-1 h-8 bg-teal-300 rounded animate-bounce delay-200" />
                        <span className="w-1 h-6 bg-emerald-400 rounded animate-bounce delay-300" />
                        <span className="w-1 h-9 bg-purple-400 rounded animate-bounce delay-400" />
                      </div>
                      <span className="text-[10px] font-mono text-teal-400 tracking-widest uppercase">Aurora Shader</span>
                    </div>
                  )}

                  {video.id === 'v7' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="relative w-16 h-12 flex items-center justify-center mb-1.5">
                        <div className="absolute left-1 w-4 h-4 rounded-full bg-blue-500/50 border border-blue-400 animate-bounce" />
                        <div className="absolute right-1 w-6 h-6 rounded-full bg-purple-500/40 border border-purple-400 animate-pulse" />
                        <div className="absolute w-[45px] h-[1px] bg-dashed border-t border-slate-700" />
                      </div>
                      <span className="text-[10px] font-mono text-blue-400 tracking-widest uppercase">Kinetic Elasticity</span>
                    </div>
                  )}

                  {video.id === 'v8' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="relative w-12 h-12 rounded-full border border-purple-500/20 flex items-center justify-center mb-1.5">
                        <span className="absolute w-8 h-8 rounded-full border border-purple-500/40 border-dashed animate-spin" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white shadow-xl shadow-white animate-ping" />
                      </div>
                      <span className="text-[10px] font-mono text-purple-400 tracking-widest uppercase">Spectral Nebula</span>
                    </div>
                  )}

                  {video.id === 'v9' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="w-14 h-9 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-around px-1.5 shadow-lg mb-1.5">
                        <div className="w-2 h-4 rounded-sm bg-gradient-to-b from-pink-500 to-purple-500" />
                        <div className="w-2 h-4 rounded-sm bg-slate-800" />
                        <div className="w-2 h-4 rounded-sm bg-slate-800" />
                      </div>
                      <span className="text-[10px] font-mono text-pink-400 tracking-widest uppercase">Rapid Core Armory</span>
                    </div>
                  )}

                  {video.id === 'v10' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.13),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="relative w-14 h-14 rounded-full bg-slate-950/80 border border-slate-800 flex items-center justify-center mb-1.5">
                        <div className="absolute w-8 h-8 rounded-full border border-blue-500/30 animate-pulse" />
                        <span className="text-[8px] font-mono text-slate-500 font-bold uppercase tracking-widest">GLSL</span>
                      </div>
                      <span className="text-[10px] font-mono text-blue-400 tracking-widest uppercase">GPU Astronomy</span>
                    </div>
                  )}

                  {video.id === 'v11' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="text-xl font-extrabold font-mono text-emerald-400/90 tracking-wide animate-pulse mb-1">
                        60.0 FPS
                      </div>
                      <span className="text-[10px] font-mono text-emerald-500 tracking-widest uppercase">Interpolation Ref</span>
                    </div>
                  )}

                  {video.id === 'v12' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="grid grid-cols-3 gap-1.5 w-16 mb-2">
                        <span className="h-4 rounded bg-purple-500/30 border border-purple-500/40" />
                        <span className="h-4 rounded bg-slate-800 col-span-2" />
                        <span className="h-4 rounded bg-slate-800 col-span-2" />
                        <span className="h-4 rounded bg-pink-500/30 border border-pink-500/40" />
                      </div>
                      <span className="text-[10px] font-mono text-purple-400 tracking-widest uppercase">Adaptive Layout</span>
                    </div>
                  )}

                  {video.id === 'v13' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      <div className="flex items-center justify-center gap-1.5 mb-2">
                        <div className="w-3.5 h-3.5 rounded-full bg-pink-500/30 border border-pink-400 flex items-center justify-center text-[7px] font-bold">1</div>
                        <div className="w-3.5 h-3.5 rounded-full bg-purple-500/30 border border-purple-400 flex items-center justify-center text-[7px] font-bold">2</div>
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500/30 border border-blue-400 flex items-center justify-center text-[7px] font-bold">3</div>
                      </div>
                      <span className="text-[10px] font-mono text-pink-400 tracking-widest uppercase">WS Synced Board</span>
                    </div>
                  )}

                  {video.id === 'v14' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15),transparent_70%)] flex flex-col items-center justify-center">
                      {/* Pulse rate and Coffee Cup */}
                      <svg className="w-8 h-8 text-orange-400 mb-1.5 animate-pulse" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.3 16.2H19c1.6 0 3-1.3 3-3V11c0-1.6-1.4-3-3-3H4c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h2c.8 0 1.5-.7 1.5-1.5s.7-1.5 1.5-1.5h1.6" />
                      </svg>
                      <span className="text-[10px] font-mono text-orange-400 tracking-widest uppercase">Hacker Flow State</span>
                    </div>
                  )}

                  {/* Absolute fallback or additional covers */}
                  {!video.id.startsWith('v') && (
                    <div className="relative flex flex-col items-center">
                      <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80 mb-2 font-mono text-[9px] text-fuchsia-400">
                        <span>const particle = soundFreq * index;</span>
                      </div>
                      <span className="text-xs font-mono text-blue-400 tracking-widest uppercase">MD_MEDIA_SLOT</span>
                    </div>
                  )}

                </div>

                {/* Duration box */}
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur border border-slate-800 text-[10px] font-mono font-medium tracking-wide">
                  {video.duration}
                </div>

                {/* Floating Play Overlay Hover state */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                  <div className="w-14 h-14 rounded-full bg-pink-500/90 text-white flex items-center justify-center shadow-lg shadow-pink-500/30 group-hover:scale-105 active:scale-95 transition-all">
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </div>
                </div>

                {/* Eye View badge top-left */}
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded bg-slate-950/60 border border-slate-800/80 text-[10px] text-slate-300 font-mono">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  <span>{video.views} 播放</span>
                </div>
              </div>

              {/* Textual info block - wrapped to go straight to Douyin on click of text */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      <span>{video.publishDate}</span>
                    </div>
                    {/* Real link indicator */}
                    <a 
                      href={douyinProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-400 hover:underline flex items-center gap-0.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>抖音原片</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <h3 className="font-extrabold text-base text-white group-hover:text-pink-400 transition-colors line-clamp-1">
                    {video.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-light line-clamp-2 leading-relaxed">
                    {video.description}
                  </p>
                </div>

                {/* Tags and metrics bar */}
                <div className="space-y-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {video.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] text-slate-450 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Divider line */}
                  <div className="border-t border-slate-900 pt-3 flex items-center justify-between text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 hover:text-pink-400 transition-colors">
                        <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
                        <span>{video.likes}</span>
                      </div>
                      <div className="flex items-center gap-1 hover:text-purple-400 transition-colors">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{video.comments}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setSelectedVideo(video);
                        }}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-pink-500/10 border border-pink-500/30 hover:bg-pink-500/25 text-[10px] text-pink-300 hover:text-white transition-all cursor-pointer font-medium"
                      >
                        <Sparkles className="w-3 h-3 text-pink-400" />
                        <span>技术分析</span>
                      </button>

                      <button 
                        onClick={(e) => handleCopyLink(video, e)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-pink-500/30 text-[10px] hover:text-white transition-all cursor-pointer"
                      >
                        {copiedId === video.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">已复制</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3 h-3" />
                            <span>分享</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </a>
          );
        })}
      </div>

      {/* Button for Incremental Show More (展开更多视频) */}
      {visibleCount < VIDEOS.length && (
        <div className="flex justify-center mt-12 mb-6">
          <button 
            onClick={() => setVisibleCount(prev => prev + 6)}
            className="group inline-flex items-center gap-2 px-8 py-3 border border-slate-800 hover:border-pink-500/30 rounded-full bg-slate-950/50 hover:bg-slate-900 text-slate-300 hover:text-white font-bold text-xs shadow-md shadow-pink-500/5 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer"
          >
            <span>展开更多视频 (剩余 {VIDEOS.length - visibleCount} 个)</span>
            <Plus className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
          </button>
        </div>
      )}

      {/* Profile Exit Option Banner */}
      <div className="mt-16 p-6 rounded-2xl border border-slate-800/80 bg-gradient-to-r from-purple-950/15 via-slate-950 to-pink-950/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h4 className="font-extrabold text-sm text-white">觉得内容好玩？点击关注我的抖音官方主页</h4>
          <p className="text-xs text-slate-400 font-light max-w-xl">
            关于 Web GL 自研流体算法、高溢出音频合成、精细前端动效、日常心流日记等全部 14 条高质量短视频原片均已就绪。
          </p>
        </div>
        <a 
          href={douyinProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-bold text-xs shadow-lg shadow-pink-500/10 hover:shadow-pink-500/20 hover:scale-[1.02] active:scale-95 transition-all shrink-0 inline-flex items-center gap-1.5"
        >
          <span>跳转抖音主页（14条完整视频）</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Simulated Douyin Full-Screen Detail Modal overlay */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            id="douyin-mock-player-overlay"
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div 
              className="relative w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 md:max-h-[85vh]"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -15 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close Button top-right */}
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white flex items-center justify-center z-55 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Mobile phone viewport player simulator (Douyin feel) */}
              <div className="md:col-span-7 bg-black min-h-[300px] md:min-h-[500px] flex items-center justify-center relative p-6 border-b md:border-b-0 md:border-r border-slate-900 select-none">
                
                {/* Simulated mobile display outline */}
                <div className="absolute w-[85%] h-[92%] rounded-[36px] bg-[#0c0c0e] border-[8px] border-slate-900 shadow-2xl flex flex-col justify-between overflow-hidden">
                  
                  {/* Status bar mock */}
                  <div className="flex justify-between items-center px-6 py-3 font-mono text-[9px] text-slate-500">
                    <span>08:08 (中国/UTC)</span>
                    <div className="flex items-center gap-1">
                      <span>5G LIVE</span>
                      <div className="w-5 h-2.5 rounded-sm border border-slate-600 p-[1px]">
                        <div className="h-full w-[80%] bg-emerald-500 rounded-2xs" />
                      </div>
                    </div>
                  </div>

                  {/* Screen Content - Interactive visual logo representing playing */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500 animate-pulse">
                      <Film className="w-8 h-8" />
                    </div>

                    <div className="space-y-1.5 px-3">
                      <h4 className="text-white text-xs font-bold font-mono leading-relaxed">{selectedVideo.title}</h4>
                      <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Creative Video Session</p>
                    </div>

                    {/* Interactive soundbar component */}
                    <div className="flex items-center gap-1.5 h-8 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full cursor-pointer hover:border-pink-500/30 transition-all" onClick={() => setIsMuted(!isMuted)}>
                      {isMuted ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-slate-450" />
                          <span className="text-[9px] text-slate-350 font-mono">Unmute sound demo</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-pink-400 animate-bounce" />
                          <span className="text-[9px] text-pink-400 font-mono">Simulating audio track...</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Video details at bottom of player */}
                  <div className="p-4 bg-gradient-to-t from-black to-black/0 space-y-2 text-left">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-[10px] font-bold text-white shadow-md shadow-purple-500/10 font-mono">M</div>
                      <span className="text-[11px] font-bold text-white font-mono">@MeiZiYa_梅子呀</span>
                      <a 
                        href={douyinProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[9px] bg-pink-500 hover:bg-pink-400 text-white rounded px-1.5 py-0.25 font-mono font-bold"
                        onClick={(e) => e.stopPropagation()}
                      >
                        + 关注
                      </a>
                    </div>
                    <p className="text-[10px] text-slate-300 font-light line-clamp-2 leading-relaxed">
                      {selectedVideo.description} 喜欢我的视觉创意可以点击右侧，在我的主页直接观摩。
                    </p>
                  </div>

                  {/* Player controls */}
                  <div id="douyin-mock-progress-stripe" className="w-full h-1 bg-slate-800 relative">
                    <div className="absolute inset-y-0 left-0 w-[45%] bg-pink-500 shadow-[0_0_8px_#ec4899]" />
                  </div>

                </div>
              </div>

              {/* Right Column: Video summary logs, metrics details and mocked remarks */}
              <div className="md:col-span-5 p-6 flex flex-col justify-between overflow-y-auto max-h-[85vh]">
                <div className="space-y-6">
                  <div className="space-y-2.5 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-xs uppercase tracking-wider font-bold text-pink-400 bg-pink-950/40 px-2 py-0.5 rounded font-mono">
                        Douyin Detail Deck
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono">{selectedVideo.publishDate}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {selectedVideo.title}
                    </h3>
                  </div>

                  {/* Big stats list */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="bg-slate-900 border border-slate-850 p-3 rounded-2xl text-center space-y-1">
                      <div className="flex justify-center text-pink-500 font-sans font-bold text-base items-center gap-1.5">
                        <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                        <span>{selectedVideo.likes}</span>
                      </div>
                      <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest block">Likes</span>
                    </div>

                    <div className="bg-slate-900 border border-slate-850 p-3 rounded-2xl text-center space-y-1">
                      <div className="flex justify-center text-purple-400 font-sans font-bold text-base items-center gap-1.5">
                        <MessageCircle className="w-4 h-4 text-purple-400" />
                        <span>{selectedVideo.comments}</span>
                      </div>
                      <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest block">Comments</span>
                    </div>

                    <div className="bg-slate-900 border border-slate-850 p-3 rounded-2xl text-center space-y-1">
                      <div className="flex justify-center text-slate-200 font-sans font-bold text-base items-center gap-1.5">
                        <Eye className="w-4.5 h-4.5 text-slate-300" />
                        <span>{selectedVideo.views}</span>
                      </div>
                      <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest block">Views</span>
                    </div>

                    <div className="bg-slate-900 border border-slate-850 p-3 rounded-2xl text-center space-y-1">
                      <div className="flex justify-center text-pink-400 font-sans font-bold text-base items-center gap-1.5">
                        <Share2 className="w-4.5 h-4.5 text-pink-400" />
                        <span>{selectedVideo.shares}</span>
                      </div>
                      <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest block">Shares</span>
                    </div>
                  </div>

                  {/* Remarks */}
                  <div className="space-y-4 text-left">
                    <h4 className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-widest">Subscriber Mentions (3)</h4>
                    
                    <div className="space-y-3 font-sans text-xs">
                      <div className="flex gap-2.5 items-start">
                        <div className="w-6.5 h-6.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold font-mono">G</div>
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-300">Geek_Vibe_Lab <span className="font-normal text-slate-500 text-[9px] ml-1.5">3 hours ago</span></p>
                          <p className="text-slate-200 font-light leading-relaxed">终于等到你的全视频同步了！这个画册非常赛博，你的每一个动效原理讲解都极硬核，在抖音已经给你点赞加投币了，感谢！</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <div className="w-6.5 h-6.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold font-mono">D</div>
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-300">Designer_Aesthetic <span className="font-normal text-slate-500 text-[9px] ml-1.5">2 days ago</span></p>
                          <p className="text-slate-200 font-light leading-relaxed">梅子的设计排版真是杂志级的舒服。大爱那一像素的漫反射阴影和霓虹轮廓，求出更多 GLSL 基础保姆教学！</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <div className="w-6.5 h-6.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold font-mono">N</div>
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-300">NomadCoder <span className="font-normal text-slate-500 text-[9px] ml-1.5">4 days ago</span></p>
                          <p className="text-slate-200 font-light leading-relaxed">跟着你的 VLOG 节奏写代码确实极容易进入 Flow State！好想加入你的创意全栈知识军团～</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Outer controls wrapping authentic links */}
                <div className="pt-6 mt-6 border-t border-slate-900 flex justify-end gap-3 shrink-0">
                  <button 
                    onClick={() => setSelectedVideo(null)}
                    className="px-4 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all font-medium cursor-pointer"
                  >
                    关闭
                  </button>
                  <a 
                    href={douyinProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold flex items-center gap-1.5 shadow-md shadow-pink-500/10 hover:shadow-pink-500/20 hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    <span>去抖音观看原片</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
