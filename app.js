const select = (id) => document.getElementById(id);

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function link(label, url, className) {
  const anchor = node('a', label, className);
  anchor.href = url;
  return anchor;
}

function list(items) {
  const ul = node('ul', '', 'tags');
  for (const item of items) ul.append(node('li', item));
  return ul;
}

function addMotif(art) {
  art.setAttribute('aria-hidden', 'true');
  const motif = node('div', '', 'motif');
  for (let cell = 0; cell < 6; cell++) {
    const tile = node('i');
    tile.style.setProperty('--cell', cell);
    motif.append(tile);
  }
  art.append(motif);
}

for (const project of portfolio.projects) {
  const card = node('article', '', 'card');
  const art = node('div', '', 'art ' + (project.art || 'organizer') + ' has-photo');
  const image = node('img');
  image.alt = project.imageAlt || (project.name + ' homepage screenshot');
  image.addEventListener('error', () => {
    image.remove();
    art.classList.remove('has-photo');
    addMotif(art);
  }, { once: true });
  art.append(image);
  image.src = project.image;

  const body = node('div', '', 'card-body');
  const projectLink = link(project.label + ' ↗', project.url, 'project-link');
  projectLink.target = '_blank';
  projectLink.rel = 'noopener noreferrer';
  body.append(node('p', project.context, 'label'), node('h3', project.name),
    node('p', project.description), list(project.tags), projectLink);
  card.append(art, body);
  select('projects').append(card);
}

function svgIcon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = (d, fill = 'none', stroke = 'currentColor') => {
    const element = document.createElementNS(svg.namespaceURI, 'path');
    element.setAttribute('d', d);
    element.setAttribute('fill', fill);
    if (stroke !== 'none') {
      element.setAttribute('stroke', stroke);
      element.setAttribute('stroke-width', '1.7');
      element.setAttribute('stroke-linecap', 'round');
      element.setAttribute('stroke-linejoin', 'round');
    }
    svg.append(element);
    return element;
  };
  if (name === 'email') {
    path('M3 5.5h18v13H3zM3.5 6l8.5 6.5L20.5 6');
  } else if (name === 'whatsapp') {
    path('M12 2.6a9.3 9.3 0 0 0-8 14.1l-1.2 4.5 4.7-1.25A9.3 9.3 0 1 0 12 2.6Z', '#47ff42', 'none');
    const phone = path('M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1v3.49a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.02z', '#000', 'none');
    phone.setAttribute('transform', 'translate(4.08 4.08) scale(.66)');
  } else if (name === 'location') {
    path('M19 10c0 5.2-7 11-7 11S5 15.2 5 10a7 7 0 1 1 14 0Z');
    path('M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z');
  } else if (name === 'linkedin') {
    path('M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.1 18H5.8V9.2h2.3V18ZM7 8a1.35 1.35 0 1 1 0-2.7A1.35 1.35 0 0 1 7 8Zm11 10h-2.3v-4.3c0-1-.02-2.3-1.4-2.3-1.4 0-1.6 1.08-1.6 2.22V18h-2.3V9.2h2.2v1.2h.03a2.43 2.43 0 0 1 2.2-1.2c2.35 0 2.8 1.55 2.8 3.57V18Z', 'currentColor', 'none');
  } else {
    path('M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.67-.21.67-.47v-1.82c-2.72.59-3.3-1.15-3.3-1.15-.45-1.14-1.1-1.44-1.1-1.44-.9-.62.07-.61.07-.61 1 .07 1.52 1.03 1.52 1.03.89 1.51 2.33 1.08 2.9.83.09-.64.35-1.08.63-1.33-2.18-.25-4.48-1.09-4.48-4.86 0-1.08.39-1.96 1.03-2.65-.1-.26-.45-1.27.1-2.64 0 0 .84-.27 2.69 1.01a9.3 9.3 0 0 1 4.9 0c1.86-1.28 2.7-1.01 2.7-1.01.54 1.37.2 2.38.1 2.64.64.69 1.03 1.57 1.03 2.65 0 3.78-2.3 4.6-4.5 4.85.36.31.68.91.68 1.84v2.66c0 .26.18.58.68.47A9.8 9.8 0 0 0 12 2.2Z', 'currentColor', 'none');
  }
  return svg;
}

const emailEntry = portfolio.contacts.find(contact => contact.label === 'Email');
const githubEntry = portfolio.contacts.find(contact => contact.label === 'GitHub');
const linkedinEntry = portfolio.contacts.find(contact => contact.label === 'LinkedIn');
const phoneEntry = portfolio.contacts.find(contact => contact.url.startsWith('tel:'));
const phoneDigits = phoneEntry ? phoneEntry.url.replace(/^tel:\+?/, '') : '917416238158';
const contactDetails = [
  { label: 'EMAIL', value: emailEntry ? emailEntry.url.replace(/^mailto:/, '') : 'venkatpavankumarb087@gmail.com', url: emailEntry ? emailEntry.url : 'mailto:venkatpavankumarb087@gmail.com', icon: 'email' },
  { label: 'WHATSAPP', value: '+91 74162 38158', url: 'https://wa.me/' + phoneDigits, icon: 'whatsapp' },
  { label: 'LOCATION', value: 'Andhra Pradesh, India', url: 'https://maps.google.com/?q=Andhra+Pradesh%2C+India', icon: 'location' }
];
for (const contact of contactDetails) {
  const anchor = link('', contact.url, 'detail-card detail-card--' + contact.icon);
  if (contact.url.startsWith('https:')) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
  const iconBox = node('span', '', 'detail-icon');
  iconBox.append(svgIcon(contact.icon));
  const copy = node('span', '', 'detail-copy');
  copy.append(node('span', contact.label, 'detail-label'), node('strong', contact.value, 'detail-value'));
  if (contact.icon === 'location') copy.append(node('small', '', 'detail-time'));
  anchor.append(node('span', '', 'detail-strip'), iconBox, copy, node('span', '↗', 'detail-arrow'));
  select('contact-cards').append(anchor);
}

const socialLinks = [
  githubEntry && { label: 'GitHub', url: githubEntry.url, icon: 'github' },
  linkedinEntry && { label: 'LinkedIn', url: linkedinEntry.url, icon: 'linkedin' },
  emailEntry && { label: 'Gmail', url: emailEntry.url, icon: 'email' },
  phoneEntry && { label: 'WhatsApp', url: 'https://wa.me/' + phoneDigits, icon: 'whatsapp' }
].filter(Boolean);
for (const social of socialLinks) {
  const anchor = link('', social.url, 'social-button');
  anchor.setAttribute('aria-label', social.label);
  anchor.title = social.label;
  if (social.url.startsWith('https:')) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
  anchor.append(svgIcon(social.icon));
  select('social-links').append(anchor);
}

for (const [id, title] of [['skills', 'Skills'], ['achievements', 'Achievements']]) {
  if (portfolio[id].length) select(id).append(node('h3', title), list(portfolio[id]));
}
if (portfolio.resume) select('resume').append(link('View résumé ↗', portfolio.resume, 'project-link'));

function bindISTClock() {
  const clock = document.querySelector('.detail-time');
  if (!clock) return;
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true
  });
  const update = () => { clock.textContent = formatter.format(new Date()).toUpperCase() + ' IST'; };
  update();
  window.setInterval(update, 60000);
}

function bindScrollEffects() {
  const header = document.querySelector('.header-shell');
  const contact = select('contact');
  const shutters = [
    { section: select('home-shutter'), next: select('work') },
    { section: select('work'), next: select('about') },
    { section: select('about'), next: contact }
  ];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
  const navSections = [
    { hash: '#top', section: select('home-shutter') },
    { hash: '#work', section: select('work') },
    { hash: '#about', section: select('about') },
    { hash: '#contact', section: select('contact') }
  ];
  let pending = false;
  const documentTop = element => element.getBoundingClientRect().top + window.scrollY;
  const documentTops = new Map();
  const layoutElements = [...shutters.flatMap(({ section, next }) => [section, next]), ...navSections.map(({ section }) => section)];
  for (const element of layoutElements) if (!documentTops.has(element)) documentTops.set(element, documentTop(element));

  const contactNav = navLinks.find(anchor => anchor.getAttribute('href') === '#contact');
  document.querySelectorAll('a[href="#top"], a[href="#work"], a[href="#about"]').forEach(anchor => {
    anchor.addEventListener('click', () => {
      const contactIsCurrent = contactNav?.getAttribute('aria-current') === 'location' || window.scrollY >= documentTops.get(contact) - header.offsetHeight - 2;
      if (contactIsCurrent) contact.classList.add('shutter-dismissed');
    });
  });
  document.querySelectorAll('a[href="#contact"]').forEach(anchor => {
    anchor.addEventListener('click', () => contact.classList.remove('shutter-dismissed'));
  });

  document.querySelectorAll('a[href="#work"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      try {
        if (window.location.hash !== '#work') window.history.pushState(null, '', '#work');
      } catch { /* Scrolling still works on file origins where pushState is restricted. */ }
      select('work-anchor').scrollIntoView({ block: 'start', behavior: motion.matches ? 'auto' : 'smooth' });
    });
  });

  function updateShutterSize() {
    const headerHeight = header.offsetHeight;
    document.documentElement.style.setProperty('--header-height', headerHeight + 'px');
    for (const { section } of shutters) {
      const overflow = Math.max(0, section.offsetHeight + headerHeight - window.innerHeight);
      section.style.setProperty('--shutter-overflow', overflow + 'px');
    }
    queueShutterUpdate();
  }

  function updateActiveNav() {
    const marker = window.scrollY + header.offsetHeight + 20;
    let active = navSections[0];
    for (const item of navSections) if (documentTops.get(item.section) <= marker) active = item;
    for (const anchor of navLinks) {
      if (anchor.getAttribute('href') === active.hash) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    }
  }

  let lastY = window.scrollY;
  let downwardJourney = window.scrollY <= 8;
  let photosUncovered = document.documentElement.classList.contains('projects-uncovered');
  let scrollDirection = 0;
  function updateProjectReveal() {
    if (photosUncovered || !downwardJourney || scrollDirection <= 0) return;
    if (select('about').getBoundingClientRect().top <= header.offsetHeight + 24) {
      photosUncovered = true;
      document.documentElement.classList.add('projects-uncovered');
    }
  }

  function updateShutters() {
    if (!motion.matches) {
      for (const { section, next } of shutters) {
        const bounds = section.getBoundingClientRect();
        const edge = next.getBoundingClientRect().top;
        const open = Math.min(bounds.height, Math.max(0, bounds.bottom - edge));
        section.style.setProperty('--shutter-open', open + 'px');
        section.style.setProperty('--shutter-active', Math.min(1, open / 44, (bounds.height - open) / 44));
      }
    }
    updateActiveNav();
    updateProjectReveal();
    pending = false;
  }

  function queueShutterUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(updateShutters);
  }
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    scrollDirection = Math.sign(y - lastY);
    if (y <= 8 && scrollDirection <= 0 && !photosUncovered) downwardJourney = true;
    if (contact.classList.contains('shutter-dismissed') && scrollDirection > 0 && y >= documentTops.get(contact) - window.innerHeight) contact.classList.remove('shutter-dismissed');
    lastY = y;
    queueShutterUpdate();
  }, { passive: true });

  const downEdges = shutters.map(({ next }, index) => ({ key: 'down-' + index, y: documentTops.get(next) - window.innerHeight }));
  const upEdges = navSections.slice(1).map(({ section }, index) => ({ key: 'up-' + (index + 1), y: documentTops.get(section) - header.offsetHeight }));
  const passedDown = new Set();
  const passedUp = new Set();
  let edgeLocked = false;
  let edgeTimer = 0;
  function lockAt(edge, direction, event) {
    if (event.cancelable) event.preventDefault();
    if (direction > 0) passedDown.add(edge.key);
    else passedUp.add(edge.key);
    window.scrollTo({ top: Math.max(0, edge.y), behavior: 'instant' });
    edgeLocked = true;
    window.clearTimeout(edgeTimer);
    edgeTimer = window.setTimeout(() => { edgeLocked = false; }, 500);
  }
  function bufferEdge(event, delta) {
    if (!delta) return;
    if (edgeLocked) {
      if (event.cancelable) event.preventDefault();
      return;
    }
    const y = window.scrollY;
    const destination = y + delta;
    if (delta > 0) {
      for (const edge of downEdges) {
        if (y < edge.y && destination >= edge.y && !passedDown.has(edge.key)) { lockAt(edge, 1, event); return; }
      }
      for (const edge of upEdges) if (destination > edge.y + 2) passedUp.delete(edge.key);
    } else {
      for (const edge of [...upEdges].reverse()) {
        if (y > edge.y && destination <= edge.y && !passedUp.has(edge.key)) { lockAt(edge, -1, event); return; }
      }
      for (const edge of downEdges) if (destination < edge.y - 2) passedDown.delete(edge.key);
    }
  }
  document.addEventListener('wheel', (event) => {
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    bufferEdge(event, event.deltaY * scale);
  }, { passive: false });
  let touchY = null;
  document.addEventListener('touchstart', event => { touchY = event.touches.length ? event.touches[0].clientY : null; }, { passive: true });
  document.addEventListener('touchmove', (event) => {
    if (touchY === null || !event.touches.length) return;
    const nextTouchY = event.touches[0].clientY;
    bufferEdge(event, touchY - nextTouchY);
    touchY = nextTouchY;
  }, { passive: false });
  document.addEventListener('touchend', () => { touchY = null; }, { passive: true });
  document.addEventListener('keydown', (event) => {
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    let delta = 0;
    if (event.key === 'ArrowDown') delta = 72;
    else if (event.key === 'ArrowUp') delta = -72;
    else if (event.key === 'PageDown' || (event.key === ' ' && !event.shiftKey)) delta = window.innerHeight * .82;
    else if (event.key === 'PageUp' || (event.key === ' ' && event.shiftKey)) delta = -window.innerHeight * .82;
    else if (event.key === 'Home') delta = -window.scrollY;
    else if (event.key === 'End') delta = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    if (delta) bufferEdge(event, delta);
  });

  window.addEventListener('resize', updateShutterSize);
  motion.addEventListener('change', updateShutterSize);
  if ('ResizeObserver' in window) {
    const sizeObserver = new ResizeObserver(updateShutterSize);
    for (const { section } of shutters) sizeObserver.observe(section);
    sizeObserver.observe(header);
  }
  for (const { section, next } of shutters) {
    section.classList.add('shutter-ready');
    section.addEventListener('focusin', (event) => {
      if (motion.matches) return;
      const focus = event.target.getBoundingClientRect();
      const bounds = section.getBoundingClientRect();
      const visibleBottom = Math.min(bounds.bottom, next.getBoundingClientRect().top);
      const coveredByNext = focus.bottom > visibleBottom;
      const coveredByHeader = focus.top < header.offsetHeight;
      if (!coveredByNext && !coveredByHeader) return;
      const below = coveredByNext ? focus.bottom - visibleBottom + 12 : 0;
      const above = coveredByHeader ? header.offsetHeight - focus.top + 12 : 0;
      window.scrollTo({ top: Math.max(0, window.scrollY - Math.max(below, above)), behavior: 'instant' });
    });
  }
  updateShutterSize();
  if (!('IntersectionObserver' in window) || motion.matches) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: .1 });
  document.querySelectorAll('#work h2, .card, #about .story-row, #contact .contact-title, .detail-card, .message-card').forEach(target => observer.observe(target));
}

function bindCustomCursor() {
  const cursor = select('custom-cursor');
  const pointer = window.matchMedia('(hover: none), (pointer: coarse)');
  if (!cursor || pointer.matches) return;
  window.addEventListener('mousemove', (event) => {
    cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    cursor.classList.add('is-visible');
  }, { passive: true });
  window.addEventListener('mouseout', event => { if (!event.relatedTarget) cursor.classList.remove('is-visible'); });
  window.addEventListener('blur', () => cursor.classList.remove('is-visible'));
}

function bindContactForm() {
  const form = select('contact-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const subject = encodeURIComponent(values.get('subject') || 'Portfolio message');
    const body = encodeURIComponent(`Name: ${values.get('name')}\nEmail: ${values.get('email')}\n\n${values.get('message')}`);
    window.location.href = `mailto:venkatpavankumarb087@gmail.com?subject=${subject}&body=${body}`;
  });
}

function drawSignalGlobe(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const turn = Math.PI * 2;
  const cursor = { x: 0, y: 0 };
  const drift = { x: 0, y: 0 };
  let width = 0;
  let height = 0;
  let visible = true;
  let frame = 0;
  let lastTime;
  let time = .7;

  function sphere(latitude, longitude) {
    return {
      x: Math.cos(latitude) * Math.cos(longitude),
      y: Math.sin(latitude),
      z: Math.cos(latitude) * Math.sin(longitude)
    };
  }

  const latitudes = Array.from({ length: 15 }, (_, i) => (-7 + i) * Math.PI / 16);
  const longitudes = Array.from({ length: 22 }, (_, i) => i * turn / 22);
  const lines = [
    ...latitudes.map(lat => Array.from({ length: 93 }, (_, i) => sphere(lat, i * turn / 92))),
    ...longitudes.map(lon => Array.from({ length: 49 }, (_, i) => sphere((i / 48 - .5) * Math.PI, lon)))
  ];
  const points = latitudes.flatMap((lat, row) => longitudes.map((lon, column) => ({
    point: sphere(lat, lon),
    signal: (row * 11 + column * 7) % 31 === 0
  })));

  function dot(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, turn);
    ctx.fill();
  }

  function paint() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const size = Math.min(width, height);
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = size * .307;
    const yaw = .65 + time * .25 + drift.x * .32;
    const pitch = -.34 + drift.y * .23;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    function project(point) {
      const x = point.x * cosY + point.z * sinY;
      const rotatedZ = -point.x * sinY + point.z * cosY;
      const y = point.y * cosP - rotatedZ * sinP;
      const z = point.y * sinP + rotatedZ * cosP;
      const scale = radius * 4 / (4 - z);
      return { x: centerX + x * scale, y: centerY - y * scale, z };
    }

    function trace(path, front) {
      ctx.beginPath();
      let active = false;
      for (const point of path) {
        if ((point.z >= 0) !== front) {
          active = false;
          continue;
        }
        if (active) ctx.lineTo(point.x, point.y);
        else ctx.moveTo(point.x, point.y);
        active = true;
      }
      ctx.stroke();
    }

    function orbit(angle, phase, spread) {
      const x = Math.cos(phase) * radius * spread;
      const y = Math.sin(phase) * radius * .44;
      return {
        x: centerX + x * Math.cos(angle) - y * Math.sin(angle),
        y: centerY + x * Math.sin(angle) + y * Math.cos(angle),
        z: Math.sin(phase)
      };
    }

    const rings = [
      { angle: -.48, phase: 5.2 + time * .88, spread: 1.40 },
      { angle: .56, phase: 1.7 - time * .59, spread: 1.34 }
    ];
    const ringPaths = rings.map(ring => Array.from({ length: 101 }, (_, i) =>
      orbit(ring.angle, i * turn / 100, ring.spread)
    ));
    const mesh = lines.map(line => line.map(project));

    ctx.lineWidth = 1;
    ctx.strokeStyle = '#47ff4226';
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * (1.17 + i * .26), 0, turn);
      ctx.stroke();
    }

    ctx.strokeStyle = '#47ff4223';
    ringPaths.forEach(path => trace(path, false));
    ctx.strokeStyle = '#47ff4218';
    mesh.forEach(path => trace(path, false));

    const shade = ctx.createRadialGradient(centerX - radius * .38, centerY - radius * .52, 0,
      centerX, centerY, radius * 1.04);
    shade.addColorStop(0, '#0a150a99');
    shade.addColorStop(.72, '#040804cf');
    shade.addColorStop(1, '#000000f2');
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 1.032, 0, turn);
    ctx.fill();

    ctx.lineWidth = .9;
    ctx.strokeStyle = '#47ff4252';
    mesh.forEach(path => trace(path, true));

    for (const { point, signal } of points) {
      const p = project(point);
      if (p.z < .08) continue;
      if (signal) {
        const intensity = .7 + Math.sin(time * 2.7 + point.x * 4) * .3;
        dot(p.x, p.y, 5.7, `rgba(71, 255, 66, ${intensity * .24})`);
        dot(p.x, p.y, 2, `rgba(71, 255, 66, ${intensity})`);
      } else {
        dot(p.x, p.y, 1, '#c7ffc599');
      }
    }

    ctx.lineWidth = 1.15;
    ctx.strokeStyle = '#47ff426a';
    ringPaths.forEach(path => trace(path, true));
    for (const ring of rings) {
      const marker = orbit(ring.angle, ring.phase, ring.spread);
      const glow = ctx.createRadialGradient(marker.x, marker.y, 0, marker.x, marker.y, 15);
      glow.addColorStop(0, '#47ff42aa');
      glow.addColorStop(1, '#47ff4200');
      dot(marker.x, marker.y, 15, glow);
      dot(marker.x, marker.y, 3.2, '#b8ffb4');
    }
  }

  function animate(now) {
    frame = 0;
    if (lastTime !== undefined) time += Math.min(now - lastTime, 48) / 1000;
    lastTime = now;
    drift.x += (cursor.x - drift.x) * .05;
    drift.y += (cursor.y - drift.y) * .05;
    paint();
    syncMotion();
  }

  function syncMotion() {
    if (!motion.matches && visible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(animate);
      return;
    }
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = undefined;
    if (motion.matches) {
      drift.x = 0;
      drift.y = 0;
      paint();
    }
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    const pixels = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixels);
    canvas.height = Math.round(height * pixels);
    ctx.setTransform(pixels, 0, 0, pixels, 0, 0);
    paint();
  }

  canvas.addEventListener('pointermove', (event) => {
    if (motion.matches || event.pointerType === 'touch' || !width || !height) return;
    const bounds = canvas.getBoundingClientRect();
    cursor.x = (event.clientX - bounds.left) / width * 2 - 1;
    cursor.y = (event.clientY - bounds.top) / height * 2 - 1;
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => { cursor.x = 0; cursor.y = 0; });
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }).observe(canvas);
  }
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
  resize();
  syncMotion();
}

bindCustomCursor();
bindScrollEffects();
//bindContactForm();
bindISTClock();
drawSignalGlobe(select('signal'));
