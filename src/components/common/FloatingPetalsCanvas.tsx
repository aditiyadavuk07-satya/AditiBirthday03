import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  color: string;
  swaySpeed: number;
  swayOffset: number;
}

interface Butterfly {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  angle: number;
  wingAngle: number;
  wingSpeed: number;
  color: string;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
}

export const FloatingPetalsCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = window.innerWidth < 768;
    const petalCount = isMobile ? 18 : 32;
    const butterflyCount = isMobile ? 3 : 6;
    const starCount = isMobile ? 30 : 50;

    // Rose Pink & Blush palette
    const petalColors = [
      'rgba(251, 113, 153, ',  // rose pink
      'rgba(244, 63, 117, ',   // vivid rose
      'rgba(253, 164, 191, ',  // blush pink
      'rgba(254, 205, 220, ',  // baby pink
      'rgba(254, 217, 204, ',  // soft peach
    ];

    const petals: Petal[] = [];
    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 8 + 6,
        speedX: Math.random() * 0.6 - 0.3,
        speedY: Math.random() * 0.7 + 0.3,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.5 + 0.3,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayOffset: Math.random() * Math.PI * 2,
      });
    }

    const butterflies: Butterfly[] = [];
    for (let i = 0; i < butterflyCount; i++) {
      butterflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 6 + 10,
        speedX: Math.random() * 0.8 + 0.4,
        speedY: (Math.random() - 0.5) * 0.6,
        angle: 0,
        wingAngle: 0,
        wingSpeed: Math.random() * 0.15 + 0.18,
        color: i % 2 === 0 ? 'rgba(244, 63, 117, 0.7)' : 'rgba(217, 164, 148, 0.75)',
      });
    }

    const stars: Star[] = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let tick = 0;

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw glowing stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.alpha += Math.sin(tick * star.twinkleSpeed) * 0.01;
        const boundedAlpha = Math.max(0.15, Math.min(0.85, star.alpha));

        ctx.fillStyle = `rgba(251, 113, 153, ${boundedAlpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw drifting rose petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick * p.swaySpeed + p.swayOffset) * 0.7;
        p.rotation += p.rotSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);

        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.quadraticCurveTo(p.size * 0.85, -p.size * 0.2, 0, p.size);
        ctx.quadraticCurveTo(-p.size * 0.85, -p.size * 0.2, 0, -p.size);

        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();

        ctx.restore();
      }

      // 3. Draw delicate fluttering butterflies
      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];
        b.x += b.speedX;
        b.y += b.speedY + Math.sin(tick * 0.04 + i) * 0.8;
        b.wingAngle += b.wingSpeed;

        if (b.x > width + 40) {
          b.x = -40;
          b.y = Math.random() * height;
        }

        const flap = Math.abs(Math.sin(b.wingAngle));

        ctx.save();
        ctx.translate(b.x, b.y);

        // Draw Left Wing
        ctx.save();
        ctx.scale(flap, 1);
        ctx.beginPath();
        ctx.ellipse(-b.size * 0.5, -b.size * 0.3, b.size * 0.6, b.size * 0.8, -0.2, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.restore();

        // Draw Right Wing
        ctx.save();
        ctx.scale(flap, 1);
        ctx.beginPath();
        ctx.ellipse(b.size * 0.5, -b.size * 0.3, b.size * 0.6, b.size * 0.8, 0.2, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.restore();

        // Butterfly tiny center body
        ctx.fillStyle = 'rgba(109, 59, 92, 0.6)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 1.5, b.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-75"
      aria-hidden="true"
    />
  );
};
