import { projects } from "./projects";

export type Study = {
  discipline: string; question: string; introduction: string; flow: string[];
  steps: [string, string][]; decision: string; boundary: string;
};

export const studies: Record<string, Study> = {
  repoinsight: {
    discipline: "Retrieval engineering", question: "Where does this repository actually do that?",
    introduction: "A developer often knows the behavior they’re looking for long before they know the filename. RepoInsight turns a GitHub repository into a searchable collection of code passages and brings the relevant passages into a chat.",
    flow: ["Source files","Embedding workers","Hybrid retrieval","Cited answer"],
    steps: [
      ["Ingest the repository", "Source files are split into token-aware chunks and stored in PostgreSQL. Each chunk stays associated with its file so the answer can point back to the code."],
      ["Index in the background", "BullMQ workers take embedding jobs from Redis, process chunks in batches, and retry failed work. The browser receives progress over server-sent events while the API remains available for interactive requests."],
      ["Retrieve the evidence", "pgvector finds semantically related passages. Keyword matching promotes exact identifiers, which matters when a question includes a class name or an unfamiliar function."],
      ["Answer with context", "The selected passages are assembled within a context budget and supplied to Gemini. A developer can follow the citations and inspect the implementation."],
    ],
    decision: "Indexing and answering have different latency requirements. Moving embedding calls into a worker queue lets a slow provider or a large repository occupy a worker while the API continues serving questions.",
    boundary: "The answer depends on the files indexed and the chunks retrieval selects. The cited code gives the reader a way to verify an explanation."
  },
  sentinel: {
    discipline: "Distributed systems", question: "When is a failed request really an outage?",
    introduction: "A timeout records what one worker saw. Sentinel correlates checks from multiple logical regions, tracks the lifetime of an incident, and sends an alert when the configured evidence threshold is met.",
    flow: ["Scheduler","Regional workers","Quorum","Incident outbox"],
    steps: [
      ["Assign one check per region", "A Redis lease selects the active scheduler. It calculates execution slots and enqueues regional BullMQ jobs with deterministic identifiers. A standby scheduler can take over when the lease expires."],
      ["Compare observations", "Workers record HTTP results and elapsed time. The processor groups observations from the same slot, then classifies the slot as up, down, or unknown according to the configured quorum."],
      ["Track the incident", "Consecutive down slots can open an incident. A recovery resolves it, and the dashboard keeps a timeline of transitions and acknowledgements."],
      ["Deliver the alert", "An incident transition and its outgoing notification are written in one PostgreSQL transaction. A separate dispatcher delivers email or webhooks and records attempts."],
    ],
    decision: "A worker may deliver a result twice after a retry. Stable observation identities and database constraints let the processor recognize duplicates, while the outbox keeps the alert tied to the incident change.",
    boundary: "The supplied Docker setup models regions on one machine. Independent geographic measurements require workers deployed in separate locations."
  },
  voxora: {
    discipline: "Conversational interfaces", question: "What happens between “that time works” and a booked slot?",
    introduction: "Voxora is a browser-based prototype for a fictional dental clinic. A caller can ask about hours, hear available times, and confirm an appointment while the booking service enforces the clinic’s schedule.",
    flow: ["LiveKit room","Speech pipeline","Slot proposal","Confirmed booking"],
    steps: [
      ["Join the conversation", "FastAPI issues a short-lived room token. The browser joins a LiveKit room, Deepgram transcribes speech, Gemini handles the conversation, and ElevenLabs voices the response."],
      ["Find a viable time", "Booking tools check clinic hours, closures, service duration, buffers, and lead time. The agent can describe available slots using the clinic’s actual configuration."],
      ["Read back the proposal", "The agent repeats the proposed change and waits for a separate affirmative turn. A suggestion stays a proposal until the caller has had a chance to correct it."],
      ["Check once more", "The booking service rechecks availability under a database lock before committing. The owner dashboard shows calls and appointments and supports optional Google Calendar sync."],
    ],
    decision: "Conversational consent and database concurrency are separate problems. A second affirmative turn addresses the first. Revalidating the slot inside the transaction addresses a competing booking.",
    boundary: "This is a single-clinic browser prototype. The sample clinic is fictional and human handoff is simulated."
  },
  dukaanai: {
    discipline: "Retail analytics", question: "Which figures can a shop owner act on?",
    introduction: "A kirana owner may need sales, stock, and udhar records to answer one question. DukaanAI connects those records to an assistant and keeps operational decisions in the owner’s hands.",
    flow: ["Business records","Domain services","Agent explanation","Owner approval"],
    steps: [
      ["Keep the shop in context", "The backend scopes records, conversations, and retrieval to the authenticated business. Sales, purchases, expenses, and customer credit retain their distinct meanings."],
      ["Calculate in domain services", "The agent selects typed tools. Backend services compute inventory and ledger values so repeated questions use the same underlying rules."],
      ["Confirm an action", "A supplier document or suggested operational change can produce a draft. The owner reviews and confirms before the system applies the change."],
    ],
    decision: "An append-only credit ledger derives balances from charges and repayments. This preserves the difference between a sale, an outstanding receivable, and cash coming in.",
    boundary: "Recommendations depend on the records available for that shop. Owner approval sits between an assistant suggestion and a business action."
  },
  "scribble-sync": {
    discipline: "Real-time collaboration", question: "How does a late player catch up with a drawing?",
    introduction: "Scribble Sync puts a drawer and guessers in a shared room. The server controls the round while each browser renders the canvas locally from a sequence of stroke events.",
    flow: ["Local stroke","Socket.IO room","Stroke history","Canvas replay"],
    steps: [
      ["Start the round", "The server owns the room, chooses the drawer, handles word selection, and advances timers. Players can join public matchmaking or share a private room code."],
      ["Broadcast the gesture", "The drawing client sends start, move, and end events. The server scopes messages to the room and clients draw the same ordered strokes on their own canvases."],
      ["Restore a session", "A returning player receives the room state and stroke history. Replaying that history reconstructs the drawing and supports undo at the level of an entire stroke."],
    ],
    decision: "A stroke carries the information needed to recreate a gesture. Keeping those events alongside server-owned round state supports both live drawing and catch-up without streaming canvas snapshots.",
    boundary: "Clients render immediately, while scoring, accepted guesses, and turn changes are decided by the server."
  },
};

export const featured = projects.filter(project => Object.hasOwn(studies, project.slug));
