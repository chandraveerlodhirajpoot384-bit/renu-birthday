// A gentle, original ambient melody generated in the browser. No API key or music file needed.
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
let audioContext = null, masterGain = null, musicTimer = null, noteIndex = 0;
const notes = [261.63,329.63,392.00,329.63,293.66,349.23,440.00,349.23,261.63,329.63,392.00,493.88,440.00,392.00,349.23,293.66];

function playNote(freq, start) {
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(0.045, start + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 1.15);
  osc.connect(gain); gain.connect(masterGain);
  osc.start(start); osc.stop(start + 1.2);
}
async function startMusic() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) { musicLabel.textContent = 'Music unavailable'; return; }
  audioContext = audioContext || new AudioCtx();
  await audioContext.resume();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.55;
  masterGain.connect(audioContext.destination);
  noteIndex = 0;
  musicTimer = setInterval(() => {
    if (!audioContext || audioContext.state !== 'running') return;
    const now = audioContext.currentTime;
    playNote(notes[noteIndex % notes.length], now);
    if (noteIndex % 4 === 0) playNote(notes[(noteIndex + 4) % notes.length] / 2, now);
    noteIndex++;
  }, 620);
  musicToggle.setAttribute('aria-pressed', 'true');
  musicLabel.textContent = 'Pause our melody';
}
function stopMusic() {
  clearInterval(musicTimer); musicTimer = null;
  if (audioContext) audioContext.suspend();
  musicToggle.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = 'Play our melody';
}
musicToggle.addEventListener('click', () => musicTimer ? stopMusic() : startMusic());

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const wishButton = document.getElementById('wishButton');
wishButton.addEventListener('click', () => {
  document.getElementById('flame').classList.add('out');
  document.getElementById('wishReveal').classList.add('show');
  document.getElementById('cakeHint').textContent = 'Your wish is on its way. ✨';
  wishButton.textContent = 'Wish sent with love ♡';
  wishButton.disabled = true;
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement('span');
    heart.textContent = ['♡','✦','✧'][i % 3];
    heart.style.cssText = `position:fixed;left:${10 + Math.random()*80}%;top:${35 + Math.random()*35}%;z-index:10;color:#f4a5b4;font-size:${14 + Math.random()*20}px;pointer-events:none;animation:floatUp 2.8s ease-out forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2900);
  }
});
const style = document.createElement('style');
style.textContent = '@keyframes floatUp{to{transform:translateY(-150px) rotate(35deg);opacity:0}}';
document.head.appendChild(style);