'use strict';

const settings = window.giftSettings;
const { sectors, colors, chat } = settings;
const $ = (id) => document.getElementById(id);
const preview = document.body.hasAttribute('data-reels');
const storageKey = 'gift-wheel:' + settings.campaignId;
const step = 360 / sectors.length;
const radians = Math.PI / 180;
const wheel = $('wheel');
const ctx = wheel.getContext('2d');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let selected = null;
let spinning = false;
let angle = 0;
let message = '';

const icons = {
  brows: 'M-14 3 Q0 -11 14 -3 M-10 5 Q1 -4 12 -1',
  lips: 'M-14 0 Q-6 -9 0 -4 Q6 -9 14 0 Q0 16 -14 0 Z M-14 0 Q0 4 14 0',
  refresh: 'M10 -4 A11 11 0 1 0 10 6 M10 -12 L10 -4 L3 -4',
  care: 'M0 -14 Q14 2 9 9 Q0 16 -9 9 Q-14 2 0 -14 Z M-5 5 Q-4 9 0 9',
  heart: 'M0 12 C-26 -4 -9 -19 0 -7 C9 -19 26 -4 0 12 Z',
  spark: 'M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14 Z',
};

for (const [name, value] of Object.entries(colors)) {
  document.documentElement.style.setProperty('--' + name, value);
}
document.querySelector('meta[name=theme-color]').content = colors.milk;
document.title = settings.title;
document.querySelector('footer').hidden = !settings.demo;
$('brand').textContent = settings.masterName;
$('location').textContent = [settings.service, settings.city].filter(Boolean).join(' · ');
$('title').textContent = settings.title;
$('intro').textContent = settings.intro;

function ring(radius, fill, stroke, width = 1) {
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function drawWheel() {
  ctx.setTransform(wheel.width / 400, 0, 0, wheel.height / 400, wheel.width / 2, wheel.height / 2);
  ctx.clearRect(-200, -200, 400, 400);
  ring(199, colors.wine, colors.gold, 2);
  sectors.forEach((sector, i) => {
    const center = (-90 + i * step + angle) * radians;
    const half = step * radians / 2;
    const palette = [colors.wheelLight, colors.rose, colors.wheelWine, colors.powder, colors.wheelLight, colors.wheelWine];
    const background = palette[i % palette.length];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 183, center - half, center + half);
    ctx.closePath();
    ctx.fillStyle = background;
    ctx.fill();
    ctx.strokeStyle = colors.gold;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.save();
    ctx.translate(122 * Math.cos(center), 122 * Math.sin(center));
    const ink = background === colors.wheelWine ? colors.milk : colors.wine;
    ctx.save();
    ctx.translate(0, -13);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.65;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(new Path2D(icons[sector.icon] || icons.spark));
    ctx.restore();
    ctx.fillStyle = ink;
    ctx.font = '700 17px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sector.label, 0, 13, Math.min(115, 690 / sectors.length));
    ctx.restore();
  });
  ring(183, null, colors.gold, 2);
  ring(190, null, colors.gold, .7);
  for (let i = 0; i < sectors.length * 4; i++) {
    const position = (i * 360 / (sectors.length * 4) + angle) * radians;
    ctx.save();
    ctx.translate(190 * Math.cos(position), 190 * Math.sin(position));
    ring(1.7, colors.gold);
    ctx.restore();
  }
  const names = sectors.map((sector) => sector.label).join(', ');
  wheel.setAttribute('aria-label', selected ? 'Выпало: ' + selected.label : 'Колесо подарков: ' + names);
}

function showGift(sector, focus = false) {
  selected = sector;
  $('gift-title').textContent = sector.title;
  $('terms').textContent = sector.terms;
  message = chat.message.replace('[подарок]', () => sector.title);
  $('message').value = message;
  $('message').hidden = true;
  $('status').textContent = '';
  $('claim').hidden = true;
  $('copy').hidden = false;
  try {
    const url = new URL(chat.url);
    if (url.protocol === 'https:') {
      if (chat.messageParam) {
        url.searchParams.set(chat.messageParam, message);
        $('copy').hidden = true;
      }
      $('claim').href = url.href;
      $('claim').hidden = false;
    }
  } catch {
    // Без ссылки на чат доступно копирование сообщения.
  }
  $('result').hidden = false;
  $('spin').hidden = !preview;
  $('spin-label').textContent = 'Крутить ещё раз';
  if (focus) {
    $('gift-title').focus({ preventScroll: true });
    $('result').scrollIntoView({ block: 'nearest', behavior: motion.matches ? 'instant' : 'smooth' });
  }
}

$('spin').addEventListener('click', () => {
  if (spinning || (selected && !preview)) return;
  spinning = true;
  $('spin').disabled = true;
  $('sector').disabled = true;
  $('result').hidden = true;
  $('spin-label').textContent = 'Колесо крутится…';
  const index = preview ? Number($('sector').value) : Math.floor(Math.random() * sectors.length);
  const sector = sectors[index];
  const landing = (360 - index * step) % 360;
  const travel = 360 * 5 + (landing - angle + 360) % 360;
  const startAngle = angle;
  const duration = motion.matches ? 0 : 4700;
  let startTime;

  function frame(now) {
    startTime ??= now;
    const progress = duration ? Math.min((now - startTime) / duration, 1) : 1;
    angle = (startAngle + travel * (1 - (1 - progress) ** 4)) % 360;
    if (progress < 1) {
      drawWheel();
      requestAnimationFrame(frame);
      return;
    }
    angle = landing;
    if (!preview) {
      try { localStorage.setItem(storageKey, sector.id); } catch { /* Хранилище недоступно. */ }
    }
    spinning = false;
    $('spin').disabled = false;
    $('sector').disabled = false;
    showGift(sector, true);
    drawWheel();
  }
  requestAnimationFrame(frame);
});

$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message);
    $('status').textContent = 'Сообщение скопировано';
  } catch {
    $('message').hidden = false;
    $('message').focus();
    $('message').select();
    $('status').textContent = 'Скопируй выделенный текст';
  }
});

if (preview) {
  sectors.forEach((sector, index) => $('sector').add(new Option(sector.label, index)));
  $('reels').hidden = false;
  $('clean').addEventListener('click', () => {
    document.body.classList.add('clean');
    $('spin').scrollIntoView({ block: 'nearest' });
  });
  document.querySelector('.brand').addEventListener('click', () => document.body.classList.remove('clean'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') document.body.classList.remove('clean');
  });
} else {
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Хранилище недоступно. */ }
  const index = sectors.findIndex((sector) => sector.id === saved);
  if (index >= 0) {
    angle = (360 - index * step) % 360;
    showGift(sectors[index]);
  }
}
drawWheel();
document.fonts.load('700 17px Montserrat', 'Брови').then(drawWheel).catch(() => {});
