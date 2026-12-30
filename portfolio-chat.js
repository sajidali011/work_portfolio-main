(() => {
  const panel = document.querySelector('#portfolio-chat');
  const launcher = document.querySelector('#chat-launcher');
  const close = document.querySelector('#chat-close');
  const log = document.querySelector('#chat-log');
  const form = document.querySelector('#chat-form');
  const input = document.querySelector('#chat-input');
  if (!panel || !launcher) return;
  const answers = {
    skills: ['Sajid works with PHP, Laravel, JavaScript, MySQL and the MERN stack.', '#skills', 'View skills'],
    projects: ['Explore the websites, CRM platforms and educational portals in the project gallery.', '#projects', 'View projects'],
    experience: ['Sajid has 2.5 years of experience and is an Embedded Web Developer at NS3Tech (NS3EDU).', '#about', 'About Sajid'],
    contact: ['You can contact Sajid by email or phone.', 'mailto:sajid0005ali@gmail.com', 'Email Sajid'],
    cv: ['The latest CV is available as a PDF.', 'sajid_ali_cv.pdf', 'Download CV']
  };
  function add(text, who, link, label) {
    const message = document.createElement('div');
    message.className = 'chat-message ' + who;
    message.textContent = text;
    if (link) {
      const a = document.createElement('a');
      a.href = link; a.textContent = label;
      if (link.endsWith('.pdf')) a.download = 'Sajid_Ali_CV.pdf';
      message.append(document.createElement('br'), a);
      a.addEventListener('click', () => { if (link.startsWith('#')) setOpen(false); });
    }
    log.append(message); log.scrollTop = log.scrollHeight;
  }
  function setOpen(open) {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open) input.focus(); else launcher.focus();
  }
  function respond(raw) {
    const text = raw.trim();
    if (!text) return;
    add(text, 'user');
    const q = text.toLowerCase();
    let intent = /\b(cv|resume|résumé)\b/.test(q) ? 'cv'
      : /skill|stack|php|laravel|javascript|mysql|mern|technology/.test(q) ? 'skills'
      : /project|portfolio|work|website/.test(q) ? 'projects'
      : /experience|role|company|job|years/.test(q) ? 'experience'
      : /contact|email|phone|hire|reach/.test(q) ? 'contact' : null;
    if (intent) add(...[answers[intent][0], 'bot', answers[intent][1] === '#skills' && !document.querySelector('#skills') ? '#experience' : answers[intent][1], answers[intent][2]]);
    else add('I can help with skills, projects, experience, contact or the CV. Choose a topic below.', 'bot');
  }
  launcher.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) setOpen(false); });
  form.addEventListener('submit', e => { e.preventDefault(); respond(input.value); input.value = ''; });
  panel.querySelectorAll('[data-topic]').forEach(button => button.addEventListener('click', () => respond(button.dataset.topic)));
})();
