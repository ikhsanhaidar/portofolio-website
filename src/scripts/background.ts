/** Latar partikel canvas (port dari InteractiveBackground.astro). Mengembalikan fungsi pembersih untuk useEffect. */
export function initializeBackground(): () => void {
  const scene = document.querySelector<HTMLElement>('[data-background-scene]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-background-canvas]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-background-toggle]');
  const context = canvas?.getContext('2d');
  if (!scene || !canvas || !toggle || !context) return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const label = toggle.querySelector('[data-background-label]');
  type Particle = { x: number; y: number; vx: number; vy: number };
  let particles: Particle[] = [];
  let width = 0,
    height = 0,
    frame = 0,
    last = 0;
  let paused = false,
    suspended = false;
  const normalMode = () => document.documentElement.dataset.portfolioMode === 'normal';
  const pointer = { x: 0, y: 0, active: false };

  function draw(delta = 0) {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    const interactive = pointer.active && finePointer.matches && !reduced.matches && !paused && !normalMode();
    if (interactive) {
      const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
      glow.addColorStop(0, 'rgba(88, 213, 143, 0.075)');
      glow.addColorStop(1, 'rgba(88, 213, 143, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);
    }
    const positions = particles.map(particle => {
      particle.x = (particle.x + particle.vx * delta + width) % width;
      particle.y = (particle.y + particle.vy * delta + height) % height;
      let x = particle.x,
        y = particle.y;
      if (interactive) {
        const distance = Math.hypot(pointer.x - x, pointer.y - y);
        const pull = Math.max(0, 1 - distance / 220) * 0.09;
        x += (pointer.x - x) * pull;
        y += (pointer.y - y) * pull;
      }
      return { x, y };
    });
    positions.forEach((point, index) => {
      for (let next = index + 1; next < positions.length; next++) {
        const other = positions[next];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);
        if (distance < 165) {
          context!.strokeStyle = `rgba(112, 186, 143, ${(1 - distance / 165) * 0.17})`;
          context!.lineWidth = 0.7;
          context!.beginPath();
          context!.moveTo(point.x, point.y);
          context!.lineTo(other.x, other.y);
          context!.stroke();
        }
      }
      context!.fillStyle = 'rgba(120, 215, 162, .42)';
      context!.beginPath();
      context!.arc(point.x, point.y, index % 5 === 0 ? 1.6 : 1, 0, Math.PI * 2);
      context!.fill();
    });
  }

  function animate(time: number) {
    frame = 0;
    if (reduced.matches) {
      sync();
      return;
    }
    if (paused || normalMode() || document.hidden || suspended) return;
    if (!last || time - last >= 1000 / 30) {
      draw(last ? Math.min(time - last, 70) : 0);
      last = time;
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    pointer.active = false;
    const state = reduced.matches
      ? 'reduced'
      : paused || normalMode() || document.hidden || suspended
        ? 'paused'
        : 'running';
    scene!.dataset.state = canvas!.dataset.state = toggle!.dataset.state = state;
    toggle!.hidden = reduced.matches || normalMode();
    toggle!.setAttribute('aria-pressed', String(paused));
    const text = (paused ? toggle!.dataset.resumeLabel : toggle!.dataset.pauseLabel) || '';
    toggle!.setAttribute('aria-label', text);
    toggle!.title = text;
    if (label) label.textContent = text;
    draw();
    if (state === 'running') frame = requestAnimationFrame(animate);
  }

  function resize() {
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.round(width * ratio);
    canvas!.height = Math.round(height * ratio);
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(finePointer.matches ? 66 : 24, Math.max(16, Math.floor((width * height) / 22000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.016,
      vy: (Math.random() - 0.5) * 0.016,
    }));
    draw();
  }
  const move = (event: PointerEvent) => {
    if (paused || normalMode() || reduced.matches || !finePointer.matches || event.pointerType === 'touch') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  };
  const leave = () => {
    pointer.active = false;
  };
  const toggleMotion = () => {
    paused = !paused;
    sync();
  };
  const preference = () => {
    resize();
    sync();
  };
  function attach() {
    suspended = false;
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('portfolio-mode-change', sync);
    toggle!.addEventListener('click', toggleMotion);
    reduced.onchange = preference;
    finePointer.onchange = preference;
    resize();
    sync();
  }
  function detach() {
    suspended = true;
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', move);
    document.removeEventListener('pointerleave', leave);
    window.removeEventListener('blur', leave);
    document.removeEventListener('visibilitychange', sync);
    document.removeEventListener('portfolio-mode-change', sync);
    toggle!.removeEventListener('click', toggleMotion);
    reduced.onchange = null;
    finePointer.onchange = null;
  }
  const reattach = (event: PageTransitionEvent) => {
    if (event.persisted) attach();
  };
  window.addEventListener('pagehide', detach);
  window.addEventListener('pageshow', reattach);
  attach();
  return () => {
    detach();
    window.removeEventListener('pagehide', detach);
    window.removeEventListener('pageshow', reattach);
  };
}
