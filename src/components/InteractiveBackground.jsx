import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const InteractiveBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let animationFrameId;
    let particles = [];

    // Physics constants
    const FRICTION = 0.9;
    const MOUSE_RADIUS = 150;
    const MOUSE_FORCE = 2.5;

    let mouse = { x: -1000, y: -1000 };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 1.5; // Drift velocity
        this.vy = (Math.random() - 0.5) * 1.5;
        this.radius = Math.random() * 3 + 2; // Size
        this.baseX = x; // Anchor for heavy drift
        this.baseY = y;
        this.mass = this.radius; // Heavier particles move slower
      }

      update() {
        // 1. Mouse Interaction (Repulsion)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_RADIUS) {
          // Strong repulsion force
          const forceDirectionX = dx / dist;
          const forceDirectionY = dy / dist;
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          
          // Apply impulse away from mouse
          // Heavier particles (larger radius) are harder to push? 
          // Actually usually visual trick is everything pushes
          const push = force * MOUSE_FORCE;
          
          this.vx -= forceDirectionX * push;
          this.vy -= forceDirectionY * push;
        }

        // 2. Base Return (Drift back to chaos)
         // Instead of returning to a grid, let them float but dampen speed
         // This is more "space" like
        
        // 3. Physics Integration
        this.x += this.vx;
        this.y += this.vy;

        // Friction (Dampening)
        this.vx *= FRICTION;
        this.vy *= FRICTION;

        // 4. Boundary bounce
        if (this.x < 0) { this.x = 0; this.vx *= -1; }
        if (this.x > width) { this.x = width; this.vx *= -1; }
        if (this.y < 0) { this.y = 0; this.vy *= -1; }
        if (this.y > height) { this.y = height; this.vy *= -1; }
      }

      draw() {
        ctx.fillStyle = '#94a3b8'; // Slate-400
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const particleCount = (width * height) / 8000; // Moderate density
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(Math.random() * width, Math.random() * height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Advanced: Draw lines between nearby particles for "web" or structure?
      // User asked for "dots animation".
      // Let's stick to simple heavy dots first.
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Optional: Draw connections if close
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)'; // Very faint lines
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
           const dx = particles[i].x - particles[j].x;
           const dy = particles[i].y - particles[j].y;
           const dist = Math.sqrt(dx * dx + dy * dy);
           if (dist < 100) {
               ctx.beginPath();
               ctx.moveTo(particles[i].x, particles[i].y);
               ctx.lineTo(particles[j].x, particles[j].y);
               ctx.stroke();
           }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    
    handleResize();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <Box
        sx={{
            position: 'fixed',
            top: 0, 
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: -1,
            pointerEvents: 'none',
            background: 'linear-gradient(to bottom, #f8fafc, #e2e8f0)' // Solid subtle gradient
        }}
    >
        <canvas ref={canvasRef} style={{ display: 'block' }} />
    </Box>
  );
};

export default InteractiveBackground;
