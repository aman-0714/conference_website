/* IIPESS 2027 website assistant
 * Floating chat button (bottom-right) on every page. Answers common questions
 * from the site's own information and links to the right page.
 * Self-contained: injects its own CSS and markup, no backend needed.
 */
(function () {
  if (window.__iipessChatbot) return;
  window.__iipessChatbot = true;

  var KB = [
    { keys: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening', 'help'],
      answer: 'Hello! I can help you find information about IIPESS 2027: dates, paper submission, registration, tracks, venue, committees and more. What would you like to know?',
      links: [] },
    { keys: ['hybrid', 'hybrid mode', 'online', 'in person', 'in-person', 'virtual', 'offline'],
      answer: 'IIPESS 2027 is a hybrid conference. You can attend in person at NIT Jalandhar or participate online.',
      links: [{ label: 'Venue', href: 'venue.html' }, { label: 'Registration', href: 'register.html' }] },
    { keys: ['date', 'dates', 'when', 'deadline', 'important date', 'schedule', 'last date', 'submission deadline'],
      answer: 'Key dates: paper submission opens 14 Aug 2026 and closes 31 Dec 2026 (changed from 15 Dec 2026). Acceptance notification is 10–15 Jan 2027 (changed from 25 Dec 2026), final manuscript is due 15 Jan 2027, and the conference runs 26 to 28 March 2027.',
      links: [{ label: 'Important Dates', href: 'call_for_papers.html' }] },
    { keys: ['submit', 'submission', 'paper', 'upload', 'manuscript', 'send paper', 'how to submit'],
      answer: 'To submit a paper, go to the Paper Submission page. Please read the Author Guidelines first for the format and template.',
      links: [{ label: 'Paper Submission', href: 'paper_submission.html' }, { label: 'Author Guidelines', href: 'author-guidelines.html' }] },
    { keys: ['guideline', 'template', 'format', 'author guide', 'ieee template'],
      answer: 'The Author Guidelines explain the paper format, IEEE templates and the plagiarism limit (similarity must be below 30%, including references).',
      links: [{ label: 'Author Guidelines', href: 'author-guidelines.html' }] },
    { keys: ['register', 'registration', 'fee', 'fees', 'payment', 'pay', 'cost', 'price', 'early bird', 'charge'],
      answer: 'Registration is open through the official NIT Jalandhar Events Portal. Early bird registration closes 1 Feb 2027 and the standard fee applies after that. Fees differ for IEEE and non-IEEE members, and 18% GST applies on top. Foreign authors pay in USD.',
      links: [{ label: 'Registration & Fees', href: 'register.html' }] },
    { keys: ['call for paper', 'cfp', 'call for papers', 'brochure', 'download'],
      answer: 'You can read the Call for Papers and the Important Dates on one page. The conference brochure is available there as well.',
      links: [{ label: 'Call for Papers', href: 'call_for_papers.html' }, { label: 'Conference Brochure', href: 'brochure.pdf' }] },
    { keys: ['track', 'tracks', 'topic', 'topics', 'theme', 'area', 'scope', 'subject'],
      answer: 'IIPESS 2027 has 8 tracks, covering power system protection, power electronics and drives, energy storage and EVs, smart grids and microgrids, signal processing, AI and data-driven applications, high voltage engineering, and renewable energy.',
      links: [{ label: 'Conference Tracks', href: 'tracks.html' }] },
    { keys: ['special session', 'special sessions', 'special'],
      answer: 'The approved special session is "Emerging Technologies for Intelligent Electrified Transportation, Advanced Energy Storage, PV and Grid Integration". Special session proposal submission is closed.',
      links: [{ label: 'Special Sessions', href: 'special-sessions.html' }] },
    { keys: ['keynote', 'speaker', 'guest', 'talk'],
      answer: 'Keynote sessions feature invited speakers at the conference.',
      links: [{ label: 'Keynote Sessions', href: 'keynote-sessions.html' }] },
    { keys: ['industry', 'industry session', 'industrial'],
      answer: 'Industry sessions bring industry speakers and practical sessions to the conference.',
      links: [{ label: 'Industry Sessions', href: 'industry-sessions.html' }] },
    { keys: ['technical session', 'technical sessions', 'programme', 'program', 'schedule of talks', 'agenda'],
      answer: 'The technical sessions list the paper presentation sessions of the conference.',
      links: [{ label: 'Technical Sessions', href: 'technical-sessions.html' }] },
    { keys: ['venue', 'location', 'where', 'address', 'place', 'campus', 'how to reach', 'map'],
      answer: 'IIPESS 2027 will be held at Dr. B. R. Ambedkar National Institute of Technology (NIT) Jalandhar, Punjab, India.',
      links: [{ label: 'Venue', href: 'venue.html' }] },
    { keys: ['accommodation', 'hotel', 'stay', 'room', 'lodging', 'hostel'],
      answer: 'Accommodation options for delegates are listed on the Accommodation page.',
      links: [{ label: 'Accommodation', href: 'accommodation.html' }] },
    { keys: ['organising', 'organizing', 'organizer', 'organiser', 'chief organising', 'secretary', 'secretaries', 'organizing committee'],
      answer: 'The Organizing Committee and the Chief Organising Secretaries are listed on the Organizing Committee page.',
      links: [{ label: 'Organizing Committee', href: 'organising.html' }] },
    { keys: ['advisory', 'advisor', 'advisory committee'],
      answer: 'The Advisory Committee members are listed on their page.',
      links: [{ label: 'Advisory Committee', href: 'advisory-committee.html' }] },
    { keys: ['technical programme', 'technical program', 'tpc', 'programme committee', 'program committee'],
      answer: 'The Technical Programme Committee members are listed on their page.',
      links: [{ label: 'Technical Programme Committee', href: 'technical-committee.html' }] },
    { keys: ['review committee', 'reviewer', 'reviewers', 'review'],
      answer: 'The Review Committee members are listed on their page.',
      links: [{ label: 'Review Committee', href: 'review-committee.html' }] },
    { keys: ['committee', 'committees', 'member', 'members'],
      answer: 'The committees are the Organizing Committee, Advisory Committee, Technical Programme Committee and Review Committee.',
      links: [{ label: 'Organizing Committee', href: 'organising.html' }, { label: 'Advisory Committee', href: 'advisory-committee.html' }, { label: 'Technical Programme Committee', href: 'technical-committee.html' }, { label: 'Review Committee', href: 'review-committee.html' }] },
    { keys: ['sponsor', 'sponsorship', 'exhibitor', 'exhibition', 'exhibitors', 'partner'],
      answer: 'Sponsorship and exhibitor opportunities are described on the Sponsorship and Exhibitors page.',
      links: [{ label: 'Sponsorship & Exhibitors', href: 'sponser.html' }] },
    { keys: ['gallery', 'photo', 'photos', 'picture', 'pictures'],
      answer: 'Photos from the conference are in the Gallery.',
      links: [{ label: 'Gallery', href: 'gallery.html' }] },
    { keys: ['ieee', 'co-sponsor', 'cosponsor', 'sponsored by ieee'],
      answer: 'IIPESS 2027 is an IEEE sponsored conference, technically co-sponsored by the IEEE Industrial Electronics Society.',
      links: [{ label: 'About IEEE', href: 'about-ieee.html' }] },
    { keys: ['nit jalandhar', 'nitj', 'institute', 'about nit', 'college'],
      answer: 'Dr. B. R. Ambedkar National Institute of Technology Jalandhar is an Institute of National Importance under the Ministry of Education, India.',
      links: [{ label: 'Explore NIT Jalandhar', href: 'about-nitj.html' }] },
    { keys: ['objective', 'objectives', 'aim', 'goal', 'purpose'],
      answer: 'The conference aims to share research, build collaborations and explore emerging trends in power, energy and sustainable systems.',
      links: [{ label: 'Objectives', href: 'objectives.html' }] },
    { keys: ['overview', 'about conference', 'about iipess', 'what is iipess', 'about the conference', 'introduction'],
      answer: 'IIPESS 2027 is the International Conference on Intelligent Power, Energy and Sustainable Systems, hosted by NIT Jalandhar.',
      links: [{ label: 'Overview', href: 'overview.html' }] },
    { keys: ['publication', 'publish', 'ieee xplore', 'indexed', 'scopus', 'plagiarism', 'similarity'],
      answer: 'Accepted and presented papers are submitted to IEEE Xplore (Scopus indexed), subject to IEEE criteria. IEEE allows at most 30% similarity, including references.',
      links: [{ label: 'Publication Policy', href: 'publication-policy.html' }] },
    { keys: ['whatsapp', 'group', 'join', 'updates', 'announcement'],
      answer: 'You can join the IIPESS 2027 WhatsApp group for updates.',
      links: [{ label: 'Join WhatsApp group', href: 'https://chat.whatsapp.com/KwC0ePvpZrBB3JawDs8Cz8?s=qt&p=a&iam=2' }] },
    { keys: ['contact', 'email', 'mail', 'phone', 'reach', 'query', 'queries', 'question', 'support', 'secretariat'],
      answer: 'For queries about paper submission, registration, sponsorship or general information, contact the Organizing Secretariat at iipess@nitj.ac.in, or iipess2027@gmail.com.',
      links: [{ label: 'Contact', href: 'contact.html' }] }
  ];

  var FALLBACK = 'I could not find an exact answer to that. Try one of these pages, or contact the secretariat at iipess@nitj.ac.in.';
  var FALLBACK_LINKS = [
    { label: 'Important Dates', href: 'call_for_papers.html' },
    { label: 'Registration', href: 'register.html' },
    { label: 'Paper Submission', href: 'paper_submission.html' },
    { label: 'Contact', href: 'contact.html' }
  ];

  function normalise(t) {
    return (' ' + t.toLowerCase().replace(/[^a-z0-9&\-\s]/g, ' ').replace(/\s+/g, ' ') + ' ');
  }

  // People shown on the site: typing their name opens their card.
  var PEOPLE = [
    { name: 'Dr. Madan Kumar Das', keys: ['madan kumar das', 'madan kumar', 'madan das'], page: 'index.html#chief-secretaries', role: 'Chief Organising Secretary' },
    { name: 'Dr. Gagandeep Singh Dua', keys: ['gagandeep singh dua', 'gagandeep dua', 'gagandeep singh'], page: 'index.html#chief-secretaries', role: 'Chief Organising Secretary' },
    { name: 'Dr. Bidyut Mahato', keys: ['bidyut mahato', 'bidyut'], page: 'special-sessions.html#session-chairs', role: 'Session Chair / Organiser' },
    { name: 'Dr. Sudhanshu Mittal', keys: ['sudhanshu mittal', 'sudhanshu'], page: 'special-sessions.html#session-chairs', role: 'Session Chair / Organiser' },
    { name: 'Dr. Lalit Agarwal', keys: ['lalit agarwal', 'lalit agrawal'], page: 'special-sessions.html#session-chairs', role: 'Session Chair / Organiser' },
    { name: 'Dr. Manjeet Singh', keys: ['manjeet singh'], page: 'special-sessions.html#session-chairs', role: 'Session Chair / Organiser' },
    { name: 'Dr. Parusharamulu Buduma', keys: ['parusharamulu buduma', 'parusharamulu'], page: 'special-sessions.html#session-chairs', role: 'Session Chair / Organiser' }
  ];

  function findPerson(text) {
    var found = null, foundLen = 0;
    PEOPLE.forEach(function (p) {
      p.keys.forEach(function (k) {
        if (text.indexOf(' ' + k + ' ') !== -1 && k.length > foundLen) { found = p; foundLen = k.length; }
      });
    });
    return found;
  }

  // Topics that open a whole section of a page.
  var SECTIONS = [
    { keys: ['chief organising secretary', 'chief organizing secretary', 'chief organising secretaries', 'chief organizing secretaries', 'chief secretary', 'chief secretaries'],
      text: 'The Chief Organising Secretaries are listed on the homepage. Opening that section now.',
      page: 'index.html#chief-secretaries' }
  ];

  function findSection(text) {
    var found = null, foundLen = 0;
    SECTIONS.forEach(function (s) {
      s.keys.forEach(function (k) {
        if (text.indexOf(' ' + k + ' ') !== -1 && k.length > foundLen) { found = s; foundLen = k.length; }
      });
    });
    return found;
  }

  function answer(q) {
    var text = normalise(q);
    var section = findSection(text);
    if (section) {
      return { text: section.text, links: [{ label: 'Chief Organising Secretaries', href: section.page }], navigate: section.page };
    }
    var person = findPerson(text);
    if (person) {
      return {
        text: person.name + ' (' + person.role + '). Opening their profile now.',
        links: [{ label: person.name, href: person.page }],
        navigate: person.page
      };
    }
    var best = null, bestScore = 0;
    KB.forEach(function (entry) {
      var score = 0;
      entry.keys.forEach(function (k) {
        if (text.indexOf(' ' + k + ' ') !== -1 || text.indexOf(' ' + k + 's ') !== -1) {
          score += k.split(' ').length; // longer phrases count more
        }
      });
      if (score > bestScore) { best = entry; bestScore = score; }
    });
    if (best) return { text: best.answer, links: best.links };
    return { text: FALLBACK, links: FALLBACK_LINKS };
  }

  var css = '' +
    '#cb-launch{position:fixed;right:22px;bottom:22px;z-index:99999;display:flex;align-items:center;gap:10px;border:0;cursor:pointer;background:linear-gradient(135deg,#0d9488,#0c4a6e);color:#fff;padding:12px 18px 12px 12px;border-radius:50px;box-shadow:0 12px 28px rgba(12,74,110,.35);font:700 14px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;transition:transform .25s ease}' +
    '#cb-launch:hover{transform:translateY(-3px)}' +
    '#cb-launch .cb-ico{width:38px;height:38px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:20px}' +
    '#cb-launch.cb-hide{display:none}' +
    '#cb-panel{position:fixed;right:22px;bottom:22px;z-index:100000;width:360px;max-width:calc(100vw - 32px);height:520px;max-height:calc(100vh - 44px);background:#fff;border-radius:18px;box-shadow:0 20px 50px rgba(15,23,42,.3);display:none;flex-direction:column;overflow:hidden;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#0f172a}' +
    '#cb-panel.cb-open{display:flex;animation:cbIn .3s ease}' +
    '@keyframes cbIn{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}' +
    '.cb-head{background:linear-gradient(135deg,#0f172a,#0c4a6e);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}' +
    '.cb-head .cb-av{width:36px;height:36px;border-radius:50%;background:#fbbf24;display:flex;align-items:center;justify-content:center;font-size:18px}' +
    '.cb-head b{display:block;font-size:15px}.cb-head small{opacity:.8;font-size:12px}' +
    '.cb-close{margin-left:auto;background:transparent;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}' +
    '.cb-body{flex:1;overflow-y:auto;padding:14px;background:#f4f6fb;display:flex;flex-direction:column;gap:10px}' +
    '.cb-msg{max-width:88%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.5;word-wrap:break-word}' +
    '.cb-bot{background:#fff;border:1px solid #e2e8f0;align-self:flex-start;border-bottom-left-radius:4px}' +
    '.cb-user{background:#0d9488;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}' +
    '.cb-links{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '.cb-links a{background:#ecfeff;color:#0c4a6e;border:1px solid #99f6e4;padding:6px 10px;border-radius:20px;font-size:12.5px;font-weight:600;text-decoration:none}' +
    '.cb-links a:hover{background:#0d9488;color:#fff}' +
    '.cb-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px 0;background:#f4f6fb}' +
    '.cb-chips button{border:1px solid #cbd5e1;background:#fff;border-radius:20px;padding:5px 10px;font-size:12px;cursor:pointer;color:#334155}' +
    '.cb-chips button:hover{border-color:#0d9488;color:#0d9488}' +
    '.cb-form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid #e2e8f0}' +
    '.cb-form input{flex:1;border:1px solid #cbd5e1;border-radius:24px;padding:10px 14px;font:inherit;outline:none}' +
    '.cb-form input:focus{border-color:#0d9488}' +
    '.cb-form button{background:#0d9488;color:#fff;border:0;border-radius:24px;padding:0 16px;font-weight:700;cursor:pointer}' +
    '@media (max-width:480px){#cb-panel{right:10px;bottom:10px;width:calc(100vw - 20px);height:70vh}}';

  var st = document.createElement('style');
  st.id = 'cb-style';
  st.textContent = css;
  document.head.appendChild(st);

  var launch = document.createElement('button');
  launch.id = 'cb-launch';
  launch.setAttribute('aria-label', 'Ask me anything');
  launch.innerHTML = '<span class="cb-ico">💬</span><span>Ask me anything</span>';

  var panel = document.createElement('div');
  panel.id = 'cb-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'IIPESS 2027 assistant');
  panel.innerHTML =
    '<div class="cb-head"><div class="cb-av">🤖</div><div><b>IIPESS 2027 Assistant</b><small>Ask about dates, papers, registration and more</small></div><button class="cb-close" aria-label="Close">&times;</button></div>' +
    '<div class="cb-body" id="cb-body"></div>' +
    '<div class="cb-chips" id="cb-chips"></div>' +
    '<form class="cb-form" id="cb-form" autocomplete="off"><input id="cb-input" type="text" placeholder="Type your question..." aria-label="Your question"><button type="submit">Send</button></form>';

  document.body.appendChild(launch);
  document.body.appendChild(panel);

  var body = panel.querySelector('#cb-body');
  var chips = panel.querySelector('#cb-chips');
  var form = panel.querySelector('#cb-form');
  var input = panel.querySelector('#cb-input');

  function esc(t) {
    return t.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function addMsg(text, who, links) {
    var d = document.createElement('div');
    d.className = 'cb-msg ' + (who === 'user' ? 'cb-user' : 'cb-bot');
    d.innerHTML = esc(text);
    if (links && links.length) {
      var wrap = document.createElement('div');
      wrap.className = 'cb-links';
      links.forEach(function (l) {
        var a = document.createElement('a');
        a.href = l.href;
        a.textContent = l.label + ' →';
        if (/^https?:/.test(l.href)) { a.target = '_blank'; a.rel = 'noopener'; }
        wrap.appendChild(a);
      });
      d.appendChild(wrap);
    }
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }

  function ask(q) {
    q = (q || '').trim();
    if (!q) return;
    addMsg(q, 'user');
    var r = answer(q);
    setTimeout(function () {
      addMsg(r.text, 'bot', r.links);
      if (r.navigate) openTarget(r.navigate);
    }, 250);
  }

  // Open a person's card: scroll to it if this page holds it, otherwise go to its page.
  function openTarget(target) {
    var parts = target.split('#');
    var file = parts[0], anchor = parts[1];
    var current = window.location.pathname.split('/').pop() || 'index.html';
    if (current === file) {
      var el = document.getElementById(anchor);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      return;
    }
    setTimeout(function () { window.location.href = target; }, 900);
  }

  ['Important dates', 'Submit a paper', 'Registration fees', 'Tracks', 'Venue', 'Contact'].forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = c;
    b.addEventListener('click', function () { ask(c); });
    chips.appendChild(b);
  });

  function open() {
    panel.classList.add('cb-open');
    launch.classList.add('cb-hide');
    if (!body.childElementCount) {
      addMsg('Hi! I can take you to the right page on this website. Ask me about dates, paper submission, registration, tracks, venue or committees.', 'bot');
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() {
    panel.classList.remove('cb-open');
    launch.classList.remove('cb-hide');
  }

  launch.addEventListener('click', open);
  panel.querySelector('.cb-close').addEventListener('click', close);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = '';
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
