import React, { useEffect, useRef } from 'react';

export default function InteractiveGrid() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    
    // Set proper canvas resolution for Retina screens
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Grid spacing configurations
    const spacing = 28;
    let cols = Math.floor(width / spacing) + 2;
    let rows = Math.floor(height / spacing) + 2;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        if (width === 0 || height === 0) continue;

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
        
        cols = Math.floor(width / spacing) + 2;
        rows = Math.floor(height / spacing) + 2;
      }
    });
    resizeObserver.observe(container);

    let animationFrameId: number;
    let time = 0;

    // Direct 60fps render loop
    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Mouse properties
      const mouse = mouseRef.current;
      const maxDistance = 120; // Radius of mouse interactive force

      // Pre-calculate dot state matrix so we can draw grids and clean connecting web lines
      const points: { x: number; y: number; originalX: number; originalY: number; opacity: number; size: number }[][] = [];

      for (let c = 0; c < cols; c++) {
        points[c] = [];
        for (let r = 0; r < rows; r++) {
          // Centering the grid slightly
          const baseX = (c - 0.5) * spacing;
          const baseY = (r - 0.5) * spacing;

          // Subtle waving 3D fluid simulation formula
          const waveX = Math.sin(time + baseX * 0.01 + baseY * 0.005) * 4;
          const waveY = Math.cos(time + baseY * 0.01 + baseX * 0.005) * 4;

          let targetX = baseX + waveX;
          let targetY = baseY + waveY;

          // Check mouse interaction
          let opacity = 0.22;
          let size = 1.5;

          if (mouse.active) {
            const dx = mouse.x - targetX;
            const dy = mouse.y - targetY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
              const force = (maxDistance - distance) / maxDistance;
              // Push points away from mouse cursor gently
              const angle = Math.atan2(dy, dx);
              targetX -= Math.cos(angle) * force * 15;
              targetY -= Math.sin(angle) * force * 15;

              // Enhance size & glowing opacity near mouse
              opacity = 0.22 + force * 0.58;
              size = 1.5 + force * 1.8;
            }
          }

          points[c][r] = {
            x: targetX,
            y: targetY,
            originalX: baseX,
            originalY: baseY,
            opacity,
            size
          };
        }
      }

      // Draw subtle web connecting grid lines (若隐若现, very clean Linear style)
      ctx.lineWidth = 1.0;
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const pt = points[c][r];

          // Connect to right peer
          if (c < cols - 1) {
            const rightPt = points[c + 1][r];
            const avgOpacity = (pt.opacity + rightPt.opacity) * 0.16;
            ctx.strokeStyle = `rgba(168, 85, 247, ${avgOpacity})`; // Purple theme
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(rightPt.x, rightPt.y);
            ctx.stroke();
          }

          // Connect to bottom peer
          if (r < rows - 1) {
            const bottomPt = points[c][r + 1];
            const avgOpacity = (pt.opacity + bottomPt.opacity) * 0.16;
            ctx.strokeStyle = `rgba(168, 85, 247, ${avgOpacity})`; 
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(bottomPt.x, bottomPt.y);
            ctx.stroke();
          }
        }
      }

      // Draw neat grid dots
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const pt = points[c][r];

          // Glow gradient effect if mouse makes it highlight
          if (pt.size > 1.8) {
            ctx.shadowBlur = 4;
            ctx.shadowColor = '#ec4899'; // Hot Pink shadow
          } else {
            ctx.shadowBlur = 0;
          }

          ctx.fillStyle = `rgba(236, 72, 153, ${pt.opacity})`; // Pink theme
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      
      // Clean shadow states for subsequent operations
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current.x = e.touches[0].clientX - rect.left;
        mouseRef.current.y = e.touches[0].clientY - rect.top;
        mouseRef.current.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handleTouchEnd);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div 
      id="home-canvas-interactive-wrapper" 
      ref={containerRef}
      className="relative w-full h-full min-h-[300px] flex items-center justify-center bg-[#07050b]/20 select-none overflow-hidden"
    >
      <canvas
        id="matrix-interactive-grid-canvas"
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block cursor-crosshair z-0"
      />
    </div>
  );
}
