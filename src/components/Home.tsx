import React from 'react';
import { motion } from 'motion/react';
import { Github, Send, Compass, Sparkles, Play, Code, ArrowRight, Music, X } from 'lucide-react';
import InteractiveGrid from './InteractiveGrid';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div id="home-view-container" className="relative min-h-[calc(100vh-92px)] flex items-center justify-between text-white overflow-hidden py-10">
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[450px] h-[450px] bg-pink-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Grid Layout splitting content & visual canvas */}
      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        {/* Left Side Content */}
        <motion.div 
          id="home-left-hero-panel"
          className="lg:col-span-6 flex flex-col items-start space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >


          {/* Heading with Purple-pink gradient */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
              Hi，我是
            </h1>
            <p className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              穆有用
            </p>
          </div>

          {/* Tags */}
          <div id="home-role-tags" className="flex flex-wrap gap-2.5 max-w-lg pt-1">
            <span className="px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide bg-purple-500/10 text-purple-300 border border-purple-500/20 backdrop-blur-sm shadow-sm transition-all hover:bg-purple-500/20">
              IoT Product Manager
            </span>
            <span className="px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide bg-pink-500/10 text-pink-300 border border-pink-500/20 backdrop-blur-sm shadow-sm transition-all hover:bg-pink-500/20">
              AI Product Explorer
            </span>
            <span className="px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20 backdrop-blur-sm shadow-sm transition-all hover:bg-fuchsia-500/20">
              Public Builder
            </span>
          </div>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-200 max-w-lg leading-relaxed font-semibold bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-clip-text text-transparent">
            Using AI to work smarter, build faster, and live freer.
          </p>

          {/* CTA Buttons - fully actions leading to tab swaps */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              id="hero-btn-view-projects"
              onClick={() => onNavigate('about')}
              className="group flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm hover:from-purple-600 hover:to-pink-600 transition-all shadow-md shadow-pink-500/10 hover:shadow-pink-500/25 active:scale-95 duration-200"
            >
              <span>关于我</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Core Social links and email triggers */}
          <div className="flex items-center gap-4 pt-6">
            <a 
              href="https://github.com/meiziya" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800/80 hover:border-purple-500/50 text-slate-400 hover:text-white hover:bg-slate-900 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://v.douyin.com/aEnMNy8DisI/"
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800/80 hover:border-pink-500/50 text-slate-400 hover:text-pink-400 hover:bg-slate-900 transition-all"
              title="我的抖音"
            >
              <Music className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://x.com/muyouyong?s=21" 
              target="_blank" 
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800/80 hover:border-white/50 text-slate-400 hover:text-white hover:bg-slate-900 transition-all"
              title="我的X主页"
            >
              <X className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Side Visual Dot-Matrix Canvas element */}
        <motion.div 
          id="home-right-canvas-panel"
          className="lg:col-span-6 relative h-[400px] sm:h-[480px] md:h-[550px] w-full mt-6 lg:mt-0"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2 }}
        >
          <div className="w-full h-full rounded-2xl border border-slate-800/50 bg-slate-950/20 backdrop-blur-md overflow-hidden relative shadow-2xl">
            <InteractiveGrid />
          </div>
        </motion.div>
      </div>

      {/* Bottom Mouse Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 opacity-40 hover:opacity-80 transition-opacity cursor-pointer pointer-events-auto" onClick={() => onNavigate('about')}>
        <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">Scroll Down</span>
        <div className="w-5 h-8 rounded-full border-2 border-slate-500 flex justify-center py-1">
          <motion.div 
            className="w-1.5 h-1.5 rounded-full bg-pink-400"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </div>
      </div>

    </div>
  );
}
