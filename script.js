/* ============================================
   🌹 مشروع بتولتي - النسخة المحسّنة للجوال
   ============================================ */

// انتظر حتى يتم تحميل DOM
document.addEventListener('DOMContentLoaded', function() {

  const startDate = new Date('2025-04-17T00:00:00');
  const messageText = "الى حب عمري وحياتي فتاتي المفضله دائماً وأبداً بتولتي مهندستي العظيمه احبك جداً جداً 💖";

  /* ✍️ تأثير الكتابة */
  const typewriter = document.getElementById('typewriter');
  let charIndex = 0;

  function typeWriter() {
    if (!typewriter) return;
    if (charIndex < messageText.length) {
      typewriter.textContent += messageText.charAt(charIndex);
      charIndex++;
      setTimeout(typeWriter, 80);
    } else {
      setTimeout(() => {
        typewriter.textContent = '';
        charIndex = 0;
        typeWriter();
      }, 5000);
    }
  }
  setTimeout(typeWriter, 1500);

  /* ⭐ النجوم */
  const starsContainer = document.getElementById('stars');
  if (starsContainer) {
    for (let i = 0; i < 150; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 3 + 1;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 70 + '%';
      star.style.animationDelay = Math.random() * 3 + 's';
      star.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
      starsContainer.appendChild(star);
    }
  }

  /* ⭐ النجوم المتساقطة */
  const shootingStarsContainer = document.getElementById('shootingStars');
  function createShootingStar() {
    if (!shootingStarsContainer) return;
    const star = document.createElement('div');
    star.className = 'shooting-star';
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * (window.innerHeight * 0.4);
    star.style.left = startX + 'px';
    star.style.top = startY + 'px';
    star.style.transition = 'all 1.5s linear';
    shootingStarsContainer.appendChild(star);
    setTimeout(() => {
      star.style.left = (startX - 300) + 'px';
      star.style.top = (startY + 200) + 'px';
      star.style.opacity = '0';
    }, 50);
    setTimeout(() => star.remove(), 1600);
  }
  setInterval(createShootingStar, 4000);

  /* 🌱 العشب */
  const grassBladesContainer = document.getElementById('grassBlades');
  if (grassBladesContainer) {
    for (let i = 0; i < 60; i++) {
      const blade = document.createElement('div');
      blade.className = 'grass-blade';
      blade.style.left = (i * 1.7 + Math.random() * 1.5) + '%';
      blade.style.height = (Math.random() * 20 + 15) + 'px';
      blade.style.animationDuration = (Math.random() * 2 + 2) + 's';
      blade.style.animationDelay = Math.random() * 2 + 's';
      grassBladesContainer.appendChild(blade);
    }
  }

  /* ✨ اليراعات */
  const firefliesContainer = document.getElementById('fireflies');
  if (firefliesContainer) {
    for (let i = 0; i < 15; i++) {
      const firefly = document.createElement('div');
      firefly.className = 'firefly';
      firefly.style.left = Math.random() * 100 + '%';
      firefly.style.top = (Math.random() * 60 + 30) + '%';
      firefly.style.animationDelay = Math.random() * 8 + 's';
      firefly.style.animationDuration = (Math.random() * 4 + 6) + 's';
      firefliesContainer.appendChild(firefly);
    }
  }

  /* 💖 شجرة القلوب */
  const block = document.getElementById('block');
  const heartColors = [
    '#ff1493', '#ff69b4', '#ffb6c1', '#ff4500',
    '#ffd700', '#ff6347', '#ff85a2', '#ffa500',
    '#ff007f', '#ff3399', '#ffcc33', '#ff5c8a',
    '#e91e63', '#ff5252'
  ];

  function createHeartSVG(color) {
    return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path fill='${encodeURIComponent(color)}' d='M16 28s-11-7.5-11-15c0-4 3-7 7-7 2.5 0 4 1.5 4 1.5S17.5 6 20 6c4 0 7 3 7 7 0 7.5-11 15-11 15z'/></svg>`;
  }

  function createHeartTree() {
    if (!block) return;
    const heartsData = [];
    const heartsCount = 500;
    const treeCenterX = 275;
    const treeCenterY = 180;
    const scale = 13;

    for (let i = 0; i < heartsCount; i++) {
      const t = Math.random() * 2 * Math.PI;
      const heartX = 16 * Math.pow(Math.sin(t), 3);
      const heartY = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
      const randomFactor = Math.random() * 0.95 + 0.05;
      const x = treeCenterX + heartX * scale * randomFactor + (Math.random() * 25 - 12);
      const y = treeCenterY - heartY * scale * randomFactor + (Math.random() * 25 - 12);
      const size = Math.random() * 22 + 22;
      const color = heartColors[Math.floor(Math.random() * heartColors.length)];
      heartsData.push({ x, y, size, color });
    }

    heartsData.sort((a, b) => b.y - a.y);

    heartsData.forEach((data, index) => {
      const heart = document.createElement('heart');
      heart.style.left = data.x + 'px';
      heart.style.top = data.y + 'px';
      heart.style.width = data.size + 'px';
      heart.style.height = data.size + 'px';
      heart.style.backgroundImage = `url("${createHeartSVG(data.color)}")`;
      heart.style.animationDelay = `${1.5 + index * 0.004}s, ${2 + Math.random() * 2}s`;
      block.appendChild(heart);
    });
  }
  createHeartTree();

  /* ⏱️ العداد */
  function updateCounter() {
    const now = new Date();
    const diff = now - startDate;
    if (diff < 0) return;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours;
    if (minutesEl) minutesEl.textContent = minutes;
    if (secondsEl) secondsEl.textContent = seconds;
  }
  setInterval(updateCounter, 1000);
  updateCounter();

  /* 💖 القلوب المتساقطة */
  const fallingHeartsContainer = document.getElementById('fallingHearts');
  function createFallingHeart() {
    if (!fallingHeartsContainer) return;
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    heart.textContent = ['💖', '💕', '💗', '💝', '❤️', '💓'][Math.floor(Math.random() * 6)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    fallingHeartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }
  setInterval(createFallingHeart, 500);

  /* 🌸 البتلات */
  const petalsContainer = document.getElementById('petals');
  function createPetal() {
    if (!petalsContainer) return;
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = ['🌸', '🌷', '🌺', '🌹'][Math.floor(Math.random() * 4)];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.fontSize = (Math.random() * 10 + 15) + 'px';
    petal.style.animationDuration = (Math.random() * 5 + 6) + 's';
    petalsContainer.appendChild(petal);
    setTimeout(() => petal.remove(), 12000);
  }
  setInterval(createPetal, 900);

  /* 🦋 فراشات */
  const butterfliesContainer = document.getElementById('butterflies');
  function createButterfly() {
    if (!butterfliesContainer) return;
    const butterfly = document.createElement('div');
    butterfly.className = 'butterfly';
    butterfly.textContent = '🦋';
    butterfly.style.left = Math.random() * 80 + '%';
    butterfly.style.top = Math.random() * 50 + 10 + '%';
    butterfly.style.animationDuration = (Math.random() * 10 + 10) + 's';
    butterfliesContainer.appendChild(butterfly);
    setTimeout(() => butterfly.remove(), 20000);
  }
  for (let i = 0; i < 2; i++) setTimeout(createButterfly, i * 1500);
  setInterval(createButterfly, 6000);

  /* 🎆 الألعاب النارية */
  const fireworksContainer = document.getElementById('fireworks');
  function createFirework() {
    if (!fireworksContainer) return;
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.5;
    const colors = ['#ff1493', '#ff69b4', '#ffd700', '#ff4500', '#ff85a2', '#ffa500', '#9370db'];
    for (let i = 0; i < 35; i++) {
      const particle = document.createElement('div');
      particle.className = 'firework';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.background = color;
      particle.style.boxShadow = `0 0 10px ${color}`;
      const angle = (Math.PI * 2 * i) / 35;
      const velocity = Math.random() * 120 + 60;
      particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
      particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
      fireworksContainer.appendChild(particle);
      setTimeout(() => particle.remove(), 1500);
    }
  }
  setInterval(createFirework, 4000);

  /* 💫 القلب عند النقر */
  document.addEventListener('click', (e) => {
    const bigHeart = document.createElement('div');
    bigHeart.className = 'big-heart';
    bigHeart.textContent = ['💖', '💕', '❤️', '💗'][Math.floor(Math.random() * 4)];
    bigHeart.style.left = e.clientX + 'px';
    bigHeart.style.top = e.clientY + 'px';
    document.body.appendChild(bigHeart);
    setTimeout(() => bigHeart.remove(), 1000);
  });

  /* ✨ ضوء الماوس */
  const cursorLight = document.getElementById('cursorLight');
  document.addEventListener('mousemove', (e) => {
    if (cursorLight) {
      cursorLight.style.left = e.clientX + 'px';
      cursorLight.style.top = e.clientY + 'px';
    }
  });
  document.addEventListener('touchmove', (e) => {
    if (cursorLight && e.touches[0]) {
      cursorLight.style.left = e.touches[0].clientX + 'px';
      cursorLight.style.top = e.touches[0].clientY + 'px';
    }
  });

  console.log('🌙 ليلة مقمرة ساحرة لبتولتي 💖');

});
