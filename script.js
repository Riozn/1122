// ===========================
// DEVICE DETECTION & CONFIG
// ===========================
const isMobile = () => window.innerWidth <= 480;
const isTablet = () => window.innerWidth <= 768 && window.innerWidth > 480;

function cfg() {
    if (isMobile()) return {
        stars: 35, glow: 6, confetti: 45, fwSparks: 14,
        fwPos: [[0.3, 0.2], [0.7, 0.2], [0.5, 0.35], [0.2, 0.5], [0.8, 0.45]],
        floats: 6, floatInt: 5500, sparkN: 10, trailChance: 0.93
    };
    if (isTablet()) return {
        stars: 55, glow: 10, confetti: 70, fwSparks: 20,
        fwPos: [[0.2, 0.2], [0.8, 0.15], [0.5, 0.3], [0.15, 0.5], [0.85, 0.45], [0.4, 0.15]],
        floats: 9, floatInt: 4500, sparkN: 16, trailChance: 0.88
    };
    return {
        stars: 80, glow: 16, confetti: 110, fwSparks: 28,
        fwPos: [[0.2, 0.2], [0.8, 0.15], [0.5, 0.3], [0.15, 0.5], [0.85, 0.45], [0.4, 0.15], [0.6, 0.5], [0.3, 0.35], [0.7, 0.3]],
        floats: 14, floatInt: 4000, sparkN: 22, trailChance: 0.83
    };
}

// ===========================
// STARS
// ===========================
function createStars() {
    const el = document.getElementById('stars');
    const c = cfg();
    for (let i = 0; i < c.stars; i++) {
        const s = document.createElement('div');
        s.className = 'star';
        s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--dur:${2 + Math.random() * 4}s;--opa:${0.3 + Math.random() * 0.7};animation-delay:${Math.random() * 5}s;width:${1 + Math.random() * 3}px;height:${1 + Math.random() * 3}px`;
        el.appendChild(s);
    }
}

// ===========================
// GLOW PARTICLES
// ===========================
function createGlow() {
    const el = document.getElementById('glowParticles');
    const colors = ['#ffd54f', '#ff6e40', '#e040fb', '#7c4dff', '#18ffff', '#ff4081'];
    const c = cfg();
    for (let i = 0; i < c.glow; i++) {
        const p = document.createElement('div');
        p.className = 'glow';
        const sz = 4 + Math.random() * 12;
        p.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${sz}px;height:${sz}px;background:radial-gradient(circle,${colors[Math.floor(Math.random() * colors.length)]},transparent);--dur:${4 + Math.random() * 6}s;--opa:${0.15 + Math.random() * 0.3};--dy:${-30 + Math.random() * 60}px;animation-delay:${Math.random() * 5}s`;
        el.appendChild(p);
    }
}

// ===========================
// ANIMATED LETTERS
// ===========================
function animateLetters() {
    const el = document.getElementById('loveText');
    if (!el) return;
    const txt = el.textContent;
    el.textContent = '';
    let d = 0.3;
    for (const ch of txt) {
        const span = document.createElement('span');
        if (ch === ' ') {
            span.className = 'letter space';
            span.innerHTML = '&nbsp;';
        } else {
            span.className = 'letter';
            span.textContent = ch;
        }
        span.style.animationDelay = `${d}s, ${d + 1.5}s`;
        el.appendChild(span);
        d += 0.09;
    }
}

// ===========================
// CONFETTI
// ===========================
function launchConfetti() {
    const el = document.getElementById('confettiContainer');
    const colors = ['#ffd54f', '#ff4081', '#7c4dff', '#18ffff', '#ff6e40', '#e040fb', '#64ffda', '#ff80ab', '#69f0ae', '#448aff'];
    const c = cfg();
    for (let i = 0; i < c.confetti; i++) {
        const p = document.createElement('div');
        p.className = 'confetti';
        p.style.cssText = `left:${Math.random() * 100}%;--w:${6 + Math.random() * 10}px;--h:${4 + Math.random() * 8}px;--c:${colors[Math.floor(Math.random() * colors.length)]};--dur:${2 + Math.random() * 3}s;--del:${Math.random() * 1.5}s;--dx:${-150 + Math.random() * 300}px;--spin:${Math.random() * 720}deg;--flip:${Math.random() * 720}deg;border-radius:${Math.random() > 0.5 ? '50%' : '2px'}`;
        el.appendChild(p);
        setTimeout(() => p.remove(), 5500);
    }
}

// ===========================
// FIREWORKS
// ===========================
function firework(x, y) {
    const colors = ['#ffd54f', '#ff4081', '#7c4dff', '#18ffff', '#e040fb', '#ff6e40', '#69f0ae'];
    const c = cfg();
    for (let i = 0; i < c.fwSparks; i++) {
        const s = document.createElement('div');
        s.className = 'fw';
        const a = (Math.PI * 2 * i) / c.fwSparks;
        const d = (isMobile() ? 35 : 55) + Math.random() * (isMobile() ? 70 : 110);
        const col = colors[Math.floor(Math.random() * colors.length)];
        const sz = 3 + Math.random() * 4;
        s.style.cssText = `left:${x}px;top:${y}px;--tx:${Math.cos(a) * d}px;--ty:${Math.sin(a) * d}px;background:${col};box-shadow:0 0 6px ${col};width:${sz}px;height:${sz}px`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 800);
    }
}

function fireworkShow() {
    const c = cfg();
    c.fwPos.forEach(([rx, ry], i) => {
        setTimeout(() => firework(window.innerWidth * rx, window.innerHeight * ry), i * 280);
    });
}

// ===========================
// SPARKLE BURST
// ===========================
function sparkBurst(x, y) {
    const c = cfg();
    for (let i = 0; i < c.sparkN; i++) {
        const s = document.createElement('div');
        s.className = 'spark';
        const a = (Math.PI * 2 * i) / c.sparkN;
        const d = 30 + Math.random() * 80;
        const sz = 3 + Math.random() * 7;
        s.style.cssText = `left:${x + Math.cos(a) * d}px;top:${y + Math.sin(a) * d}px;width:${sz}px;height:${sz}px`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 700);
    }
}

// ===========================
// FLOATING ITEMS
// ===========================
function spawnFloats() {
    const el = document.getElementById('floatContainer');
    const items = ['�', '�', '�', '⭐', '🎀', '🎈', '✨', '🎈', '🎶', '🎈'];
    const c = cfg();
    for (let i = 0; i < c.floats; i++) {
        const f = document.createElement('div');
        f.className = 'float-item';
        f.textContent = items[Math.floor(Math.random() * items.length)];
        f.style.cssText = `left:${Math.random() * 100}%;--sz:${(isMobile() ? 16 : 20) + Math.random() * (isMobile() ? 18 : 28)}px;--dur:${4 + Math.random() * 5}s;--del:${Math.random() * 2.5}s;--dx:${-60 + Math.random() * 120}px;--rot:${-30 + Math.random() * 60}deg`;
        el.appendChild(f);
        setTimeout(() => f.remove(), 10000);
    }
}

// ===========================
// SCROLL REVEAL (Intersection Observer)
// ===========================
function setupRevealObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .glass-card').forEach(el => observer.observe(el));
}

// Wish items staggered reveal
function setupWishObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const wishes = document.querySelectorAll('[data-wish]');
                wishes.forEach((w, i) => {
                    setTimeout(() => w.classList.add('visible'), i * 250);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const wishSection = document.getElementById('wishesSection');
    if (wishSection) observer.observe(wishSection);
}

// ===========================
// OPEN CARD
// ===========================
let opened = false;
let floatInterval = null;

function openCard() {
    if (opened) return;
    opened = true;

    const overlay = document.getElementById('envelopeOverlay');

    // Sparkle burst
    sparkBurst(window.innerWidth / 2, window.innerHeight / 2);

    // Animate out
    overlay.classList.add('opening');

    setTimeout(() => {
        overlay.classList.add('hidden');
        document.body.classList.remove('locked');

        // Fire effects
        fireworkShow();
        setTimeout(() => launchConfetti(), 200);
        setTimeout(() => launchConfetti(), 3500);

        // Start floating items
        setTimeout(() => spawnFloats(), 500);
        floatInterval = setInterval(spawnFloats, cfg().floatInt);

        // Trigger initial reveals
        setupRevealObserver();
        setupWishObserver();

    }, 600);
}

// ===========================
// INTERACTION: SPARKLE TRAIL
// ===========================
document.addEventListener('mousemove', (e) => {
    if (!opened) return;
    if (Math.random() > cfg().trailChance) {
        const s = document.createElement('div');
        s.className = 'spark';
        s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:5px;height:5px`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 700);
    }
});

document.addEventListener('touchmove', (e) => {
    if (!opened) return;
    const t = e.touches[0];
    if (Math.random() > 0.91) {
        const s = document.createElement('div');
        s.className = 'spark';
        s.style.cssText = `left:${t.clientX}px;top:${t.clientY}px;width:5px;height:5px`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 700);
    }
}, { passive: true });

// Click/tap firework
document.addEventListener('click', (e) => {
    if (!opened) return;
    firework(e.clientX, e.clientY);
});

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    createGlow();
    animateLetters();
});
