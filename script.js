/* script.js
   Typing effect with backspace, star-cursor, starfield canvas, small interactions
*/

document.addEventListener('DOMContentLoaded', function () {
  // -------- YEAR
  document.getElementById('year').innerText = new Date().getFullYear();

  // -------- Typing effect (type + backspace)
  const texts = ['Full Stack Developer', 'UI Designer', 'Mobile App Developer'];
  let tIndex = 0, cIndex = 0, deleting = false;
  const typingEl = document.getElementById('typingText');
  const typingSpeed = 90, deletingSpeed = 45, pause = 1600;

  function typeLoop() {
    const full = texts[tIndex];
    if (!deleting) {
      cIndex++;
      typingEl.textContent = full.substring(0, cIndex);
      if (cIndex === full.length) {
        deleting = true;
        setTimeout(typeLoop, pause);
        return;
      }
    } else {
      cIndex--;
      typingEl.textContent = full.substring(0, cIndex);
      if (cIndex === 0) {
        deleting = false;
        tIndex = (tIndex + 1) % texts.length;
      }
    }
    setTimeout(typeLoop, deleting ? deletingSpeed : typingSpeed);
  }
  typeLoop();

  // -------- Cursor star follow
  const cursor = document.getElementById('cursor-star');
  const trail = [];
  let mouseX = -100, mouseY = -100;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    cursor.style.transform = 'translate(-50%,-50%) scale(1.05)';
    createTrailDot(mouseX, mouseY);
  });
  document.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(0.8)';
  });

  // trailing tiny stars on cursor movement
  function createTrailDot(x, y) {
    const dot = document.createElement('div');
    dot.className = 'trail-dot';
    dot.style.position = 'fixed';
    dot.style.left = (x - 4) + 'px';
    dot.style.top = (y - 4) + 'px';
    dot.style.width = '8px';
    dot.style.height = '8px';
    dot.style.borderRadius = '50%';
    dot.style.pointerEvents = 'none';
    dot.style.opacity = '0.9';
    dot.style.transition = 'transform 700ms linear, opacity 700ms linear';
    dot.style.background = 'radial-gradient(circle at 30% 30%, #fff, rgba(255,180,210,0.95) 30%, rgba(255,120,180,0.35))';
    dot.style.zIndex = 9998;
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.transform = 'translateY(-40px) scale(1.6)';
      dot.style.opacity = '0';
    });
    setTimeout(() => dot.remove(), 750);
  }

  // -------- Starfield canvas (background stars)
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let w, h, stars = [];

  function resizeCanvas() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    initStars();
  }
  function initStars() {
    stars = [];
    const count = Math.floor((w * h) / 9000); // density
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.2,
        a: Math.random() * 0.9 + 0.1,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15
      });
    }
  }

  function render() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < 0) s.x = w;
      if (s.x > w) s.x = 0;
      if (s.y < 0) s.y = h;
      if (s.y > h) s.y = 0;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(render);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  render();

  // slight parallax on orbs
  window.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    orbs.forEach((o, i) => {
      const depth = (i + 1) * 8;
      o.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  // small smooth nav link scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      const t = document.querySelector(this.getAttribute('href'));
      if (t) t.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  });

  // contact form mock submit (show simple message)
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thanks! Your message was (mock) sent — replace with real integration when ready.');
    form.reset();
  });

});
