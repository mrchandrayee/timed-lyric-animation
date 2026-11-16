const DURATION = 48.6;

// Approximate cue points read from the screen recording.
// The source video shows the timed text, but not the original JavaScript timeline.
const cues = [
  { start: 0.7, end: 3.0, hi: 'जब ज़िद पे आ गई <span class="gold">पार्वती</span>', en: 'JID PE AA GAYE PARVATHI' },
  { start: 3.0, end: 5.8, hi: '<span class="gold">पार्वती, पार्वती, पार्वती</span>', en: 'PARVATHI, PARVATHI, PARVATHI' },
  { start: 5.8, end: 8.7, hi: 'समझाने पहुँचे <span class="gold">सप्तऋषि</span>', en: 'SAMJHANE PAHUNCHE SAPTARISHI' },
  { start: 8.7, end: 11.5, hi: '', en: '' },
  { start: 11.5, end: 14.5, hi: 'ऐसे वर के लाने?', en: 'AISE VAR KE LAANE?' },
  { start: 14.5, end: 17.5, hi: 'काय ज़िद कर रहीं?<br>काय को मर रहीं?', en: 'KAAY ZID KAR RAHI?<br>KAAY KO MAR RAHI?' },
  { start: 17.5, end: 20.5, hi: 'काय ज़िद कर रहीं?<br>काय को मर रहीं?', en: 'KAAY ZID KAR RAHI?<br>KAAY KO MAR RAHI?' },
  { start: 20.5, end: 23.4, hi: 'ऐसे वर के लाने?', en: 'AISE VAR KE LAANE?' },
  { start: 23.4, end: 26.5, hi: 'काय ज़िद कर रहीं?<br>काय को मर रहीं?', en: 'KAAY ZID KAR RAHI?<br>KAAY KO MAR RAHI?' },
  { start: 26.5, end: 29.2, hi: '', en: '' },
  { start: 29.2, end: 32.2, hi: 'ऐसे वर के लाने?', en: 'AISE VAR KE LAANE?' },
  { start: 32.2, end: 35.1, hi: 'जाके सीस पे <span class="gold">गंगा</span>', en: 'JAKE SEES PE GANGA' },
  { start: 35.1, end: 38.2, hi: 'और गले में डारें<br>फिर रहे <span class="gold">साँप</span>', en: 'AUR GALE MEIN DAARAIN<br>PHIR RAHE SAANP' },
  { start: 38.2, end: 41.1, hi: 'इतने भोले-भाले हैं', en: 'ITNE BHOLE-BHALE HAIN' },
  { start: 41.1, end: 44.1, hi: 'सब कहते', en: 'SAB KEHTE' },
  { start: 44.1, end: 48.6, hi: '<span class="gold">"भोलानाथ", "भोलानाथ"!</span>', en: '"BHOLENATH", "BHOLENATH"!' }
];

const hindiLyric = document.getElementById("hindiLyric");
const romanLyric = document.getElementById("romanLyric");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const timeDisplay = document.getElementById("timeDisplay");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.getElementById("progressTrack");

let currentTime = 0;
let playing = false;
let lastFrame = 0;
let animationFrame = null;
let activeCue = -1;

function formatTime(seconds) {
  const safe = Math.floor(seconds);
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function renderCue(time) {
  const index = cues.findIndex(cue => time >= cue.start && time < cue.end);
  if (index === activeCue) return;
  activeCue = index;
  const cue = cues[index];
  if (!cue || !cue.hi) {
    hindiLyric.innerHTML = "";
    romanLyric.innerHTML = "";
    return;
  }
  hindiLyric.innerHTML = cue.hi;
  romanLyric.innerHTML = cue.en;
  hindiLyric.style.animation = "none";
  romanLyric.style.animation = "none";
  void hindiLyric.offsetWidth;
  hindiLyric.style.animation = "";
  romanLyric.style.animation = "";
}

function updateUI() {
  timeDisplay.textContent = formatTime(currentTime);
  progressFill.style.width = `${(currentTime / DURATION) * 100}%`;
  renderCue(currentTime);
}

function tick(timestamp) {
  if (!playing) return;
  if (!lastFrame) lastFrame = timestamp;
  const delta = (timestamp - lastFrame) / 1000;
  lastFrame = timestamp;
  currentTime = Math.min(DURATION, currentTime + delta);
  updateUI();

  if (currentTime >= DURATION) {
    playing = false;
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
    return;
  }
  animationFrame = requestAnimationFrame(tick);
}

function play() {
  if (currentTime >= DURATION) currentTime = 0;
  if (playing) return;
  playing = true;
  lastFrame = 0;
  animationFrame = requestAnimationFrame(tick);
}

function pause() {
  playing = false;
  if (animationFrame !== null) cancelAnimationFrame(animationFrame);
  animationFrame = null;
}

function restart() {
  pause();
  currentTime = 0;
  activeCue = -1;
  updateUI();
  play();
}

playBtn.addEventListener("click", play);
pauseBtn.addEventListener("click", pause);
restartBtn.addEventListener("click", restart);

progressTrack.addEventListener("click", event => {
  const rect = progressTrack.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  currentTime = ratio * DURATION;
  activeCue = -1;
  updateUI();
});

updateUI();

// Starfield canvas: slow twinkle and gentle drift.
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
let width = 0;
let height = 0;
let starAnimation = 0;

function resizeStars() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = rect.width;
  height = rect.height;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.max(38, Math.round(width * height / 8500)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: .5 + Math.random() * 1.5,
    alpha: .3 + Math.random() * .7,
    speed: .15 + Math.random() * .5,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawStars(time = 0) {
  ctx.clearRect(0, 0, width, height);
  stars.forEach(star => {
    const twinkle = .55 + Math.sin(time * .001 * star.speed + star.phase) * .35;
    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 202, 119, ${star.alpha * twinkle})`;
    ctx.shadowColor = "rgba(255, 174, 75, .65)";
    ctx.shadowBlur = 7;
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.shadowBlur = 0;
  starAnimation = requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeStars);
resizeStars();
drawStars();
