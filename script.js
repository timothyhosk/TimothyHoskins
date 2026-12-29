document.getElementById('year').textContent = new Date().getFullYear();

const fileInput = document.getElementById('audio-file');
const audio = document.getElementById('audio');
const trackName = document.getElementById('track-name');
const trackSubtitle = document.getElementById('track-subtitle');
let currentAudioUrl = null;

fileInput?.addEventListener('change', () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  if (currentAudioUrl) URL.revokeObjectURL(currentAudioUrl);
  currentAudioUrl = URL.createObjectURL(file);
  audio.src = currentAudioUrl;
  trackName.textContent = file.name.replace(/\.[^/.]+$/, '');
  trackSubtitle.textContent = 'LOCAL FILE · ' + (file.type || 'AUDIO');
  audio.load();
  audio.play().catch(() => {});
});
