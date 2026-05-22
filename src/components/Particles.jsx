import { useRef, useEffect } from 'react';

export default function Particles({ theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const particleCount = 120; // Number of particles
    const maxDistance = 150; // Distance to connect particles

    const resize = () => {
      // Set canvas size to parent container size
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.radius = Math.random() * 2 + 0.5;
      }

      update() {
        const isMobile = window.innerWidth < 768;
        const speedFactor = isMobile ? 0.3 : 1.0;
        
        this.x += this.vx * speedFactor;
        this.y += this.vy * speedFactor;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }

      draw() {
        const isMobile = window.innerWidth < 768;
        const opacityFactor = isMobile ? 0.5 : 1.0;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = theme === 'light' ? `rgba(0, 0, 0, ${0.7 * opacityFactor})` : `rgba(255, 255, 255, ${0.7 * opacityFactor})`;
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Interactive mouse
    let mouse = { x: null, y: null };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      // Clear canvas with a very slight fade for a smooth trail effect
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particleCount; i++) {
        particles[i].update();
        particles[i].draw();

        // Connect particles to each other
        for (let j = i; j < particleCount; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            ctx.beginPath();
            const isMobile = window.innerWidth < 768;
            const opacityFactor = isMobile ? 0.5 : 1.0;
            // Opacity based on distance and mobile factor
            const opacity = (1 - (distance / maxDistance)) * opacityFactor;
            ctx.strokeStyle = theme === 'light' 
              ? `rgba(0, 0, 0, ${opacity * 0.5})` 
              : `rgba(255, 255, 255, ${opacity * 0.5})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }

        // Connect particles to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < maxDistance + 50) {
            ctx.beginPath();
            const opacity = 1 - (distance / (maxDistance + 50));
            // Use brand tech-accent color (#0066FF) for mouse interaction
            ctx.strokeStyle = `rgba(0, 102, 255, ${opacity * 0.8})`;
            ctx.lineWidth = 1.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
            
            // Slightly pull particles towards mouse
            particles[i].x -= dx * 0.005;
            particles[i].y -= dy * 0.005;
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full" 
      style={{ 
        background: theme === 'light' ? 'transparent' : 'linear-gradient(to bottom, #050505, #121212)' 
      }}
    />
  );
}
