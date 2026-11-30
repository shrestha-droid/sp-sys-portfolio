// Project data. Rendered by index.html (list) and project.html (case study).
// Private repos have no `repo` link on purpose. media/ holds real screenshots captured from each live deployment;
// `embed` is false where the site refuses framing (X-Frame-Options) or nothing is deployed.
const PROJECTS = [
  {
    id: 'second-mind', title: "Second Mind", kind: "Local app · Personal knowledge graph", year: 2026, stats: [["223", "tests: 183 Python, 40 JavaScript"], ["4", "AI tools wired to one vault over MCP: Claude, Codex, Gemini, Antigravity"], ["0", "model calls to browse, search or build a pack"]], summary: "Engram: a local, Obsidian-like notes app and MCP server. A markdown vault on disk, SQLite full-text search, a 3D graph and budgeted context packs, shared by every AI you use.", accent: '#F07855', tagline: "Every AI starts cold. <em>Give them one memory.</em>", media: ["second-mind"], embed: true,
    concept: 'Every AI starts cold: each chat needs the same context re-explained, and what one model learns never reaches the others. Second Mind keeps that memory on disk as one tree of plain markdown notes rooted at me, and hands each AI only a small, budgeted slice of it. Disk is free and context is costly, so browsing, linking, searching and packing use zero model calls.',
    live: 'https://shrestha-droid.github.io/second-mind/', repo: 'https://github.com/shrestha-droid/second-mind',
    blocks: [
      ['Its own Obsidian', [
        ['Vault:', 'plain markdown notes in a tree of folder notes, kept in their own git repo that never gets a remote.'],
        ['App:', 'vanilla JS with a sidebar tree, editor, wiki links, backlinks, search and a 3D holographic graph drawn on Canvas, with dark and light themes and a phone layout.']]],
      ['Context packs', [
        ['Budgeted slice:', 'pick a note and get its path from the root, the note and its linked notes, fitted to a token budget (1,500 by default); what does not fit is listed under Left out.'],
        ['Redacted:', 'sk- keys, GitHub tokens, AWS keys, Slack tokens and PEM private keys are redacted before a pack leaves the app.']]],
      ['Local by design', [
        ['Server:', 'Python stdlib only, bound to 127.0.0.1, with a per-install API token (mode 600) and SQLite FTS5 search. Nothing leaves the laptop.'],
        ['Demo:', 'the live site is a read-only static build on sample notes; the real vault never goes up.']]],
      ['One memory, every AI', [
        ['MCP server:', 'a stdio server (Python stdlib) lets Claude, Codex, Gemini and Antigravity search, read and pack the vault. Claude is the editor; every other agent can only propose, into inbox/ai/<agent>/ for review.'],
        ['Safe writes:', 'a replace needs the version from read, input with a secret is refused, all output is redacted, and each AI change is its own git commit authored as <agent> via Engram.'],
        ['Import and connect:', 'scripts/connect_ai.py registers Engram in each AI tool in one command, and other tools\' memory files are imported into the inbox as redacted proposals.']]],
      ['Federation and relay', [
        ['Peers:', 'read-only peer vaults, connected by invite string directly or through a relay, with revocable share tokens.'],
        ['Relay:', 'a multi-tenant FastAPI relay with Google sign-in and share-by-email; proposals from friends land in your inbox, never in your notes.']]],
    ],
    stack: 'Python (stdlib http.server, sqlite3 FTS5, unittest), MCP (stdio), FastAPI relay, vanilla JS ES modules, Canvas 2D, marked, node:test, GitHub Pages',
  },
  {
    id: 'arc-agi-2', title: "ARC-AGI-2 Solver", kind: "ARC Prize 2026 · Kaggle + Paper Track", year: 2026, stats: [["30.69", "best public score, #1,090 of 3,578 teams"], ["90% vs 33%", "right when a program passes: enumerated vs LLM-written"], ["448 tok/s", "27B model on four L4 GPUs, up from 146"]], summary: "A Kaggle solver and research paper that measure what passing the examples is really worth for programs, a fine-tuned model and a reasoning LLM.", accent: '#FF4136', tagline: "A passed check is only as good as <em>the space it was searched from.</em>", media: ["arc-agi-2", "arc-agi-2-programs", "arc-agi-2-agent"], embed: false,
    role: 'Project lead (solo) · directing an AI research agent',
    concept: 'My solo entry to ARC Prize 2026. An ARC task can check its own answers: a candidate rule must reproduce every example pair. I measured what that check is worth for each answer source, then built the submission around the result, with enumerated programs, the NVARC model and a Qwen3.8-27B agent sharing 12 offline hours on four L4 GPUs. The findings went to the Paper Track as "Verify Before You Guess".',
    live: '', repo: '',
    blocks: [
      ['What a pass is worth', [
        ['Enumerated programs:', 'small search spaces stay precise. 115 of 128 passing programs were right on the test output.'],
        ['LLM-written programs:', 'only 11 of 33 verified predictions were right, because a model can invent a rule that fits two or three examples.'],
        ['Checks have blind spots:', 'validated invariants flagged 0 of the model\'s 22 wrong answers, so the second attempt comes from an independent source, not a filter.']]],
      ['The system', [
        ['Three sources:', 'about 190 enumerated grid transforms, NVARC\'s test-time fine-tuned 4B model, and a 27B agent that writes programs and repairs them from a cell-level error map.'],
        ['Serving:', '4-bit weights on two vLLM replicas raised throughput 1.5× over the 8-bit setup and took smoke tests from 6/25 to 9/25.']]],
      ['Measured, not projected', [
        ['The split matters:', 'moving four hours from the agent to NVARC took the same system from 25.28 to 30.69.'],
        ['Honest limits:', 'copies of NVARC alone score 29.3 to 33.9, so 30.69 does not show pairing beats it, and the leaders scored above 80.']]],
    ],
    stack: 'Python, Qwen3.8-27B, Qwen3-4B (NVARC), vLLM, Unsloth, Kaggle L4 GPUs',
  },
  {
    id: 'branch-pay', title: "Branch Pay", kind: "PayPal AI Hackathon 2026 · agentic commerce", year: 2026, stats: [["4", "AI agents, one job each"], ["10", "PayPal API endpoints, hand-written REST"], ["402", "HTTP status until PayPal says paid"]], summary: "AI agents quote a job, bill it through PayPal, chase the payment, and release the work only when PayPal says it's paid. Clients' AI assistants can hire it over MCP.", accent: '#1f3fa0', tagline: "The work ships when the <em>invoice clears.</em>", media: ["branch-pay"], embed: true,
    concept: 'Freelancers and small agencies lose money on the loop around the work: the quote, the invoice, the chasing, and deciding when it is safe to hand over the files. Branch Pay gives that loop to four AI agents on the PayPal sandbox and keeps a person on every money decision. A client\'s own AI assistant can request work over MCP; the agency still approves and the buyer\'s human still pays.',
    live: 'https://branch-pay-k85r.onrender.com', repo: 'https://github.com/shrestha-droid/branch-pay',
    blocks: [
      ['How it works', [
        ['Four agents:', 'the Scoper prices the request under a hard cap in code, the Biller creates and sends a PayPal invoice by tool calling, the Collector writes reminders and sends them on its own (max 3), and the Builder makes the site once PayPal reports payment.'],
        ['Deposit plans:', 'the client pays 50% for a watermarked preview, then the balance for the final files, through PayPal\'s native partial payments or, where the merchant\'s country has none, a deposit and a balance invoice. Refunds go back through PayPal and lock the work again.']]],
      ['Agentic commerce', [
        ['MCP server:', 'a buyer\'s AI assistant can request_quote, get_job and list_jobs. It cannot approve, pay or refund.'],
        ['HTTP 402:', 'locked work answers Payment Required with a machine-readable PayPal payment link, in the spirit of x402.']]],
      ['Safety by design', [
        ['Money never flows from the model:', 'the Biller\'s tools take only a note and payment terms; amounts and recipient come from the approved quote, following 2025 research on securing LLM agents against prompt injection (CaMeL, design patterns).'],
        ['Honest limits:', 'sandbox only, JSON-file storage, and the free instance sleeps when idle.']]],
    ],
    stack: 'TypeScript, Express, Gemini (Vercel AI SDK), PayPal Invoicing + Payments APIs, Webhooks, MCP, AG Grid, Render',
  },
  {
    id: 'conclave', title: "Conclave", kind: "Command-line tool · Multi-model AI", year: 2026, stats: [["3", "provider CLIs in one workflow"], ["2", "advisers consulted in parallel"], ["2", "Claude lead stages: brief + synthesis"]], summary: "Claude leads each task, gathers independent opinions from Gemini and Codex, then returns one considered answer in a Branch HQ-inspired terminal dashboard.", accent: '#5e5ce6', tagline: "One lead. Two second opinions. <em>One answer.</em>", media: [], embed: false,
    role: 'Product design & implementation',
    concept: 'Conclave is a terminal roundtable: Claude frames the question, Gemini and Codex offer independent opinions, and Claude weighs their reasoning before answering. Each provider model is configurable per run or in a local TOML file.',
    live: '', repo: 'https://github.com/shrestha-droid/conclave',
    blocks: [
      ['A lead, with advisers', [
        ['Claude leads:', 'Claude prepares a review brief, receives both opinions and writes the final response.'],
        ['Independent views:', 'Gemini and Codex work in parallel, then Claude resolves any disagreement instead of taking a vote.'],
        ['Live dashboard:', 'a Branch HQ-inspired midnight-and-violet TUI shows each model, its current stage and an opinion preview.']]],
      ['Models and context', [
        ['Choose each model:', 'CLI flags override saved per-provider defaults in ~/.config/conclave/config.toml.'],
        ['Use a project folder:', 'launch from the folder whose context you want the provider CLIs to inspect. This version handles one task per run and does not keep shared chat history.']]],
      ['Scoped execution', [
        ['Review modes:', 'Claude runs in plan mode, Gemini in plan approval mode, and Codex in a read-only sandbox.'],
        ['No extra service:', 'it coordinates the provider CLIs already installed and authenticated on your laptop.']],
      ],
    ],
    stack: 'Python 3.11, Rich, Claude Code CLI, Gemini CLI, Codex CLI',
  },
  {
    id: 'kakeya-records', title: "Kakeya Records", kind: "OSI Hackathon 2026 · AI for mathematics", year: 2026, stats: [["0.10696", "union area at N = 128, a new best"], ["6.8%", "below AlphaEvolve"], ["63 min", "to the first record, on a laptop"]], summary: "An AI agent finds new best-known thin-triangle Kakeya constructions in an hour on a laptop, each certified in exact arithmetic.", accent: '#ef7a52', tagline: "An AI agent finds new best-known <em>Kakeya constructions.</em>", media: ["kakeya-records"], embed: true,
    role: 'Project lead (solo) · directing an AI research agent',
    concept: 'I led this solo hackathon entry, directing Claude Code as my research agent on an 8 GB laptop toward one goal: a verifiable record within the event. The agent picked an open problem from the HorizonMath benchmark: place one thin triangle per direction so their union is as small as possible. It set new best-known values at every size with a published result (N = 32, 64, 128), beating AlphaEvolve and GPT-5.4 Pro, and certified each one exactly.',
    live: 'https://shrestha-droid.github.io/kakeya-records/', repo: 'https://github.com/shrestha-droid/kakeya-records',
    blocks: [
      ['How it was found', [
        ['Exact slice formula:', 'every slice is N intervals of equal length L, so its width is L + Σ min(gap, L). That gives the area and an exact gradient with no geometry library.'],
        ['Lifting lemma:', 'each triangle is exactly two thinner children, so the search runs coarse-to-fine from N = 8 to 128, then memetic islands polish it on a Numba kernel.']]],
      ['Certified, not claimed', [
        ['Two verifiers:', 'the benchmark\'s official HorizonMath validator, plus an exact rational verifier that integrates over all 32,640 breakpoints.'],
        ['Structure:', 'instead of Keich\'s flat profile, bundles of triangles converge at three focal heights where the union collapses.']]],
      ['Honest limits', [
        ['Upper bounds:', 'optimality is open, and the margin over the 2026 best (Dualverse) is about 0.1%.']]],
    ],
    stack: 'Python, NumPy, Numba, SciPy, marimo, HorizonMath',
  },
  {
    id: 'branch-hq', title: "Branch HQ", kind: "Desktop app · AI engineering", year: 2026, stats: [["6", "AI specialists"], ["4", "checks on every build"], ["27/32", "builds working end to end"]], summary: "AI writes the code, your auditors get the proof: every change reaches your repo as a pull request carrying the scan, tests, review, model and approver.", accent: '#a5a3ff', tagline: "AI writes the code. Your auditors get the <em>proof.</em>", media: ["branch-hq-home-office", "branch-hq-chat", "branch-hq-projects-start", "branch-hq-site"], embed: true,
    role: 'Founder, Architecture & Full-Stack Dev',
    concept: 'Branch HQ builds and changes software with AI, and every change reaches your repository as a pull request that carries what checked it: the security scan, your tests, an independent review, the model, and who approved it.',
    live: 'https://shrestha-droid.github.io/branchhq/', repo: 'https://github.com/shrestha-droid/branchhq',
    blocks: [
      ['Proof, not promises', [
        ['Security scan:', 'a deterministic scan that blocks hardcoded credentials, plaintext passwords and insecure cookies. Nothing bypasses it.'],
        ['Independent review:', 'the reviewer reads every change like a senior engineer and records a verdict. It is never the model that wrote the code.'],
        ['Real execution and record:', 'the build is started for real, a real record is saved and read back, and the result goes into a timestamped audit record.']]],
      ['Pull requests with the proof', [
        ['Delivery:', 'changes go out as pull requests on GitHub, GitHub Enterprise or GitLab. The description lists what checked them, and the same facts travel in the commit.'],
        ['AI provenance report:', 'which lines in the repository AI wrote, by which model, checked how and approved by whom, in a form an auditor can run without Branch HQ.']]],
      ['Your model, your agreement', [
        ['Bring any model:', 'your Azure OpenAI tenant, AWS Bedrock account, Anthropic, OpenAI, Google, or a model on your own hardware.'],
        ['Local by choice:', 'on a local model, zero bytes of your code leave the building.']]],
    ],
    stack: 'Electron, React, TypeScript, Express, FastAPI, Vitest',
  },
  {
    id: 'vault-v2', title: "Zero-Trust Vault v2", kind: "Web app · Cryptography", year: 2026, stats: [["2–16", "Shamir shards"], ["256 MiB", "Argon2id memory"], ["0", "keys seen by a server"]], summary: "A client-side vault that splits secrets into Shamir shards, passphrases and passkeys. No server ever sees a key.", accent: '#efe2c4', tagline: "Some secrets should outlive you. <em>None should leak.</em>", media: ["vault-v2"], embed: false,
    role: 'Security Architecture & Full-Stack Dev',
    concept: 'Client-side, zero-knowledge encryption for things that must outlive you: seed phrases, recovery codes, wills, credentials, files. Split secrets between people you trust. No server ever sees a key or plaintext.',
    live: 'https://www.zerotrustvault.in', repo: 'https://github.com/shrestha-droid/zero-trust-vault-v2',
    blocks: [
      ['Key slots', [
        ['Unlock methods:', 'Shamir shards (any K of N, 2 to 16), an Argon2id passphrase, both together as two-factor, or a hardware passkey via WebAuthn PRF.'],
        ['Format:', 'AES-256-GCM with the header bound as associated data, key-committed (v3) and Padme-padded. No public-key crypto, so nothing quantum-weak.']],
      ],
      ['Hardening', [
        ['Isolation:', 'crypto runs in a Web Worker; strict CSP, Trusted Types, air-gap mode that enforces connect-src none.'],
        ['Forged shards:', 'given more than K shards it finds a consistent subset and names the ones that do not fit.']]],
      ['Evidence', [
        ['Reproducible builds:', 'a daily public job rebuilds the app and fails unless hosted and offline files match byte for byte.'],
        ['Offline:', 'builds to one self-contained HTML file. Beta; the secret-sharing library is audited, this app is not yet.']]],
    ],
    stack: 'TypeScript, WebCrypto, Argon2id (WASM), Shamir, WebAuthn, Vercel',
  },
  {
    id: 'spherex', title: "SPHEREx Moving Sky", kind: "NASA Space Apps 2026 · Astronomy", year: 2026, stats: [["69 MB", "per FITS, only needed rows fetched"], ["52.7 au", "Makemake, the Planet X test"], ["JPL", "every result graded"]], summary: "Finds moving asteroids and Planet X candidates in SPHEREx all-sky images, graded against JPL's catalogue.", accent: '#ff6b4a', tagline: "Something up there <em>is moving.</em>", media: ["spherex"], embed: true,
    role: 'NASA Space Apps 2026 · Planet X and SPHEREx',
    concept: 'A public web tool that finds things that move in NASA SPHEREx all-sky images: fast main-belt asteroids and the slow distant movers a Planet X would be. Every result is graded against JPL\'s catalogue.',
    live: 'https://spherex-moving-sky.vercel.app', repo: 'https://github.com/shrestha-droid/spherex-moving-sky',
    blocks: [
      ['Data path', [
        ['Remote FITS:', 'streams only the header and needed pixel rows of 69 MB SPHEREx images from NASA IRSA with HTTP Range requests.'],
        ['Spectra:', 'a spectrum for each detected asteroid.']]],
      ['Validation', [
        ['Planet X test:', 'slow-mover detection tested on the real dwarf planet Makemake at 52.7 au.'],
        ['Honesty:', 'graded against JPL, with HOW_IT_WORKS and a point-by-point external review response in the repo.']]],
    ],
    stack: 'Python, FITS, JPL catalogue, HTML, Vercel',
  },
  {
    id: 'clps', title: "CLPS Lunar Mission Browser", kind: "NASA Space Apps 2026 · Visualisation", year: 2026, stats: [["DE441", "JPL ephemeris"], ["0", "dependencies"], ["2", "bodies tracked: Sun, Earth"]], summary: "Compares lunar south-pole landing sites by when the Sun and Earth are above the horizon.", accent: '#ffd166', tagline: "Where the Sun stays up <em>and Earth stays in view.</em>", media: ["clps"], embed: true,
    role: 'NASA Space Apps 2026 · CLPS Lunar Mission Browser',
    live: 'https://shrestha-droid.github.io/clps-lunar-mission-browser/',
    repo: 'https://github.com/shrestha-droid/clps-lunar-mission-browser',
    concept: 'Compare lunar south-pole landing sites at a glance: when the Sun is up for power and when Earth is up for direct-to-Earth comms.',
    blocks: [
      ['How it works', [
        ['Ephemeris:', 'Sun and Earth azimuth and elevation from the JPL Horizons API, observed from the lunar surface (DE441).'],
        ['Zero dependencies:', 'Python standard library fetcher plus a static viewer. data.json is committed so it runs with no network.']]],
      ['Known limits', [
        ['Next step:', 'the horizon is a smooth sphere; the real fix is a per-azimuth horizon mask from a LOLA DEM.']]],
    ],
    stack: 'Python, JPL Horizons, HTML/JS',
  },
  {
    id: 'drishti', title: "Drishti (दृष्टि)", kind: "Live demo · Traffic AI", year: 2026, stats: [["6", "road-user types simulated"], ["2", "controllers: fixed vs AI"], ["IDM", "car-following model"]], summary: "An AI traffic-signal concept for Indian mixed traffic, with a simulator and a fixed-time twin to benchmark against.", accent: '#4fd0da', tagline: "Signal intelligence for Indian traffic, <em>on the cameras cities already own.</em>", media: ["drishti"], embed: true,
    role: 'AI Systems Architect',
    live: 'https://shrestha-droid.github.io/drishti-demo/',
    repo: 'https://github.com/shrestha-droid/drishti-demo',
    concept: 'A working concept for an AI traffic-signal system built for Indian mixed traffic: two-wheelers, autos, buses, cycles, pedestrians and stray cattle.',
    blocks: [
      ['Machine sight demo', [
        ['Clay-model city:', 'a lens reveals what the cameras and model see: sensor point clouds, semantic segments, queue and flow analytics.'],
        ['Fixed-time twin:', 'runs the same demand under a fixed plan so the AI controller can be compared head to head, plus an in-browser benchmark.']]],
      ['Simulator', [
        ['Microscopic sim:', 'left-hand traffic, PCU-weighted queues, IDM car-following, lane changes, pedestrians, red-light jumpers, helmet violations, cattle incidents.']]],
    ],
    stack: 'JavaScript, WebGL, custom traffic simulator',
  },
  {
    id: 'bheed-drishti', title: "Bheed Drishti (भीड़ दृष्टि)", kind: "Digital twin · Crowd safety", year: 2026, stats: [["2", "twins, one crowd"], ["1000s", "of simulated pilgrims"], ["2027", "Simhastha Kumbh"]], summary: "A crowd-safety twin of a temple town: a fixed barricade plan against an AI controller, on the same crowd.", accent: '#e8731a', tagline: "A crowd-safety digital twin <em>for mass gatherings.</em>", media: ["bheed-drishti"], embed: true,
    role: 'AI Systems Architect', repo: 'https://github.com/shrestha-droid/Bheed-Drishti',
    live: 'https://shrestha-droid.github.io/Bheed-Drishti/',
    concept: 'A crowd-safety digital twin for mass gatherings. A clay model of a temple town filled with thousands of simulated pilgrims, run twice side by side from the same arrivals: one on a fixed barricade plan, one run by an AI controller that watches density, forecasts it and routes the crowd.',
    blocks: [
      ['The twin', [
        ['Town model:', 'ghats, narrow lanes, a footbridge, barricades and gates, a railway station, a bus stand, a sadhu camp.'],
        ['A/B run:', 'identical crowd and arrivals, so the difference is the controller and nothing else.']]],
      ['Context', [
        ['Built for:', 'police, district administrations, disaster-management authorities and temple trusts. Next deadline: the 2027 Nashik-Trimbakeshwar Simhastha Kumbh.'],
        ['Ships as:', 'a static site, or one self-contained HTML file.']]],
    ],
    stack: 'TypeScript, Vite, WebGL',
  },
  {
    id: 'ring0', title: "RING0", kind: "Web app · Education", year: 2026, stats: [["6", "CPU schedulers"], ["3", "compared side by side"], ["1 link", "shares any scenario"]], summary: "An interactive OS simulator for scheduling, paging, deadlocks and synchronization, with shareable scenarios.", accent: '#ffb547', tagline: "Operating systems, <em>made visible.</em>", media: ["ring0", "ring0-demo"], embed: true,
    role: 'Full-Stack Dev & Interaction Design', live: 'https://shrestha-droid.github.io/ring0/', repo: 'https://github.com/shrestha-droid/ring0',
    concept: 'Operating systems, made visible. An interactive simulator for the parts of an OS course that are hard to see on a whiteboard. Rewind time, compare algorithms on the same workload, and share any scenario as a link.',
    blocks: [
      ['Modules', [
        ['CPU scheduler:', 'FCFS, SJF, SRTF, Round Robin, Priority with aging, MLFQ. Gantt chart with a lane per process, scrubbing, and a three-way compare mode.'],
        ['Virtual memory, deadlock, sync:', 'page replacement algorithms, deadlock detection and synchronization scenarios.']]],
    ],
    stack: 'TypeScript, GitHub Pages',
  },
  {
    id: 'mend', title: "MEND", kind: "Interactive explainer · WebAssembly", year: 2026, stats: [["RS(255,191)", "the code"], ["32", "byte errors fixed per block"], ["C++ → WASM", "decoder in the browser"]], summary: "Scratch an image and watch a C++/WASM Reed-Solomon decoder repair it, byte by byte.", accent: '#5defb0', tagline: "Data breaks. <em>Mathematics mends it.</em>", media: ["mend", "mend-demo"], embed: true,
    role: 'Full-Stack Dev & C++/WASM', live: 'https://mend-azure.vercel.app',
    concept: 'A scroll-driven, interactive explainer of Reed-Solomon error correction. You scratch an image with your cursor, and a decoder written in C++ and compiled to WebAssembly finds every damaged byte and repairs it, step by step, on screen.',
    blocks: [
      ['Real, not animated', [
        ['RS(255,191):', 'a genuine encode, corrupt, decode loop. Pick a sample, upload an image or type a message and watch it split into blocks and heal.'],
        ['Stack:', 'C++ decoder compiled with Emscripten to WebAssembly.']]],
    ],
    stack: 'C++, WebAssembly, TypeScript, Vercel',
  },
  {
    id: 'ncii-shield', title: "NCII Shield", kind: "Privacy engineering · Live demo", year: 2026, stats: [["0", "images leave the device"], ["≤ 10", "Hamming distance to match"], ["8", "video frames sampled"]], summary: "Client-side perceptual hashing and BK-tree matching for takedowns, with the victim confirming every match.", accent: '#ff4d8d', tagline: "Take it down <em>without ever handing it over.</em>", media: ["ncii-shield"], embed: true,
    role: 'Backend & Privacy Engineering', repo: 'https://github.com/shrestha-droid/ncii-shield',
    live: 'https://shrestha-droid.github.io/ncii-shield/',
    concept: 'Client-side perceptual hashing plus BK-tree matching scaffold for takedowns of non-consensual intimate imagery. The image never leaves the victim\'s device; only a hash does.',
    blocks: [
      ['Flow', [
        ['Local hashing:', 'the browser dHashes files itself (video as 8 sampled frames) and sends hex only.'],
        ['Matching:', 'a worker matches ingested hashes with a BK-tree (Hamming distance 10 or less).'],
        ['Consent gate:', 'a match stays pending until the registered user confirms; only then is a notice drafted (IT Rules 3(2)(b)), and sending is a dry run.']]],
    ],
    stack: 'Python (FastAPI), Next.js, BK-tree; live demo is a static, in-browser port',
  },
  {
    id: 'friday', title: 'Friday', kind: 'Desktop assistant · Local-first AI', year: 2026, stats: [["~90%", "less CPU on the HUD"], ["Gemini 2.5", "Flash, with tool calling"], ["Menu bar", "always-on daemon"]],
    summary: 'A local-first AI assistant that runs native system commands through a background Python daemon, behind a WebGL holographic interface.',
    accent: '#ff2a2a', tagline: "A local-first AI <em>that can run your machine.</em>", media: ["friday"], embed: false, role: 'AI Systems Architect', repo: 'https://github.com/shrestha-droid/Friday-AI-Assistant',
    concept: 'A local-first, OS-integrated AI operating assistant with a custom WebGL holographic interface. It gets out of the browser sandbox to run native system commands through a background Python daemon.',
    blocks: [
      ['Architecture', [
        ['Backend:', 'Python 3, FastAPI, Uvicorn (async REST and WebSocket API).'],
        ['LLM:', 'Google GenAI SDK with Gemini 2.5 Flash.'],
        ['Frontend:', 'HTML, CSS, vanilla JS and Three.js. OS integration through rumps, subprocess and psutil.']]],
      ['Capabilities', [
        ['OS-level tool calling:', 'runs terminal commands and reads local files on its own.'],
        ['Multi-modal I/O:', 'voice input, a glassmorphic CLI and drag-and-drop context. Lives in the macOS menu bar as a background daemon.']]],
      ['Engineering notes', [
        ['Sandbox escape:', 'a localhost:8000 bridge connects browser Web Speech APIs to a Python process with system access.'],
        ['Tool-calling loop:', 'strict function calling through the Gemini SDK, with terminal output fed back into the model context.'],
        ['Rendering cost:', 'replaced per-frame vertex displacement with nested matrix rotations, cutting CPU use by about 90%.']]],
    ],
    stack: 'Python, FastAPI, Gemini 2.5, Three.js, macOS',
  },
  {
    id: 'vault-v1', title: 'Zero-Trust Vault (v1)', kind: 'Web app · Cryptography', year: 2026, stats: [["AES-256", "GCM"], ["Argon2id", "in WebAssembly"], ["Air-gap", "mode"]],
    summary: 'The first vault: a client-side cryptographic app with Shamir key-shattering and an air-gap mode. Rebuilt as v2.',
    accent: '#3b82f6', tagline: "Distributed <em>secure storage.</em>", media: ["vault-v1"], embed: true, role: 'Security Architecture & Full-Stack Dev', live: 'https://vault-hazel-gamma.vercel.app',
    concept: 'A client-side cryptographic app capable of full offline use, built so the server never holds plaintext. It combines WebAssembly key derivation with Shamir\'s Secret Sharing to keep custody of the data with the user.',
    blocks: [
      ['Architecture', [
        ['Core:', 'JavaScript (ES6+), HTML5 and DOM security.'],
        ['Cryptography:', 'WebCrypto API and WebAssembly.'],
        ['Infrastructure:', 'Supabase (PostgreSQL) with strict row-level security.']]],
      ['Crypto and protocols', [
        ['AES-256-GCM and Argon2id:', 'memory-hard key derivation in WASM to resist GPU brute force.'],
        ['Key shattering:', 'Shamir\'s Secret Sharing splits master keys across physical shards.'],
        ['Air-gap mode:', 'severs telemetry and keeps data in local storage only.']]],
      ['Hardening', [
        ['Row-level security:', 'database reads and writes are bound to authenticated JSON Web Tokens.'],
        ['DOM hardening:', 'strict CSP headers against XSS and extension injection.'],
        ['Binary round-trip:', 'a custom serializer encrypts raw binary (C++, PDF) as Base64 and rebuilds the exact bytes on decrypt.']]],
    ],
    stack: 'JavaScript, WebCrypto, WebAssembly, Supabase',
  },
];
