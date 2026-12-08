(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Sticky nav background
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const burger = $('#burger');
  const links = $('#navLinks');
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  $$('a', links).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Theme toggle
  $('#themeToggle').addEventListener('click', () => {
    const root = document.documentElement;
    const light = root.dataset.theme !== 'light';
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
  });

  // Reveal on scroll
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('in'));

  // Active nav link
  const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
  const navMap = new Map($$('a[href^="#"]', links).map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navMap.forEach((a) => a.classList.remove('active'));
        navMap.get(en.target.id)?.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  // Hide any tech icon that fails to load
  $$('.chips img').forEach((img) => img.addEventListener('error', () => img.remove(), { once: true }));

  // Year
  $('#year').textContent = new Date().getFullYear();

  // Contact form: validate, then open the visitor's email client
  const form = $('#contactForm');
  const note = $('#formNote');
  const btn = $('#submitBtn');
  const rules = {
    name: (v) => v.trim().length >= 2 || 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
    message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.',
  };
  const check = (input) => {
    const res = rules[input.name](input.value);
    const field = input.closest('.field');
    const ok = res === true;
    field.classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    $('.field__err', field).textContent = ok ? '' : res;
    return ok;
  };
  $$('input, textarea', form).forEach((el) => el.addEventListener('blur', () => check(el)));
  $$('input, textarea', form).forEach((el) => el.addEventListener('input', () => { if (el.closest('.field').classList.contains('invalid')) check(el); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputs = $$('input, textarea', form);
    const valid = inputs.map(check).every(Boolean);
    if (!valid) { inputs.find((i) => i.getAttribute('aria-invalid') === 'true')?.focus(); return; }
    const { name, email, message } = Object.fromEntries(new FormData(form));
    btn.disabled = true; btn.textContent = 'Opening email…';
    const subject = encodeURIComponent(`Portfolio enquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`);
    window.location.href = `mailto:rpavanr25@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      btn.disabled = false; btn.textContent = 'Send message';
      note.textContent = 'Your email app should have opened. If not, email me directly at rpavanr25@gmail.com.';
      note.classList.add('ok');
    }, 900);
  });
})();
