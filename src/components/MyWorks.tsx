import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, ExternalLink, Code, Sparkles, X, Terminal, Maximize2, 
  Send, Compass, Play, RotateCcw, Volume2, Flame, RefreshCcw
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
          这是一些探索高交互设计和前端性能极限的 Vibe Coding 创意写生，可点击 Live Demo 进入独立虚拟沙盒。
        </p>
      </div>

      {/* Projects Grid (Image 4 representation) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {WORKS.map((work) => {
          return (
            <div 
              key={work.id}
              className="group rounded-3xl border border-slate-800/80 bg-slate-950/40 hover:border-purple-500/30 overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card Header Illustration / Image slot */}
              <div className="relative aspect-[16/10] bg-slate-900 border-b border-slate-900 overflow-hidden p-4 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center">
                  
                  {/* Subtle Background grids */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.06),transparent_60%)]" />
                  
                  {/* Custom Graphic Icons per Project */}
                  <div className="flex flex-col items-center gap-2 z-10 text-center">
                    {work.id === 'w1' ? (
                      <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 animate-pulse">
                        <Sparkles className="w-7 h-7" />
                      </div>
                    ) : work.id === 'w2' ? (
                      <div className="w-14 h-14 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                        <Volume2 className="w-7 h-7 animate-bounce" />
                      </div>
                    ) : work.id === 'w3' ? (
                      <div className="w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Terminal className="w-7 h-7" />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                        <Compass className="w-7 h-7" />
                      </div>
                    )}
                    <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">{work.vibeFactor}</span>
                  </div>

                </div>

                {/* Cover Float Glow Header */}
                <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-800/80 rounded-full px-2.5 py-0.5 text-[9px] font-mono font-medium tracking-wide text-slate-300">
                  {work.featured ? '★ FEATURED' : 'EXPERIMENTAL'}
                </div>
              </div>

              {/* Card Details Body (Image 4 layout) */}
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
                    <a 
                      href={work.githubUrl} 
                      target="_blank" 
                      referrerPolicy="no-referrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white font-mono transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code Repository</span>
                    </a>

                    <button 
                      onClick={() => setActiveDemo(work)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-800 hover:border-pink-500/30 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xs shadow-md shadow-pink-500/5 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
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
                {activeDemo.id !== 'w1' && activeDemo.id !== 'w2' && activeDemo.id !== 'w3' && (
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

    const newLogs = [...logs, `visitor@meiziya:~$ ${cleanCmd}`];

    // Command Parser
    const cmdLower = cleanCmd.toLowerCase();
    if (cmdLower === '/help') {
      newLogs.push('System options listed below:');
      newLogs.push('  /about       - Describe the architecture designer @MeiZiYa');
      newLogs.push('  /skills      - Inspect verified technical competence matrix');
      newLogs.push('  /vibe        - Toggle terminal matrix code visual trigger');
      newLogs.push('  /clear       - Clear current system visual terminal buffer');
    } else if (cmdLower === '/about') {
      newLogs.push('Designer Identity: MeiZiYa (梅子呀)');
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
        <span className="pl-3.5 text-pink-400 font-bold shrink-0">visitor@meiziya:~$</span>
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
