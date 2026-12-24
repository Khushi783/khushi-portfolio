const glow = document.querySelector('.pointer-aura');
const progress = document.getElementById('scroll-progress');
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('.navigation');

window.addEventListener('pointermove', (event) => {
  if (glow && window.innerWidth > 640) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

menu?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(opened));
  menu.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

// Lightweight interactive particle field: depth and pointer response without a heavy 3D library.
const canvas = document.getElementById('universe');
const ctx = canvas?.getContext('2d');
if (canvas && ctx && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let width = 0, height = 0, particles = [];
  const pointer = { x: -1000, y: -1000 };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.7);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(90, Math.floor(width / 14));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16,
      r: Math.random() * 1.5 + .35, a: Math.random() * .42 + .12,
      phase: Math.random() * Math.PI * 2
    }));
  };
  window.addEventListener('resize', resize); resize();
  window.addEventListener('pointermove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  const draw = (time) => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = width + 10; if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10; if (p.y > height + 10) p.y = -10;
      const dx = p.x - pointer.x, dy = p.y - pointer.y, d = Math.hypot(dx, dy);
      if (d < 130 && d > 0) { p.x += dx / d * .35; p.y += dy / d * .35; }
      const alpha = p.a * (.72 + Math.sin(time * .0007 + p.phase) * .28);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(151, 231, 199, ${alpha})`; ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j], distance = Math.hypot(p.x - q.x, p.y - q.y);
        if (distance < 105) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(117, 205, 174, ${.055 * (1 - distance / 105)})`;
          ctx.lineWidth = .6; ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

async function loadGitHub() {
  const note = document.getElementById('stats-note');
  try {
    const response = await fetch('https://api.github.com/users/Khushi783');
    if (!response.ok) throw new Error('GitHub profile unavailable');
    const user = await response.json();
    document.getElementById('repo-count').textContent = user.public_repos ?? '—';
    document.getElementById('follower-count').textContent = user.followers ?? '—';
    note.textContent = 'LIVE PUBLIC PROFILE DATA · GITHUB.COM/KHUSHI783';
  } catch {
    note.textContent = 'Explore the latest repositories directly on GitHub ↗';
  }
}
loadGitHub();


// Subtle steering response for the hero car; motion is disabled for reduced-motion users.
const carScene = document.querySelector('.car-scene');
if (carScene && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('pointermove', (event) => {
    if (window.innerWidth <= 640) return;
    const x = (event.clientX / window.innerWidth - .5) * 5;
    const y = (event.clientY / window.innerHeight - .5) * 4;
    carScene.style.setProperty('--steer-x', `${x}deg`);
    carScene.style.setProperty('--steer-y', `${y}deg`);
  }, { passive: true });
}
