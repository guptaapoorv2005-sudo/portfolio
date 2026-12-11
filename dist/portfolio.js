const projects = [
  ['RepoInsight','RepoInsight','Query a GitHub codebase with hybrid search and AI.','Next.js PostgreSQL pgvector Redis BullMQ Docker Gemini','https://repo-insight-beta.vercel.app/'],
  ['Sentinel','Sentinel','Distributed uptime monitoring and incident alerts.','Node.js Express React Redis PostgreSQL BullMQ Docker','https://sentinel-six-weld.vercel.app/'],
  ['Voxora','Voxora','A real-time voice receptionist for dental appointments.','Python FastAPI Next.js LiveKit Deepgram Gemini ElevenLabs','https://voxora-liart-rho.vercel.app/'],
  ['DukaanAI','DukaanAI','An AI operations assistant for Indian kirana stores.','Python','https://dukaan-ai-xi.vercel.app'],
  ['Scribble Sync','Scribble-Sync','A multiplayer drawing and guessing game.','React TypeScript Node.js Socket.IO','https://scribble-sync-ivory.vercel.app'],
  ['RollCall','RollCall','Attendance management with role-based access.','Node.js Express React PostgreSQL JWT'],
  ['NotesApp','NotesApp','A full-stack app for writing and organizing notes.','MongoDB Express React Node.js MERN','https://notes-app-rho-five-86.vercel.app'],
  ['YouTube–Twitter','Youtube-Twitter','Video sharing and short posts in one app.','MongoDB Express React Node.js MERN','https://youtube-twitter-nu.vercel.app'],
  ['Launchpad','Launchpad','A directory of my products and experiments.','','https://launchpad-ashen-xi.vercel.app'],
  ['Blogging Website','Blogging-website','A blogging app with a React frontend and Appwrite backend.','React JavaScript Appwrite'],
  ['Currency Converter','currency_converter','A currency conversion tool.','React JavaScript Tailwind CSS'],
  ['Password Generator','password_generator','A browser-based password generator.','React JavaScript Tailwind CSS'],
  ['To-do List','todo_list','A React app for managing tasks.','React JavaScript','https://todo-list-nu-eight-33.vercel.app'],
  ['Tic Tac Toe','tic_tac_toe','The classic game with animated transitions.','HTML CSS JavaScript'],
  ['BMI Calculator','BMI_Calculator','A browser-based body mass index calculator.','HTML CSS JavaScript'],
  ['Amazon Clone','amazon_clone','An HTML and CSS study of the Amazon storefront.','HTML CSS'],
  ['MPLADS Review','mplads-review','Fork · Local-first anomaly review for MPLADS data.','Python'],
  ['RuleMind','RuleMind','Fork · Configurable transaction compliance checks.','','https://rule-mind-beta.vercel.app']
];

const search = document.querySelector('#search');
const projectList = document.querySelector('#projects');
const index = document.querySelector('#index');
const indexLabel = document.querySelector('#index-label');
const count = document.querySelector('#count');

function externalLink(label, url) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function showProjects() {
  const query = search.value.trim().toLowerCase();
  const matches = projects.filter(project => project.slice(0, 4).join(' ').toLowerCase().includes(query));
  projectList.replaceChildren();
  count.textContent = matches.length + ' of ' + projects.length + ' projects';

  for (const [name, repo, description, , live] of matches) {
    const row = document.createElement('article');
    row.className = 'project-row';
    const title = document.createElement('h3');
    title.textContent = name;
    const detail = document.createElement('p');
    detail.textContent = description;
    const links = document.createElement('div');
    links.className = 'links';
    if (live) links.append(externalLink('Live demo', live));
    links.append(externalLink('Source code', 'https://github.com/guptaapoorv2005-sudo/' + repo));
    row.append(title, detail, links);
    projectList.append(row);
  }

  if (!matches.length) {
    const message = document.createElement('p');
    message.className = 'no-results';
    message.textContent = 'No projects match your search.';
    projectList.append(message);
  }
}

function openIndexFromHash() {
  if (location.hash === '#archive') index.open = true;
}

showProjects();
search.addEventListener('input', showProjects);
index.addEventListener('toggle', () => {
  indexLabel.textContent = index.open ? 'Close index' : 'Open index';
});
document.querySelector('a[href="#archive"]').addEventListener('click', () => {
  index.open = true;
});
window.addEventListener('hashchange', openIndexFromHash);
openIndexFromHash();

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const mast = document.querySelector('.mast');
const work = document.querySelector('#work');
const projectNav = document.querySelector('.project-nav');
const about = document.querySelector('#about');
const contact = document.querySelector('#contact');
const sections = [work, about, contact];
const chapters = Array.from(document.querySelectorAll('.case-study'));
const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
const projectLinks = Array.from(projectNav.querySelectorAll('a'));
const plates = Array.from(document.querySelectorAll('[data-plate]'));
const plateTitle = document.querySelector('#plate-title');
const plateCategory = document.querySelector('#plate-category');
let currentSection;
let currentChapter;
let scrollFrame;

function markCurrent(links, id) {
  for (const link of links) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function drawAtlas() {
  scrollFrame = undefined;

  const viewport = window.innerHeight;
  const scrollTop = window.scrollY;
  const scrollRange = root.scrollHeight - viewport;
  const pageLine = mast.offsetHeight + 34;
  const chapterLine = Math.max(pageLine + projectNav.offsetHeight, viewport * 0.44);
  const section = sections.findLast(item => item.getBoundingClientRect().top <= pageLine);
  const atBottom = scrollRange > 0 && scrollTop >= scrollRange - 2;
  const sectionId = atBottom ? contact.id : section?.id;
  const chapter = chapters.findLast(item => item.getBoundingClientRect().top <= chapterLine) ?? chapters[0];

  root.style.setProperty('--page-progress', scrollRange > 0 ? Math.min(1, Math.max(0, scrollTop / scrollRange)) : 0);
  hero.style.setProperty('--terrain-shift', reduceMotion.matches ? '0px' : Math.min(34, Math.max(0, scrollTop * 0.09)) + 'px');

  if (sectionId !== currentSection) {
    currentSection = sectionId;
    markCurrent(navLinks, sectionId);
  }
  if (chapter.id !== currentChapter) {
    currentChapter = chapter.id;
    markCurrent(projectLinks, currentChapter);
    for (const plate of plates) plate.classList.toggle('active', plate.dataset.plate === currentChapter);
    plateTitle.textContent = chapter.querySelector('h3').textContent;
    plateCategory.textContent = chapter.dataset.category;
  }
}

function requestAtlasFrame() {
  if (scrollFrame === undefined) scrollFrame = window.requestAnimationFrame(drawAtlas);
}

root.classList.add('has-atlas');
drawAtlas();
window.addEventListener('scroll', requestAtlasFrame, { passive: true });
window.addEventListener('resize', requestAtlasFrame);
reduceMotion.addEventListener('change', requestAtlasFrame);
if ('ResizeObserver' in window) new ResizeObserver(requestAtlasFrame).observe(document.body);
