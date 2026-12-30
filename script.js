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

// Fade content in as it scrolls into view
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.section-heading, .session-entry, .wedding-layout > *, .experience > .eyebrow, .experience-row, .experience > .resume-bullets, .resume-details, .about > .eyebrow, .about-layout, .contact > *, .course-text').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}
