/* Sivajothi G — portfolio scripts */
(function () {
  'use strict';

  /* =====================================================================
     CONTACT FORM SETTINGS  (only thing you need to edit)
     1. Go to https://web3forms.com, type sivajothi260@gmail.com, click
        "Create Access Key". The key is emailed to you.
     2. Paste it between the quotes below. Messages then arrive in your
        Gmail inbox directly from the form.
     Until a key is added, the form falls back to opening the visitor's
     own email app with the message filled in, so nothing is ever lost.
     ===================================================================== */
  var WEB3FORMS_KEY = '';
  var MY_EMAIL = 'sivajothi260@gmail.com';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.remove('no-js');
  $('#year').textContent = new Date().getFullYear();

  /* ---------- theme ---------- */
  var root = document.documentElement;
  $('#themeToggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('sg-theme', next); } catch (e) {}
  });

  /* ---------- header / progress / back-to-top ---------- */
  var header = $('#header'), progress = $('#progress'), toTop = $('#toTop');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', y > 10);
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* ---------- mobile menu ---------- */
  var burger = $('#burger'), nav = $('#nav');
  function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- active nav link ---------- */
  var links = $$('a[href^="#"]', nav);
  var secs = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- typed roles ---------- */
  var roles = ['Data Analyst', 'Python Developer', 'Android Developer', 'Full-Stack Web Developer', 'IoT Enthusiast'];
  var typed = $('#typed');
  if (reduce) { typed.textContent = roles[0]; }
  else {
    var ri = 0, ci = 0, del = false;
    (function tick() {
      var word = roles[ri];
      typed.textContent = word.slice(0, ci);
      var wait = del ? 40 : 85;
      if (!del && ci === word.length) { del = true; wait = 1400; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; wait = 350; }
      ci += del ? -1 : 1;
      setTimeout(tick, wait);
    })();
  }

  /* ---------- reveal + counters + skill bars ---------- */
  function countUp(el) {
    var target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || '0', 10),
        suf = el.dataset.suffix || '', pad = parseInt(el.dataset.pad || '0', 10);
    function fmt(v) { var s = v.toFixed(dec); if (pad) s = s.padStart(pad, '0'); return s + suf; }
    if (reduce) { el.textContent = fmt(target); return; }
    var t0 = performance.now(), dur = 1500;
    (function step(t) {
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function reveal(el) {
    el.classList.add('in');
    $$('[data-count]', el).forEach(countUp);
    $$('.bar', el).forEach(function (b) { $('.bar-track i', b).style.width = b.dataset.level + '%'; });
  }
  var items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(reveal); }

  /* ---------- projects: filter + modal ---------- */
  $$('.filters button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.filters button').forEach(function (b) { b.classList.toggle('active', b === btn); });
      var f = btn.dataset.filter;
      $$('.project').forEach(function (p) { p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f); });
    });
  });

  var DATA = {
    pain: {
      cat: 'Mobile development · Android', title: 'PAIN PC Games',
      desc: 'An Android application for browsing, purchasing and managing PC games, built with Kotlin and Jetpack Compose.',
      list: ['Modern, responsive and user-friendly gaming interface using Material Design components',
             'Game catalog, search and game details screens',
             'Shopping cart, user authentication and checkout flow',
             'Backend database securely managing user accounts, game information and purchase records',
             'Optimised performance and navigation for a smooth experience'],
      tech: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'Firebase / Supabase', 'Material Design', 'Git', 'GitHub']
    },
    iot: {
      cat: 'Internet of things · Embedded', title: 'IoT-Based Wi-Fi Control System',
      desc: 'A Wi-Fi enabled project on the ESP8266 microcontroller for wireless operations.',
      list: ['Wireless communication for network monitoring and I/O device control',
             'Hardware and software integrated for real-time operations',
             'Hands-on practice with embedded systems, IoT and wireless networking',
             'Problem-solving strengthened through hardware–software testing'],
      tech: ['ESP8266', 'Arduino IDE', 'Embedded C', 'Wi-Fi']
    },
    web: {
      cat: 'Full-stack development · Web', title: 'Full-Stack Web Applications',
      desc: 'A series of database-driven web applications across four domains.',
      list: ['Turf Registration, Beauty Parlour, Food Waste Management and Hospital Management systems',
             'Responsive interfaces built with HTML, CSS and JavaScript',
             'User registration, booking and data management features',
             'Supabase and XAMPP (MySQL) for database and backend operations',
             'AI tools used as an assistant for development, debugging and quality'],
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'XAMPP', 'Supabase', 'VS Code', 'AI Tools']
    }
  };
  var modal = $('#modal'), lastFocus = null;
  function openModal(id) {
    var d = DATA[id]; if (!d) return;
    lastFocus = document.activeElement;
    $('#mCat').textContent = d.cat; $('#mTitle').textContent = d.title; $('#mDesc').textContent = d.desc;
    var ul = $('#mList'); ul.innerHTML = '';
    d.list.forEach(function (t) {
      var li = document.createElement('li');
      li.innerHTML = '<svg class="ic"><use href="#i-check"/></svg>';
      var s = document.createElement('span'); s.textContent = t; li.appendChild(s); ul.appendChild(li);
    });
    var tech = $('#mTech'); tech.innerHTML = '';
    d.tech.forEach(function (t) { var s = document.createElement('span'); s.textContent = t; tech.appendChild(s); });
    modal.hidden = false; document.body.classList.add('lock');
    $('.modal-close', modal).focus();
  }
  function closeModal() { modal.hidden = true; document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus(); }
  $$('.project').forEach(function (p) {
    p.addEventListener('click', function () { openModal(p.dataset.id); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(p.dataset.id); } });
  });
  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* ---------- copy email ---------- */
  $('#copyEmail').addEventListener('click', function () {
    var label = $('span', this), btn = this;
    function done(ok) { label.textContent = ok ? 'Copied!' : 'Press Ctrl+C: ' + MY_EMAIL; setTimeout(function () { label.textContent = 'Copy email'; }, 2200); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(MY_EMAIL).then(function () { done(true); }, function () { done(false); }); }
    else {
      var ta = document.createElement('textarea'); ta.value = MY_EMAIL; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); done(ok);
    }
  });

  /* ---------- contact form ---------- */
  var form = $('#contactForm'), statusEl = $('#formStatus'), sendBtn = $('#sendBtn');
  function setStatus(msg, type) { statusEl.textContent = msg; statusEl.className = 'form-status' + (type ? ' ' + type : ''); }
  function validate() {
    var ok = true;
    $$('input[required],textarea[required]', form).forEach(function (f) {
      var good = f.value.trim() && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim())) && (!f.minLength || f.minLength < 0 || f.value.trim().length >= f.minLength);
      f.classList.toggle('invalid', !good); if (!good) ok = false;
    });
    return ok;
  }
  $$('input,textarea', form).forEach(function (f) { f.addEventListener('input', function () { f.classList.remove('invalid'); }); });

  function mailtoOpen() {
    var d = new FormData(form);
    var subject = (d.get('subject') || '').trim() || 'Portfolio enquiry from ' + (d.get('name') || 'a visitor');
    var body = (d.get('message') || '') + '\n\n— ' + (d.get('name') || '') + '\n' + (d.get('email') || '');
    window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  $('#mailtoFallback').addEventListener('click', function () {
    if (!validate()) { setStatus('Please fill in your name, a valid email and a message first.', 'err'); return; }
    mailtoOpen(); setStatus('Opening your email app…', 'ok');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.botcheck && form.botcheck.checked) return; // spam trap
    if (!validate()) { setStatus('Please fill in your name, a valid email and a message (10+ characters).', 'err'); return; }
    if (!WEB3FORMS_KEY) { setStatus('Opening your email app to send this message…', 'ok'); mailtoOpen(); return; }

    var d = new FormData(form);
    var payload = {
      access_key: WEB3FORMS_KEY,
      name: d.get('name').trim(), email: d.get('email').trim(),
      subject: (d.get('subject') || '').trim() || 'New portfolio message from ' + d.get('name').trim(),
      message: d.get('message').trim(), from_name: 'Portfolio Contact Form',
      botcheck: ''
    };
    sendBtn.classList.add('sending'); $('.btn-label', sendBtn).textContent = 'Sending…'; setStatus('', '');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (res.success) { form.reset(); setStatus('Thank you! Your message has been sent. I will reply to your email soon.', 'ok'); }
      else { throw new Error(res.message || 'failed'); }
    }).catch(function () {
      setStatus('Could not send right now. Use "Open it with this message" below or email ' + MY_EMAIL + '.', 'err');
    }).then(function () { sendBtn.classList.remove('sending'); $('.btn-label', sendBtn).textContent = 'Send message'; });
  });
})();
