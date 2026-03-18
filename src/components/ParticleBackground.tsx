"use client";

import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 38;

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width  = window.innerWidth;
    let height = window.innerHeight;
    let rafId: number;

    canvas.width  = width;
    canvas.height = height;

    // Each particle
    type Particle = {
      x:       number;
      y:       number;
      size:    number;
      speedY:  number;
      speedX:  number;
      opacity: number;
      pulse:   number;
      pulseSpeed: number;
    };

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:          Math.random() * width,
      y:          Math.random() * height,
      size:       Math.random() * 1.5 + 0.3,
      speedY:     -(Math.random() * 0.25 + 0.08),  // very slow upward
      speedX:     (Math.random() - 0.5) * 0.12,    // slight horizontal drift
      opacity:    Math.random() * 0.25 + 0.04,
      pulse:      Math.random() * Math.PI * 2,      // phase offset
      pulseSpeed: Math.random() * 0.008 + 0.003,   // breathing speed
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        // Breathing opacity
        p.pulse += p.pulseSpeed;
        const breathe = Math.sin(p.pulse) * 0.08;
        const finalOpacity = Math.max(0, Math.min(1, p.opacity + breathe));

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity})`;
        ctx.fill();

        // Move
        p.y += p.speedY;
        p.x += p.speedX;

        // Wrap around — respawn at bottom when reaching top
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10)      p.x = width  + 10;
        if (p.x > width + 10) p.x = -10;
      });

      rafId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width  = window.innerWidth;
      height = window.innerHeight;
      canvas.width  = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      aria-hidden="true"
    />
  );
}
