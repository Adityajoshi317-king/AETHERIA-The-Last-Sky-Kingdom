/* ============================================================
   AETHERIA â€” THE LAST SKY KINGDOM
   Main JavaScript
   ============================================================ */

'use strict';

// â”€â”€ UTILITY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const qs = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const rand = (min, max) => Math.random() * (max - min) + min;
const lerp = (a, b, t) => a + (b - a) * t;

// â”€â”€ LOADING SCREEN â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initLoading() {
  const screen = qs('#loading-screen');
  const bar = qs('#loading-bar');
  const text = qs('#loading-text');
  const messages = [
    'Initializing World...',
    'Summoning the Sky Kingdom...',
    'Awakening the Ancient Blade...',
    'Calibrating Airship Systems...',
    'Welcome to Aetheria.'
  ];

  // Particle dots in loading screen
  const particlesContainer = qs('#loading-particles');
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      width: ${rand(1, 3)}px;
      height: ${rand(1, 3)}px;
      background: rgba(0,168,255,${rand(0.1, 0.4)});
      border-radius: 50%;
      left: ${rand(0, 100)}%;
      top: ${rand(0, 100)}%;
      animation: ember-rise ${rand(3, 8)}s ${rand(0, 3)}s ease-in infinite;
      --dur: ${rand(3, 8)}s;
      --delay: ${rand(0, 3)}s;
      --x: ${rand(0, 100)}%;
      --drift: ${rand(-30, 30)}px;
    `;
    particlesContainer.appendChild(p);
  }

  let progress = 0;
  let msgIdx = 0;
  const interval = setInterval(() => {
    progress += rand(8, 18);
    if (progress > 100) progress = 100;
    bar.style.width = progress + '%';

    const newIdx = Math.floor((progress / 100) * (messages.length - 1));
    if (newIdx !== msgIdx) {
      msgIdx = newIdx;
      text.textContent = messages[msgIdx];
    }

    if (progress >= 100) {
      clearInterval(interval);
      text.textContent = messages[messages.length - 1];
      setTimeout(() => {
        screen.classList.add('hidden');
        initHeroReveal();
        initLightning();
      }, 600);
    }
  }, 100);
})();

// â”€â”€ CUSTOM CURSOR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initCursor() {
  const glow = qs('#cursor-glow');
  const dot = qs('#cursor-dot');
  let mx = -200, my = -200;
  let gx = -200, gy = -200;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  (function animateCursor() {
    gx = lerp(gx, mx, 0.08);
    gy = lerp(gy, my, 0.08);
    glow.style.left = gx + 'px';
    glow.style.top = gy + 'px';
    requestAnimationFrame(animateCursor);
  })();
})();

// â”€â”€ HERO REVEAL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initHeroReveal() {
  requestAnimationFrame(() => {
    document.querySelector('.hero-content').classList.add('revealed');
  });
}

// â”€â”€ LIGHTNING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initLightning() {
  const el = qs('#lightning');
  function flash() {
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 200);
    setTimeout(flash, rand(4000, 12000));
  }
  setTimeout(flash, rand(2000, 5000));
}

// â”€â”€ EMBERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initEmbers() {
  const container = qs('#embers-container');
  const count = 30;
  for (let i = 0; i < count; i++) {
    const e = document.createElement('div');
    e.className = 'ember';
    const dur = rand(4, 10);
    const delay = rand(0, 8);
    const x = rand(0, 100);
    const drift = rand(-60, 60);
    e.style.cssText = `
      --dur: ${dur}s;
      --delay: ${delay}s;
      --x: ${x}%;
      --drift: ${drift}px;
      width: ${rand(1, 4)}px;
      height: ${rand(1, 4)}px;
      opacity: 0;
      background: ${Math.random() > 0.5 ? 'var(--blue)' : 'var(--gold-light)'};
      box-shadow: 0 0 ${rand(4, 10)}px ${Math.random() > 0.5 ? 'var(--blue)' : 'var(--gold)'};
    `;
    container.appendChild(e);
  }
})();

// â”€â”€ PARALLAX â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initParallax() {
  const hero = qs('#hero');
  let mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const airships = qsa('.airship');
  let cx = 0, cy = 0;

  (function animate() {
    cx = lerp(cx, mx, 0.03);
    cy = lerp(cy, my, 0.03);

    airships.forEach((a, i) => {
      const depth = 0.5 + i * 0.3;
      const baseTransform = a.style.transform || '';
      // apply subtle tilt
      a.style.transform = `translateX(${cx * 12 * depth}px) translateY(${cy * 8 * depth}px)`;
    });

    requestAnimationFrame(animate);
  })();
})();

// â”€â”€ HERO PARTICLES CANVAS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initHeroParticles() {
  const canvas = qs('#hero-particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: rand(0, W),
      y: rand(0, H),
      r: rand(0.5, 2),
      vx: rand(-0.3, 0.3),
      vy: rand(-0.5, -0.1),
      alpha: rand(0.1, 0.6),
      color: Math.random() > 0.7 ? `rgba(201,146,42,` : `rgba(0,168,255,`
    });
  }

  (function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -5) { p.y = H + 5; p.x = rand(0, W); }
      if (p.x < -5) p.x = W + 5;
      if (p.x > W + 5) p.x = -5;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
})();

// â”€â”€ OUTRO PARTICLES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initOutroParticles() {
  const canvas = qs('#outro-particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: rand(0, W),
      y: rand(0, H),
      r: rand(0.5, 3),
      vx: rand(-0.2, 0.2),
      vy: rand(-0.4, -0.05),
      alpha: rand(0.05, 0.3),
      color: Math.random() > 0.5 ? `rgba(201,146,42,` : `rgba(0,168,255,`
    });
  }

  (function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -5) { p.y = H + 5; p.x = rand(0, W); }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
})();

// â”€â”€ NAVBAR SCROLL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initNavbar() {
  const nav = qs('#navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

// â”€â”€ SCROLL REVEAL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  qsa('[data-scroll-reveal], .char-card, .story-image-wrap, .story-text-wrap, .characters-header, .chapter, .outro-content').forEach(el => {
    observer.observe(el);
  });
})();

// â”€â”€ CHARACTER CARDS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initCharacterCards() {
  const cards = qsa('.char-card');

  cards.forEach(card => {
    const inner = card.querySelector('.card-inner');
    const shine = card.querySelector('.card-shine');
    if (!inner || !shine) return;

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;

      shine.style.setProperty('--mx', `${percentX}%`);
      shine.style.setProperty('--my', `${percentY}%`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const dx = x - centerX;
      const dy = y - centerY;

      const maxTilt = 15;
      const tiltX = -(dy / centerY) * maxTilt;
      const tiltY = (dx / centerX) * maxTilt;

      inner.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', () => {
      inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0)';
      shine.style.setProperty('--mx', '50%');
      shine.style.setProperty('--my', '50%');
    });
  });
})();

// â”€â”€ AUDIO SYSTEM â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initAudio() {
  const bgMusic = qs('#bg-music');
  const narrationAudio = qs('#narration-audio');
  const musicToggle = qs('#music-toggle');
  const musicIcon = qs('#music-icon');
  const narrationToggle = qs('#narration-toggle');
  const narrationIcon = qs('#narration-icon');
  const musicVol = qs('#music-vol');
  const narrationFill = qs('#narration-fill');
  const narrationTime = qs('#narration-time');
  const narrationTrack = qs('#narration-track');
  const musicWaveform = qs('#music-waveform');
  const narrationWaveform = qs('#narration-waveform');
  const audioController = qs('#audio-controller');
  const audioHeader = qs('#audio-toggle-header');
  const audioChevron = qs('#audio-chevron');

  let musicPlaying = false;
  let narrationPlaying = false;
  const TARGET_MUSIC_VOL = 0.4;

  // Set initial volume
  bgMusic.volume = 0;

  // Collapse/expand panel
  audioHeader.addEventListener('click', () => {
    audioController.classList.toggle('collapsed');
  });

  // â”€â”€ Background Music â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  function startMusic() {
    bgMusic.volume = 0;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        musicPlaying = true;
        musicIcon.textContent = 'â¸';
        musicToggle.classList.add('playing');
        musicWaveform.classList.add('active');
        fadeVolume(bgMusic, 0, parseFloat(musicVol.value), 2000);
      }).catch(() => {
        // Autoplay blocked â€” wait for user interaction
      });
    }
  }

  function stopMusic() {
    fadeVolume(bgMusic, bgMusic.volume, 0, 800, () => {
      bgMusic.pause();
      musicPlaying = false;
      musicIcon.textContent = 'â–¶';
      musicToggle.classList.remove('playing');
      musicWaveform.classList.remove('active');
    });
  }

  musicToggle.addEventListener('click', () => {
    if (musicPlaying) stopMusic();
    else startMusic();
  });

  musicVol.addEventListener('input', () => {
    if (musicPlaying) bgMusic.volume = parseFloat(musicVol.value);
  });

  // â”€â”€ Narration â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  narrationAudio.addEventListener('timeupdate', () => {
    if (narrationAudio.duration) {
      const pct = (narrationAudio.currentTime / narrationAudio.duration) * 100;
      narrationFill.style.width = pct + '%';
      narrationTime.textContent = formatTime(narrationAudio.currentTime);
    }
  });

  narrationAudio.addEventListener('ended', () => {
    narrationPlaying = false;
    narrationIcon.textContent = 'â–¶';
    narrationToggle.classList.remove('playing');
    narrationWaveform.classList.remove('active');
    narrationFill.style.width = '0%';
    narrationTime.textContent = '0:00';
    // Restore music
    if (musicPlaying) {
      fadeVolume(bgMusic, bgMusic.volume, parseFloat(musicVol.value), 1200);
    }
  });

  narrationAudio.addEventListener('error', () => {
    // Fallback: Web Speech API
    useSpeechFallback();
  });

  function startNarration() {
    // Duck music
    if (musicPlaying) {
      fadeVolume(bgMusic, bgMusic.volume, parseFloat(musicVol.value) * 0.2, 600);
    }

    const playPromise = narrationAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        narrationPlaying = true;
        narrationIcon.textContent = 'â¸';
        narrationToggle.classList.add('playing');
        narrationWaveform.classList.add('active');
      }).catch(() => {
        useSpeechFallback();
      });
    }
  }

  function stopNarration() {
    narrationAudio.pause();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    narrationPlaying = false;
    narrationIcon.textContent = 'â–¶';
    narrationToggle.classList.remove('playing');
    narrationWaveform.classList.remove('active');
    // Restore music
    if (musicPlaying) {
      fadeVolume(bgMusic, bgMusic.volume, parseFloat(musicVol.value), 800);
    }
  }

  narrationToggle.addEventListener('click', () => {
    if (narrationPlaying) stopNarration();
    else startNarration();
  });

  // Click on narration track to seek
  narrationTrack.addEventListener('click', e => {
    if (!narrationAudio.duration) return;
    const rect = narrationTrack.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    narrationAudio.currentTime = pct * narrationAudio.duration;
  });

  // â”€â”€ Speech fallback â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  function useSpeechFallback() {
    if (!('speechSynthesis' in window)) return;
    const text = "The world was swallowed by the sea. Cities vanished beneath endless storms. But legends spoke of a final kingdom floating above the clouds. When a young scavenger discovered the blade of the last samurai, destiny awakened once more.";
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.85;
    utter.pitch = 0.9;
    utter.onend = () => {
      narrationPlaying = false;
      narrationIcon.textContent = 'â–¶';
      narrationToggle.classList.remove('playing');
      narrationWaveform.classList.remove('active');
      if (musicPlaying) fadeVolume(bgMusic, bgMusic.volume, parseFloat(musicVol.value), 1200);
    };
    window.speechSynthesis.speak(utter);
    narrationPlaying = true;
    narrationIcon.textContent = 'â¸';
    narrationToggle.classList.add('playing');
    narrationWaveform.classList.add('active');
    if (musicPlaying) fadeVolume(bgMusic, bgMusic.volume, parseFloat(musicVol.value) * 0.2, 600);
  }

  function fadeVolume(audio, from, to, duration, onDone) {
    if (audio.fadeInterval) {
      clearInterval(audio.fadeInterval);
    }
    const steps = 30;
    const stepTime = duration / steps;
    const stepVol = (to - from) / steps;
    let step = 0;
    audio.fadeInterval = setInterval(() => {
      step++;
      const newVol = Math.max(0, Math.min(1, from + stepVol * step));
      audio.volume = newVol;
      if (step >= steps) {
        clearInterval(audio.fadeInterval);
        audio.fadeInterval = null;
        audio.volume = to;
        if (onDone) onDone();
      }
    }, stepTime);
  }

  // â”€â”€ Hero button: Play Narration â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  qs('#btn-narration').addEventListener('click', () => {
    if (!musicPlaying) startMusic();
    setTimeout(() => {
      if (!narrationPlaying) startNarration();
    }, 500);
  });

  // â”€â”€ Hero button: Enter Story â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  qs('#btn-enter').addEventListener('click', () => {
    qs('#story').scrollIntoView({ behavior: 'smooth' });
    if (!musicPlaying) startMusic();
  });

  // â”€â”€ Outro button â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  qs('#btn-outro').addEventListener('click', () => {
    if (!musicPlaying) startMusic();
    qs('#hero').scrollIntoView({ behavior: 'smooth' });
  });

  // â”€â”€ Auto-start music on first user interaction â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  let started = false;
  function tryAutoStart() {
    if (!started) {
      started = true;
      startMusic();
    }
    document.removeEventListener('click', tryAutoStart);
    document.removeEventListener('keydown', tryAutoStart);
    document.removeEventListener('touchstart', tryAutoStart);
  }
  document.addEventListener('click', tryAutoStart);
  document.addEventListener('keydown', tryAutoStart);
  document.addEventListener('touchstart', tryAutoStart);
})();

// â”€â”€ CINEMATIC STORYBOOK ENGINE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initCinematicStorybook() {
  const storySection = qs('#story');
  if (!storySection) return;

  const spreads = qsa('.spread');
  const fillBar = qs('#story-progress-fill');
  const pageNum = qs('#current-page-num');
  const prevBtn = qs('#story-prev-btn');
  const nextBtn = qs('#story-next-btn');

  let currentSpread = 0;
  let totalSpreads = spreads.length;
  let isTransitioning = false;
  const transitionDuration = 1200;

  // Touch and wheel state
  let touchStartY = 0;
  let touchStartX = 0;

  function updateProgress() {
    const p = (currentSpread / (totalSpreads - 1)) * 100;
    if (fillBar) fillBar.style.setProperty('--progress', `${p}%`);
    if (pageNum) pageNum.textContent = currentSpread + 1;

    if (prevBtn) prevBtn.disabled = currentSpread === 0;
    if (nextBtn) nextBtn.disabled = currentSpread === totalSpreads - 1;
  }

  // Set initial state
  spreads.forEach((spread, i) => {
    if (i === currentSpread) {
      spread.classList.add('active');
    } else {
      spread.classList.remove('active');
    }
  });
  updateProgress();

  function triggerTransition(direction) {
    if (isTransitioning) return;
    
    let nextIndex = currentSpread + direction;
    if (nextIndex < 0 || nextIndex >= totalSpreads) return;

    isTransitioning = true;

    // Cinematic crossfade simply toggles classes
    spreads[currentSpread].classList.remove('active');
    currentSpread = nextIndex;
    spreads[currentSpread].classList.add('active');
    
    updateProgress();

    // Play subtle turn sound if available
    const turnSound = qs('#audio-player');
    if (turnSound && !turnSound.paused) {
      // Optional sound effect trigger
    }

    // Unlock after duration
    setTimeout(() => {
      isTransitioning = false;
    }, transitionDuration);
  }

  // â”€â”€ Wheel Lock Mechanism
  storySection.addEventListener('wheel', e => {
    const rect = storySection.getBoundingClientRect();
    if (rect.top > 10 || rect.bottom < window.innerHeight - 10) return;

    if ((currentSpread === 0 && e.deltaY < 0) || 
        (currentSpread === totalSpreads - 1 && e.deltaY > 0)) {
      return; 
    }

    e.preventDefault();

    if (isTransitioning) return;

    if (e.deltaY > 50) {
      triggerTransition(1);
    } else if (e.deltaY < -50) {
      triggerTransition(-1);
    }
  }, { passive: false });

  // â”€â”€ Swipe Lock Mechanism
  storySection.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  storySection.addEventListener('touchmove', e => {
    const rect = storySection.getBoundingClientRect();
    if (rect.top > 10 || rect.bottom < window.innerHeight - 10) return;

    if ((currentSpread === 0 && e.touches[0].clientY > touchStartY) || 
        (currentSpread === totalSpreads - 1 && e.touches[0].clientY < touchStartY)) {
      return;
    }
    e.preventDefault();
  }, { passive: false });

  storySection.addEventListener('touchend', e => {
    const rect = storySection.getBoundingClientRect();
    if (rect.top > 10 || rect.bottom < window.innerHeight - 10) return;

    const endY = e.changedTouches[0].clientY;
    const endX = e.changedTouches[0].clientX;
    const diffY = touchStartY - endY;
    const diffX = touchStartX - endX;

    if (isTransitioning) return;

    // Support both horizontal swipe and vertical swipe
    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 40) triggerTransition(1);
      else if (diffX < -40) triggerTransition(-1);
    } else {
      if (diffY > 40) triggerTransition(1);
      else if (diffY < -40) triggerTransition(-1);
    }
  });

  // Buttons
  if (prevBtn) prevBtn.addEventListener('click', () => triggerTransition(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => triggerTransition(1));

})();



// â”€â”€ NAV SMOOTH SCROLL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
qsa('.nav-links a').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      qs(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// â”€â”€ SECTION HIGHLIGHT ANIMATION ON SCROLL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
(function initSectionGlow() {
  const sections = qsa('section');
  const glowMap = {
    'hero': null,
    'story': 'rgba(0,168,255,0.03)',
    'characters': 'rgba(201,146,42,0.02)',
    'outro': 'rgba(0,168,255,0.04)'
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        if (glowMap[id]) {
          document.body.style.setProperty('--section-glow', glowMap[id]);
        }
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
})();
