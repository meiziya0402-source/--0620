import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, ExternalLink, Code, Sparkles, X, Terminal, Maximize2, 
  Send, Compass, Play, RotateCcw, Volume2, Flame, RefreshCcw,
  Lock, Unlock, BatteryCharging, Wifi, Pause, Activity, CheckCircle2
} from 'lucide-react';
import { WORKS } from '../data';
import { WorkItem } from '../types';

export default function MyWorks() {
  const [activeDemo, setActiveDemo] = useState<WorkItem | null>(null);

  return (
    <div id="my-works-section-wrapper" className="min-h-[calc(100vh-92px)] text-white py-8 max-w-7xl mx-auto px-6">
      
      {/* Badge + Header */}
      <div className="flex flex-col items-center justify-center text-center space-y-3 mb-12">
        <div className="px-3.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-200 text-xs font-semibold uppercase tracking-widest">
          Some of my recent work
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white relative">
          Featured Projects <span className="text-pink-500">我的作品</span>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
        </h2>
        <p className="text-sm text-slate-400 font-light max-w-md pt-2">
          这是一些用 Vibe Coding 灵感碰撞出来的创意小玩意，点击【立即体验】就能直接在网页上互动玩耍啦，欢迎大家深度体验哦～💖
        </p>
      </div>

      {/* Projects Grid (Image 4 representation) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {WORKS.map((work) => {
          return (
            <div 
              key={work.id}
              className="group rounded-3xl border border-slate-800/80 bg-slate-950/40 hover:border-purple-500/30 overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between h-full"
            >
              {/* Card Header Illustration / Image slot */}
              <div className={`relative bg-slate-900 overflow-hidden p-4 flex items-center justify-center ${work.id === 'w10' ? 'flex-1 min-h-[380px] sm:min-h-[440px]' : 'aspect-[16/10] border-b border-slate-900'}`}>
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center">
                  
                  {/* Subtle Background grids */}
                  <div className={`absolute inset-0 ${work.id === 'w10' ? 'bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.18),transparent_65%)] animate-pulse' : 'bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.06),transparent_60%)]'}`} />
                  
                  {work.id === 'w8' && (
                    <img 
                      src="/src/assets/images/youthful_ai_portrait_cover_1782658877428.jpg" 
                      alt="AI Portrait Workshop Cover" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {work.id === 'w9' && (
                    <img 
                      src="/src/assets/images/classroom_silencer_cover_1782661268375.jpg" 
                      alt="Classroom Silencer Cover" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {work.id === 'w10' && (
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-purple-950/40 to-slate-950 flex flex-col items-center justify-center p-4 z-10">
                      <div className="px-3.5 py-1.5 rounded-full bg-pink-500/15 border border-pink-500/40 text-pink-300 text-[17px] font-bold tracking-widest animate-pulse flex items-center gap-1.5 shadow-[0_0_15px_rgba(236,72,153,0.2)]">
                        <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                        <span>✨ 持续更新中 | 欢迎深度体验</span>
                      </div>
                      <span className="text-[10px] text-purple-200 font-mono tracking-widest uppercase mt-2 font-medium bg-black/60 px-3 py-0.5 rounded-full border border-purple-500/20 backdrop-blur-sm animate-bounce">
                        💖 COMMING UPON INSPIRATIONS
                      </span>
                    </div>
                  )}

                  {/* Custom Graphic Icons per Project */}
                  <div className="flex flex-col items-center gap-2 z-10 text-center">
                    {work.id === 'w8' ? (
                      <div className="w-14 h-14 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                        <Sparkles className="w-7 h-7" />
                      </div>
                    ) : work.id === 'w9' ? (
                      <div className="w-14 h-14 rounded-full bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-300 shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                        <Volume2 className="w-7 h-7 animate-pulse" />
                      </div>
                    ) : work.id === 'w10' ? null : (
                      <div className="w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Code className="w-7 h-7" />
                      </div>
                    )}
                    {work.id !== 'w10' && (
                      <span className={`text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-md ${work.id === 'w8' || work.id === 'w9' ? 'text-slate-200 bg-black/60 backdrop-blur-sm border border-slate-800/50' : 'text-slate-500'}`}>
                        {work.vibeFactor}
                      </span>
                    )}
                  </div>

                </div>

                {/* Cover Float Glow Header */}
                <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-800/80 rounded-full px-2.5 py-0.5 text-[9px] font-mono font-medium tracking-wide text-slate-300">
                  {work.featured ? '★ FEATURED' : 'EXPERIMENTAL'}
                </div>
              </div>

              {/* Card Details Body (Image 4 layout) */}
              {work.id !== 'w10' && (
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="font-extrabold text-lg text-white group-hover:text-purple-300 transition-colors">
                      {work.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      {work.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {work.tags.map((tag, idx) => (
                        <span key={idx} className="text-[10px] bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded-full text-slate-400 font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Foot Toolbar buttons */}
                    <div className="border-t border-slate-900 pt-4 flex items-center justify-between">
                      {work.id !== 'w8' && work.id !== 'w9' ? (
                        <a 
                          href={work.githubUrl} 
                          target="_blank" 
                          referrerPolicy="no-referrer"
                          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white font-mono transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          <span>Code Repository</span>
                        </a>
                      ) : (
                        <div className="w-4 h-4" />
                      )}

                      {work.id === 'w8' ? (
                        <a 
                          href="https://ai-portrait-studio-363512136288.asia-east1.run.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-800 hover:border-pink-500/30 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xs shadow-md shadow-pink-500/5 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                        >
                          <span>立即体验</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button 
                          onClick={() => setActiveDemo(work)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-800 hover:border-pink-500/30 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xs shadow-md shadow-pink-500/5 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                        >
                          <span>立即体验</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Play Sandbox Simulation Overlay Modal */}
      <AnimatePresence>
        {activeDemo && (
          <motion.div 
            id="creative-demo-sandbox-overlay"
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="relative w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -15 }}
              transition={{ type: "spring", damping: 25 }}
            >
              
              {/* Close controls */}
              <button 
                onClick={() => setActiveDemo(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white flex items-center justify-center z-55 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Sandbox Top header panel */}
              <div className="p-6 border-b border-slate-900 bg-slate-950/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Play className="w-5 h-5 fill-purple-400 ml-0.5" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-white font-mono">{activeDemo.title}</h4>
                  <p className="text-xs text-purple-400 font-mono tracking-wider">CREATIVE INTERACTIVE VIRTUAL SANDBOX</p>
                </div>
              </div>

              {/* Sandbox active simulator area! */}
              <div className="flex-1 overflow-y-auto bg-[#0a080f] p-6 text-slate-300">
                {activeDemo.id === 'w1' && <AuroraSimulator />}
                {activeDemo.id === 'w2' && <NebulaSimulator />}
                {activeDemo.id === 'w3' && <TerminalSimulator />}
                {activeDemo.id === 'w5' && <IoTSimulator />}
                {activeDemo.id === 'w6' && <PomodoroSimulator />}
                {activeDemo.id === 'w7' && <CardioSimulator />}
                {activeDemo.id === 'w8' && <PortraitWorkshopSimulator />}
                {activeDemo.id === 'w9' && <SilencerSimulator />}
                {activeDemo.id === 'w10' && <BananaSimulator />}
                {activeDemo.id === 'w11' && <SvgPainterSimulator />}
                {activeDemo.id !== 'w1' && activeDemo.id !== 'w2' && activeDemo.id !== 'w3' && activeDemo.id !== 'w5' && activeDemo.id !== 'w6' && activeDemo.id !== 'w7' && activeDemo.id !== 'w8' && activeDemo.id !== 'w9' && activeDemo.id !== 'w10' && activeDemo.id !== 'w11' && (
                  <div className="text-center py-16 space-y-4">
                    <p className="text-slate-400">仿真测试环境：沙盒模块装载成功，暂无独立控件面板。</p>
                    <button className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs" onClick={() => alert("物理连线碰撞参数就绪！")}>一键预加载</button>
                  </div>
                )}
              </div>

              {/* Bottom footer description */}
              <div className="p-6 border-t border-slate-900 bg-slate-950/60 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="truncate pr-4 leading-relaxed max-w-lg hidden sm:inline">{activeDemo.longDescription}</span>
                <span className="shrink-0 text-slate-500">MOCK VIRTUAL_SANDBOX v1.0.4</span>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// ----------------------------------------------------
// Project 1 Interactive Simulator: Aurora Shader Portal
// ----------------------------------------------------
function AuroraSimulator() {
  const [warpRatio, setWarpRatio] = useState<number>(45);
  const [speedRatio, setSpeedRatio] = useState<number>(30);
  const [hueBase, setHueBase] = useState<number>(140); // 140 is green/emerald

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    let offset = 0;

    const draw = () => {
      ctx.fillStyle = '#050408';
      ctx.fillRect(0, 0, width, height);

      offset += (speedRatio * 0.0006);

      // Render overlay ribbons
      const bands = 5;
      for (let b = 0; b < bands; b++) {
        ctx.beginPath();
        
        const alpha = 0.08 + (b / bands) * 0.12;
        const currentHue = (hueBase + (b * 12)) % 360;
        ctx.strokeStyle = `hsla(${currentHue}, 90%, 55%, ${alpha})`;
        ctx.lineWidth = 14 + (b * 6);

        // Ambient glow line
        ctx.shadowBlur = 20;
        ctx.shadowColor = `hsla(${currentHue}, 90%, 55%, 0.15)`;

        for (let x = 0; x < width; x += 3) {
          const yOffset = Math.sin(x * 0.003 + offset + b * Math.PI/4) * (warpRatio * 1.4)
                       + Math.cos(x * 0.001 - offset * 1.5 + b) * (warpRatio * 0.7);
          const y = height * 0.5 + yOffset;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        ctx.shadowBlur = 0; // reset
      }

      frameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [warpRatio, speedRatio, hueBase]);

  return (
    <div className="space-y-5">
      <div className="h-64 rounded-2xl bg-[#040307] border border-slate-900 overflow-hidden relative shadow-inner">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-800 text-slate-300">
          WebGL/GLSL Wave Simulator Online (2D Projection Canvas)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs text-slate-300 pointer-events-auto">
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
          <div className="flex justify-between">
            <span>Warp Scale (畸变幅度)</span>
            <span className="text-pink-400">{warpRatio}</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="90" 
            value={warpRatio} 
            onChange={(e) => setWarpRatio(Number(e.target.value))}
            className="w-full accent-pink-500 cursor-pointer"
          />
        </div>

        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
          <div className="flex justify-between">
            <span>Flow Wind Speed (风速)</span>
            <span className="text-purple-400">{speedRatio}</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="120" 
            value={speedRatio} 
            onChange={(e) => setSpeedRatio(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>

        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-2">
          <div className="flex justify-between">
            <span>Aurora hue (光谱基调)</span>
            <span className="text-emerald-400">{hueBase}° (绿色系)</span>
          </div>
          <div className="flex gap-1.5 pt-1">
            <button className="px-2 py-1 rounded bg-slate-850 hover:bg-slate-800 border border-slate-800 text-[10px] text-emerald-400 font-bold flex-1" onClick={() => setHueBase(140)}>Emerald</button>
            <button className="px-2 py-1 rounded bg-slate-850 hover:bg-slate-800 border border-slate-800 text-[10px] text-pink-400 font-bold flex-1" onClick={() => setHueBase(310)}>Magenta</button>
            <button className="px-2 py-1 rounded bg-slate-850 hover:bg-slate-800 border border-slate-800 text-[10px] text-indigo-400 font-bold flex-1" onClick={() => setHueBase(220)}>Deep Blue</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Project 2 Interactive Simulator: Spectra Nebula
// ----------------------------------------------------
function NebulaSimulator() {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [frequency, setFrequency] = useState<number>(45);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: { x: number; y: number; originalX: number; originalY: number; speed: number; angle: number; color: string }[] = [];
    const particleCount = 120;

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const r = 50 + Math.random() * 60;
      particles.push({
        x: width/2 + Math.cos(angle) * r,
        y: height/2 + Math.sin(angle) * r,
        originalX: Math.cos(angle) * r,
        originalY: Math.sin(angle) * r,
        speed: 0.02 + Math.random() * 0.03,
        angle: angle,
        color: i % 2 === 0 ? '#ec4899' : '#8b5cf6'
      });
    }

    let cycle = 0;

    const draw = () => {
      ctx.fillStyle = 'rgba(6, 4, 10, 0.15)'; // trailing tail effect!
      ctx.fillRect(0, 0, width, height);

      if (isPlaying) {
        cycle += 0.04;
      }

      // Draw particle constellation lines
      ctx.shadowBlur = 0;

      particles.forEach((p, idx) => {
        const pulse = Math.sin(cycle * p.speed * 8) * (frequency * 0.82);
        const dynamicRadius = Math.sqrt(p.originalX * p.originalX + p.originalY * p.originalY) + pulse;

        p.angle += p.speed * (isPlaying ? 0.4 : 0);
        p.x = width/2 + Math.cos(p.angle) * dynamicRadius;
        p.y = height/2 + Math.sin(p.angle) * dynamicRadius;

        // Render point
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2 + Math.sin(cycle) * 1, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Connect proximity stars
        for (let j = idx + 1; j < particles.length; j++) {
          const op = particles[j];
          const distDx = p.x - op.x;
          const distDy = p.y - op.y;
          const distSq = distDx * distDx + distDy * distDy;

          if (distSq < 1500) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(op.x, op.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.12 * (1 - distSq / 1500)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });

      // Central core orb pulse
      ctx.beginPath();
      ctx.arc(width/2, height/2, 10 + Math.sin(cycle) * 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#ffffff';
      ctx.fill();
      ctx.shadowBlur = 0;

      frameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying, frequency]);

  return (
    <div className="space-y-5">
      <div className="h-64 rounded-2xl bg-[#040307] border border-slate-900 overflow-hidden relative shadow-inner">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-800 text-slate-300">
          Acoustic Spectrum Constellation Simulator (Interactive Click waves)
        </div>
      </div>

      <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-wrap items-center justify-between gap-4 font-mono text-xs pointer-events-auto">
        <div className="flex items-center gap-3">
          <button 
            className={`px-4 py-1.5 rounded-lg border font-bold ${
              isPlaying ? 'bg-pink-950 border-pink-500/40 text-pink-300' : 'bg-slate-800 border-slate-700 text-slate-300'
            }`}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '■ Pause Loop' : '▶ Simulate Play'}
          </button>
          <span className="text-slate-400 text-[11px]">Audio wave source: Simulated Sine Waves</span>
        </div>

        <div className="flex items-center gap-2.5 flex-1 max-w-sm">
          <span>Decibel (模拟分贝分量)</span>
          <input 
            type="range" 
            min="10" 
            max="120" 
            value={frequency} 
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-pink-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Project 3 Interactive Simulator: Cyberpunk Command Suite Terminal
// ----------------------------------------------------
function TerminalSimulator() {
  const [inputVal, setInputVal] = useState<string>('');
  const [logs, setLogs] = useState<string[]>([
    'Welcome to MZY Cybernetic Command Base v1.0.4 - Security Core [ON]',
    'Type "/help" to view all active system commands.',
    ''
  ]);

  const outputEndRef = useRef<HTMLDivElement | null>(null);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCmd = inputVal.trim();
    if (!cleanCmd) return;

    const newLogs = [...logs, `visitor@Mu-Youyong:~$ ${cleanCmd}`];

    // Command Parser
    const cmdLower = cleanCmd.toLowerCase();
    if (cmdLower === '/help') {
      newLogs.push('System options listed below:');
      newLogs.push('  /about       - Describe the architecture designer @Mu-Youyong');
      newLogs.push('  /skills      - Inspect verified technical competence matrix');
      newLogs.push('  /vibe        - Toggle terminal matrix code visual trigger');
      newLogs.push('  /clear       - Clear current system visual terminal buffer');
    } else if (cmdLower === '/about') {
      newLogs.push('Designer Identity: 穆有用 (Mu Youyong)');
      newLogs.push('Type: UX Alchemist & Creative Front-end Developer');
      newLogs.push('Goal: Designing high-fidelity visual experience with maximum fluid metrics.');
    } else if (cmdLower === '/skills') {
      newLogs.push('Technical stack indices:');
      newLogs.push('  - Front-end : TypeScript (95%), React/Next.js (93%), Canvas standard (88%)');
      newLogs.push('  - Design/UX : CSS grid alignments, responsive grids, Framer-like controllers');
    } else if (cmdLower === '/vibe') {
      newLogs.push('[SYSTEM ALERT] Loading glowing matrix code shower in terminal buffer...');
      newLogs.push('  ■ ■ ■ ■ ■ ■ ■ ■ ■ 100% COMPLETE');
      newLogs.push('Vibe index has spiked to maximum rating! 🚀🚀');
    } else if (cmdLower === '/clear') {
      setLogs([]);
      setInputVal('');
      return;
    } else {
      newLogs.push(`System command error: "${cleanCmd}" not found. Type "/help" to options`);
    }

    newLogs.push('');
    setLogs(newLogs);
    setInputVal('');
  };

  useEffect(() => {
    if (outputEndRef.current) {
      outputEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  return (
    <div className="font-mono text-xs text-white space-y-4">
      <div className="rounded-2xl border border-slate-900 bg-slate-950 p-5 h-72 overflow-y-auto space-y-2 relative select-text shadow-inner">
        <div className="absolute top-2 right-4 flex gap-1.5 opacity-60">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        </div>

        <div className="space-y-1.5 leading-relaxed text-zinc-300">
          {logs.map((log, idx) => (
            <p key={idx} className={log.startsWith('visitor@') ? 'text-pink-400 font-bold' : log.startsWith('[SYSTEM') ? 'text-amber-300' : ''}>
              {log}
            </p>
          ))}
          <div ref={outputEndRef} />
        </div>
      </div>

      <form onSubmit={handleCommandSubmit} className="flex gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800/80 items-center pointer-events-auto">
        <span className="pl-3.5 text-pink-400 font-bold shrink-0">visitor@Mu-Youyong:~$</span>
        <input 
          type="text" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder='Try typing "/help" and press Enter'
          className="flex-1 bg-transparent border-0 outline-none p-2.5 text-white font-mono placeholder-slate-600 font-medium"
        />
        <button 
          type="submit" 
          className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-lg border border-slate-700/60 font-semibold"
        >
          Send
        </button>
      </form>
    </div>
  );
}

// ==========================================
// ADDITIONAL HIGH-FIDELITY SIMULATORS
// ==========================================

function IoTSimulator() {
  const [isLocked, setIsLocked] = useState(true);
  const [speed, setSpeed] = useState(0);
  const [battery, setBattery] = useState(88);
  const [isCruising, setIsCruising] = useState(false);
  const [log, setLog] = useState<string[]>([
    '[SYSTEM] Smart mobility terminal telemetry initialized.',
    '[CONN] Bluetooth secure handshake completed successfully.'
  ]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCruising && !isLocked) {
      interval = setInterval(() => {
        setSpeed(Math.floor(15 + Math.random() * 12));
        setBattery(b => Math.max(0, b - (Math.random() > 0.7 ? 1 : 0)));
      }, 1000);
    } else {
      setSpeed(0);
    }
    return () => clearInterval(interval);
  }, [isCruising, isLocked]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    let frameId: number;
    let angle = 0;

    const draw = () => {
      ctx.fillStyle = '#050408';
      ctx.fillRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = '#110e26';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw path orbit
      ctx.beginPath();
      ctx.ellipse(width / 2, height / 2, 100, 60, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.25)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // If cruising, animate vehicle dot moving along ellipse path
      if (isCruising && !isLocked) {
        angle += 0.015;
      }
      const carX = width / 2 + Math.cos(angle) * 100;
      const carY = height / 2 + Math.sin(angle) * 60;

      // Draw tracking signal rings
      ctx.beginPath();
      ctx.arc(carX, carY, 15 + Math.sin(angle * 5) * 5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.4)';
      ctx.stroke();

      // Draw vehicle pointer dot
      ctx.beginPath();
      ctx.arc(carX, carY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ec4899';
      ctx.fill();

      // Label
      ctx.fillStyle = '#ffffff';
      ctx.font = '9px monospace';
      ctx.fillText('SMART_TERMINAL_01', carX + 10, carY - 5);

      frameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frameId);
  }, [isCruising, isLocked]);

  const handleLockToggle = () => {
    if (isLocked) {
      setIsLocked(false);
      setLog(prev => [...prev, '[ACTION] Vehicle unlocked. Motor status: ACTIVE.']);
    } else {
      setIsLocked(true);
      setIsCruising(false);
      setLog(prev => [...prev, '[ACTION] Vehicle locked. Anti-theft system armed.']);
    }
  };

  return (
    <div className="space-y-6 text-slate-300 text-left">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-mono">STATUS 车锁状态</span>
          <div className="flex items-center gap-2">
            {isLocked ? (
              <span className="text-red-400 font-bold flex items-center gap-1 text-sm"><Lock className="w-4 h-4" /> LOCKED</span>
            ) : (
              <span className="text-emerald-400 font-bold flex items-center gap-1 text-sm"><Unlock className="w-4 h-4" /> UNLOCKED</span>
            )}
          </div>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-mono">SPEED 实时车速</span>
          <p className="text-xl font-bold font-mono text-white">{speed} <span className="text-xs text-slate-400">km/h</span></p>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-mono">BATTERY 电池电量</span>
          <p className="text-xl font-bold font-mono text-purple-400 flex items-center gap-1.5"><BatteryCharging className="w-5 h-5" /> {battery}%</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-mono">CONNECTIVITY 信号</span>
          <p className="text-sm font-bold font-mono text-emerald-400 flex items-center gap-1.5"><Wifi className="w-4 h-4" /> 5G LTE (98ms)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-64 rounded-2xl bg-[#040307] border border-slate-900 overflow-hidden relative">
          <canvas ref={canvasRef} className="w-full h-full block" />
          <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-800 text-slate-300">
            Real-Time Vehicle Route Tracking Mock Screen
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h5 className="font-bold text-xs text-slate-400 tracking-wider font-mono">CONTROL PANEL 控制台</h5>
            <div className="space-y-2">
              <button
                onClick={handleLockToggle}
                className={`w-full py-2.5 rounded-lg border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isLocked ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/35' : 'bg-red-600/20 border-red-500/40 text-red-300 hover:bg-red-600/35'
                }`}
              >
                {isLocked ? '一键解锁 (Unlock Motor)' : '一键上锁 (Lock Motor)'}
              </button>
              <button
                onClick={() => {
                  if (isLocked) {
                    alert('请先解锁车辆！');
                    return;
                  }
                  setIsCruising(!isCruising);
                  setLog(prev => [...prev, isCruising ? '[ACTION] Cruise mode disabled.' : '[ACTION] Cruise simulation launched. Motor speed active.']);
                }}
                className={`w-full py-2.5 rounded-lg border font-bold text-xs transition-all cursor-pointer ${
                  isCruising ? 'bg-pink-600/20 border-pink-500/40 text-pink-300' : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                {isCruising ? '停止模拟巡航' : '开启模拟巡航'}
              </button>
            </div>
          </div>

          <div className="h-24 bg-black rounded-lg p-2.5 font-mono text-[9px] text-zinc-400 overflow-y-auto space-y-1">
            {log.map((l, i) => (
              <p key={i} className={l.includes('[CONN') ? 'text-indigo-400' : l.includes('[ACTION') ? 'text-pink-400' : ''}>{l}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PomodoroSimulator() {
  const [timeLeft, setTimeLeft] = useState(1500); // 25 mins
  const [isActive, setIsActive] = useState(false);
  const [volume, setVolume] = useState(30);
  const [logs, setLogs] = useState<string[]>([
    '[15:40] Successfully completed Aurora Shader bugfix.',
    '[14:15] Analyzed custom IoT telemetry packet structures.'
  ]);
  const [newLog, setNewLog] = useState('');
  const [soundType, setSoundType] = useState<'drone' | 'none'>('none');
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      alert('Focus interval completed! Great job. ⏱️');
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Handle Synth audio loop
  useEffect(() => {
    if (soundType === 'drone' && isActive) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, ctx.currentTime); // Deep soothing A2 note

        gain.gain.setValueAtTime((volume / 100) * 0.15, ctx.currentTime);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
      } catch (e) {
        console.error(e);
      }
    } else {
      stopAudio();
    }
    return () => stopAudio();
  }, [soundType, isActive]);

  // Adjust volume dynamically
  useEffect(() => {
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.setValueAtTime((volume / 100) * 0.15, audioContextRef.current.currentTime);
    }
  }, [volume]);

  const stopAudio = () => {
    if (oscillatorRef.current) {
      try { oscillatorRef.current.stop(); } catch (e) {}
      oscillatorRef.current.disconnect();
      oscillatorRef.current = null;
    }
    if (audioContextRef.current) {
      try { audioContextRef.current.close(); } catch (e) {}
      audioContextRef.current = null;
    }
    gainNodeRef.current = null;
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(1500);
    stopAudio();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLog.trim()) return;
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    setLogs(prev => [`[${timeStr}] ${newLog}`, ...prev]);
    setNewLog('');
  };

  return (
    <div className="space-y-6 text-slate-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Timer Ring visualizer */}
        <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center text-center space-y-6">
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* SVG Ring background and track */}
            <svg className="w-full h-full -rotate-90">
              <circle cx="80" cy="80" r="70" className="stroke-slate-850 stroke-[5] fill-none" />
              <circle 
                cx="80" cy="80" r="70" 
                className="stroke-pink-500 stroke-[5] fill-none transition-all duration-1000"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * (1500 - timeLeft)) / 1500}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
              <span className="text-3xl font-black text-white">{formatTime(timeLeft)}</span>
              <span className="text-[9px] text-slate-500 uppercase tracking-wider">{isActive ? 'Focus Active' : 'Paused'}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={toggleTimer}
              className={`px-6 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                isActive ? 'bg-amber-600/20 border-amber-500/30 text-amber-450' : 'bg-pink-600 border-pink-500 text-white'
              }`}
            >
              {isActive ? 'Pause Timer' : 'Start Focus'}
            </button>
            <button 
              onClick={resetTimer}
              className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-750 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Right Audio Controller & Focus Logs */}
        <div className="space-y-4">
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4 text-left">
            <h5 className="font-bold text-xs text-slate-400 font-mono uppercase tracking-wider">Soundscape 合成白噪音</h5>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setSoundType('drone')}
                className={`flex-1 py-1.5 rounded border text-[10px] font-bold font-mono transition-all cursor-pointer ${
                  soundType === 'drone' ? 'bg-purple-950/50 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                🌌 Cosmic Drone (Synth)
              </button>
              <button 
                onClick={() => setSoundType('none')}
                className={`py-1.5 px-3 rounded border text-[10px] font-bold font-mono transition-all cursor-pointer ${
                  soundType === 'none' ? 'bg-pink-955 border-pink-500 text-pink-300' : 'bg-slate-955 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                🔇 Silent
              </button>
            </div>

            {soundType === 'drone' && (
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>Frequency Volume (低音振幅)</span>
                  <span>{volume}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-full accent-pink-500 cursor-pointer"
                />
              </div>
            )}
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4 text-left">
            <h5 className="font-bold text-xs text-slate-400 font-mono uppercase tracking-wider">Hacker Focus Log (极客日志)</h5>
            
            <form onSubmit={handleAddLog} className="flex gap-2">
              <input 
                type="text" 
                value={newLog}
                onChange={(e) => setNewLog(e.target.value)}
                placeholder="What are you hacking on right now?"
                className="flex-1 bg-black/60 border border-slate-800 text-xs p-2.5 rounded-xl outline-none text-white font-sans"
              />
              <button type="submit" className="px-3 bg-pink-600 border border-pink-500 text-white rounded-xl text-xs font-bold font-sans cursor-pointer">+</button>
            </form>

            <div className="h-24 overflow-y-auto space-y-2 pr-1.5 scrollbar-thin">
              {logs.map((log, i) => (
                <div key={i} className="text-[11px] font-mono text-slate-400 border-l border-slate-800 pl-2.5">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

function CardioSimulator() {
  const [dataPoints, setDataPoints] = useState<number[]>([140, 137, 135, 132, 128, 126, 120]);
  const [rideDist, setRideDist] = useState(15);
  const [calories, setCalories] = useState(450);
  const [activeDeficit, setActiveDeficit] = useState(300);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    ctx.fillStyle = '#050408';
    ctx.fillRect(0, 0, width, height);

    // Grid lines
    ctx.strokeStyle = '#111019';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw weights trend line chart with smooth bezier curve
    ctx.beginPath();
    const margin = 30;
    const step = (width - margin * 2) / (dataPoints.length - 1);
    const minVal = 115;
    const maxVal = 145;
    const computeY = (v: number) => {
      return height - margin - ((v - minVal) / (maxVal - minVal)) * (height - margin * 2);
    };

    // Fill curve under area
    ctx.beginPath();
    ctx.moveTo(margin, height - margin);
    for (let i = 0; i < dataPoints.length; i++) {
      const x = margin + i * step;
      const y = computeY(dataPoints[i]);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(margin + (dataPoints.length - 1) * step, height - margin);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, 'rgba(236, 72, 153, 0.15)');
    grad.addColorStop(1, 'rgba(236, 72, 153, 0.0)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Line curve
    ctx.beginPath();
    for (let i = 0; i < dataPoints.length; i++) {
      const x = margin + i * step;
      const y = computeY(dataPoints[i]);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Data points dots
    for (let i = 0; i < dataPoints.length; i++) {
      const x = margin + i * step;
      const y = computeY(dataPoints[i]);
      
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Weight label text
      ctx.fillStyle = '#94a3b8';
      ctx.font = '9px monospace';
      ctx.fillText(`${dataPoints[i]}斤`, x - 8, y - 10);
    }

  }, [dataPoints]);

  const handleLogRide = (e: React.FormEvent) => {
    e.preventDefault();
    if (rideDist <= 0) return;
    const burn = Math.floor(rideDist * 32); // 32 kcal per km
    const netDeficit = burn - calories;
    setActiveDeficit(netDeficit);

    const lastWeight = dataPoints[dataPoints.length - 1];
    const weightLoss = netDeficit > 300 ? 0.3 : 0.1;
    const newWeight = parseFloat((lastWeight - weightLoss).toFixed(1));
    setDataPoints(prev => [...prev, newWeight]);

    alert(`Logged road bike ride of ${rideDist} km! Estimating ${burn} kcal active burn.`);
  };

  return (
    <div className="space-y-6 text-slate-300">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 text-left">
          <span className="text-[10px] text-slate-500 font-mono">TOTAL RIDE DIST 骑行总里程</span>
          <p className="text-xl font-bold font-mono text-white">458.5 <span className="text-xs text-slate-400">km</span></p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 text-left">
          <span className="text-[10px] text-slate-500 font-mono">WEIGHT LOST 减重成效</span>
          <p className="text-xl font-bold font-mono text-pink-400">成功减重 -20 斤 🎉</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 text-left md:col-span-2 lg:col-span-1">
          <span className="text-[10px] text-slate-500 font-mono">CALORIE DEFICIT 今日能量赤字</span>
          <p className="text-xl font-bold font-mono text-purple-400">{activeDeficit > 0 ? `-${activeDeficit}` : `+${Math.abs(activeDeficit)}`} kcal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-64 rounded-2xl bg-[#040307] border border-slate-900 overflow-hidden relative">
          <canvas ref={canvasRef} className="w-full h-full block" />
          <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-800 text-slate-300">
            Real Weight Drop Progression (Bezier Spline Graph)
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4 text-left">
          <h5 className="font-bold text-xs text-slate-400 tracking-wider font-mono">LOG BIKE WORKOUT 里程打卡</h5>
          
          <form onSubmit={handleLogRide} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-500 font-mono">Ride Distance (公路车单骑公里数)</label>
              <input 
                type="number" 
                value={rideDist}
                onChange={(e) => setRideDist(parseFloat(e.target.value) || 0)}
                className="w-full bg-black/60 border border-slate-800 text-xs p-2.5 rounded-xl outline-none text-white font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-500 font-mono">Snack Intake (补充卡路里 kcal)</label>
              <input 
                type="number" 
                value={calories}
                onChange={(e) => setCalories(parseFloat(e.target.value) || 0)}
                className="w-full bg-black/60 border border-slate-800 text-xs p-2.5 rounded-xl outline-none text-white font-sans"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-pink-600 border border-pink-500 text-white font-bold text-xs rounded-xl transition-all hover:bg-pink-500 cursor-pointer"
            >
              一键登记骑行 & 拟合曲线
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Project 8 Interactive Simulator: AI Portrait Workshop (AI肖像工坊)
// ----------------------------------------------------
function PortraitWorkshopSimulator() {
  const [selectedStyle, setSelectedStyle] = useState<'business' | 'cyber' | 'classic' | 'anime'>('anime');
  const [isProcessing, setIsProcessing] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('糖果风赛璐珞画风，可爱细碎微卷双马尾，身穿软萌连帽卫衣');
  const [gender, setGender] = useState<'male' | 'female'>('female');

  const stylePrompts = {
    business: '优雅衬衫，温柔淡雅妆容，暖阳落于发梢，治愈微光背景',
    cyber: '糖果霓虹发光眼镜，背靠流光溢彩街牌，机能风甜酷夹克外套',
    classic: '淡粉海棠刺绣改良旗袍，背景朦胧江南水乡，桃花微醺色妆容',
    anime: '糖果风赛璐珞画风，可爱细碎微卷双马尾，身穿软萌连帽卫衣'
  };

  const styleNames = {
    business: '💼 甜雅职业风 (温柔知性/气质拉满)',
    cyber: '⚡ 幻彩赛博风 (梦幻霓虹/极客少女)',
    classic: '🌸 仙系新国风 (水墨写意/东方气韵)',
    anime: '🎨 萌力二次元 (活力元气/治愈画风)'
  };

  const handleStyleChange = (style: 'business' | 'cyber' | 'classic' | 'anime') => {
    setSelectedStyle(style);
    setCustomPrompt(stylePrompts[style]);
  };

  const startGenerating = () => {
    setIsProcessing(true);
    setGenerated(false);
    setTimeout(() => {
      setIsProcessing(false);
      setGenerated(true);
    }, 1500);
  };

  const portraitImages = {
    business: {
      male: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      female: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop'
    },
    cyber: {
      male: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
      female: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop'
    },
    classic: {
      male: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
      female: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop'
    },
    anime: {
      male: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
      female: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400&auto=format&fit=crop'
    }
  };

  const styleLabelsCH = {
    business: '职业风',
    cyber: '赛博风',
    classic: '新国风',
    anime: '二次元'
  };

  return (
    <div className="space-y-6 text-slate-300 text-left animate-fade-in">
      {/* Upper header action banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-purple-950/20 border border-purple-500/20 rounded-xl p-4">
        <div>
          <h5 className="font-bold text-sm text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-400" />
            AI 肖像工坊 (AI Portrait Workshop)
          </h5>
          <p className="text-xs text-slate-400 mt-1">体验完美、无损的个人与职业高定写真大片生成服务。</p>
        </div>
        <a 
          href="https://ai-portrait-studio-363512136288.asia-east1.run.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 flex items-center gap-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold transition-all shadow-md shadow-purple-500/10 cursor-pointer animate-pulse"
        >
          <span>立即免费制作写真</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Mock Interactive Canvas */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="relative aspect-[3/4] w-full max-w-[340px] mx-auto rounded-2xl border-2 border-slate-850 overflow-hidden bg-slate-950 flex flex-col items-center justify-center p-3 group">
            {/* Edge decorative corners for portrait design */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-purple-500/40" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-purple-500/40" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-purple-500/40" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-purple-500/40" />

            <div className="relative w-full h-full rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center overflow-hidden">
              {isProcessing ? (
                <div className="flex flex-col items-center space-y-4 px-6 text-center z-10">
                  <div className="w-12 h-12 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
                  <div>
                    <p className="text-xs font-semibold text-purple-300 animate-pulse">正在利用 AI 智能光影着色中...</p>
                    <p className="text-[10px] text-slate-500 mt-1 font-mono">当前风格: {styleLabelsCH[selectedStyle]} | 性别: {gender === 'male' ? '男生' : '女生'}</p>
                  </div>
                </div>
              ) : generated ? (
                <div className="relative w-full h-full group/img">
                  <img 
                    src={portraitImages[selectedStyle][gender]} 
                    alt="AI Portrait output" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-4">
                    <span className="text-[10px] text-pink-400 font-mono tracking-widest uppercase font-bold">✨ 写真定制成功 (GENERATED)</span>
                    <h6 className="text-xs font-bold text-white mt-0.5">{styleNames[selectedStyle]}</h6>
                    <p className="text-[10px] text-slate-400 font-light line-clamp-1 mt-0.5">描述词: {customPrompt}</p>
                  </div>
                  {/* Link cover overlay */}
                  <a
                    href="https://ai-portrait-studio-363512136288.asia-east1.run.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-purple-950/85 opacity-0 group-hover/img:opacity-100 flex flex-col items-center justify-center transition-all duration-300 gap-2 p-4 text-center"
                  >
                    <div className="p-2.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg animate-bounce">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-white">点击一键进入【AI 梦幻写真馆】真实工具！</span>
                    <span className="text-[10px] text-purple-300 max-w-full truncate">https://ai-portrait-studio-363512136288.asia-east1.run.app/...</span>
                  </a>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">AI 写真大片渲染台</p>
                    <p className="text-xs text-slate-500 max-w-xs mt-1.5 leading-relaxed">
                      请在右侧选择风格、输入想要的特征，点击“一键模拟生成”预览效果，或点击上方按钮直达真实应用！
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Style controls + Feature explanations */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 space-y-4">
            <h5 className="font-bold text-xs text-slate-400 tracking-wider font-mono">1. 选择头像风格 (PORTRAIT STYLE)</h5>
            <div className="grid grid-cols-2 gap-2">
              {(['business', 'cyber', 'classic', 'anime'] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => handleStyleChange(style)}
                  className={`px-3 py-2 text-left rounded-xl border text-xs font-medium transition-all flex flex-col gap-1 cursor-pointer ${
                    selectedStyle === style 
                      ? 'bg-purple-600/20 border-purple-500 text-purple-200 shadow-md shadow-purple-500/5' 
                      : 'bg-slate-950/60 border-slate-850 hover:bg-slate-900 hover:border-slate-800 text-slate-400'
                  }`}
                >
                  <span className="font-bold">{style === 'business' ? '💼 商务精英' : style === 'cyber' ? '⚡ 赛博极客' : style === 'classic' ? '🌸 古风国潮' : '🎨 动漫二次元'}</span>
                  <span className="text-[9px] text-slate-500 font-normal truncate max-w-full">
                    {style === 'business' ? '写实证件/领英头像' : style === 'cyber' ? '霓虹流彩/硬核潮流' : style === 'classic' ? '山水朦胧/古雅气韵' : '赛璐珞绘图/活力动漫'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 space-y-3.5">
            <h5 className="font-bold text-xs text-slate-400 tracking-wider font-mono">2. 头像参数微调 (CUSTOM PARAMETERS)</h5>
            <div className="flex gap-4">
              <span className="text-xs text-slate-500 flex items-center gap-1 shrink-0">人物性别：</span>
              <div className="flex gap-2">
                {(['male', 'female'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => { setGender(g); setGenerated(false); }}
                    className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer border ${
                      gender === g 
                        ? 'bg-pink-600/20 border-pink-500 text-pink-300' 
                        : 'bg-slate-950/40 border-slate-850 text-slate-400 hover:bg-slate-950'
                    }`}
                  >
                    {g === 'male' ? '🙋‍♂️ 男生 (Male)' : '🙋‍♀️ 女生 (Female)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-500 font-mono">PROMPT / 特征关键词描述</label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                rows={2}
                placeholder="在此输入自定义微调细节..."
                className="w-full text-xs p-2.5 rounded-xl bg-slate-950 border border-slate-850 text-slate-300 focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            <button
              onClick={startGenerating}
              disabled={isProcessing}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 border border-purple-500 text-white font-bold text-xs rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all cursor-pointer shadow-lg shadow-purple-500/10 flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isProcessing ? '⚡ AI肖像正在着色渲染中...' : '🔮 一键模拟生成肖像'}
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-900 rounded-xl p-3.5 flex flex-col gap-2 font-mono text-[11px] text-slate-400 leading-relaxed">
            <span className="text-pink-400 font-bold">✨ 【AI 肖像工坊】真实工具四大核心亮点：</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-slate-500 mt-0.5">
              <div className="flex items-start gap-1">
                <span className="text-purple-400">•</span>
                <span><strong>超写实光影：</strong>精细的人脸五官阴影与漫反射重绘</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="text-purple-400">•</span>
                <span><strong>一键直达下载：</strong>支持无损导出高解析社交名片规格</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="text-purple-400">•</span>
                <span><strong>极速 Gemini 模型：</strong>搭载最新闪电生图微调管线</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="text-purple-400">•</span>
                <span><strong>不设限自由度：</strong>自由调整发型背景与多重表情细节</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Project 9 Interactive Simulator: Classroom Silencer
// ----------------------------------------------------
function SilencerSimulator() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [decibel, setDecibel] = useState(25);
  const [threshold, setThreshold] = useState(65);
  const [alarmCount, setAlarmCount] = useState(0);
  const [currentPunishment, setCurrentPunishment] = useState('');

  const punishments = [
    '自罚一杯无糖可乐 🥤',
    '给同桌/身旁的朋友敲背10下 💆‍♂️',
    '闭眼做3次深呼吸，放空大脑 🧘',
    '默写一篇 50 字以上的代码伪算法 💻',
    '保持 1 分钟绝对禁言模式 🤫'
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isMonitoring) {
      interval = setInterval(() => {
        const randomDb = Math.floor(20 + Math.random() * 60);
        setDecibel(randomDb);
        if (randomDb > threshold) {
          setAlarmCount(c => c + 1);
          const randomTask = punishments[Math.floor(Math.random() * punishments.length)];
          setCurrentPunishment(randomTask);
        }
      }, 800);
    } else {
      setDecibel(15);
    }
    return () => clearInterval(interval);
  }, [isMonitoring, threshold]);

  return (
    <div className="space-y-6 text-slate-300 text-left">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h5 className="font-bold text-sm text-white">自习室分贝静音监测 (Classroom Silencer)</h5>
          <p className="text-xs text-slate-400">设置噪音分贝阈值。如果现场音量超过限定，将触发极客趣味小惩罚！</p>
        </div>
        <button 
          onClick={() => setIsMonitoring(!isMonitoring)}
          className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            isMonitoring ? 'bg-red-600/20 border-red-500/40 text-red-300' : 'bg-pink-600 border-pink-500 text-white'
          }`}
        >
          {isMonitoring ? '■ 关闭分贝监测' : '▶ 开启分贝监测'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-[#040307] border border-slate-900 rounded-2xl p-6 flex flex-col items-center justify-center space-y-6 relative h-72">
          
          <div className="text-center">
            <span className="text-slate-500 text-[10px] font-mono tracking-widest uppercase">Current Volume</span>
            <div className="flex items-baseline justify-center gap-1.5 mt-2">
              <span className={`text-6xl font-black font-mono transition-colors duration-300 ${decibel > threshold ? 'text-red-500 animate-bounce' : 'text-emerald-400'}`}>
                {decibel}
              </span>
              <span className="text-sm font-mono text-slate-500">dB</span>
            </div>
          </div>

          <div className="flex items-end gap-1.5 h-16 w-full max-w-sm">
            {Array.from({ length: 15 }).map((_, i) => {
              const active = isMonitoring && decibel > (15 + i * 4);
              const height = isMonitoring ? Math.min(100, (decibel / 80) * 100 * (0.4 + Math.random() * 0.6)) : 10;
              return (
                <div 
                  key={i} 
                  style={{ height: `${height}%` }}
                  className={`flex-1 rounded-full transition-all duration-300 ${
                    active 
                      ? decibel > threshold ? 'bg-red-500 shadow-md shadow-red-500/30' : 'bg-emerald-500' 
                      : 'bg-slate-800'
                  }`}
                />
              );
            })}
          </div>

          {decibel > threshold && (
            <div className="absolute top-3 right-3 bg-red-950/80 border border-red-500/40 rounded-full px-2.5 py-0.5 text-[9px] font-mono font-medium text-red-400 animate-pulse">
              ⚠️ OVER THRESHOLD
            </div>
          )}
        </div>

        <div className="md:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-5">
          <h5 className="font-bold text-xs text-slate-400 tracking-wider font-mono">SETTING & ALARM 设置</h5>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-500">报警阈值 (Threshold)</span>
                <span className="text-pink-400 font-bold">{threshold} dB</span>
              </div>
              <input 
                type="range" 
                min="40" max="90" 
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1 font-mono text-xs">
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span className="text-slate-500">报警次数</span>
                <span className="text-red-400 font-bold">{alarmCount} 次</span>
              </div>
            </div>

            {currentPunishment && (
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl space-y-1">
                <p className="text-[10px] text-red-400 font-mono tracking-widest uppercase font-bold">🎯 触发静音惩罚任务：</p>
                <p className="text-xs font-semibold text-slate-200">{currentPunishment}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Project 10 Interactive Simulator: Nano Banana Gallery
// ----------------------------------------------------
function BananaSimulator() {
  const [prompt, setPrompt] = useState('An abstract digital banana looking like a hyper-modern neon glowing sculpture on black marble, cyber-aesthetic, 4k');
  const [generating, setGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageStyle, setImageStyle] = useState<'neon' | 'cyberpunk' | 'vibe'>('neon');

  const startGenerating = () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      if (imageStyle === 'neon') {
        setImageUrl('https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600&auto=format&fit=crop');
      } else if (imageStyle === 'cyberpunk') {
        setImageUrl('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop');
      } else {
        setImageUrl('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop');
      }
    }, 2500);
  };

  return (
    <div className="space-y-6 text-slate-300 text-left">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h5 className="font-bold text-sm text-white">Nano Banana 专属生图画廊 (Infinite AI Generator)</h5>
          <p className="text-xs text-slate-400">基于 Nano Banana 驱动的不限次数 AI 绘画沙盒。写下你的创意，一键开启创作。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 flex flex-col gap-4">
          <div className="flex gap-2 p-1 bg-slate-900 border border-slate-800 rounded-xl items-center">
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="输入画作的提示词（比如：霓虹香蕉，赛博朋克...）"
              className="flex-1 bg-transparent border-0 outline-none p-2.5 text-xs text-white placeholder-slate-600 font-sans"
            />
            <button 
              onClick={startGenerating}
              disabled={generating}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 border border-pink-500/20 text-white hover:opacity-90 rounded-lg text-xs font-bold disabled:opacity-50 shrink-0 cursor-pointer transition-all"
            >
              {generating ? '🎨 AI生图中...' : 'AI 绘画'}
            </button>
          </div>

          <div className="h-64 rounded-2xl bg-[#040307] border border-slate-900 overflow-hidden relative flex items-center justify-center p-4">
            {generating ? (
              <div className="flex flex-col items-center gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-full border-4 border-pink-500 border-t-transparent animate-spin" />
                <span className="text-xs font-mono text-pink-400 tracking-wider">正在加载扩散算法与降噪网络 (Sampling & Denoising)...</span>
              </div>
            ) : imageUrl ? (
              <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src={imageUrl} 
                  alt="AI Generated" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono border border-slate-800 text-slate-300 max-w-xs truncate">
                  Prompt: {prompt}
                </div>
              </div>
            ) : (
              <div className="text-center space-y-2 max-w-xs">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mx-auto">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <p className="text-xs text-slate-500">点击顶部的“AI 绘画”按钮，激发 Nano Banana 模型输出极高质量的流体美学作品。</p>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h5 className="font-bold text-xs text-slate-400 tracking-wider font-mono">ART STYLE 画风模型</h5>
          
          <div className="grid grid-cols-1 gap-2">
            <button 
              onClick={() => setImageStyle('neon')}
              className={`py-2 px-3.5 rounded-xl border text-xs font-bold font-sans text-left transition-all cursor-pointer ${
                imageStyle === 'neon' ? 'bg-purple-950/40 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              🌟 Glowing Neon Space (荧光太空)
            </button>
            <button 
              onClick={() => setImageStyle('cyberpunk')}
              className={`py-2 px-3.5 rounded-xl border text-xs font-bold font-sans text-left transition-all cursor-pointer ${
                imageStyle === 'cyberpunk' ? 'bg-purple-950/40 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              🌌 Cyberpunk Grid (赛博极客网格)
            </button>
            <button 
              onClick={() => setImageStyle('vibe')}
              className={`py-2 px-3.5 rounded-xl border text-xs font-bold font-sans text-left transition-all cursor-pointer ${
                imageStyle === 'vibe' ? 'bg-purple-950/40 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              🎨 Abstract Fluid Aesthetic (流体写生)
            </button>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-[10px] text-slate-500 leading-relaxed">
            [MODEL CARD]<br />
            Base: Nano Banana v3.2<br />
            Euler a Sampler / 25 steps<br />
            Free Token Limit: Unlimited ⚡
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// Project 11 Interactive Simulator: SVG Painter
// ----------------------------------------------------
function SvgPainterSimulator() {
  const [selectedIcon, setSelectedIcon] = useState<'search' | 'heart' | 'check' | 'terminal'>('terminal');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [iconColor, setIconColor] = useState('#ec4899');
  const [iconSize, setIconSize] = useState(64);

  const getSvgCode = () => {
    if (selectedIcon === 'search') {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="11" cy="11" r="8"></circle>
  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
</svg>`;
    } else if (selectedIcon === 'heart') {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
</svg>`;
    } else if (selectedIcon === 'check') {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="20 6 9 17 4 12"></polyline>
</svg>`;
    } else {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="${iconColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="4 17 10 11 4 5"></polyline>
  <line x1="12" y1="19" x2="20" y2="19"></line>
</svg>`;
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(getSvgCode());
    alert("SVG 代码已成功拷贝至剪贴板！📋");
  };

  return (
    <div className="space-y-6 text-slate-300 text-left">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h5 className="font-bold text-sm text-white">SVG 矢量图标自动生成器 (Professional SVG Painter)</h5>
          <p className="text-xs text-slate-400">零代码实时产出规范干净的矢量 SVG 图标代码。可在右侧修改尺寸、线宽及填充颜色并一键拷贝。</p>
        </div>
        <button 
          onClick={copyCode}
          className="px-4 py-1.5 rounded-lg bg-pink-600 border border-pink-500 text-white hover:bg-pink-500 text-xs font-bold cursor-pointer flex items-center gap-1.5 shrink-0 transition-all"
        >
          <Code className="w-3.5 h-3.5" /> 拷贝 SVG 代码
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h5 className="font-bold text-xs text-slate-400 tracking-wider font-mono">SELECT ICON 选择图标</h5>
          
          <div className="grid grid-cols-2 gap-2 font-sans text-xs">
            <button 
              onClick={() => setSelectedIcon('terminal')}
              className={`py-2 px-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                selectedIcon === 'terminal' ? 'bg-purple-950/40 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              Terminal Console
            </button>
            <button 
              onClick={() => setSelectedIcon('search')}
              className={`py-2 px-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                selectedIcon === 'search' ? 'bg-purple-950/40 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              Search Lens
            </button>
            <button 
              onClick={() => setSelectedIcon('heart')}
              className={`py-2 px-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                selectedIcon === 'heart' ? 'bg-purple-950/40 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              Favorite Heart
            </button>
            <button 
              onClick={() => setSelectedIcon('check')}
              className={`py-2 px-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                selectedIcon === 'check' ? 'bg-purple-950/40 border-purple-500 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              Verify Check
            </button>
          </div>

          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Stroke Width (描边粗细)</span>
                <span>{strokeWidth}px</span>
              </div>
              <input 
                type="range" 
                min="1" max="4" step="0.5"
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Icon Size (图标尺寸)</span>
                <span>{iconSize}px</span>
              </div>
              <input 
                type="range" 
                min="24" max="120" step="4"
                value={iconSize}
                onChange={(e) => setIconSize(Number(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-mono block">Color Palette (主题色)</span>
              <div className="flex gap-2">
                {['#ec4899', '#8b5cf6', '#10b981', '#f59e0b', '#3b82f6'].map((color) => (
                  <button 
                    key={color} 
                    onClick={() => setIconColor(color)}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
                      iconColor === color ? 'border-white scale-110' : 'border-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#040307] border border-slate-900 rounded-2xl flex flex-col items-center justify-center p-6 min-h-[220px]">
            <span className="text-slate-500 text-[10px] font-mono tracking-widest uppercase mb-4">Vector Preview</span>
            <div className="flex-1 flex items-center justify-center">
              <div dangerouslySetInnerHTML={{ __html: getSvgCode() }} />
            </div>
          </div>

          <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-4 flex flex-col justify-between min-h-[220px]">
            <span className="text-slate-500 text-[10px] font-mono tracking-widest uppercase mb-2">Code Viewer</span>
            <pre className="text-[10px] text-purple-400 font-mono whitespace-pre-wrap leading-normal break-all p-3 bg-black/60 rounded-xl border border-slate-800 flex-1 overflow-y-auto">
              {getSvgCode()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
