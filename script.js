/* ============================================================
   SANIA'S SURPRISE — script.js
   ============================================================ */

'use strict';

// ── State ─────────────────────────────────────────────────────
const state = {
  currentMsg: 0,
  isPlaying: false,
  darkMode: false,
  confettiActive: false,
  msgAnimating: false,
};

// ── Messages Data ──────────────────────────────────────────────
const messages = [
  {
    icon: '💕',
    text: 'Sania, you are one of the most special people in my life. Not everyone gets to meet someone like you — and I\'m so grateful I did. 💕',
  },
  {
    icon: '🤍',
    text: 'No matter what happens, I\'ll always be there for you. Through the good days and the hard ones — I\'ve got your back. Always. 🤍',
  },
  {
    icon: '😊',
    text: 'Your smile = my instant happiness. Seriously, it\'s scientifically proven — your smile makes everything better. 😊✨',
  },
  {
    icon: '💫',
    text: 'Even on your worst days, you\'re still absolutely amazing. Your strength is something that inspires me every single day. 💫',
  },
  {
    icon: '💖',
    text: 'I hope this little surprise makes you smile today. You deserve to be celebrated — not just on special days, but every single day. 💖',
  },
  {
    icon: '🌸',
    text: 'You bring so much light into the lives of the people around you. The world is genuinely a brighter place because you\'re in it. 🌸',
  },
  {
    icon: '🌟',
    text: 'Keep being your beautiful, kind, amazing self. There\'s truly no one else like you — and that\'s the most beautiful thing ever. 🌟',
  },
];

// ── Typing Phrases ─────────────────────────────────────────────
const typingPhrases = [
  'I made something special… just for you 💕',
  'Because you deserve to feel loved 🌸',
  'Open it… it\'s full of feelings 🎁',
  'This took love to make ❤️',
];

// ── DOM Elements ───────────────────────────────────────────────
const cursorEl       = document.getElementById('cursor-sparkle');
const musicBtn       = document.getElementById('music-btn');
const musicIcon      = document.getElementById('music-icon');
const musicLabel     = document.getElementById('music-label');
const bgMusic        = document.getElementById('bg-music');
const themeBtn       = document.getElementById('theme-btn');
const typingTextEl   = document.getElementById('typing-text');
const msgCard        = document.getElementById('msg-card');
const msgTextEl      = document.getElementById('msg-text');
const msgIconEl      = document.getElementById('msg-icon');
const msgCounter     = document.getElementById('msg-counter');
const popupOverlay   = document.getElementById('popup-overlay');
const confettiCanvas = document.getElementById('confetti-canvas');
const floatHearts    = document.getElementById('float-hearts');
const particlesEl    = document.getElementById('particles-container');

// ── Custom Cursor ──────────────────────────────────────────────
document.addEventListener('mousemove', (e) => {
  cursorEl.style.left = e.clientX + 'px';
  cursorEl.style.top  = e.clientY + 'px';
  spawnSparkleTrail(e.clientX, e.clientY);
});

let sparkleThrottle = 0;
function spawnSparkleTrail(x, y) {
  const now = Date.now();
  if (now - sparkleThrottle < 60) return;
  sparkleThrottle = now;

  const sparkles = ['✦', '✧', '✶', '✸', '❋', '✿', '❀'];
  const el = document.createElement('span');
  el.className = 'sparkle-trail';
  el.style.cssText = `
    left: ${x + (Math.random() * 20 - 10)}px;
    top: ${y + (Math.random() * 20 - 10)}px;
    font-size: ${0.6 + Math.random() * 0.8}rem;
    color: ${['#f9a8d4','#c4b5fd','#fcd5b6','#fda4af','#d8b4fe'][Math.floor(Math.random()*5)]};
  `;
  el.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 600);
}

// ── Floating Particles ─────────────────────────────────────────
const particleEmojis = ['🌸', '💗', '✨', '🌷', '💫', '🎀', '🌺', '💕', '⭐', '🦋'];

function createParticle() {
  const el = document.createElement('span');
  el.className = 'particle';
  el.textContent = particleEmojis[Math.floor(Math.random() * particleEmojis.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
  const duration = 8 + Math.random() * 12;
  const delay = Math.random() * 8;
  el.style.animationDuration = duration + 's';
  el.style.animationDelay = delay + 's';
  particlesEl.appendChild(el);
  setTimeout(() => el.remove(), (duration + delay) * 1000 + 500);
}

function startParticles() {
  for (let i = 0; i < 15; i++) createParticle();
  setInterval(createParticle, 1200);
}

// ── Floating Hearts (Landing) ──────────────────────────────────
const heartEmojis = ['💗', '💖', '💓', '💞', '💕', '❤️', '🩷', '💝'];

function createFloatHeart() {
  const el = document.createElement('span');
  el.className = 'float-heart';
  el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  el.style.left = Math.random() * 100 + '%';
  const size = 1 + Math.random() * 1.5;
  el.style.fontSize = size + 'rem';
  const duration = 5 + Math.random() * 8;
  el.style.animationDuration = duration + 's';
  el.style.animationDelay = Math.random() * 3 + 's';
  floatHearts.appendChild(el);
  setTimeout(() => el.remove(), (duration + 3) * 1000);
}

function startFloatHearts() {
  for (let i = 0; i < 8; i++) createFloatHeart();
  setInterval(createFloatHeart, 800);
}

// ── Typing Animation ───────────────────────────────────────────
let typingIdx       = 0;
let typingCharIdx   = 0;
let typingDeleting  = false;
let typingTimeout;

function runTypingAnimation() {
  const phrase = typingPhrases[typingIdx];

  if (!typingDeleting) {
    typingTextEl.textContent = phrase.slice(0, typingCharIdx + 1);
    typingCharIdx++;
    if (typingCharIdx === phrase.length) {
      typingDeleting = true;
      typingTimeout = setTimeout(runTypingAnimation, 2200);
      return;
    }
    typingTimeout = setTimeout(runTypingAnimation, 65);
  } else {
    typingTextEl.textContent = phrase.slice(0, typingCharIdx - 1);
    typingCharIdx--;
    if (typingCharIdx === 0) {
      typingDeleting = false;
      typingIdx = (typingIdx + 1) % typingPhrases.length;
      typingTimeout = setTimeout(runTypingAnimation, 400);
      return;
    }
    typingTimeout = setTimeout(runTypingAnimation, 35);
  }
}

// ── Music Control ──────────────────────────────────────────────
musicBtn.addEventListener('click', toggleMusic);

function toggleMusic() {
  if (state.isPlaying) {
    bgMusic.pause();
    musicIcon.textContent = '🎵';
    musicLabel.textContent = 'Play Music';
    state.isPlaying = false;
  } else {
    bgMusic.play().catch(() => {});
    musicIcon.textContent = '⏸️';
    musicLabel.textContent = 'Pause Music';
    state.isPlaying = true;
  }
}

// ── Theme Toggle ───────────────────────────────────────────────
themeBtn.addEventListener('click', toggleTheme);

function toggleTheme() {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle('dark-theme', state.darkMode);
  themeBtn.textContent = state.darkMode ? '☀️' : '🌙';
}

// ── Section Navigation ─────────────────────────────────────────
function goToSection(targetId) {
  const current = document.querySelector('.section.active-section');
  const target  = document.getElementById(targetId);

  if (!target || current === target) return;

  current.classList.remove('active-section');
  current.classList.add('hidden-section');
  current.style.display = 'none';

  target.style.display = 'flex';
  target.classList.remove('hidden-section');
  target.classList.add('active-section', 'section-enter');

  setTimeout(() => target.classList.remove('section-enter'), 800);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Open Surprise (Landing → Messages) ────────────────────────
function openSurprise() {
  // Start music
  bgMusic.play().then(() => {
    musicIcon.textContent = '⏸️';
    musicLabel.textContent = 'Pause Music';
    state.isPlaying = true;
  }).catch(() => {});

  // Confetti burst
  launchConfetti(2500);

  setTimeout(() => {
    goToSection('messages-section');
    renderMessage(0, 'right');
  }, 600);
}

// ── Messages ───────────────────────────────────────────────────
function renderMessage(index, direction = 'right') {
  if (state.msgAnimating) return;
  state.msgAnimating = true;

  const msg = messages[index];

  // Update dots
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });

  // Update counter
  msgCounter.textContent = `${index + 1} / ${messages.length}`;

  // Animate out
  const outClass = direction === 'right' ? 'card-fade-out-left' : 'card-fade-out-right';
  msgCard.classList.add(outClass);

  setTimeout(() => {
    msgCard.classList.remove(outClass);
    msgIconEl.textContent = msg.icon;
    msgTextEl.textContent = '';

    // Typewriter for message text
    let ci = 0;
    const interval = setInterval(() => {
      msgTextEl.textContent += msg.text[ci];
      ci++;
      if (ci >= msg.text.length) clearInterval(interval);
    }, 28);

    // Animate in
    const inClass = direction === 'right' ? 'card-slide-in-right' : 'card-slide-in-left';
    msgCard.classList.add(inClass);
    setTimeout(() => {
      msgCard.classList.remove(inClass);
      state.msgAnimating = false;
    }, 500);
  }, 250);

  state.currentMsg = index;
}

function nextMessage() {
  if (state.msgAnimating) return;
  const next = (state.currentMsg + 1) % messages.length;
  renderMessage(next, 'right');
  spawnMiniHearts();
}

function prevMessage() {
  if (state.msgAnimating) return;
  const prev = (state.currentMsg - 1 + messages.length) % messages.length;
  renderMessage(prev, 'left');
}

function spawnMiniHearts() {
  const card = msgCard.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const el = document.createElement('span');
    el.style.cssText = `
      position: fixed;
      left: ${card.left + Math.random() * card.width}px;
      top: ${card.top + Math.random() * card.height}px;
      font-size: ${0.8 + Math.random()}rem;
      pointer-events: none;
      z-index: 5000;
      animation: sparkle-out 0.8s ease-out forwards;
    `;
    el.textContent = ['💗','💖','✨','🌸'][Math.floor(Math.random()*4)];
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

// ── Final Surprise ─────────────────────────────────────────────
function triggerFinalSurprise() {
  popupOverlay.classList.remove('hidden');
  launchConfetti(5000);
}

function closePopup() {
  popupOverlay.classList.add('hidden');
}

// Click outside popup to close
popupOverlay.addEventListener('click', (e) => {
  if (e.target === popupOverlay) closePopup();
});

// ── Confetti ───────────────────────────────────────────────────
const ctx = confettiCanvas.getContext('2d');
let confettiParticles = [];
let confettiAnimId;

function resizeCanvas() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const confettiColors = [
  '#f9a8d4','#c4b5fd','#fcd5b6','#fda4af','#d8b4fe',
  '#f472b6','#a78bfa','#fb923c','#4ade80','#60a5fa',
];

const confettiShapes = ['circle', 'rect', 'heart'];

class ConfettiParticle {
  constructor() { this.reset(); }

  reset() {
    this.x      = Math.random() * confettiCanvas.width;
    this.y      = -20;
    this.vx     = (Math.random() - 0.5) * 3;
    this.vy     = 2 + Math.random() * 3;
    this.color  = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    this.shape  = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
    this.size   = 6 + Math.random() * 10;
    this.rot    = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.15;
    this.alpha  = 1;
    this.decay  = 0.004 + Math.random() * 0.006;
    this.wobble = Math.random() * Math.PI * 2;
  }

  update() {
    this.x += this.vx + Math.sin(this.wobble) * 0.8;
    this.y += this.vy;
    this.rot += this.rotSpeed;
    this.wobble += 0.05;
    this.alpha -= this.decay;
    if (this.alpha <= 0 || this.y > confettiCanvas.height + 20) {
      this.reset();
      this.alpha = 1;
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle   = this.color;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);

    if (this.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.shape === 'rect') {
      ctx.fillRect(-this.size / 2, -this.size / 3, this.size, this.size / 1.5);
    } else {
      // heart shape
      const s = this.size * 0.06;
      ctx.beginPath();
      ctx.moveTo(0, -s * 2);
      ctx.bezierCurveTo(s * 4, -s * 6, s * 10, s, 0, s * 6);
      ctx.bezierCurveTo(-s * 10, s, -s * 4, -s * 6, 0, -s * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

function launchConfetti(duration = 3000) {
  if (state.confettiActive) return;
  state.confettiActive = true;

  const count = 120;
  confettiParticles = [];
  for (let i = 0; i < count; i++) {
    const p = new ConfettiParticle();
    p.y = Math.random() * confettiCanvas.height; // spread initial positions
    confettiParticles.push(p);
  }

  function animate() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles.forEach(p => { p.update(); p.draw(); });
    confettiAnimId = requestAnimationFrame(animate);
  }

  animate();

  setTimeout(() => {
    cancelAnimationFrame(confettiAnimId);
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles = [];
    state.confettiActive = false;
  }, duration);
}

// ── Keyboard Navigation ────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  const activeSection = document.querySelector('.section.active-section');
  if (!activeSection) return;

  if (activeSection.id === 'messages-section') {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextMessage();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevMessage();
  }

  if (e.key === 'Escape') closePopup();
});

// ── Touch Swipe Support ────────────────────────────────────────
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) < Math.abs(dy)) return; // vertical swipe
  if (Math.abs(dx) < 40) return;

  const activeSection = document.querySelector('.section.active-section');
  if (activeSection && activeSection.id === 'messages-section') {
    if (dx < 0) nextMessage();
    else prevMessage();
  }
}, { passive: true });

// ── Init ───────────────────────────────────────────────────────
function init() {
  startParticles();
  startFloatHearts();
  runTypingAnimation();
  renderMessage(0, 'right');

  // Initially hide all sections except landing
  document.querySelectorAll('.section').forEach(sec => {
    if (sec.id !== 'landing') {
      sec.style.display = 'none';
    }
  });
}

// Run on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
