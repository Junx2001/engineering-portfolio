document.querySelector('.print').addEventListener('click', () => window.print());

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.section h2, .role, .cards article').forEach(element => observer.observe(element));
}

const backToTop = document.querySelector('.back-to-top');
if ('IntersectionObserver' in window) {
  const headerObserver = new IntersectionObserver(([entry]) => {
    backToTop.hidden = entry.isIntersecting;
  });
  headerObserver.observe(document.getElementById('page-top'));
}

const localeCodes = ['en', 'fr', 'ja', 'mg'];
const translations = new Map(JSON.parse(document.querySelector('#translations').textContent)
  .map(([english, ...others]) => [english, [english, ...others]]));
const picker = document.querySelector('.language-picker');
const trigger = picker.querySelector('.language-trigger');
const options = picker.querySelector('.language-options');
const choices = [...options.querySelectorAll('button')];
const themeButton = document.querySelector('.theme-toggle');
const root = document.documentElement;

function readPreference(key) {
  try { return localStorage.getItem('portfolio.' + key); } catch { return null; }
}
function savePreference(key, value) {
  try { localStorage.setItem('portfolio.' + key, value); } catch { /* Session controls still work. */ }
}

// Retain English originals so switching between any two languages is lossless.
const bindings = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement.closest('svg, script, .language-picker')) continue;
  const original = node.nodeValue;
  const key = original.trim();
  if (translations.has(key)) bindings.push(index => {
    node.nodeValue = original.replace(key, () => translations.get(key)[index]);
  });
}
for (const element of document.querySelectorAll('[aria-label], [title]')) {
  for (const attribute of ['aria-label', 'title']) {
    const values = translations.get(element.getAttribute(attribute));
    if (values) bindings.push(index => element.setAttribute(attribute, values[index]));
  }
}
const originalTitle = document.title;
const role = document.querySelector('.hero .eyebrow').textContent;
const intro = document.querySelector('.intro').textContent;
function applyLanguage(code) {
  const index = localeCodes.indexOf(code);
  if (index < 0) return;
  root.lang = code;
  trigger.querySelector('.locale-code').textContent = code.toUpperCase();
  for (const choice of choices) choice.setAttribute('aria-pressed', String(choice.dataset.locale === code));
  bindings.forEach(update => update(index));
  document.title = originalTitle.replace(role, translations.get(role)[index]);
  document.querySelector('meta[name="description"]').content = translations.get(intro)[index];
}
function applyTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-checked', String(dark));
}
function setMenu(open, restoreFocus = false) {
  options.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
  if (open) choices.find(choice => choice.dataset.locale === root.lang)?.focus();
  else if (restoreFocus) trigger.focus();
}
trigger.addEventListener('click', () => setMenu(options.hidden));
picker.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !options.hidden) {
    event.preventDefault();
    setMenu(false, true);
  }
  if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    if (options.hidden) return setMenu(true);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    choices[(choices.indexOf(document.activeElement) + step + choices.length) % choices.length].focus();
  }
});
options.addEventListener('click', event => {
  const code = event.target.closest('button')?.dataset.locale;
  if (!code) return;
  applyLanguage(code);
  savePreference('language', code);
  setMenu(false, true);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    trigger.querySelector('.locale-code').animate([{opacity:.35,transform:'translateY(3px)'},{opacity:1,transform:'none'}], {duration:180});
  }
});
document.addEventListener('pointerdown', event => {
  if (!options.hidden && !picker.contains(event.target)) setMenu(false);
});
picker.addEventListener('focusout', event => {
  if (!picker.contains(event.relatedTarget)) setMenu(false);
});themeButton.addEventListener('click', () => {
  applyTheme(root.dataset.theme !== 'dark');
  savePreference('theme', root.dataset.theme);
});
const storedTheme = readPreference('theme');
applyTheme(storedTheme === 'dark');
applyLanguage(readPreference('language') || 'en');
document.querySelector('.preferences').hidden = false;


if ('IntersectionObserver' in window) {
  const workflowObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('play');
      workflowObserver.disconnect();
    }
  }, { threshold: 0.25 });
  workflowObserver.observe(document.querySelector('.pipeline'));
}

backToTop.addEventListener('click', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  backToTop.querySelector('svg').animate([
    { transform: 'translateY(1px)' },
    { transform: 'translateY(-6px)', opacity: 0.5, offset: 0.55 },
    { transform: 'translateY(0)', opacity: 1 }
  ], { duration: 330, easing: 'ease-out' });
});
