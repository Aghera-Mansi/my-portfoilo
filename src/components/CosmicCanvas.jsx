import React, { useEffect, useRef } from 'react';

const CosmicCanvas = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, lastX: -1000, lastY: -1000, velocity: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let stars = [];
    let sparks = [];
    
    // Theme-compatible colors
    const sparkColors = [
      '188, 90%, 50%',  // Cyan (--color-primary)
      '263, 90%, 65%',  // Violet (--color-secondary)
      '330, 95%, 60%',  // Pink (--color-accent)
    ];

    // Resize handler
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    // Initialize background floating stars (Cosmic Dust)
    const initStars = () => {
      stars = [];
      const density = Math.floor((canvas.width * canvas.height) / 18000);
      const starCount = Math.max(40, Math.min(density, 120)); // Keep between 40 and 120 stars

      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.8 + 0.4,
          speedX: (Math.random() - 0.5) * 0.12,
          speedY: (Math.random() - 0.5) * 0.12,
          alpha: Math.random() * 0.6 + 0.2,
          fadeSpeed: (Math.random() - 0.5) * 0.005,
          shimmerRate: Math.random() * 0.02 + 0.005,
          phase: Math.random() * Math.PI * 2
        });
      }
    };

    // Spark Particle Class equivalent structure
    const createSpark = (x, y, vx, vy, color, size = null) => {
      return {
        x,
        y,
        size: size || Math.random() * 4 + 2,
        speedX: vx,
        speedY: vy,
        color,
        alpha: 1.0,
        decay: Math.random() * 0.015 + 0.01, // slow fade
        gravity: -0.02 - Math.random() * 0.03, // float upwards like heat sparks
        friction: 0.98
      };
    };

    // Click burst effect
    const triggerClickBurst = (x, y) => {
      const burstCount = Math.random() * 15 + 30; // 30-45 sparks
      for (let i = 0; i < burstCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = Math.random() * 5 + 2.5;
        const vx = Math.cos(angle) * force;
        const vy = Math.sin(angle) * force;
        const color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        const size = Math.random() * 5 + 2.5;
        sparks.push(createSpark(x, y, vx, vy, color, size));
      }
    };

    // Set initial size
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track mouse & calculate speed/velocity
    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const mouse = mouseRef.current;

      if (mouse.lastX !== -1000) {
        const dx = x - mouse.lastX;
        const dy = y - mouse.lastY;
        mouse.velocity = Math.sqrt(dx * dx + dy * dy);
      }

      mouse.x = x;
      mouse.y = y;
      mouse.lastX = x;
      mouse.lastY = y;

      // Spawn trail sparks based on velocity
      const spawnRate = Math.min(Math.floor(mouse.velocity / 3) + 1, 5);
      for (let i = 0; i < spawnRate; i++) {
        // Spread sparks around mouse position slightly
        const offsetX = (Math.random() - 0.5) * 8;
        const offsetY = (Math.random() - 0.5) * 8;
        
        // Throw particles slightly opposite of mouse velocity
        const angle = Math.random() * Math.PI * 2;
        const randomForce = Math.random() * 0.8;
        const vx = (mouse.lastX - x) * 0.15 + Math.cos(angle) * randomForce;
        const vy = (mouse.lastY - y) * 0.15 + Math.sin(angle) * randomForce;

        const color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        sparks.push(createSpark(x + offsetX, y + offsetY, vx, vy, color));
      }
    };

    const handleMouseDown = (e) => {
      triggerClickBurst(e.clientX, e.clientY);
    };

    // Mobile / Touch support: spawn sparks on touch move
    const handleTouchMove = (e) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      const x = touch.clientX;
      const y = touch.clientY;
      const mouse = mouseRef.current;

      mouse.x = x;
      mouse.y = y;
      
      // Spawn touch sparks
      const color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
      sparks.push(createSpark(x, y, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, color));
    };

    const handleTouchStart = (e) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      triggerClickBurst(touch.clientX, touch.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    // Animation loop
    const animate = (timestamp) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // --- 1. Draw Ambient Floating Space Stars ---
      stars.forEach((star) => {
        // Shimmer effect
        star.phase += star.shimmerRate;
        const shimmerAlpha = star.alpha * (0.6 + 0.4 * Math.sin(star.phase));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${shimmerAlpha})`;
        ctx.shadowBlur = star.size > 1.2 ? 6 : 0;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow

        // Move stars slowly
        star.x += star.speedX;
        star.y += star.speedY;

        // Wrap around borders
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;
      });

      // --- 2. Draw Interactive Sparks ---
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];

        // Apply custom physics: friction, gravity, velocity updates
        p.speedX *= p.friction;
        p.speedY *= p.friction;
        p.speedY += p.gravity; // Float upwards
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha -= p.decay;

        // Remove decayed sparks
        if (p.alpha <= 0 || p.size <= 0.1) {
          sparks.splice(i, 1);
          continue;
        }

        // Draw glowing particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        // Radial glowing gradient for realism
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        gradient.addColorStop(0, `hsla(${p.color}, ${p.alpha})`);
        gradient.addColorStop(0.3, `hsla(${p.color}, ${p.alpha * 0.8})`);
        gradient.addColorStop(1, `hsla(${p.color}, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.shadowBlur = p.size > 4 ? 8 : 4;
        ctx.shadowColor = `hsla(${p.color}, ${p.alpha * 0.8})`;
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] w-full h-full opacity-70 mix-blend-screen"
      style={{ backfaceVisibility: 'hidden' }}
    />
  );
};

export default CosmicCanvas;
