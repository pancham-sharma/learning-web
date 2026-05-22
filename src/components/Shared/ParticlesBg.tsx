import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';

export const ParticlesBg: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useApp();
  const [isDark, setIsDark] = useState(theme === 'dark');

  useEffect(() => {
    setIsDark(theme === 'dark');
  }, [theme]);

  useEffect(() => {
    if (!isDark) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }> = [];

    const particleCount = Math.min(45, Math.floor((width * height) / 32000));
    const colors = [
      'rgba(108, 99, 255, 0.15)', // primary
      'rgba(6, 182, 212, 0.15)',  // cyan
      'rgba(167, 139, 250, 0.12)'  // light purple
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let mouse = { x: -9999, y: -9999 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw each particle
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Boundary reflection
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Connect to mouse if close
        if (mouse.x > 0) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(108, 99, 255, ${0.1 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }

        // Connect to neighboring particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.06 * (1 - dist / 80)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <>
      {/* Drifting mesh glow blobs (Dark Mode Only) */}
      {isDark && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
          {/* Cyan drifting blob */}
          <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-gradient-radial from-accent-cyan/15 to-transparent blur-[100px] opacity-60 pointer-events-none animate-float-slow" />
          
          {/* Purple drifting blob */}
          <div className="absolute bottom-[20%] right-[15%] w-[600px] h-[600px] rounded-full bg-gradient-radial from-primary/10 to-transparent blur-[120px] opacity-70 pointer-events-none animate-float-medium" />
        </div>
      )}
      
      {/* Light Mode subtle tint base */}
      {!isDark && (
        <div className="fixed inset-0 bg-gradient-to-br from-[#F8F7FF] to-[#EEF2FF] pointer-events-none z-[0]" />
      )}

      {/* Interactive canvas particles network (Dark Mode Only) */}
      {isDark && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-[2] w-full h-full block"
        />
      )}
    </>
  );
};
export default ParticlesBg;
