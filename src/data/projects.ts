export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  year: string;
  status: "PRODUCTION" | "CORE SYSTEM" | "ALGORITHM ENGINE" | "CONCEPT / IN DEVELOPMENT";
  featured: boolean;
  github?: string;
  demoUrl?: string;
  stack: string[];
  image: string;
  color: string; // the caption brick on the project wall
  overview: string;
  problem: string;
  architecture: string[];
  technicalDecisions: {
    decision: string;
    rationale: string;
  }[];
  security?: string[];
  results: {
    label: string;
    value: string;
    verified: boolean;
  }[];
  interactiveDemoType?: "architecture" | "payment" | "graph" | "diff";
}

export const PROJECTS: Project[] = [
  {
    id: "sentosa",
    number: "01",
    title: "Sentosa — The Coffee Unit",
    subtitle: "Tabletop QR Ordering, Live Kitchen KDS & POS Platform",
    tagline: "High-throughput restaurant ordering with authoritative server pricing and WebSocket kitchen synchronization.",
    category: "FULL-STACK / REAL-TIME / PAYMENTS",
    year: "2024–2025",
    status: "PRODUCTION",
    featured: true,
    github: "https://github.com/TakshakSinghania/sentosa-qr-ordering",
    demoUrl: "https://sentosa-qr-ordering-client.vercel.app",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Socket.IO",
      "Razorpay",
      "Tailwind CSS",
    ],
    image: "/images/projects/sentosa.jpg",
    color: "#CBE6D8",
    overview:
      "Sentosa is a production full-stack restaurant operations and tabletop QR ordering platform. It couples zero-download mobile ordering with an authoritative server-side pricing engine, tabletop cryptographic session scoping, live WebSocket kitchen ticket feeds (KDS), and idempotent payment verification.",
    problem:
      "Cafés and high-turnover restaurants suffer from front-of-house bottlenecking during rush periods and remain vulnerable to client-side cart tampering if prices, item options, or GST taxes are calculated in mutable browser state.",
    architecture: [
      "Client Layer: Mobile-first React/TypeScript PWA designed for instantaneous tabletop QR resolution with zero app installation.",
      "Security Perimeter: 16-character cryptographic table session tokens scoped per dining party to prevent unauthorized cross-table orders.",
      "Authoritative Pricing: PostgreSQL + Prisma schema recalculates subtotal, modifiers, and 5% GST entirely server-side to neutralize tampering.",
      "Kitchen Dispatch: Full-duplex WebSocket dispatch via Socket.IO with isolated kitchen rooms and audible chime alerts for kitchen display systems (KDS).",
      "Payment & Webhooks: Razorpay gateway integrated with constant-time HMAC-SHA256 signature validation and deduplicated webhook processing.",
    ],
    technicalDecisions: [
      {
        decision: "Server-Authoritative Price Calculation",
        rationale:
          "Validates item IDs against live database prices and computes modifiers and taxes server-side, eliminating client-side price modification.",
      },
      {
        decision: "Room-Scoped WebSockets (Socket.IO)",
        rationale:
          "Isolates staff, kitchen, and customer channels into distinct namespaces, preventing customer devices from intercepting internal kitchen telemetry.",
      },
      {
        decision: "16-Character Cryptographic Session Tokens",
        rationale:
          "Generates ephemeral dining tokens upon QR scan to link cart items to physical tables securely without requiring friction-heavy accounts.",
      },
    ],
    security: [
      "2-Role RBAC verified across 37 permission endpoints",
      "HMAC-SHA256 signature verification on payment webhooks",
      "Cryptographic session tokens preventing cross-table tampering",
    ],
    results: [
      { label: "Automated Test Suite", value: "63 unit & integration tests", verified: true },
      { label: "Price Manipulation", value: "0% permitted (server authoritative)", verified: true },
      { label: "Protected Endpoints", value: "37 RBAC verified routes", verified: true },
      { label: "Kitchen Ticket Latency", value: "<150ms WebSocket dispatch", verified: true },
    ],
    interactiveDemoType: "architecture",
  },
  {
    id: "payflow",
    number: "02",
    title: "PayFlow",
    subtitle: "Payment Lifecycle Engine & Distributed Asynchronous Queue",
    tagline: "PostgreSQL row-level locking engine with Redis BullMQ webhook delivery retries.",
    category: "BACKEND SYSTEMS / DISTRIBUTED QUEUES",
    year: "2025",
    status: "CORE SYSTEM",
    featured: true,
    github: "https://github.com/TakshakSinghania/Payflow",
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
    ],
    image: "/images/projects/payflow.svg",
    color: "#FFB1C8",
    overview:
      "A high-reliability payment lifecycle engine and distributed webhook delivery system engineered to prevent race conditions across concurrent capture and refund requests while ensuring guaranteed asynchronous event delivery.",
    problem:
      "Payment systems frequently suffer from double-capture anomalies when two requests arrive simultaneously, state divergence between gateway webhooks and internal database states, and lost webhook notifications during third-party endpoint downtime.",
    architecture: [
      "6-State Lifecycle Machine: Strict state transitions (CREATED, AUTHORIZED, CAPTURED, REFUNDED, FAILED, VOIDED) enforced at database level.",
      "Row-Level Concurrency Control: Utilizes PostgreSQL transactions and SELECT FOR UPDATE locks to serialize concurrent payment operations on identical payment IDs.",
      "Distributed Idempotency: SHA-256 request hashing paired with PostgreSQL unique constraint indexing to gracefully absorb duplicate submissions and resolve error 23505 race conditions without 500 crashes.",
      "Resilient Webhook Dispatch: Redis and BullMQ job queue featuring 5-tier exponential backoff retries and constant-time HMAC-SHA256 payload signing.",
    ],
    technicalDecisions: [
      {
        decision: "Row-Level Locking (SELECT FOR UPDATE)",
        rationale:
          "Ensures only a single transaction can mutate a payment record at any millisecond, eliminating phantom captures during rapid user double-taps.",
      },
      {
        decision: "Redis BullMQ Asynchronous Queues",
        rationale:
          "Decouples core payment processing from slow merchant webhook endpoints, preventing downstream HTTP delays from blocking API threads.",
      },
      {
        decision: "5-Tier Exponential Backoff Retries",
        rationale:
          "Gives external webhook receivers ample recovery time (1m, 5m, 15m, 1h, 6h) before dead-lettering failed payloads.",
      },
    ],
    security: [
      "Strict 6-state finite state machine validations",
      "HMAC-SHA256 signature generation on all dispatched webhook payloads",
      "Unique constraint index guards on idempotency keys",
    ],
    results: [
      { label: "Automated Tests", value: "58 unit & integration tests", verified: true },
      { label: "Concurrent Race Duplication", value: "0 double captures", verified: true },
      { label: "Retry Hierarchy", value: "5-tier exponential backoff", verified: true },
      { label: "Database Safety", value: "Zero unhandled 23505 errors", verified: true },
    ],
    interactiveDemoType: "payment",
  },
  {
    id: "routewise",
    number: "03",
    title: "Routewise",
    subtitle: "In-Memory Spatial Graph Engine & 2-Opt Tour Optimizer",
    tagline: "Accelerated A* and Dijkstra pathfinding with MinHeap priority queues on OpenStreetMap road networks.",
    category: "ALGORITHMS / GRAPH SYSTEMS",
    year: "2024",
    status: "ALGORITHM ENGINE",
    featured: true,
    github: "https://github.com/TakshakSinghania/routewise",
    demoUrl: "https://routewise-seven.vercel.app",
    stack: [
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "OpenStreetMap Vector Data",
    ],
    image: "/images/projects/routewise.svg",
    color: "#FFD25E",
    overview:
      "A spatial routing and graph computation engine built on OpenStreetMap vector data across 5 global downtown districts, with 4,400 to 6,400 road nodes per city, that finds shortest routes and plans multi-stop delivery tours.",
    problem:
      "Standard naive Dijkstra implementations on large spatial graphs suffer from O(V²) runtime complexity, causing noticeable browser freeze. Furthermore, multi-stop delivery planning (Travelling Salesperson Problem) scales at O(N!), becoming unsolvable through brute force.",
    architecture: [
      "Vector Graph Ingestion: Parses raw OSM XML/JSON road segments into memory-efficient adjacency lists calculating great-circle distances via the Haversine formula.",
      "Custom Binary MinHeap: Replaces array-based priority queues with a binary MinHeap, accelerating frontier node extraction to O(log V).",
      "Heuristic Optimization (Nearest Neighbor + 2-Opt): Solves multi-waypoint tours by constructing an initial greedy path and iteratively untangling crossing edges through 2-Opt pairwise node swaps.",
      "Interactive Algorithm Benchmarker: Side-by-side runtime profiler contrasting heuristic approximations against exact brute-force solvers.",
    ],
    technicalDecisions: [
      {
        decision: "Custom Binary MinHeap Priority Queue",
        rationale:
          "Reduced vertex extraction time from O(V) to O(log V), dramatically increasing pathfinding frame rates during animated explorations.",
      },
      {
        decision: "2-Opt Local Search Heuristic",
        rationale:
          "Eliminates crossing path intersections across up to 10 waypoints in sub-millisecond runtimes compared to seconds for factorial permutation.",
      },
      {
        decision: "Haversine Great-Circle Geodesy",
        rationale:
          "Computes accurate spherical surface distances across latitude/longitude coordinates without projection distortions.",
      },
    ],
    results: [
      { label: "Road Graph Size", value: "4.4K–6.4K nodes per city", verified: true },
      { label: "Frontier Extraction", value: "O(log V) MinHeap priority queue", verified: true },
      { label: "Global Downtowns", value: "5 cities indexed", verified: true },
      { label: "Automated Tests", value: "285 backend tests, run in CI", verified: true },
    ],
    interactiveDemoType: "graph",
  },
  {
    id: "ghosttyper",
    number: "04",
    title: "GhostTyper Pro",
    subtitle: "Autonomous Keystroke Synthesizer & Human Cadence Engine",
    tagline: "Background code streaming with zero-clipboard tampering and Gaussian cadence timing emulation.",
    category: "SYSTEM TOOLING / WEBSOCKET DAEMONS",
    year: "2024–2025",
    status: "CORE SYSTEM",
    featured: true,
    github: "https://github.com/TakshakSinghania/ghosttyper-pro",
    stack: [
      "JavaScript",
      "Node.js",
      "Express",
      "WebSocket (ws)",
      "Jest",
    ],
    image: "/images/projects/ghosttyper.svg",
    color: "#FFEFF3",
    overview:
      "An autonomous background keystroke synthesizer and developer productivity tool. It emulates natural human typing cadences with Gaussian timing jitter, allowing code streaming into background browser tabs or desktop IDEs without overwriting or interfering with the system clipboard.",
    problem:
      "Automated code injection or typing tools typically overwrite system clipboards (interfering with user multitasking) or emit rigid deterministic keystroke delays that trigger anti-automation heuristics in remote desktop and browser environments.",
    architecture: [
      "Zero-Clipboard Architecture: Synthesizes direct OS keystroke events rather than pasting through clipboard buffers, preserving clipboard contents completely.",
      "Gaussian Jitter Engine: Simulates natural human dwell times (60ms–110ms) and inter-key transitions based on keyboard physical distance heuristics.",
      "Full-Duplex WS Control Daemon: Node.js and WebSocket engine providing real-time cadence adjustments, pause/resume, and typing stream controls.",
      "CAD-Style Control Board: Precision tactile UI displaying real-time WPM telemetry, injection progress, and active target buffer state.",
    ],
    technicalDecisions: [
      {
        decision: "Zero-Clipboard Event Synthesis",
        rationale:
          "Prevents the synthesizer from colliding with user copy/paste workflows while multitasking on the host machine.",
      },
      {
        decision: "Gaussian Latency Modeling",
        rationale:
          "Generates realistic human keystroke variance, eliminating robotic uniform typing pulses.",
      },
      {
        decision: "Lightweight WebSocket Streamer",
        rationale:
          "Maintains sub-millisecond control dispatch for pause, speed throttle, and buffer reload.",
      },
    ],
    results: [
      { label: "Clipboard Collisions", value: "0 (zero-clipboard architecture)", verified: true },
      { label: "Dwell Time Jitter", value: "60ms–110ms Gaussian distribution", verified: true },
      { label: "WebSocket Latency", value: "<5ms bidirectional telemetry", verified: true },
      { label: "Test Coverage", value: "Jest automated test suite", verified: true },
    ],
  },
  {
    id: "vox",
    number: "05",
    title: "Vox",
    subtitle: "Multimodal AI Platform: Real-Time Voice, Streaming Chat & Image Studio",
    tagline:
      "Multimodal AI platform combining real-time voice interaction, streaming AI conversations, and image generation in one interface.",
    category: "AI / MULTIMODAL / REAL-TIME",
    year: "2026",
    status: "PRODUCTION",
    featured: true,
    github: "https://github.com/TakshakSinghania/Vox-ai-platform",
    demoUrl: "https://vox-ai-platform.vercel.app",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "LiveKit",
      "WebRTC",
      "SSE",
      "CallMissed API",
    ],
    image: "/images/projects/vox.png",
    color: "#FF7A5F",
    overview:
      "Multimodal AI platform combining real-time voice interaction, streaming AI conversations, and image generation in one interface. Engineered with low-latency full-duplex WebRTC audio streaming, Server-Sent Events, and parametric diffusion synthesis.",
    problem:
      "Developers and users face fragmented workflows switching between separate chatbots, image tools, and sluggish half-duplex voice assistants with high latency that breaks conversational naturalness.",
    architecture: [
      "Real-Time Voice Agent: Sub-400ms full-duplex WebRTC audio streaming via LiveKit and CallMissed Voice Session API with server-side voice activity detection (VAD).",
      "Streaming Conversational Intelligence: Low-latency token delivery over Server-Sent Events (SSE) with AICSS shimmer thinking states for pre-token reasoning.",
      "Parametric Diffusion Studio: High-fidelity image synthesis across selectable aspect ratios powered by FLUX 2 and SDXL diffusion pipelines.",
      "Server-Side Credential Isolation: Secure Next.js Route Handlers proxying all upstream AI and WebRTC provider keys, keeping client browsers free of secrets.",
    ],
    technicalDecisions: [
      {
        decision: "Full-Duplex WebRTC over HTTP Polling",
        rationale:
          "Direct peer audio transport eliminates request-response overhead, dropping round-trip voice latency below 400ms for natural conversation interruptions.",
      },
      {
        decision: "Server-Side Voice Activity Detection (VAD)",
        rationale:
          "Instantly interrupts and halts AI audio synthesis the moment the user speaks, mimicking human conversational parity without manual push-to-talk.",
      },
      {
        decision: "Server-Sent Events (SSE) Token Streaming",
        rationale:
          "Streams LLM response tokens character-by-character with minimal memory overhead compared to heavier bi-directional socket protocols.",
      },
    ],
    security: [
      "Zero-secret-leak architecture keeping all API keys server-side",
      "Ephemeral session tokens generated per WebRTC connection",
      "Route Handler proxy isolation preventing direct client access to provider endpoints",
    ],
    results: [
      { label: "Voice Latency", value: "<400ms full-duplex WebRTC", verified: true },
      { label: "Multimodal Workspaces", value: "Voice, Chat & Image Studio", verified: true },
      { label: "Credential Exposure", value: "0% (strict server-side isolation)", verified: true },
      { label: "Architecture", value: "Next.js App Router + LiveKit", verified: true },
    ],
  },
  {
    id: "flowforge",
    number: "06",
    title: "FlowForge",
    subtitle: "Distributed Job Processing & DAG Workflow Platform",
    tagline:
      "Background jobs and workflows across a fleet of workers, with leases, fencing tokens and a real-time dashboard.",
    category: "DISTRIBUTED SYSTEMS / JOB QUEUES",
    year: "2026",
    status: "CORE SYSTEM",
    featured: true,
    github: "https://github.com/TakshakSinghania/FlowForge",
    stack: [
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "React",
      "Node.js",
      "Express",
      "Prisma",
      "Socket.IO",
      "Playwright",
    ],
    image: "/images/projects/flowforge.png",
    color: "#FFD25E",
    overview:
      "FlowForge runs background jobs and DAG workflows across a fleet of workers. Services submit work over a REST API or a typed SDK, workers claim it with leases and fencing tokens, and whatever keeps failing moves to a dead-letter queue. A real-time dashboard shows queues, workers and the full lifecycle of every job.",
    problem:
      "Moving slow work out of the request path is harder than putting a message on a list. A worker can crash mid-job, a stalled worker can finish a job someone else already took over, a Redis restart can drop the queue, and a burst of high-priority work can starve everything else.",
    architecture: [
      "Durable Dispatch: Each job and its outbox event commit in one PostgreSQL transaction, then a scheduler moves them to Redis in batches using LISTEN/NOTIFY and SKIP LOCKED.",
      "Rebuildable Queue Index: PostgreSQL is the source of truth. Redis only holds the ready and delayed sets, and a reconciler restores them if Redis loses data.",
      "Leases & Fencing: Every claim carries a lease and a version number, so a worker whose lease expired cannot overwrite the new owner's result.",
      "Workflows & Schedules: DAG workflows run independent steps in parallel and stop on permanent failure. Time-zone-aware cron schedules fire once even with several schedulers running.",
      "Operations Dashboard: React app updated live over Socket.IO, with a visual workflow builder, per-job history and logs, and bulk retry for dead-lettered jobs.",
    ],
    technicalDecisions: [
      {
        decision: "Transactional Outbox over Direct Queue Writes",
        rationale:
          "Writing to PostgreSQL and then to Redis can lose a job if the process dies in between. One transaction closes that gap, and duplicate delivery is harmless because claiming is a compare-and-set.",
      },
      {
        decision: "Earliest-Deadline-First Priorities",
        rationale:
          "Each priority adds a fixed amount of slack to the enqueue time, so critical work runs first but low-priority work can never starve.",
      },
      {
        decision: "Fencing Tokens on Every Write",
        rationale:
          "Logs, completions and failures must present the current lease version, so a worker that wakes up late is rejected instead of corrupting the result.",
      },
    ],
    results: [
      { label: "Automated Tests", value: "127 unit, integration & web tests", verified: true },
      { label: "Benchmark Correctness", value: "45,300 jobs, 0 lost, 0 run twice", verified: true },
      { label: "Peak Local Throughput", value: "2,328 no-op jobs/s on one machine", verified: true },
      { label: "Job Priorities", value: "4 levels, starvation-free", verified: true },
    ],
  },
  {
    id: "rickety",
    number: "07",
    title: "Rickety",
    subtitle: "A Café Website Where Every Table Wobbles",
    tagline:
      "Realistic WebGL coffee stains, live ballpoint characters and playful QR table ordering, built without a UI framework.",
    category: "CREATIVE FRONT-END / WEBGL",
    year: "2026",
    status: "PRODUCTION",
    featured: true,
    github: "https://github.com/TakshakSinghania/Rickety",
    demoUrl: "https://rickety.vercel.app",
    stack: [
      "TypeScript",
      "WebGL",
      "Canvas 2D",
      "Vite",
      "Node.js",
      "Express",
      "SQLite",
      "SSE",
    ],
    image: "/images/projects/rickety.png",
    color: "#CBE6D8",
    overview:
      "Rickety is the website of a made-up café where every table wobbles, so coffee gets spilled and somebody draws a face on the stain. A WebGL shader paints the stains and a ballpoint pen draws characters on top, live, line by line. The same characters then run the table ordering: guests put them on a tray, watch them get poured, and see them walk to the table.",
    problem:
      "Most café websites are a large photo, a menu and a map. Rickety starts from a flaw instead, a table that rocks, and lets that one idea shape the lettering, motion, menu, ordering and staff screen.",
    architecture: [
      "Coffee Stain Shader: One hidden WebGL canvas paints every stain, melting circles into a single outline and gathering colour at the rim as it dries. A simpler painted version takes over without WebGL.",
      "Ballpoint Pen Engine: Canvas 2D lines wander, change weight and are redrawn a few times a second, so drawings feel alive even when still.",
      "Seeded Characters: Every spill picks its own shape, eyes, hat, shoes and name, and the same seed always gives the same character.",
      "Table Ordering: Express and SQLite back the guest tray, order tracker and staff screen, with live updates over Server-Sent Events.",
      "Serverless Live Demo: The public demo swaps the API for a browser-only version that uses the same prices and ordering rules.",
    ],
    technicalDecisions: [
      {
        decision: "Colour Stored as Light Absorption",
        rationale:
          "Each drink records how strongly it absorbs red, green and blue, so thin edges come out golden and deep pools nearly black, as they do on real paper.",
      },
      {
        decision: "No UI Framework",
        rationale:
          "Three small TypeScript pages share one pen, one shader and one cast, which keeps the home page at about 23 kB of gzipped JavaScript.",
      },
      {
        decision: "Accessible HTML Under the Drawings",
        rationale:
          "Real headings, lists and buttons sit beneath the canvas, with keyboard support, spoken order updates and a still version for reduced motion.",
      },
    ],
    results: [
      { label: "Automated Tests", value: "12 ordering, character & demo tests", verified: true },
      { label: "Home Page JavaScript", value: "~23 kB gzipped", verified: true },
      { label: "Hand-Coded Cast", value: "14 characters, plus random spills", verified: true },
      { label: "Text Contrast", value: "7.45:1 ballpoint on paper", verified: true },
    ],
  },
  {
    id: "shh",
    number: "08",
    title: "Shh",
    subtitle: "A Portfolio Told by a Bedroom While Its Owner Sleeps",
    tagline:
      "A hand-drawn WebGL2 room where your pointer is a torch that turns white pen into watercolour.",
    category: "CREATIVE FRONT-END / WEBGL2 / AUDIO",
    year: "2026",
    status: "PRODUCTION",
    featured: true,
    github: "https://github.com/TakshakSinghania/Shh",
    demoUrl: "https://shh-takshak.vercel.app",
    stack: ["TypeScript", "WebGL2", "Web Audio", "Vite"],
    image: "/images/projects/shh.webp",
    color: "#FFB1C8",
    overview:
      "It is the middle of the night and I am asleep, so my room does the portfolio for me. The pointer is a torch: wherever it goes, white pen on blue turns into watercolour, and the furniture wakes up and talks. Every line and every sound on the page is made in code.",
    problem:
      "Most portfolios are the owner talking about themselves. Shh hands the job to the room, so scrolling becomes a night passing, light becomes the interface, and skills are shown through things to play with instead of a list.",
    architecture: [
      "Two-State Lighting: The room is drawn once and coloured twice, as white pen on blue and as watercolour on paper. One WebGL2 shader chooses between them and hatches the edge of the torchlight.",
      "Triangle-Based Pen: Lines are written as triangles instead of pixels, so the whole room can shimmer at once like hand-drawn animation.",
      "Synthesised Sound: Short sounds are computed sample by sample and played through Web Audio, including a guitar whose strings can be brushed.",
      "Scroll as Time: Scrolling walks the camera around the room while its clock runs from 03:12 to 07:00.",
    ],
    technicalDecisions: [
      {
        decision: "Everything Drawn in Code",
        rationale:
          "With no illustrations, photos, icon packs or recordings, the page needs only about 42 kB of gzipped JavaScript and one font.",
      },
      {
        decision: "Separate Moving and Still Drawings",
        rationale:
          "Faces and arms are redrawn every few frames while the furniture behind them is drawn once, which keeps the animation light.",
      },
      {
        decision: "Real Text Beneath the Canvas",
        rationale:
          "Every essential word is ordinary HTML in reading order, so the site works with a keyboard or screen reader, and still reads as a plain page without WebGL2.",
      },
    ],
    results: [
      { label: "Page JavaScript", value: "~42 kB gzipped", verified: true },
      { label: "Sounds Made in Code", value: "71, with no recordings", verified: true },
      { label: "Images & Icon Packs", value: "0 used in the room", verified: true },
      { label: "Automated Tests", value: "5 drawing, text & sound tests", verified: true },
    ],
  },
];
