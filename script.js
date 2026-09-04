const languages = ['en', 'hi', 'mr'];
const langLabels = { en: 'English', hi: 'हिंदी', mr: 'मराठी' };
let langIndex = 0;
const langBtn = document.getElementById('langBtn');

function applyLanguage(lang) {
  document.querySelectorAll('[data-' + lang + ']').forEach(el => {
    el.textContent = el.getAttribute('data-' + lang);
  });
  document.querySelectorAll('[data-ph-' + lang + ']').forEach(el => {
    el.setAttribute('placeholder', el.getAttribute('data-ph-' + lang));
  });
  langBtn.textContent = langLabels[lang];
  document.documentElement.setAttribute('lang', lang);
}

langBtn.addEventListener('click', () => {
  langIndex = (langIndex + 1) % languages.length;
  applyLanguage(languages[langIndex]);
});

const form = document.getElementById('searchForm');
const fromInput = document.getElementById('from');
const toInput = document.getElementById('to');
const swapBtn = document.getElementById('swapBtn');
const errorMsg = document.getElementById('errorMsg');
const dateInput = document.getElementById('date');

const today = new Date().toISOString().split('T')[0];
dateInput.min = today;
dateInput.value = today;

swapBtn.addEventListener('click', () => {
  const temp = fromInput.value;
  fromInput.value = toInput.value;
  toInput.value = temp;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  errorMsg.classList.remove('show');

  if (!fromInput.value.trim() || !toInput.value.trim()) {
    errorMsg.textContent = 'Enter both a starting point and a destination.';
    errorMsg.classList.add('show');
    return;
  }

  if (fromInput.value.trim().toLowerCase() === toInput.value.trim().toLowerCase()) {
    errorMsg.textContent = 'Starting point and destination cannot be the same.';
    errorMsg.classList.add('show');
    return;
  }

  window.location.href = 'results.html';
});
