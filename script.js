(() => {
'use strict';

/* ---------- Content: edit this block to make the portfolio yours ---------- */
const CONFIG = {
  name: 'M.Panduranga',
  heroName: 'PANDURANGA',
  roleHtml: 'Full-stack Developer - <b>Java</b> developer - AI/ML',
  email: '',   /* add your email to show the copy button */
  github: 'https://github.com/MPanduranga55',  /* your GitHub profile URL, shown under Projects and in Contact */
  links: [],   /* e.g. { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-name' } */
  bio: {
    paras: [
      'Hello! I am M.Panduranga, a dedicated Computer Science student specializing in AI/ML at Kalasalingam University. My journey in technology began with curiosity and has evolved into a passion for creating innovative solutions.',
      'I specialize in full-stack web development and Java development, combining modern frontend technologies with backend technologies. My enthusiasm for learning drives me to stay updated with the latest industry trends and technologies.',
      'Off the screen, I love cars, which is why this portfolio drives.'
    ],
    facts: [
      ['Studying', 'B.Tech, CSE (AI/ML)'],
      ['University', 'Kalasalingam Academy of Research and Education'],
      ['CGPA', '8.02'],
      ['Focus', 'Full stack, Java, AI/ML']
    ],
    focus: [
      ['Full stack development', 'Building end-to-end web applications with modern technologies.'],
      ['Java developer', 'Building backend applications with Java and Spring Boot.'],
      ['AI/ML enthusiast', 'Exploring artificial intelligence and machine learning applications.'],
      ['Problem solver', 'Finding creative solutions to complex real world problems.']
    ]
  },
  education: [
    { when: '2022 – 2026', title: 'Bachelor of Technology', sub: 'Computer Science Engineering (AI/ML) · CGPA 8.02',
      school: 'Kalasalingam Academy of Research and Education', place: 'Tamil Nadu, India',
      note: 'Specialization: Artificial Intelligence & Machine Learning',
      tags: ['Artificial Intelligence', 'Machine Learning', 'Data Structures & Algorithms', 'Web Development', 'Database Systems'] },
    { when: '2020 – 2022', title: 'Higher Secondary Education', sub: 'Science Stream (PCM) · Percentage 65.7',
      school: 'Sri Venkateshwara Junior College', place: 'Rayadurgam, Anantapur Dist, Andhra Pradesh',
      note: '', tags: ['Physics', 'Chemistry', 'Mathematics'] },
    { when: '2019 – 2020', title: 'Secondary Education', sub: 'High School',
      school: 'St. Thomas English Medium High School', place: 'Rayadurgam, Anantapur Dist, Andhra Pradesh',
      note: '', tags: ['Foundation in Science and Mathematics'] }
  ],
  skills: [
    { name: 'Frontend development', short: 'Frontend', car: 'Ferrari F1', style: 'super', emblem: 'code', img: 'assets/f1-ferrari.webp', fw: 400, by: .86,
      text: 'Creating responsive and interactive user interfaces.',
      tools: [['HTML5', 'Semantic markup'], ['CSS3', 'Modern styling'], ['JavaScript', 'ES6+ features'], ['React', 'Component-based'], ['Bootstrap', 'Responsive design']] },
    { name: 'Backend development', short: 'Backend', car: 'Aston Martin F1', style: 'gt', emblem: 'db', img: 'assets/f1-aston.webp', fw: 330, by: .9,
      text: 'Building server-side applications.',
      tools: [['Python'], ['Java'], ['Spring Boot'], ['Node.js', 'Server runtime'], ['MySQL', 'Database design'], ['REST API', 'API development']] },
    { name: 'Tools and technologies', short: 'Tools', car: 'Renault F1', style: 'rally', emblem: 'branch', img: 'assets/f1-renault.webp', fw: 540, by: .85,
      text: 'Development tools and version control.',
      tools: [['Git', 'Version control'], ['GitHub', 'Code repository']] },
    { name: 'Machine learning', short: 'ML', car: 'Audi F1', style: 'f1', emblem: 'neural', img: 'assets/f1-audi.webp', fw: 600, by: .86,
      text: 'AI and machine learning concepts, my specialization at university.',
      tools: [['AI/ML concepts']] }
  ],
  projects: [
    { art: 'chat', wide: true, tag: 'Full stack · NLP · Ticketing', title: 'Complaint Management System with AI Chatbot and Ticket Generation',
      text: 'Built a full-stack complaint platform with an NLP chatbot that answers FAQs, collects complaints in natural language and creates tickets automatically, with live status tracking over WebSockets and an admin analytics dashboard.',
      repo: 'https://github.com/MPanduranga55/Complaint_Management_System',
      details: [{ title: 'Highlights', open: true, kind: 'list', items: [
        'Trained TF-IDF and Logistic Regression models on about 2,200 synthetic complaints to classify ticket category and priority (97.1% priority accuracy on a held-out synthetic test set), backed by a negation-aware rule engine.',
        'Designed a weighted agent-assignment engine (skill, workload, seniority) and an SLA-based escalation job, secured with JWT, bcrypt and role-based access control, and covered by 63 automated pytest tests.'] }],
      tools: ['Python', 'FastAPI', 'SQLAlchemy', 'MySQL', 'scikit-learn', 'spaCy', 'NLP', 'WebSockets', 'React', 'pytest'] },
    { art: 'flow', wide: true, tag: 'n8n automation · AI agent', title: 'AI-Powered Job Listing Agent',
      text: 'Job hunting means checking many sites, and listings are often stale, duplicated or already closed. I built an n8n automation that does the searching and filtering for me and sends one email each morning.',
      repo: 'https://github.com/MPanduranga55/AI-Powered-Job-Listing-Agent',
      details: [
        { title: 'How it works', kind: 'steps', items: [
          ['Resume to profile.', 'I upload a PDF resume. Gemini extracts skills, education, projects and experience. It is told to use only what the resume states, so nothing is invented.'],
          ['Job discovery.', 'The system pulls openings from company boards on Greenhouse and Lever through their public APIs. It does not scrape sites that forbid it.'],
          ['Job analysis.', 'Gemini reads each description and separates required skills from preferred ones. Code then drops any skill that is not actually in the text.'],
          ['Verification.', 'Each job is checked against the board’s own API and its deadline. Only confirmed open jobs continue.'],
          ['Scoring and ranking.', 'A formula scores each job from 0 to 100, with HIGH, MEDIUM and LOW bands. Duplicates are merged and the top 10 are ranked.'],
          ['Daily email.', 'A formatted email goes out at 8:00 AM IST. A guard prevents repeat sends, and a history table prevents repeat jobs.']] },
        { title: 'Limitations', kind: 'list', items: [
          'It covers only companies on Greenhouse and Lever.',
          'Skill matching is by name plus a small alias list. Semantic matching is planned for Phase 2.'] }],
      tools: ['n8n', 'Google Gemini API', 'Google Sheets', 'Google Drive', 'Gmail', 'REST APIs', 'JavaScript (Code nodes)', 'OAuth2'] },
    { art: 'chart', tag: 'MERN stack development', title: 'Expense Tracker',
      text: 'Designed and developed a secure, scalable expense tracking platform that empowers users to manage personal finances efficiently.',
      repo: 'https://github.com/MPanduranga55/Expense-Tracker',
      tools: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Express.js', 'Axios', 'Chart.js'] },
    { art: 'path', tag: 'MCP', title: 'Learning Path Generator',
      text: 'An AI-driven web app that generates personalized learning journeys tailored to a user’s current skills, interests and goals. Built with Streamlit and powered by a custom-designed Model Context Protocol (MCP).',
      repo: 'https://github.com/MPanduranga55/Learning-Path-Generator',
      tools: ['Streamlit', 'Google API', 'MCP'] },
    { art: 'neural', wide: true, tag: 'AI', title: 'AI Career Coach Platform',
      text: 'An AI-powered career platform that helps users build role-ready resumes and cover letters, stay updated with job market trends, and assess skills through role-based quizzes, turning career planning into a personalized, data-driven journey.',
      repo: 'https://github.com/MPanduranga55/AI-Career-Coach-Platform',
      tools: ['Next.js', 'Google API'] }
  ]
};

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/* ---------- Preloader: speedometer ---------- */
const root = document.documentElement;
root.classList.add('loading');
const LD = { el: $('#loader'), arc: $('#gArc'), needle: $('#gNeedle'), pct: $('#gPct'), msg: $('#gMsg'), box: $('#gauge') };
$('#gBrand').textContent = CONFIG.name;
(function ticks() {
  let out = '';
  for (let i = 0; i <= 40; i++) {
    const a = (135 + 270 * i / 40) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), maj = i % 4 === 0, r1 = 140, r2 = maj ? 120 : 130;
    out += '<line x1="' + (200 + r1 * c).toFixed(1) + '" y1="' + (200 + r1 * sn).toFixed(1) + '" x2="' + (200 + r2 * c).toFixed(1) + '" y2="' + (200 + r2 * sn).toFixed(1) + '" class="tk' + (i >= 32 ? ' red' : '') + (maj ? ' maj' : '') + '"/>';
    if (i % 8 === 0) out += '<text x="' + (200 + 101 * c).toFixed(1) + '" y="' + (200 + 101 * sn + 4).toFixed(1) + '" class="tl">' + (i * 2.5) + '</text>';
  }
  $('#gTicks').innerHTML = out;
})();
const L = { target: 12, shown: 0, t0: performance.now(), MIN: 2600, lastInt: -1, finished: false };
const MSGS = [[0, 'Warming up'], [30, 'Fitting tyres'], [60, 'Checking fuel'], [88, 'Systems ready']];
const setTarget = v => { L.target = Math.max(L.target, v); };
function paintGauge(v) {
  LD.arc.style.strokeDasharray = v.toFixed(2) + ' 100';
  LD.needle.setAttribute('transform', 'rotate(' + (135 + 270 * v / 100).toFixed(2) + ' 200 200)');
  const iv = Math.floor(v);
  if (iv !== L.lastInt) {
    L.lastInt = iv; LD.pct.textContent = iv + '%'; LD.el.setAttribute('aria-valuenow', iv);
    let m = MSGS[0][1]; MSGS.forEach(x => { if (iv >= x[0]) m = x[1]; });
    LD.msg.textContent = m; LD.box.classList.toggle('hot', iv >= 80);
  }
}
function lstep(now) {
  const lim = Math.min(L.target, (now - L.t0) / L.MIN * 100);
  if (lim > L.shown) L.shown = Math.min(lim, L.shown + Math.max((lim - L.shown) * .09, .12));
  paintGauge(L.shown);
  if (L.shown >= 99.9 && L.target >= 100) { finishLoader(); return; }
  requestAnimationFrame(lstep);
}
function finishLoader() {
  if (L.finished) return; L.finished = true;
  paintGauge(100); LD.pct.textContent = '100%'; LD.msg.textContent = 'Lights out'; LD.box.classList.add('hot', 'full');
  setTimeout(() => { LD.el.classList.add('done'); root.classList.remove('loading'); setTimeout(startLights, 400); }, 650);
}
requestAnimationFrame(lstep);
let fontsOk = false, loadOk = false;
const milestone = () => setTarget(fontsOk && loadOk ? 100 : (fontsOk || loadOk) ? 75 : 35);
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { fontsOk = true; milestone(); });
if (document.readyState === 'complete') { loadOk = true; milestone(); } else addEventListener('load', () => { loadOk = true; milestone(); });
setTimeout(() => setTarget(100), 7000);

/* ---------- Formula-style start lights ---------- */
const lightEls = [...document.querySelectorAll('#lights i')], lhint = $('#lhint');
function startLights() {
  if (reduce) { lhint.classList.add('show'); return; }
  lightEls.forEach((l, i) => setTimeout(() => l.classList.add('on'), 300 + i * 520));
  setTimeout(() => { lightEls.forEach(l => l.classList.remove('on')); lhint.classList.add('show'); }, 300 + 5 * 520 + 900);
}

/* ---------- Formula 1 car (side view, facing right). Units are centimetres, origin = ground at wheelbase centre.
   Proportions follow the 2026 car: 340 cm wheelbase, about 5.6 m long, under 1 m tall, tall tyres, low nose, airbox behind the driver, halo, big rear wing. ---------- */
function f1Wheel(ctx, cx, cy, ang) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = '#09090b'; ctx.beginPath(); ctx.arc(0, 0, 36, 0, 7); ctx.fill();
  ctx.strokeStyle = '#1d2027'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, 35, 0, 7); ctx.stroke();
  ctx.rotate(ang);
  ctx.strokeStyle = '#e10600'; ctx.lineWidth = 2.8; ctx.setLineDash([18, 13.4]); ctx.beginPath(); ctx.arc(0, 0, 29.5, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#16181e'; ctx.beginPath(); ctx.arc(0, 0, 23.5, 0, 7); ctx.fill();
  ctx.strokeStyle = '#505562'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, 23.5, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#757c8a'; ctx.lineWidth = 3; ctx.lineCap = 'butt';
  for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(7, 0); ctx.lineTo(21, 0); ctx.stroke(); }
  ctx.fillStyle = '#cfd5e0'; ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, 7); ctx.fill();
  ctx.fillStyle = '#e10600'; ctx.beginPath(); ctx.arc(0, 0, 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(16, 0, 1.6, 0, 7); ctx.fill();
  ctx.restore();
}
/* ---------- Real car photos (assets/), with the drawn cars as fallback until they load ---------- */
const PHOTO = {};
function photo(src) {
  if (!PHOTO[src]) { const im = new Image(); im.decoding = 'async'; im.src = src; PHOTO[src] = im; }
  const im = PHOTO[src]; return im.complete && im.naturalWidth ? im : null;
}
function drawSide(ctx, x, gy, s, ang, o) {
  const im = photo('assets/f1-side.webp');
  if (!im) return drawF1(ctx, x, gy, s, ang, o);
  const W = 610 * s, H = W * im.naturalHeight / im.naturalWidth;
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.beginPath(); ctx.ellipse(x + 10 * s, gy + 2 * s, 300 * s, 7 * s, 0, 0, 7); ctx.fill();
  ctx.drawImage(im, x - 290 * s, gy - H + 3 * s, W, H);
}

function drawF1(ctx, x, gy, s, ang, o) {
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // shadow and floor plank
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.beginPath(); ctx.ellipse(-4, 2, 305, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#0b0c0f'; ctx.fillRect(-196, -9, 336, 4);

  // main body: nose, cockpit rim, airbox, engine cover, tail, diffuser, floor
  const bg = ctx.createLinearGradient(0, -100, 0, -7); bg.addColorStop(0, '#ff5442'); bg.addColorStop(.45, '#e10600'); bg.addColorStop(1, '#5e0200');
  ctx.fillStyle = bg; ctx.beginPath();
  ctx.moveTo(238, -20);
  ctx.bezierCurveTo(200, -27, 150, -38, 112, -50);
  ctx.bezierCurveTo(100, -55, 90, -58, 78, -60);
  ctx.bezierCurveTo(40, -61, 10, -60, -6, -59);
  ctx.bezierCurveTo(-9, -70, -12, -88, -14, -96);
  ctx.bezierCurveTo(-30, -98, -100, -87, -160, -64);
  ctx.bezierCurveTo(-200, -52, -232, -50, -250, -47);
  ctx.lineTo(-253, -47); ctx.lineTo(-253, -36); ctx.lineTo(-250, -34); ctx.lineTo(-188, -7);
  ctx.lineTo(130, -7); ctx.lineTo(150, -9); ctx.lineTo(205, -12); ctx.lineTo(236, -14);
  ctx.closePath(); ctx.fill();
  // spine highlight and airbox inlet
  ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-17, -94); ctx.bezierCurveTo(-32, -96, -100, -85, -158, -62); ctx.stroke();
  ctx.fillStyle = '#120303'; ctx.beginPath(); ctx.ellipse(-12, -86, 3.4, 8.5, .1, 0, 7); ctx.fill();

  // sidepod with undercut and inlet
  const sg = ctx.createLinearGradient(0, -56, 0, -10); sg.addColorStop(0, '#ff3a2b'); sg.addColorStop(1, '#7a0400');
  ctx.fillStyle = sg; ctx.beginPath();
  ctx.moveTo(86, -52);
  ctx.bezierCurveTo(40, -54, -30, -48, -95, -38);
  ctx.bezierCurveTo(-130, -32, -150, -24, -168, -14);
  ctx.lineTo(-168, -11); ctx.lineTo(70, -11); ctx.lineTo(80, -16);
  ctx.bezierCurveTo(92, -30, 92, -44, 86, -52);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(86, -52); ctx.bezierCurveTo(40, -54, -30, -48, -95, -38); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-168, -12); ctx.lineTo(70, -12); ctx.stroke();
  ctx.fillStyle = '#120303'; ctx.beginPath(); ctx.moveTo(84, -47); ctx.bezierCurveTo(74, -44, 72, -33, 79, -25); ctx.bezierCurveTo(87, -33, 89, -41, 84, -47); ctx.fill();

  // number roundel
  ctx.fillStyle = '#f4f2f0'; ctx.beginPath(); ctx.arc(-65, -74, 9, 0, 7); ctx.fill();
  ctx.fillStyle = '#0d0d10'; ctx.font = '800 11px "Big Shoulders Display","Arial Narrow",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('01', -65, -74);

  // rear wing: pylon, beam wing, endplate
  ctx.fillStyle = '#0e0f13'; ctx.fillRect(-250, -62, 9, 16);
  ctx.beginPath(); ctx.moveTo(-266, -37); ctx.lineTo(-214, -34); ctx.lineTo(-214, -29); ctx.lineTo(-268, -32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#17191f'; ctx.beginPath();
  ctx.moveTo(-222, -100); ctx.lineTo(-284, -100); ctx.lineTo(-287, -76); ctx.lineTo(-281, -52); ctx.lineTo(-262, -45); ctx.lineTo(-234, -45); ctx.lineTo(-224, -62);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e10600'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-222, -100); ctx.lineTo(-284, -100); ctx.stroke();
  ctx.strokeStyle = '#2d313b'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-228, -90); ctx.lineTo(-283, -90); ctx.moveTo(-230, -80); ctx.lineTo(-285, -80); ctx.moveTo(-232, -70); ctx.lineTo(-284, -70); ctx.stroke();

  // driver: helmet, then halo over it, mirror
  ctx.fillStyle = '#f2f2f4'; ctx.beginPath(); ctx.arc(22, -77, 12.5, 0, 7); ctx.fill();
  ctx.fillStyle = '#e10600'; ctx.beginPath(); ctx.moveTo(22, -77); ctx.arc(22, -77, 12.5, Math.PI * 1.05, Math.PI * 1.75); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0b0d12'; ctx.beginPath(); ctx.ellipse(30, -78, 6.5, 4.2, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#23262d'; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(64, -61); ctx.quadraticCurveTo(21, -128.5, -18, -62); ctx.stroke();
  ctx.strokeStyle = '#8a909e'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(64, -61); ctx.quadraticCurveTo(21, -128.5, -18, -62); ctx.stroke();
  ctx.fillStyle = '#101216'; ctx.fillRect(50, -69, 10, 5);

  // front wing endplate
  ctx.fillStyle = '#17191f'; ctx.beginPath();
  ctx.moveTo(204, -4); ctx.lineTo(279, -4); ctx.lineTo(280, -20); ctx.lineTo(263, -31); ctx.lineTo(238, -27); ctx.lineTo(204, -25);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e10600'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(204, -5); ctx.lineTo(279, -5); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(238, -27); ctx.lineTo(263, -31); ctx.lineTo(280, -20); ctx.stroke();

  // suspension arms
  ctx.strokeStyle = '#101216'; ctx.lineWidth = 2.2;
  [[170, -36, 108, -22], [170, -36, 112, -46], [-170, -36, -112, -26], [-170, -36, -114, -44]].forEach(a => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[2], a[3]); ctx.stroke(); });

  // wheels
  f1Wheel(ctx, -170, -36, ang); f1Wheel(ctx, 170, -36, ang);

  // rain light
  ctx.fillStyle = o.brake ? '#ff4a3a' : '#8a1710'; ctx.fillRect(-256, -50, 3, 8);
  if (o.brake) {
    ctx.globalCompositeOperation = 'lighter';
    const tg = ctx.createRadialGradient(-256, -46, 1, -256, -46, 55); tg.addColorStop(0, 'rgba(255,60,40,.75)'); tg.addColorStop(1, 'rgba(255,60,40,0)');
    ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(-256, -46, 55, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}

/* ---------- Canvas helper ---------- */
function fit(c) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const r = c.getBoundingClientRect();
  const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
  let dirty = false;
  if (c._w !== w || c._h !== h || c._d !== dpr) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c._w = w; c._h = h; c._d = dpr; dirty = true; }
  const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h, dirty, dpr };
}

/* ---------- Night scene shared by the launch stage and the drive stage ---------- */
function makeSkyline(W, H, seed, dpr) {
  const c = document.createElement('canvas'); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
  const x = c.getContext('2d'); x.scale(dpr, dpr); const r = rng(seed); let px = 0;
  while (px < W) {
    let bw = 30 + r() * 70; if (px + bw > W) bw = W - px;
    const bh = H * (.25 + r() * .75);
    x.fillStyle = '#0b0d17'; x.fillRect(px, H - bh, bw, bh);
    for (let wy = H - bh + 10; wy < H - 8; wy += 14) for (let wx = px + 6; wx < px + bw - 8; wx += 11) {
      if (r() < .15) { x.fillStyle = r() < .65 ? 'rgba(255,110,90,.5)' : 'rgba(255,240,235,.4)'; x.fillRect(wx, wy, 4, 6); }
    }
    px += bw + r() * 4;
  }
  return c;
}
function makeTrees(W, H, seed, dpr) {
  const c = document.createElement('canvas'); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
  const x = c.getContext('2d'); x.scale(dpr, dpr); const r = rng(seed); let px = 0;
  x.fillStyle = '#04050a';
  while (px < W) {
    const th = H * (.35 + r() * .65), tw = th * .4;
    x.beginPath(); x.moveTo(px, H); x.lineTo(px + tw / 2, H - th); x.lineTo(px + tw, H); x.fill();
    px += tw * (.5 + r() * .6);
  }
  return c;
}
function sceneFor(c, f) {
  if (f.dirty || !c._scene) {
    const H1 = Math.round(f.h * .38), H2 = Math.round(f.h * .16), r = rng(3);
    c._scene = { H1, H2, sky: makeSkyline(2400, H1, 7, f.dpr), trees: makeTrees(1600, H2, 11, f.dpr),
      stars: Array.from({ length: 90 }, () => ({ x: r(), y: r() * .55, a: .3 + r() * .7, r: .5 + r() * 1.2 })) };
  }
  return c._scene;
}
function tile(ctx, img, W, H, k, o, w, baseY) {
  let x = -((o * k) % W);
  while (x < w) { ctx.drawImage(img, x, baseY - H, W, H); x += W; }
}
function drawLamps(ctx, o, w, roadTop, h, ls, pass) {
  const S = 620, ph = h * .34, baseY = roadTop + 8, groundY = roadTop + (h - roadTop) * .5;
  for (let i = Math.floor(o / S) - 1; i <= Math.ceil((o + w + 400) / S); i++) {
    const px = i * S - o + S * .6, hx = px - 64 * ls, hy = baseY - ph - 8 * ls;
    if (pass === 0) {
      ctx.strokeStyle = '#1b1d2a'; ctx.lineWidth = 5 * ls; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px, baseY); ctx.lineTo(px, baseY - ph); ctx.quadraticCurveTo(px, baseY - ph - 12 * ls, hx, hy); ctx.stroke();
      ctx.fillStyle = '#ffe3da'; ctx.fillRect(hx - 10 * ls, hy, 20 * ls, 4 * ls);
    } else {
      const g = ctx.createRadialGradient(hx, hy, 1, hx, hy, 200 * ls); g.addColorStop(0, 'rgba(255,110,80,.34)'); g.addColorStop(1, 'rgba(255,110,80,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, 200 * ls, 0, 7); ctx.fill();
      const g2 = ctx.createLinearGradient(0, hy, 0, groundY); g2.addColorStop(0, 'rgba(255,120,90,.18)'); g2.addColorStop(1, 'rgba(255,120,90,0)');
      ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(hx - 8, hy + 4); ctx.lineTo(hx + 8, hy + 4); ctx.lineTo(hx + 130 * ls, groundY); ctx.lineTo(hx - 130 * ls, groundY); ctx.closePath(); ctx.fill();
    }
  }
}
function drawScene(ctx, w, h, o, sc, dashX) {
  const roadTop = h * .70, rh = h - roadTop;
  const sg = ctx.createLinearGradient(0, 0, 0, roadTop); sg.addColorStop(0, '#020306'); sg.addColorStop(.6, '#0a0b12'); sg.addColorStop(1, '#2a0d16');
  ctx.fillStyle = sg; ctx.fillRect(0, 0, w, roadTop + 1);
  sc.stars.forEach(a => { const sx = ((a.x * w - o * .02) % w + w) % w; ctx.fillStyle = 'rgba(235,235,255,' + a.a + ')'; ctx.fillRect(sx, a.y * h, a.r, a.r); });
  const mx = w * .8 - o * .01, my = h * .17, mg = ctx.createRadialGradient(mx, my, 2, mx, my, 110);
  mg.addColorStop(0, 'rgba(245,240,240,.95)'); mg.addColorStop(.18, 'rgba(245,240,240,.9)'); mg.addColorStop(.19, 'rgba(230,150,150,.2)'); mg.addColorStop(1, 'rgba(230,150,150,0)');
  ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 110, 0, 7); ctx.fill();
  tile(ctx, sc.sky, 2400, sc.H1, .12, o, w, roadTop);
  tile(ctx, sc.trees, 1600, sc.H2, .32, o, w, roadTop + 2);
  const rg = ctx.createLinearGradient(0, roadTop, 0, h); rg.addColorStop(0, '#16181f'); rg.addColorStop(1, '#04050a');
  ctx.fillStyle = rg; ctx.fillRect(0, roadTop, w, rh);
  ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, roadTop + rh * .08); ctx.lineTo(w, roadTop + rh * .08); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 5; ctx.setLineDash([70, 60]); ctx.lineDashOffset = (((o + dashX) % 130) + 130) % 130;
  ctx.beginPath(); ctx.moveTo(0, roadTop + rh * .68); ctx.lineTo(w, roadTop + rh * .68); ctx.stroke(); ctx.setLineDash([]);
  const ls = clamp(w / 900, .75, 1.2);
  drawLamps(ctx, o, w, roadTop, h, ls, 0);
  return { roadTop, rh, gy: roadTop + rh * .5, ls };
}

/* ---------- Render content from CONFIG ---------- */
const BODY = 'M-196,-14 L-198,-44 C-198,-60 -180,-68 -150,-72 C-120,-76 -100,-100 -60,-106 C-30,-110 0,-110 20,-106 C45,-100 62,-84 78,-74 C110,-68 160,-62 190,-52 C198,-48 200,-40 198,-30 L196,-14 L149,-14 A35,35 0 1 0 87,-14 L-89,-14 A35,35 0 1 0 -151,-14 Z';
const F1D = 'M238,-20 C200,-27 150,-38 112,-50 C100,-55 90,-58 78,-60 C40,-61 10,-60 -6,-59 C-9,-70 -12,-88 -14,-96 C-30,-98 -100,-87 -160,-64 C-200,-52 -232,-50 -250,-47 L-253,-47 L-253,-36 L-250,-34 L-188,-7 L130,-7 L150,-9 L205,-12 L236,-14 Z';
const ART = {
  car: '<svg viewBox="-295 -130 590 140" role="img" aria-label="Formula 1 car outline blueprint"><path class="s dim" d="M-295,0 H295"/><path class="s draw" pathLength="1" d="' + F1D + '"/><circle class="s draw" pathLength="1" cx="-170" cy="-36" r="36"/><circle class="s draw" pathLength="1" cx="170" cy="-36" r="36"/><path class="s x" d="M-222,-100 H-284 L-287,-76 L-281,-52 L-262,-45 L-234,-45 L-224,-62 Z"/><path class="s x" d="M204,-4 H279 L280,-20 L263,-31 L238,-27 L204,-25 Z"/><path class="s x" d="M64,-61 Q21,-128 -18,-62"/></svg>',
  chart: '<svg viewBox="0 0 400 225" role="img" aria-label="Telemetry lines"><path class="s dim" d="M20,45H380M20,90H380M20,135H380M20,180H380"/><path class="s x draw" pathLength="1" d="M20,185 C70,160 90,120 130,120 S200,170 240,130 S330,90 380,110"/><path class="s draw" pathLength="1" d="M20,170 C60,150 80,60 120,80 S190,150 230,100 S320,40 380,70"/><circle class="s fillA" cx="380" cy="70" r="5"/></svg>',
  ring: '<svg viewBox="0 0 400 225" role="img" aria-label="Charging rings"><circle class="s dim" cx="200" cy="112" r="90"/><circle class="s dim" cx="200" cy="112" r="68"/><circle class="s dim" cx="200" cy="112" r="46"/><circle class="s rot" pathLength="1" stroke-dasharray=".72 .28" cx="200" cy="112" r="90"/><circle class="s x rot" pathLength="1" stroke-dasharray=".55 .45" cx="200" cy="112" r="68"/><circle class="s rot" pathLength="1" stroke-dasharray=".4 .6" cx="200" cy="112" r="46"/><path class="s fillA" d="M205,92 L189,117 H202 L195,134 L213,108 H200 Z"/></svg>',
  grid: '<svg viewBox="0 0 400 225" role="img" aria-label="Component tiles"><g id="tiles"></g></svg>',
  todo: '<svg viewBox="0 0 400 225" role="img" aria-label="Task checklist"><rect class="s dim" x="110" y="22" width="180" height="181" rx="10"/><path class="s draw" pathLength="1" d="M135,70 l9,9 l17,-19"/><path class="s x" d="M178,70 H268"/><path class="s draw" pathLength="1" d="M135,112 l9,9 l17,-19"/><path class="s x" d="M178,112 H250"/><rect class="s" x="135" y="144" width="26" height="26" rx="5"/><path class="s x" d="M178,157 H262"/></svg>',
  path: '<svg viewBox="0 0 400 225" role="img" aria-label="Learning path"><path class="s draw" pathLength="1" d="M50,175 C110,175 110,110 170,110 S250,170 290,120 S340,60 355,50"/><circle class="s fillA" cx="50" cy="175" r="6"/><circle class="s fillA" cx="170" cy="110" r="6"/><circle class="s fillA" cx="290" cy="120" r="6"/><path class="s x" d="M355,32 V60 M355,32 l22,9 l-22,9"/></svg>',
  neural: '<svg viewBox="0 0 400 225" role="img" aria-label="Neural network"><path class="s dim" d="M90,50 L200,40 M90,50 L200,112 M90,50 L200,185 M90,112 L200,40 M90,112 L200,112 M90,112 L200,185 M90,175 L200,40 M90,175 L200,112 M90,175 L200,185 M200,40 L310,112 M200,112 L310,112 M200,185 L310,112"/><path class="s draw" pathLength="1" d="M90,112 L200,112 L310,112"/><circle class="s fillA" cx="90" cy="50" r="9"/><circle class="s fillA" cx="90" cy="112" r="9"/><circle class="s fillA" cx="90" cy="175" r="9"/><circle class="s fillA" cx="200" cy="40" r="9"/><circle class="s fillA" cx="200" cy="112" r="9"/><circle class="s fillA" cx="200" cy="185" r="9"/><circle class="s fillA" cx="310" cy="112" r="13"/></svg>',
  chat: '<svg viewBox="0 0 400 225" role="img" aria-label="Chatbot and ticket"><rect class="s dim" x="40" y="28" width="190" height="62" rx="12"/><path class="s x" d="M62,52H200M62,68H160"/><rect class="s draw" pathLength="1" x="150" y="104" width="190" height="56" rx="12"/><path class="s x" d="M172,124H312M172,140H270"/><rect class="s" x="70" y="174" width="130" height="38" rx="6"/><path class="s dim" d="M150,174V212"/><circle class="s fillA" cx="110" cy="193" r="6"/><path class="s x" d="M164,188H186"/></svg>',
  flow: '<svg viewBox="0 0 400 225" role="img" aria-label="Automation pipeline to email"><path class="s draw" pathLength="1" d="M50,112H290"/><circle class="s fillA" cx="50" cy="112" r="11"/><circle class="s fillA" cx="125" cy="112" r="11"/><circle class="s fillA" cx="200" cy="112" r="11"/><circle class="s fillA" cx="275" cy="112" r="11"/><path class="s x" d="M125,101V70M200,123V158M275,101V70"/><rect class="s" x="320" y="88" width="56" height="48" rx="6"/><path class="s x" d="M320,92L348,116L376,92"/></svg>',
  wave: '<svg viewBox="0 0 400 225" role="img" aria-label="Scroll motion path"><path class="s dim" d="M60,30 H340 M60,195 H340"/><path class="s draw" pathLength="1" d="M60,170 C110,170 120,60 170,60 S230,170 280,170 S320,60 340,60"/><circle class="s fillA" cx="170" cy="60" r="5"/><circle class="s fillA" cx="280" cy="170" r="5"/></svg>',
  phone: '<svg viewBox="0 0 400 225" role="img" aria-label="Phone screen"><rect class="s draw" pathLength="1" x="150" y="10" width="100" height="205" rx="16"/><path class="s dim" d="M175,28 H225"/><rect class="s x" x="164" y="46" width="72" height="44" rx="6"/><path class="s x" d="M164,108 H236 M164,124 H220 M164,140 H228"/><circle class="s fillA" cx="200" cy="184" r="6"/></svg>'
};
(function tiles() {
  const cls = ['a', 'b', 'c', 'b', 'b', '', 'a', 'c', 'c', 'b', '', 'b'];
  let out = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) out += '<rect class="tile ' + cls[r * 4 + c] + '" x="' + (39 + c * 84) + '" y="' + (24 + r * 64) + '" width="70" height="50" rx="6"/>';
  ART.grid = ART.grid.replace('<g id="tiles"></g>', out);
})();

$('#markName').textContent = CONFIG.name;
$('#footName').textContent = '\u00a9 2026 ' + CONFIG.name;
$('#heroNameText').textContent = CONFIG.heroName;
$('#heroRole').innerHTML = CONFIG.roleHtml;
$('#projects').innerHTML = CONFIG.projects.map(p => {
  const det = (p.details || []).map(d => '<details class="more"' + (d.open ? ' open' : '') + '><summary>' + esc(d.title) + '</summary>' +
    (d.kind === 'steps'
      ? '<ol>' + d.items.map(i => '<li><b>' + esc(i[0]) + '</b> ' + esc(i[1]) + '</li>').join('') + '</ol>'
      : '<ul>' + d.items.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul>') + '</details>').join('');
  const repo = p.repo ? '<div class="clinks"><a class="btn small" target="_blank" rel="noopener" href="' + esc(p.repo) + '">View on GitHub</a></div>' : '';
  return '<article class="card' + (p.wide ? ' wide' : '') + '"><div class="art">' + ART[p.art] + '</div><div class="cbody"><p class="tag">' + esc(p.tag) + '</p><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p>' + det +
    '<ul class="chips">' + p.tools.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>' + repo + '</div></article>';
}).join('');
if (CONFIG.github) { $('#ghLink').href = CONFIG.github; $('#ghRow').hidden = false; }
$('#bio').innerHTML = CONFIG.bio.paras.map(t => '<p>' + esc(t) + '</p>').join('');
$('#facts').innerHTML = CONFIG.bio.facts.map(f => '<div class="r"><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>').join('');
$('#dcName').textContent = CONFIG.name;
$('#logList').innerHTML = CONFIG.education.map(e =>
  '<li><div class="when">' + esc(e.when) + '</div><div><h3>' + esc(e.title) + '</h3><p class="sub">' + esc(e.sub) + '</p><p>' + esc(e.school) + '<span class="place">' + esc(e.place) + '</span></p>' +
  (e.note ? '<p class="place">' + esc(e.note) + '</p>' : '') + '<ul class="chips">' + e.tags.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div></li>').join('');
$('#focus').innerHTML = CONFIG.bio.focus.map(f => '<div><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>').join('');
const allLinks = (CONFIG.github ? [{ label: 'GitHub', href: CONFIG.github }] : []).concat(CONFIG.links);
$('#mailText').textContent = CONFIG.email;
$('#mailRow').hidden = !CONFIG.email;
$('#links').hidden = !allLinks.length;
$('#links').innerHTML = allLinks.map(l => '<a class="btn" target="_blank" rel="noopener" href="' + esc(l.href) + '">' + esc(l.label) + '</a>').join('');
milestone();

/* ---------- Fit the hero name to the width ---------- */
const heroNameEl = $('#heroName'), heroNameText = $('#heroNameText');
function fitName() {
  const avail = $('#reveal').clientWidth;
  if (!avail) return;
  heroNameEl.style.fontSize = '100px';
  const w = heroNameText.getBoundingClientRect().width || 1;
  heroNameEl.style.fontSize = clamp(100 * avail * .97 / w, 44, Math.min(300, innerHeight * .3)).toFixed(1) + 'px';
}
fitName();
addEventListener('resize', fitName);
addEventListener('load', fitName);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);

/* ---------- Navigation ---------- */
function go(id) {
  if (id === 'top') { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
$('#copy').addEventListener('click', async () => {
  const btn = $('#copy');
  try { await navigator.clipboard.writeText(CONFIG.email); btn.textContent = 'Copied'; }
  catch (err) { const r = document.createRange(); r.selectNodeContents($('#mailText')); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); btn.textContent = 'Press copy'; }
  setTimeout(() => { btn.textContent = 'Copy email'; }, 1800);
});

/* ---------- Engine sound: synthesized in the browser, follows scroll speed ---------- */
const snd = { ctx: null, on: false, sp: 0, lastY: 0, revT: -1, boost: 0, n: null };
function sndInit() {
  if (snd.ctx) { if (snd.ctx.state === 'suspended') snd.ctx.resume(); return true; }
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    const master = c.createGain(); master.gain.value = 0;
    const comp = c.createDynamicsCompressor(); master.connect(comp); comp.connect(c.destination);
    const trem = c.createGain(); trem.gain.value = .75; trem.connect(master);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; lp.Q.value = 3; lp.connect(trem);
    const voice = (type, det, lvl) => { const o = c.createOscillator(); o.type = type; o.detune.value = det; const g = c.createGain(); g.gain.value = lvl; o.connect(g); g.connect(lp); o.start(); return o; };
    const o1 = voice('sawtooth', 0, .5), o2 = voice('sawtooth', 11, .42), o3 = voice('square', -1200, .38);
    const lfo = c.createOscillator(); lfo.frequency.value = 16; const lg = c.createGain(); lg.gain.value = .25; lfo.connect(lg); lg.connect(trem.gain); lfo.start();
    const len = c.sampleRate, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const ns = c.createBufferSource(); ns.buffer = buf; ns.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = .7;
    const ng = c.createGain(); ng.gain.value = 0; ns.connect(bp); bp.connect(ng); ng.connect(master); ns.start();
    snd.ctx = c; snd.n = { master, o1, o2, o3, lp, lfo, ng };
    return true;
  } catch (e) { return false; }
}
function sndTick() {
  const c = snd.ctx; if (!c) return;
  if (snd.revT >= 0) {
    snd.revT += 1 / 60;
    snd.boost = snd.revT < .45 ? snd.revT / .45 : Math.exp(-(snd.revT - .45) * 2.2);
    if (snd.revT > .45 && snd.boost < .02) { snd.revT = -1; snd.boost = 0; }
  }
  const t = c.currentTime, n = snd.n, sp = clamp(snd.sp / 45, 0, 1);
  const rpm = Math.max(snd.on ? sp : 0, snd.boost), loud = Math.max(snd.on ? .2 + .8 * sp : 0, snd.boost);
  const f = 46 + 230 * rpm;
  n.o1.frequency.setTargetAtTime(f, t, .07); n.o2.frequency.setTargetAtTime(f, t, .07); n.o3.frequency.setTargetAtTime(f, t, .07);
  n.lp.frequency.setTargetAtTime(480 + 2800 * rpm, t, .1);
  n.lfo.frequency.setTargetAtTime(13 + 32 * rpm, t, .1);
  n.ng.gain.setTargetAtTime(.015 + .1 * rpm, t, .1);
  n.master.gain.setTargetAtTime(document.hidden || loud < .01 ? 0 : .03 + .2 * loud, t, .08);
}
function revSound() { if (sndInit()) snd.revT = 0; }
$('#sndBtn').addEventListener('click', () => {
  const b = $('#sndBtn');
  snd.on = !snd.on;
  if (snd.on && !sndInit()) { snd.on = false; $('#sndTxt').textContent = 'No audio'; return; }
  b.setAttribute('aria-pressed', snd.on ? 'true' : 'false'); $('#sndTxt').textContent = snd.on ? 'Sound on' : 'Sound off';
});
document.addEventListener('visibilitychange', () => { if (snd.ctx) { if (document.hidden) snd.ctx.suspend(); else snd.ctx.resume(); } });

/* ---------- Launch stage: F1 car on the grid; scroll launches it and its wake reveals the name ---------- */
const heroC = $('#heroCar'), heroEl = $('#top'), reveal = $('#reveal'), lwrap = $('#lwrap'), heroActions = $('#heroActions');
const hero = { ps: 0, prevX: null, v: 0, rev: 0, extra: 0, dash: 0, rx: -1e9, rb: -1 };
$('#rev').addEventListener('click', () => { hero.rev = 1; revSound(); });
function drawHero() {
  const f = fit(heroC), ctx = f.ctx, w = f.w, h = f.h, sc = sceneFor(heroC, f);
  const rect = heroEl.getBoundingClientRect(), total = Math.max(1, rect.height - innerHeight);
  const p = clamp(-rect.top / total, 0, 1);
  hero.ps += (p - hero.ps) * (reduce ? 1 : .16);
  const s = clamp(w / 1050, .56, 1.4), x0 = 24 + 284 * s, x1 = w + 300 * s;
  const x = x0 + (x1 - x0) * Math.pow(hero.ps, 1.35);
  if (hero.rev > .01) { hero.extra += hero.rev * .45; hero.dash += hero.rev * .45 * 36 * s; hero.rev *= .965; } else hero.rev = 0;
  const g = drawScene(ctx, w, h, 0, sc, hero.dash);

  // start line: chequered strip just ahead of the nose on the grid
  const xs = x0 + 320 * s, q = 9;
  for (let r = 0, yy = g.roadTop + g.rh * .1; yy < h; r++, yy += q) for (let c = 0; c < 2; c++) {
    ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(255,255,255,.85)' : 'rgba(0,0,0,.6)'; ctx.fillRect(xs + c * q, yy, q, Math.min(q, h - yy));
  }

  // speed streaks trailing the rear wing
  if (hero.prevX === null) hero.prevX = x;
  hero.v = hero.v * .8 + (x - hero.prevX) * .2; hero.prevX = x;
  const len = clamp(hero.v * 14, 0, 420);
  if (len > 6) for (let k = 0; k < 6; k++) {
    const yk = g.gy - (14 + k * 13) * s, xr = x - 290 * s, sg = ctx.createLinearGradient(xr, 0, xr - len, 0);
    sg.addColorStop(0, 'rgba(255,70,50,.55)'); sg.addColorStop(1, 'rgba(255,70,50,0)');
    ctx.strokeStyle = sg; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(xr, yk); ctx.lineTo(xr - len, yk); ctx.stroke();
  }
  const shake = reduce ? 0 : (Math.random() - .5) * hero.rev * 3;
  drawSide(ctx, x, g.gy + shake, s, x / (36 * s) + hero.extra, { brake: p < .02 && hero.rev < .05 });
  ctx.globalCompositeOperation = 'lighter'; drawLamps(ctx, 0, w, g.roadTop, h, g.ls, 1); ctx.globalCompositeOperation = 'source-over';

  // name block sits above the car; its right edge of visibility follows the car's tail
  const rb = Math.round(h - (g.gy - 135 * s) + 22);
  if (rb !== hero.rb) { hero.rb = rb; lwrap.style.setProperty('--rb', rb + 'px'); }
  const rr = reveal.getBoundingClientRect();
  const rx = reduce ? 1e5 : x - 290 * s - rr.left;
  if (Math.abs(rx - hero.rx) > .5) {
    hero.rx = rx; reveal.style.setProperty('--rx', rx.toFixed(1) + 'px');
    heroActions.inert = rx < rr.width * .98;
  }
  lhint.classList.toggle('gone', p > .03);
}

/* ---------- Pinned drive stage ---------- */
const stageC = $('#stage'), driveEl = $('#drive');
const D = 7000;
const st = { ps: 0, prevT: null, vS: 0, gear: 0, kmh: -1, hint: -1, caps: [-1, -1, -1] };
const capEls = [...document.querySelectorAll('.cap')], pipEls = [...document.querySelectorAll('.pip')];
const kmhEl = $('#kmh'), hintEl = $('#hint');
function drawStage() {
  const f = fit(stageC), ctx = f.ctx, w = f.w, h = f.h, sc = sceneFor(stageC, f);
  const rect = driveEl.getBoundingClientRect(), total = Math.max(1, rect.height - innerHeight);
  const p = clamp(-rect.top / total, 0, 1);
  st.ps += (p - st.ps) * (reduce ? 1 : .14);
  const o = st.ps * D, s = clamp(w / 1050, .56, 1.4);
  const g = drawScene(ctx, w, h, o, sc, 0);

  // the car drives in from the left, then holds position while the world moves
  const cx0 = w < 700 ? w * .5 : w * .64, e0 = clamp(st.ps / .08, 0, 1), e = 1 - Math.pow(1 - e0, 3);
  const cx = cx0 - (1 - e) * (cx0 + 300 * s);
  const T = o + cx;
  if (st.prevT === null) st.prevT = T;
  st.vS = st.vS * .85 + (T - st.prevT) * .15; st.prevT = T;
  const kmh = Math.round(clamp(Math.abs(st.vS) * 5, 0, 260));
  const bob = reduce ? 0 : Math.sin(o * .06) * Math.min(1, Math.abs(st.vS) / 20) * 1.2;
  drawSide(ctx, cx, g.gy + bob, s, T / (36 * s), { brake: kmh < 3 && p > 0 });
  ctx.globalCompositeOperation = 'lighter'; drawLamps(ctx, o, w, g.roadTop, h, g.ls, 1); ctx.globalCompositeOperation = 'source-over';

  if (kmh !== st.kmh) { st.kmh = kmh; kmhEl.textContent = String(kmh).padStart(3, '0'); }
  const gear = p < .34 ? 1 : p < .67 ? 2 : 3;
  if (gear !== st.gear) { st.gear = gear; pipEls.forEach(el => el.classList.toggle('on', +el.dataset.g === gear)); }
  capEls.forEach((el, i) => {
    const c = (i + .5) / 3; let d = Math.abs(p - c) * 3;
    if ((i === 0 && p < c) || (i === 2 && p > c)) d = 0;
    const a = Math.round(clamp(1 - (d - .32) / .18, 0, 1) * 100) / 100;
    if (a !== st.caps[i]) { st.caps[i] = a; el.style.opacity = a; el.style.transform = 'translateY(' + ((1 - a) * 14).toFixed(1) + 'px)'; el.style.visibility = a === 0 ? 'hidden' : 'visible'; }
  });
  const hv = Math.round(clamp(1 - p * 12, 0, 1) * 100) / 100;
  if (hv !== st.hint) { st.hint = hv; hintEl.style.opacity = hv; }
}

/* ---------- Skills: five cars on a turntable. Each car wears its skill as the front design. ---------- */
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}
const mixc = g => 'rgb(' + Math.round(70 + 185 * g) + ',' + Math.round(76 + 168 * g) + ',' + Math.round(90 + 148 * g) + ')';
function emblem(ctx, k, S, g) {
  ctx.save();
  const col = 'rgba(255,' + Math.round(72 + 100 * g) + ',' + Math.round(56 + 90 * g) + ',' + (0.42 + 0.58 * g).toFixed(2) + ')';
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(1.6, S * .16); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (g > .05) { ctx.shadowColor = 'rgba(255,59,48,.95)'; ctx.shadowBlur = 12 * g; }
  if (k === 'wire') {
    ctx.beginPath(); ctx.rect(-S, -.78 * S, 2 * S, 1.56 * S); ctx.moveTo(-S, -.4 * S); ctx.lineTo(S, -.4 * S); ctx.stroke();
    ctx.beginPath(); ctx.rect(-.8 * S, -.12 * S, .62 * S, .66 * S); ctx.moveTo(.0, -.04 * S); ctx.lineTo(.8 * S, -.04 * S); ctx.moveTo(0, .24 * S); ctx.lineTo(.8 * S, .24 * S); ctx.moveTo(0, .5 * S); ctx.lineTo(.5 * S, .5 * S); ctx.stroke();
  } else if (k === 'palette') {
    [[-.42, .28], [.42, .28], [0, -.45]].forEach(p => { ctx.beginPath(); ctx.arc(p[0] * S, p[1] * S, .6 * S, 0, 7); ctx.stroke(); });
  } else if (k === 'code') {
    ctx.beginPath(); ctx.moveTo(-.4 * S, -.62 * S); ctx.lineTo(-1 * S, 0); ctx.lineTo(-.4 * S, .62 * S);
    ctx.moveTo(.4 * S, -.62 * S); ctx.lineTo(1 * S, 0); ctx.lineTo(.4 * S, .62 * S);
    ctx.moveTo(.16 * S, -.74 * S); ctx.lineTo(-.16 * S, .74 * S); ctx.stroke();
  } else if (k === 'ease') {
    ctx.beginPath(); ctx.moveTo(-S, .7 * S); ctx.bezierCurveTo(.25 * S, .7 * S, -.25 * S, -.7 * S, S, -.7 * S); ctx.stroke();
    ctx.lineWidth *= .55; ctx.beginPath(); ctx.moveTo(-S, .7 * S); ctx.lineTo(.25 * S, .7 * S); ctx.moveTo(S, -.7 * S); ctx.lineTo(-.25 * S, -.7 * S); ctx.stroke();
    ctx.beginPath(); ctx.arc(-S, .7 * S, .14 * S, 0, 7); ctx.arc(S, -.7 * S, .14 * S, 0, 7); ctx.fill();
  } else if (k === 'db') {
    const rx = .9 * S, ry = .3 * S;
    ctx.beginPath(); ctx.ellipse(0, -.62 * S, rx, ry, 0, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, .62 * S, rx, ry, 0, 0, Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-rx, -.62 * S); ctx.lineTo(-rx, .62 * S); ctx.moveTo(rx, -.62 * S); ctx.lineTo(rx, .62 * S); ctx.stroke();
  } else if (k === 'branch') {
    ctx.beginPath(); ctx.moveTo(-.55 * S, -.48 * S); ctx.lineTo(-.55 * S, .48 * S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-.55 * S, .3 * S); ctx.quadraticCurveTo(-.55 * S, .02 * S, -.2 * S, .02 * S); ctx.lineTo(.33 * S, .02 * S); ctx.stroke();
    [[-.55, -.7], [-.55, .7], [.55, .02]].forEach(c => { ctx.beginPath(); ctx.arc(c[0] * S, c[1] * S, .22 * S, 0, 7); ctx.stroke(); });
  } else if (k === 'neural') {
    const L = [[-.85, -.6], [-.85, 0], [-.85, .6]], M = [[0, -.35], [0, .35]], R = [[.85, 0]];
    ctx.lineWidth *= .6; ctx.beginPath();
    L.forEach(a => M.forEach(b => { ctx.moveTo(a[0] * S, a[1] * S); ctx.lineTo(b[0] * S, b[1] * S); }));
    M.forEach(a => R.forEach(b => { ctx.moveTo(a[0] * S, a[1] * S); ctx.lineTo(b[0] * S, b[1] * S); })); ctx.stroke();
    ctx.beginPath(); L.concat(M, R).forEach(c => { ctx.moveTo(c[0] * S + .16 * S, c[1] * S); ctx.arc(c[0] * S, c[1] * S, .16 * S, 0, 7); }); ctx.fill();
  } else if (k === 'tiles') {
    const t = .82 * S;
    ctx.beginPath(); ctx.rect(-.92 * S, -.92 * S, t, t); ctx.fill();
    ctx.beginPath(); ctx.rect(.1 * S, -.92 * S, t, t); ctx.rect(-.92 * S, .1 * S, t, t); ctx.rect(.1 * S, .1 * S, t, t); ctx.stroke();
  }
  ctx.restore();
}

const CARS = {
  super: { w: 250, h: 88, hoodY: 60, hoodH: 24, roofW: 120, tyreW: 34, tyreH: 52, top: '#f4f4f6', bot: '#9a9fab', hoodTop: '#ffffff', trim: '#e10600', light: 'slit', grW: 124, grH: 32 },
  gt: { w: 242, h: 96, hoodY: 66, hoodH: 26, roofW: 132, tyreW: 34, tyreH: 56, top: '#ff5444', bot: '#6c0300', hoodTop: '#ff7a68', trim: '#2a0000', light: 'round', grW: 132, grH: 34 },
  rally: { w: 214, h: 118, hoodY: 72, hoodH: 32, roofW: 142, tyreW: 32, tyreH: 58, top: '#3a3e49', bot: '#0d0e13', hoodTop: '#505564', trim: '#ff7a1a', light: 'quad', grW: 92, grH: 32, bar: true },
  ev: { w: 246, h: 90, hoodY: 58, hoodH: 24, roofW: 118, tyreW: 34, tyreH: 52, top: '#7a8090', bot: '#1a1d25', hoodTop: '#9aa0b0', trim: '#ff3b30', light: 'bar', grW: 104, grH: 24 }
};

function coupeFront(ctx, P, sk, g) {
  const w = P.w, h = P.h, hy = P.hoodY, hh = P.hoodH, ww = w * .74, bh = hy - 12;
  ctx.fillStyle = '#07080b';
  [-1, 1].forEach(d => { rr(ctx, d * (w / 2 - P.tyreW / 2 + 3) - P.tyreW / 2, -P.tyreH, P.tyreW, P.tyreH, 6); ctx.fill(); });
  const bg = ctx.createLinearGradient(0, -hy, 0, -12); bg.addColorStop(0, P.top); bg.addColorStop(1, P.bot);
  ctx.fillStyle = bg; rr(ctx, -w / 2, -hy, w, bh, 10); ctx.fill();
  const hg = ctx.createLinearGradient(0, -hy - hh, 0, -hy); hg.addColorStop(0, P.hoodTop); hg.addColorStop(1, P.top);
  ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(-w / 2 + 7, -hy + 1); ctx.lineTo(-ww / 2, -hy - hh); ctx.lineTo(ww / 2, -hy - hh); ctx.lineTo(w / 2 - 7, -hy + 1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.bot;
  [-1, 1].forEach(d => { rr(ctx, d > 0 ? ww / 2 - 2 : -ww / 2 - 10, -hy - hh - 5, 12, 8, 3); ctx.fill(); });
  const gl = ctx.createLinearGradient(0, -h, 0, -hy - hh); gl.addColorStop(0, '#1b2233'); gl.addColorStop(1, '#06080d');
  ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(-ww / 2 + 5, -hy - hh); ctx.lineTo(-P.roofW / 2, -h); ctx.lineTo(P.roofW / 2, -h); ctx.lineTo(ww / 2 - 5, -hy - hh); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-P.roofW * .18, -h + 5); ctx.lineTo(-ww * .28, -hy - hh - 3); ctx.stroke();
  ctx.strokeStyle = P.top; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-ww / 2 + 5, -hy - hh); ctx.lineTo(-P.roofW / 2, -h); ctx.lineTo(P.roofW / 2, -h); ctx.lineTo(ww / 2 - 5, -hy - hh); ctx.stroke();
  const lc = mixc(g), ly = -hy + 14, pts = [];
  if (P.bar) {
    ctx.fillStyle = '#0b0c10'; rr(ctx, -44, -h - 12, 88, 9, 3); ctx.fill();
    ctx.fillStyle = lc; [-30, -10, 10, 30].forEach(x => { ctx.beginPath(); ctx.arc(x, -h - 7.5, 3, 0, 7); ctx.fill(); });
    pts.push([-30, -h - 7], [30, -h - 7]);
  }
  ctx.fillStyle = lc;
  if (P.light === 'slit') {
    [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * (w / 2 - 10), ly); ctx.lineTo(d * (w / 2 - 62), ly - 9); ctx.lineTo(d * (w / 2 - 62), ly - 3); ctx.lineTo(d * (w / 2 - 16), ly + 8); ctx.closePath(); ctx.fill(); pts.push([d * (w / 2 - 36), ly]); });
  } else if (P.light === 'round') {
    [-1, 1].forEach(d => { const x = d * (w / 2 - 34); ctx.fillStyle = '#0a0b0f'; ctx.beginPath(); ctx.arc(x, ly, 15, 0, 7); ctx.fill(); ctx.fillStyle = lc; ctx.beginPath(); ctx.arc(x, ly, 10, 0, 7); ctx.fill(); ctx.fillStyle = '#0a0b0f'; ctx.beginPath(); ctx.arc(x, ly, 4, 0, 7); ctx.fill(); pts.push([x, ly]); });
  } else if (P.light === 'quad') {
    [-1, 1].forEach(d => [24, 52].forEach(o => { const x = d * (w / 2 - o); ctx.fillStyle = '#0a0b0f'; ctx.beginPath(); ctx.arc(x, ly, 11, 0, 7); ctx.fill(); ctx.fillStyle = lc; ctx.beginPath(); ctx.arc(x, ly, 7.5, 0, 7); ctx.fill(); pts.push([x, ly]); }));
  } else if (P.light === 'bar') {
    ctx.fillStyle = '#0a0b0f'; rr(ctx, -w / 2 + 14, ly - 6, w - 28, 12, 6); ctx.fill();
    ctx.fillStyle = lc; rr(ctx, -w / 2 + 20, ly - 2, w - 40, 4, 2); ctx.fill();
    pts.push([-w / 2 + 40, ly], [w / 2 - 40, ly]);
  }
  const gy = -12 - bh * .4;
  ctx.fillStyle = '#05060a'; rr(ctx, -P.grW / 2, gy - P.grH / 2, P.grW, P.grH, 8); ctx.fill();
  ctx.strokeStyle = P.trim; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.translate(0, gy); emblem(ctx, sk.emblem, Math.min(P.grH * .36, 13), g); ctx.restore();
  ctx.fillStyle = P.trim; rr(ctx, -w / 2 + 12, -13, w - 24, 5, 2.5); ctx.fill();
  if (g > .05) {
    ctx.globalCompositeOperation = 'lighter';
    pts.forEach(p => { const rg = ctx.createRadialGradient(p[0], p[1], 1, p[0], p[1], 52); rg.addColorStop(0, 'rgba(255,235,225,' + (.34 * g).toFixed(2) + ')'); rg.addColorStop(1, 'rgba(255,60,40,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(p[0], p[1], 52, 0, 7); ctx.fill(); });
    ctx.globalCompositeOperation = 'source-over';
  }
}

function f1Front(ctx, sk, g) {
  const lc = mixc(g);
  [-1, 1].forEach(d => {
    const x = d * 98; ctx.fillStyle = '#07080b'; rr(ctx, x - 21, -66, 42, 66, 7); ctx.fill();
    ctx.strokeStyle = '#272b34'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = '#e10600'; ctx.fillRect(x - 21, -44, 42, 3);
  });
  ctx.strokeStyle = '#14161b'; ctx.lineWidth = 3;
  [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(d * 18, -44); ctx.lineTo(d * 77, -30); ctx.moveTo(d * 18, -50); ctx.lineTo(d * 77, -48); ctx.stroke(); });
  const bg = ctx.createLinearGradient(0, -66, 0, -28); bg.addColorStop(0, '#ff4a3a'); bg.addColorStop(1, '#8c0600');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-68, -42); ctx.lineTo(-52, -66); ctx.lineTo(52, -66); ctx.lineTo(68, -42); ctx.lineTo(50, -28); ctx.lineTo(-50, -28); ctx.closePath(); ctx.fill();
  const ab = ctx.createLinearGradient(0, -128, 0, -72); ab.addColorStop(0, '#ff5a48'); ab.addColorStop(1, '#a50700');
  ctx.fillStyle = ab; rr(ctx, -27, -128, 54, 56, 8); ctx.fill();
  ctx.fillStyle = '#05060a'; rr(ctx, -20, -121, 40, 36, 6); ctx.fill();
  ctx.save(); ctx.translate(0, -103); emblem(ctx, sk.emblem, 11, g); ctx.restore();
  ctx.fillStyle = '#ff3b2c'; ctx.beginPath(); ctx.moveTo(-17, -22); ctx.lineTo(-10, -50); ctx.lineTo(10, -50); ctx.lineTo(17, -22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, -22); ctx.stroke();
  ctx.fillStyle = '#f2f2f4'; ctx.beginPath(); ctx.arc(0, -73, 10, 0, 7); ctx.fill();
  ctx.fillStyle = '#0b0d12'; rr(ctx, -8, -77, 16, 6, 3); ctx.fill();
  ctx.strokeStyle = '#2b2e37'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-24, -64); ctx.quadraticCurveTo(0, -106, 24, -64); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(0, -86); ctx.stroke();
  ctx.fillStyle = '#14161c'; ctx.fillRect(-124, -17, 248, 9);
  ctx.fillStyle = '#e10600'; ctx.fillRect(-124, -17, 248, 2.4);
  ctx.fillStyle = '#1c1f27'; ctx.fillRect(-112, -27, 224, 5); ctx.fillStyle = '#e10600'; ctx.fillRect(-112, -27, 224, 1.6);
  [-1, 1].forEach(d => { const x = d > 0 ? 122 : -130; ctx.fillStyle = '#17191f'; ctx.fillRect(x, -38, 8, 36); ctx.fillStyle = lc; ctx.fillRect(x, -38, 8, 4); });
  if (g > .05) {
    ctx.globalCompositeOperation = 'lighter';
    [-126, 126].forEach(x => { const rg = ctx.createRadialGradient(x, -36, 1, x, -36, 40); rg.addColorStop(0, 'rgba(255,235,225,' + (.5 * g).toFixed(2) + ')'); rg.addColorStop(1, 'rgba(255,60,40,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, -36, 40, 0, 7); ctx.fill(); });
    ctx.globalCompositeOperation = 'source-over';
  }
}

function drawFrontCar(ctx, x, gy, sc, sk, g) {
  const im = photo(sk.img);
  ctx.save(); ctx.translate(x, gy); ctx.scale(sc, sc);
  if (g > .02) {
    ctx.save(); ctx.scale(1, .2);
    const rg = ctx.createRadialGradient(0, 0, 4, 0, 0, 230); rg.addColorStop(0, 'rgba(255,59,48,' + (.5 * g).toFixed(2) + ')'); rg.addColorStop(1, 'rgba(255,59,48,0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, 230, 0, 7); ctx.fill(); ctx.restore();
  }
  if (im) {
    const W = sk.fw, H = W * im.naturalHeight / im.naturalWidth, top = -H * sk.by;
    ctx.drawImage(im, -W / 2, top, W, H);
    // skill badge floating above the car
    const bw = 62, bh = 42, by = top + H * .1 - bh - 6;
    ctx.fillStyle = 'rgba(5,6,9,.88)'; ctx.strokeStyle = 'rgba(255,' + Math.round(70 + 90 * g) + ',56,' + (.4 + .6 * g).toFixed(2) + ')'; ctx.lineWidth = 2;
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-bw / 2, by, bw, bh, 9); else ctx.rect(-bw / 2, by, bw, bh); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(0, by + bh / 2); emblem(ctx, sk.emblem, 11, g); ctx.restore();
  } else {
    ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.beginPath(); ctx.ellipse(0, 2, 138, 9, 0, 0, 7); ctx.fill();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (sk.style === 'f1') f1Front(ctx, sk, g); else coupeFront(ctx, CARS[sk.style], sk, g);
  }
  ctx.restore();
}

const SK = CONFIG.skills, SN = SK.length;
const skEl = $('#skills'), skC = $('#skC');
const sk = { ps: 0, a: SK.map(() => -1), act: -1 };
$('#skText').innerHTML = SK.map((q, i) => '<div class="sk-i" data-i="' + i + '"><p class="kicker">Skill ' + (i + 1) + ' of ' + SN + ' · ' + esc(q.car) + '</p><h2>' + esc(q.name) + '</h2><p class="sk-p">' + esc(q.text) + '</p><ul class="chips">' + q.tools.map(t => '<li><b>' + esc(t[0]) + '</b>' + (t[1] ? '<small>' + esc(t[1]) + '</small>' : '') + '</li>').join('') + '</ul></div>').join('');
$('#skPips').innerHTML = SK.map((q, i) => '<button type="button" class="skp" data-sk="' + i + '" aria-label="' + esc(q.name) + '"><i></i><span>' + esc(q.short) + '</span></button>').join('');
const skTexts = [...document.querySelectorAll('.sk-i')], skPips = [...document.querySelectorAll('.skp')];
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sk]'); if (!b) return;
  const total = Math.max(1, skEl.offsetHeight - innerHeight), top = skEl.getBoundingClientRect().top + scrollY;
  window.scrollTo({ top: top + total * (+b.dataset.sk / (SN - 1)), behavior: reduce ? 'auto' : 'smooth' });
});
function dwell(p) {
  const x = p * (SN - 1), i = Math.min(SN - 2, Math.floor(x)), f = x - i, t = clamp((f - .3) / .4, 0, 1);
  return i + t * t * (3 - 2 * t);
}
function drawSkills() {
  const f = fit(skC), ctx = f.ctx, w = f.w, h = f.h;
  const rect = skEl.getBoundingClientRect(), total = Math.max(1, rect.height - innerHeight);
  const p = clamp(-rect.top / total, 0, 1);
  sk.ps += (p - sk.ps) * (reduce ? 1 : .14);
  const pos = dwell(sk.ps), narrow = w < 760;
  const cx = narrow ? w * .5 : w * .67, cy = h * (narrow ? .7 : .69), ry = h * (narrow ? .1 : .13), rx = Math.min(w * (narrow ? .36 : .25), 420);
  const carW = narrow ? clamp(w * .6, 190, 300) : clamp(w * .27, 220, 400);

  ctx.fillStyle = '#050609'; ctx.fillRect(0, 0, w, h);
  const bgG = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * .6); bgG.addColorStop(0, 'rgba(225,6,0,.16)'); bgG.addColorStop(1, 'rgba(225,6,0,0)');
  ctx.fillStyle = bgG; ctx.fillRect(0, 0, w, h);

  // turntable rings on the floor
  [1.34, 1.0, .62].forEach((k, j) => {
    ctx.strokeStyle = j === 1 ? 'rgba(255,59,48,.55)' : 'rgba(255,255,255,.1)'; ctx.lineWidth = j === 1 ? 2 : 1;
    ctx.setLineDash(j === 1 ? [] : [3, 9]); ctx.lineDashOffset = -pos * 60 * (j === 0 ? 1 : -1);
    ctx.beginPath(); ctx.ellipse(cx, cy, rx * k, ry * k, 0, 0, 7); ctx.stroke();
  });
  ctx.setLineDash([]);

  const order = SK.map((_, i) => i);
  const info = order.map(i => { const th = (i - pos) * 2 * Math.PI / SN; return { i, x: cx + Math.sin(th) * rx, z: Math.cos(th) }; });
  info.sort((a, b) => a.z - b.z);
  info.forEach((c, n) => {
    const depth = (c.z + 1) / 2, sc = (carW / 250) * (.5 + .5 * depth), g = clamp(1 - Math.abs(c.i - pos) * 1.5, 0, 1);
    drawFrontCar(ctx, c.x, cy + c.z * ry, sc, SK[c.i], g);
    if (n < info.length - 1) { ctx.fillStyle = 'rgba(5,6,9,.2)'; ctx.fillRect(0, 0, w, h); }
  });

  skTexts.forEach((el, i) => {
    const a = Math.round(clamp(1 - Math.abs(pos - i) * 2.4, 0, 1) * 100) / 100;
    if (a !== sk.a[i]) { sk.a[i] = a; el.style.opacity = a; el.style.transform = 'translateY(' + ((1 - a) * 14).toFixed(1) + 'px)'; el.style.visibility = a === 0 ? 'hidden' : 'visible'; }
  });
  const act = Math.round(pos);
  if (act !== sk.act) { sk.act = act; skPips.forEach((el, i) => el.classList.toggle('on', i === act)); }
}

/* ---------- Parked car ---------- */
const parkC = $('#parkCar');
function drawPark() {
  const { ctx, w, h } = fit(parkC), gy = h - 66, s = clamp(w / 1050, .56, 1.2);
  ctx.clearRect(0, 0, w, h);
  const rg = ctx.createLinearGradient(0, gy, 0, h); rg.addColorStop(0, '#16181f'); rg.addColorStop(1, '#050609');
  ctx.fillStyle = rg; ctx.fillRect(0, gy, w, h - gy);
  ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  drawSide(ctx, w * .5, gy, s, .4, { brake: true });
}
new ResizeObserver(drawPark).observe(parkC);

/* ---------- Route bar ---------- */
const rt = $('#rt'), mini = $('#mini'), rtFill = $('#rtFill');
const stops = [['Start', 'top'], ['Drive', 'drive'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'garage'], ['Park', 'contact']];
const labs = stops.map(([text, id]) => { const b = document.createElement('button'); b.className = 'lab'; b.type = 'button'; b.dataset.go = id; b.textContent = text; rt.appendChild(b); return b; });
const mdpr = Math.min(2, window.devicePixelRatio || 1);
mini.width = 64 * mdpr; mini.height = 24 * mdpr;
const mctx = mini.getContext('2d');
let prevY = -1;
function layoutRoute() {
  const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight), tw = rt.clientWidth;
  stops.forEach(([, id], i) => {
    const el = id === 'top' ? null : document.getElementById(id);
    const top = el ? el.getBoundingClientRect().top + scrollY : 0;
    labs[i].style.left = clamp(clamp(top / maxS, 0, 1) * (tw - 64) + 32, 22, tw - 22) + 'px';
  });
  prevY = -1;
}
function updateRoute(y) {
  const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight), tw = rt.clientWidth;
  const pg = clamp(y / maxS, 0, 1), left = pg * (tw - 64);
  mini.style.transform = 'translateX(' + left.toFixed(1) + 'px)';
  rtFill.style.width = (left + 32).toFixed(1) + 'px';
  mctx.setTransform(mdpr, 0, 0, mdpr, 0, 0); mctx.clearRect(0, 0, 64, 24);
  { const im = photo('assets/f1-side.webp'); if (im) mctx.drawImage(im, 3, 21 - 58 * im.naturalHeight / im.naturalWidth, 58, 58 * im.naturalHeight / im.naturalWidth); else drawF1(mctx, 33, 21, .108, left / 3.9, { brake: false }); }
  let near = 0, best = 1e9;
  labs.forEach((l, i) => { const d = Math.abs(parseFloat(l.style.left) - (left + 32)); if (d < best) { best = d; near = i; } });
  labs.forEach((l, i) => l.classList.toggle('on', i === near));
}
addEventListener('resize', layoutRoute);
addEventListener('load', layoutRoute);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutRoute);
layoutRoute();

/* ---------- Main loop ---------- */
const vis = { hero: true, stage: false, skills: false };
const io = new IntersectionObserver(es => es.forEach(e => { vis[e.target.dataset.v] = e.isIntersecting; }), { rootMargin: '120px' });
io.observe(heroEl); io.observe(driveEl); io.observe($('#skills'));
function frame() {
  requestAnimationFrame(frame);
  if (vis.hero) drawHero();
  if (vis.stage) drawStage(); else st.prevT = null;
  if (vis.skills) drawSkills();
  const y = window.scrollY;
  snd.sp = snd.sp * .88 + Math.abs(y - snd.lastY) * .12; snd.lastY = y; sndTick();
  if (y !== prevY) { prevY = y; updateRoute(y); }
}
requestAnimationFrame(frame);
})();
