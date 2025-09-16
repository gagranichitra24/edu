// Navbar mobile toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => menu.classList.toggle('hidden'));
  }
});

// Testimonials carousel (simple auto-rotate)
export function initCarousel() {
  const container = document.querySelector('[data-carousel]');
  if (!container) return;
  const slides = Array.from(container.querySelectorAll('[data-slide]'));
  if (slides.length <= 1) return;
  let index = 0;
  setInterval(() => {
    slides.forEach((el, i) => el.classList.toggle('hidden', i !== index));
    index = (index + 1) % slides.length;
  }, 3500);
}

// Games subject filter
export function initFilters() {
  const filterWrap = document.querySelector('[data-filters]');
  const cards = Array.from(document.querySelectorAll('[data-game-card]'));
  if (!filterWrap || cards.length === 0) return;
  filterWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const subject = btn.getAttribute('data-filter');
    cards.forEach((card) => {
      const tags = card.getAttribute('data-tags')?.split(',') || [];
      const show = subject === 'all' || tags.includes(subject);
      card.classList.toggle('hidden', !show);
    });
    // active state
    filterWrap.querySelectorAll('[data-filter]').forEach((b) => {
      b.classList.toggle('ring-4', b === btn);
    });
  });
}

// Auth form toggle (login/signup)
export function initAuthToggle() {
  const toggleBtns = document.querySelectorAll('[data-auth]');
  const login = document.querySelector('[data-form-login]');
  const signup = document.querySelector('[data-form-signup]');
  if (!login || !signup || toggleBtns.length === 0) return;
  function setMode(mode) {
    const isSignup = mode === 'signup';
    signup.classList.toggle('hidden', !isSignup);
    login.classList.toggle('hidden', isSignup);
    toggleBtns.forEach((b) => b.classList.toggle('bg-brand-green', b.dataset.auth === mode));
  }
  toggleBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.auth)));
  setMode('login');
}


