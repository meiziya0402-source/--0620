import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Sparkles, Send, Award, Compass, Play, 
  Terminal, ShieldAlert, Heart, FileText 
} from 'lucide-react';
import Home from './components/Home';
import AboutMe from './components/AboutMe';
import MyVideos from './components/MyVideos';
import MyWorks from './components/MyWorks';
import Armory from './components/Armory';
import ContactMe from './components/ContactMe';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Tabs index
  const navigationItems = [
    { id: 'home', label: '首页', icon: Compass },
    { id: 'about', label: '关于我', icon: FileText },
    { id: 'videos', label: '我的视频', icon: Play },
    { id: 'works', label: '我的作品', icon: Terminal },
    { id: 'armory', label: '弹药库', icon: Sparkles },
  ] as const;

  // Render proper child tab component
  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home onNavigate={(tab) => setActiveTab(tab)} />;
      case 'about':
        return <AboutMe />;
      case 'videos':
        return <MyVideos />;
      case 'works':
        return <MyWorks />;
      case 'armory':
        return <Armory />;
      case 'contact':
        return <ContactMe />;
      default:
        return <Home onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div id="applet-main-canvas" className="min-h-screen bg-[#07050b] text-slate-100 font-sans selection:bg-pink-500/30 selection:text-white overflow-x-hidden relative flex flex-col justify-between">
      
      {/* Absolute Cosmic Glow Lights (As seen in mockup backdrops) */}
      <div className="absolute top-0 inset-x-0 h-[450px] bg-gradient-to-b from-purple-950/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-[10%] right-[10%] w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Translucent Navigation Capsule Header (Image 2 design matches) */}
      <header id="float-app-header" className="w-full z-40 sticky top-0 md:top-4 bg-transparent select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between lg:justify-between bg-slate-950/70 md:bg-slate-950/45 backdrop-blur-lg border border-slate-900/60 md:border-slate-800/60 md:rounded-3xl py-3 px-4 sm:px-6 shadow-xl relative">
            
            {/* Left Brand Logo (Mobile/Desktop) */}
            <div 
              className="flex items-center gap-2 cursor-pointer select-none pointer-events-auto" 
              onClick={() => setActiveTab('home')}
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Compass className="w-4.5 h-4.5 text-white animate-cyber-pulse" />
              </div>
              <span className="text-sm font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-pink-200 font-sans tracking-wide">
                地球 Online
              </span>
            </div>

            {/* Desktop Navigation Links (Centered) */}
            <nav id="desktop-nav-links-deck" className="hidden lg:flex items-center gap-1.5 p-[2px] rounded-2xl bg-black/35 border border-slate-900/40">
              {navigationItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 pointer-events-auto ${
                      isActive ? 'text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeHeaderTabHighlight"
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/80 to-pink-500/80 rounded-xl -z-10 shadow-lg shadow-purple-500/10"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Contact Button on Desktop */}
            <div className="hidden lg:flex items-center justify-end">
              <button
                id="btn-nav-contact-icon"
                onClick={() => setActiveTab('contact')}
                title="联系我"
                className={`p-2.5 rounded-xl transition-all border duration-200 cursor-pointer pointer-events-auto hover:scale-105 active:scale-95 ${
                  activeTab === 'contact'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent shadow-lg shadow-pink-500/25 font-bold'
                    : 'bg-slate-900/55 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700/80'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Controls on the right */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                id="btn-mobile-contact"
                onClick={() => setActiveTab('contact')}
                title="联系我"
                className={`p-2 rounded-xl transition-all border duration-200 pointer-events-auto hover:scale-105 active:scale-95 ${
                  activeTab === 'contact'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent shadow-lg shadow-pink-500/25 font-bold'
                    : 'bg-slate-900/55 border-slate-800/80 text-slate-400 hover:text-white'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
              <button
                id="btn-mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-slate-950/85 border border-slate-800 text-slate-300 hover:text-white transition-all pointer-events-auto"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile slide down navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-panel-drawer"
              className="absolute left-0 right-0 top-full mt-2 mx-4 p-4 rounded-2xl bg-slate-950/95 backdrop-blur-xl border border-slate-800/80 shadow-2xl z-50 lg:hidden"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col gap-2 font-semibold">
                {navigationItems.map((item) => {
                  const isActive = activeTab === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm transition-all ${
                        isActive 
                          ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-white font-bold' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border border-transparent'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-pink-400' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main tab contents holder with transition wrappers */}
      <main id="applet-primary-lens" className="flex-grow z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="w-full"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Humble aesthetic footer */}
      <footer id="applet-slim-footer" className="w-full border-t border-slate-900 py-6 text-center text-[10px] text-slate-600 font-mono tracking-wider z-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>DESIGNED BY MU-YOUYONG © 2026 / GEEK STACK SPEC</span>
          <div className="flex gap-4 items-center pl-1 sm:pl-0">
            <span className="hover:text-pink-400 transition-colors uppercase cursor-help" onClick={() => alert("地球Online版本已平滑升级到 v2.6.4 (心流编译版)")}>Earth Online v2.6.4</span>
            <span>•</span>
            <span className="hover:text-purple-400 transition-colors cursor-pointer" onClick={() => setActiveTab('contact')}>GET IN TOUCH</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
