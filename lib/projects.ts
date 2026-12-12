export const profile = {
  name: "Apoorv Gupta", email: "apoorvgupta2005@gmail.com",
  github: "https://github.com/guptaapoorv2005-sudo",
  linkedin: "https://www.linkedin.com/in/apoorv-gupta-39a2072b0/",
  resume: "/assets/Apoorv-Gupta-Resume.pdf",
};

export type Category = "AI & search" | "Infrastructure" | "Applications" | "Experiments";
export type Project = {
  slug: string; name: string; repo: string; category: Category; summary: string;
  stack: string[]; demo?: string; image?: string; fork?: boolean;
};

export const projects: Project[] = [
  {slug:"repoinsight", name:"RepoInsight", repo:"RepoInsight", category:"AI & search", summary:"A codebase copilot that finds the source behind an answer.", stack:["Next.js","Express","PostgreSQL","pgvector","Redis","BullMQ","Gemini"], demo:"https://repo-insight-beta.vercel.app/", image:"/assets/repoinsight.webp"},
  {slug:"sentinel", name:"Sentinel", repo:"Sentinel", category:"Infrastructure", summary:"A distributed uptime monitor that asks multiple workers before declaring an incident.", stack:["React","Node.js","Express","PostgreSQL","Redis","BullMQ","Docker"], demo:"https://sentinel-six-weld.vercel.app/", image:"/assets/sentinel.webp"},
  {slug:"voxora", name:"Voxora", repo:"Voxora", category:"AI & search", summary:"A voice receptionist that can propose, confirm, and reschedule an appointment.", stack:["Next.js","Python","FastAPI","LiveKit","Deepgram","Gemini","ElevenLabs","PostgreSQL"], demo:"https://voxora-liart-rho.vercel.app/", image:"/assets/voxora.webp"},
  {slug:"dukaanai", name:"DukaanAI", repo:"DukaanAI", category:"AI & search", summary:"An operations assistant for kirana owners working with sales, inventory, and customer credit.", stack:["Next.js","Python","FastAPI","PydanticAI","PostgreSQL","pgvector"], demo:"https://dukaan-ai-xi.vercel.app/"},
  {slug:"scribble-sync", name:"Scribble Sync", repo:"Scribble-Sync", category:"Applications", summary:"A multiplayer drawing room that can replay a sketch when a player reconnects.", stack:["React","TypeScript","Node.js","Socket.IO","Canvas"], demo:"https://scribble-sync-ivory.vercel.app/"},
  {slug:"rollcall", name:"RollCall", repo:"RollCall", category:"Applications", summary:"Attendance management with role-based access.", stack:["Node.js","Express","React","PostgreSQL","JWT"]},
  {slug:"notesapp", name:"NotesApp", repo:"NotesApp", category:"Applications", summary:"A full-stack workspace for writing and organizing notes.", stack:["MongoDB","Express","React","Node.js"], demo:"https://notes-app-rho-five-86.vercel.app/"},
  {slug:"youtube-twitter", name:"YouTube–Twitter", repo:"Youtube-Twitter", category:"Applications", summary:"Video sharing and short-form posts in one application.", stack:["MongoDB","Express","React","Node.js"], demo:"https://youtube-twitter-nu.vercel.app/"},
  {slug:"launchpad", name:"Launchpad", repo:"Launchpad", category:"Applications", summary:"A directory of products and experiments.", stack:[], demo:"https://launchpad-ashen-xi.vercel.app/"},
  {slug:"blog", name:"Blogging Website", repo:"Blogging-website", category:"Applications", summary:"A React publishing interface with an Appwrite backend.", stack:["React","JavaScript","Appwrite"]},
  {slug:"currency", name:"Currency Converter", repo:"currency_converter", category:"Experiments", summary:"A browser tool for currency conversion.", stack:["React","JavaScript","Tailwind CSS"]},
  {slug:"password", name:"Password Generator", repo:"password_generator", category:"Experiments", summary:"Generate passwords in the browser.", stack:["React","JavaScript","Tailwind CSS"]},
  {slug:"todo", name:"To-do List", repo:"todo_list", category:"Experiments", summary:"A React application for keeping track of tasks.", stack:["React","JavaScript"], demo:"https://todo-list-nu-eight-33.vercel.app/"},
  {slug:"tictactoe", name:"Tic Tac Toe", repo:"tic_tac_toe", category:"Experiments", summary:"A browser game with animated turn transitions.", stack:["HTML","CSS","JavaScript"]},
  {slug:"bmi", name:"BMI Calculator", repo:"BMI_Calculator", category:"Experiments", summary:"A browser-based body mass index calculator.", stack:["HTML","CSS","JavaScript"]},
  {slug:"storefront", name:"Amazon Clone", repo:"amazon_clone", category:"Experiments", summary:"A storefront layout study in HTML and CSS.", stack:["HTML","CSS"]},
  {slug:"mplads", name:"MPLADS Review", repo:"mplads-review", category:"Experiments", summary:"Local-first anomaly review for MPLADS data.", stack:["Python"],fork:true},
  {slug:"rulemind", name:"RuleMind", repo:"RuleMind", category:"Experiments", summary:"Configurable transaction compliance checks.", stack:[],demo:"https://rule-mind-beta.vercel.app/",fork:true},
];

export const sourceUrl = (project: Project) => profile.github + "/" + project.repo;
