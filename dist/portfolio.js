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
const search=document.querySelector('#search');
const projectList=document.querySelector('#projects');
const index=document.querySelector('#index');
function externalLink(label,url) {
  const a=document.createElement('a');
  a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener';return a;
}
function showProjects(){
  const query=search.value.trim().toLowerCase();
  const matches=projects.filter(project=>project.slice(0,4).join(' ').toLowerCase().includes(query));
  projectList.replaceChildren();
  document.querySelector('#count').textContent=matches.length+' of '+projects.length+' projects';
  for(const [name,repo,description,,live] of matches){
    const row=document.createElement('article');
    row.className='project-row';
    const title=document.createElement('h3'), text=document.createElement('p'), links=document.createElement('div');
    title.textContent=name;text.textContent=description;links.className='links';
    if(live) links.append(externalLink('Live demo',live));
    links.append(externalLink('Source code','https://github.com/guptaapoorv2005-sudo/'+repo));
    row.append(title,text,links);projectList.append(row);
  }
  if(!matches.length){
    const message=document.createElement('p');
    message.className='no-results';message.textContent='No projects match your search.';projectList.append(message);
  }
}
showProjects();search.addEventListener('input',showProjects);
index.addEventListener('toggle',()=>{document.querySelector('#index-label').textContent=index.open?'Close index':'Open index'});
document.querySelector('a[href="#archive"]').addEventListener('click',()=>{index.open=true});
if(location.hash==='#archive') index.open=true;
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}
  },{threshold:.1});
  document.querySelectorAll('.card,.timeline>div,.contact h2,.about h2').forEach(el=>observer.observe(el));
}
