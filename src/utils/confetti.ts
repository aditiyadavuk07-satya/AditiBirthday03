import confetti from 'canvas-confetti';

export function fireRosePetals() {
  const duration = 3.5 * 1000;
  const animationEnd = Date.now() + duration;

  // Romantic Rose Pink, Blush, Baby Pink, Rose Gold, Warm White palette
  const colors = ['#f43f75', '#fb7199', '#fecddc', '#e0a899', '#ffffff', '#fda4bf'];

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 28;

    confetti({
      particleCount,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.7 },
      colors,
      ticks: 200,
      gravity: 0.8,
      scalar: 1.15,
      drift: 0.1,
      shapes: ['circle']
    });
    confetti({
      particleCount,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.7 },
      colors,
      ticks: 200,
      gravity: 0.8,
      scalar: 1.15,
      drift: -0.1,
      shapes: ['circle']
    });
  }, 250);
}

export function fireHeartExplosion() {
  const count = 120;
  const defaults = {
    origin: { y: 0.6 },
    colors: ['#f43f75', '#fb7199', '#fbcfe8', '#e0a899', '#ffffff']
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, {
    spread: 30,
    startVelocity: 55,
  });
  fire(0.2, {
    spread: 65,
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 1.25
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.4
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
}
