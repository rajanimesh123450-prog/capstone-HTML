// Wanderly Travels – interactions
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Mobile menu
const burger = $('#burger'), nav = $('#nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? '✕' : '☰';
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); burger.textContent = '☰';
}));

// Header shadow, back-to-top, active link on scroll
const header = $('header'), toTop = $('#to-top');
const sections = $$('main section[id]');
const links = $$('#nav a');
function onScroll() {
  header.classList.toggle('scrolled', scrollY > 10);
  toTop.classList.toggle('show', scrollY > 600);
  let current = 'home';
  sections.forEach(s => { if (scrollY >= s.offsetTop - 120) current = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// Scroll-reveal
const targets = $$('.card, blockquote, details, .sec-head, form');
targets.forEach(t => t.classList.add('reveal'));
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
}), { threshold: .12 });
targets.forEach(t => io.observe(t));

// Itinerary: only one day open at a time
$$('details').forEach(d => d.addEventListener('toggle', () => {
  if (d.open) $$('details').forEach(o => { if (o !== d) o.open = false; });
}));

// Package "Enquire" links preselect the package in the form
$$('.card').forEach(card => {
  const link = $('.price a', card);
  link.addEventListener('click', () => {
    $('select[name="package"]').value = $('h3', card).textContent.trim();
  });
});

// Form validation + friendly confirmation
const form = $('#inquiry-form'), msg = $('#form-msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  $$('[required]', form).forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('invalid', bad); if (bad) ok = false;
  });
  const date = $('input[type="date"]', form).value;
  if (date && new Date(date) < new Date().setHours(0, 0, 0, 0)) { ok = false; msg.className = 'form-msg err'; msg.textContent = 'Please choose a future travel date.'; return; }
  if (!ok) { msg.className = 'form-msg err'; msg.textContent = 'Please fill in the highlighted fields with valid details.'; return; }
  msg.className = 'form-msg ok';
  msg.textContent = `Thanks, ${$('input[name="name"]', form).value.split(' ')[0]}! Our travel expert will contact you within 24 hours.`;
  form.reset();
});
$$('input,select', form).forEach(f => f.addEventListener('input', () => f.classList.remove('invalid')));
