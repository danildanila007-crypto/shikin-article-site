const saveButton = document.querySelector('.save');
const saveLabel = saveButton.querySelector('span');
const storageKey = 'tasty-shelf-shikin-saved';
function updateSaved(saved) {
  saveButton.setAttribute('aria-pressed', String(saved));
  saveLabel.textContent = saved ? 'Сохранено' : 'Сохранить';
  saveButton.title = saved ? 'Удалить из сохранённых' : 'Сохранить статью';
  saveButton.setAttribute('aria-label', saveButton.title);
}
let saved = false;
try { saved = localStorage.getItem(storageKey) === '1'; } catch {}
updateSaved(saved);
saveButton.addEventListener('click', () => {
  saved = !saved;
  updateSaved(saved);
  try { localStorage.setItem(storageKey, saved ? '1' : '0'); } catch {}
});
document.querySelector('.print').addEventListener('click', () => window.print());
const progress = document.querySelector('.progress');
const links = [...document.querySelectorAll('.contents a')];
const sections = links.map(link => document.querySelector(link.getAttribute('href')));
function updateReading() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
  let current = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= 130) current = index;
  });
  links.forEach((link, index) => {
    link.classList.toggle('active', index === current);
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateReading, { passive: true });
window.addEventListener('resize', updateReading);
updateReading();

