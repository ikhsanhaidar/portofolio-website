/** Menghidupkan peta di halaman /journey; tanpa JavaScript halaman itu hanya menampilkan tautan ke portofolio. */
export function initializeJourney(): () => void {
  const adventure = document.querySelector<HTMLElement>('[data-adventure]');
  const panel = document.querySelector<HTMLDialogElement>('[data-journey-panel]');
  const map = document.querySelector<HTMLElement>('[data-journey-map]');
  const world = document.querySelector<HTMLElement>('[data-journey-world]');
  const player = document.querySelector<HTMLElement>('[data-journey-player]');
  const enter = document.querySelector<HTMLButtonElement>('[data-enter-checkpoint]');
  const stops = [...document.querySelectorAll<HTMLButtonElement>('[data-checkpoint]')];
  if (!adventure || !panel || !map || !world || !player || !enter || stops.length !== 6 || !panel.showModal)
    return () => {};
  // Semua listener terikat ke satu sinyal agar fungsi pembersih (dipanggil React saat unmount/Strict Mode) melepas semuanya.
  const controller = new AbortController();
  const { signal } = controller;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const visited = new Set<number>();
  let current = 0,
    destination = 0,
    x = 60,
    width = 1060,
    frame = 0,
    lastTime = 0;
  let returnFocus: HTMLElement | null = null;
  let touchStart: { x: number; y: number } | null = null;
  const point = (index: number) => 60 + (index * (width - 120)) / 5;
  const setText = (selector: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  };
  const draw = () => {
    const camera = Math.max(0, Math.min(width - map.clientWidth, x - map.clientWidth / 2));
    world.style.transform = `translateX(${-camera}px)`;
    player.style.left = `${x}px`;
  };
  const stopAnimation = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    player.dataset.walking = 'false';
  };
  const arrive = () => {
    stopAnimation();
    current = destination;
    x = point(current);
    draw();
    const data = stops[current].dataset;
    setText('[data-location-title]', data.title!);
    setText('[data-location-description]', data.description!);
    setText('[data-location-landmark]', data.landmark!);
    enter.textContent = `Enter ${data.title} ↗`;
    enter.disabled = false;
    adventure.dataset.checkpoint = data.id;
    for (const button of document.querySelectorAll<HTMLElement>(
      'button[data-checkpoint], button[data-quick-checkpoint]',
    )) {
      const selected = Number(button.dataset.checkpoint ?? button.dataset.quickCheckpoint) === current;
      if (selected) button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
    }
    setText('[data-journey-announcement]', `${data.title}. ${data.description} Press Enter to explore.`);
  };
  const tick = (time: number) => {
    frame = 0;
    if (document.hidden) {
      stopAnimation();
      return;
    }
    const target = point(destination),
      distance = target - x;
    if (reduced.matches || Math.abs(distance) < 2) {
      arrive();
      return;
    }
    const step = Math.min(Math.abs(distance), Math.min(time - (lastTime || time), 40) * 0.55);
    x += Math.sign(distance) * step;
    lastTime = time;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const walkTo = (index: number) => {
    if (panel.open) return;
    destination = Math.max(0, Math.min(stops.length - 1, index));
    stopAnimation();
    if (reduced.matches || Math.abs(point(destination) - x) < 2) {
      arrive();
      return;
    }
    player.dataset.facing = point(destination) < x ? 'left' : 'right';
    player.dataset.walking = 'true';
    enter.disabled = true;
    enter.textContent = 'Walking…';
    frame = requestAnimationFrame(tick);
  };
  const resize = () => {
    width = Math.max(1060, map.clientWidth);
    world.style.width = `${width}px`;
    stops.forEach((stop, index) => {
      stop.style.left = `${point(index)}px`;
    });
    x = point(current);
    destination = current;
    arrive();
  };
  const closePanel = () => {
    if (panel.open) panel.close();
  };
  const open = () => {
    if (enter.disabled || panel.open) return;
    returnFocus = document.activeElement as HTMLElement;
    const data = stops[current].dataset;
    setText('#journey-panel-title', data.title!);
    panel.querySelectorAll<HTMLElement>('[data-panel-content]').forEach(el => {
      el.hidden = el.dataset.panelContent !== data.id;
    });
    panel.querySelector<HTMLAnchorElement>('[data-panel-section]')!.href = data.href!;
    panel.showModal();
    panel.querySelector('[data-panel-scroll]')!.scrollTop = 0;
    panel.querySelector<HTMLButtonElement>('[data-close-panel]')!.focus();
    visited.add(current);
    setText('[data-visited-status]', `${visited.size} / 6 EXPLORED`);
    document.querySelectorAll<HTMLElement>('[data-quick-checkpoint]').forEach(button => {
      const complete = visited.has(Number(button.dataset.quickCheckpoint));
      button.dataset.visited = String(complete);
      button.querySelector<HTMLElement>('.checkpoint-complete')!.hidden = !complete;
    });
  };
  // Bind every escape route before showing any enhanced UI.
  panel.addEventListener(
    'keydown',
    event => {
      if (event.key !== 'Tab') return;
      const focusable = [
        ...panel.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), input, select, textarea, [tabindex="0"]',
        ),
      ].filter(el => !el.closest('[hidden]') && el.getClientRects().length > 0);
      const first = focusable[0],
        last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    },
    { signal },
  );
  panel.addEventListener(
    'close',
    () => {
      (returnFocus?.isConnected ? returnFocus : map).focus({ preventScroll: true });
    },
    { signal },
  );
  panel.querySelector('[data-close-panel]')!.addEventListener('click', closePanel, { signal });
  panel.addEventListener(
    'click',
    event => {
      if (event.target === panel) {
        const r = panel.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
          closePanel();
      }
    },
    { signal },
  );
  enter.addEventListener('click', open, { signal });
  document.querySelectorAll<HTMLElement>('button[data-checkpoint], button[data-quick-checkpoint]').forEach(el =>
    el.addEventListener('click', () => walkTo(Number(el.dataset.checkpoint ?? el.dataset.quickCheckpoint)), {
      signal,
    }),
  );
  document
    .querySelectorAll<HTMLElement>('[data-walk]')
    .forEach(el => el.addEventListener('click', () => walkTo(destination + Number(el.dataset.walk)), { signal }));
  adventure.addEventListener(
    'keydown',
    event => {
      if (panel.open || (event.target as HTMLElement).closest('a, input, textarea, select')) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        if (!event.repeat || !frame) walkTo(destination + (event.key === 'ArrowLeft' ? -1 : 1));
      }
      if (event.key === 'Enter') {
        const button = (event.target as HTMLElement).closest<HTMLElement>(
          'button[data-checkpoint], button[data-quick-checkpoint]',
        );
        if (event.target === map || button) {
          event.preventDefault();
          const index = button ? Number(button.dataset.checkpoint ?? button.dataset.quickCheckpoint) : current;
          if (index !== current) walkTo(index);
          else open();
        }
      }
    },
    { signal },
  );
  map.addEventListener(
    'pointerdown',
    event => {
      if (event.pointerType !== 'mouse') touchStart = { x: event.clientX, y: event.clientY };
    },
    { signal },
  );
  map.addEventListener(
    'pointerup',
    event => {
      if (!touchStart) return;
      const dx = event.clientX - touchStart.x,
        dy = event.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) walkTo(destination + (dx < 0 ? 1 : -1));
    },
    { signal },
  );
  map.addEventListener(
    'pointercancel',
    () => {
      touchStart = null;
    },
    { signal },
  );
  const resizeObserver = new ResizeObserver(() => {
    resize();
  });
  resizeObserver.observe(map);
  reduced.addEventListener(
    'change',
    () => {
      if (reduced.matches) arrive();
    },
    { signal },
  );
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) arrive();
    },
    { signal },
  );
  window.addEventListener('pagehide', stopAnimation, { signal });
  document.querySelector<HTMLElement>('[data-journey-fallback]')?.setAttribute('hidden', '');
  adventure.hidden = false;
  resize();
  return () => {
    controller.abort();
    resizeObserver.disconnect();
    stopAnimation();
    if (panel.open) panel.close();
  };
}
