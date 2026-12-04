import type { ServiceId } from './chaos'
import type { tools as ToolMap } from './logos'

/**
 * Every piece of personal content on the site lives in this file.
 * Edit here; components only render what is below.
 * Source: Resume_Mrinmoy_Kumar_Das.pdf and the project repositories on GitHub.
 */

export const profile = {
  name: 'Mrinmoy Kumar Das',
  shortName: 'Mrinmoy',
  role: 'Senior Software Engineer',
  company: 'TCS',
  companyFull: 'Tata Consultancy Services',
  years: '7+ years',
  location: 'Chennai, India',
  intro:
    'I’m a senior software engineer with 7+ years at TCS on Citi’s fraud, disputes and payments systems. I build backend services on AWS, integrations, React frontends and AI features that keep working when things fail.',
  availability: 'Open to senior backend and AI engineering roles',
  rolesSought:
    'I’m looking for senior software engineering roles in backend, Java and AI: services, integrations, LLM features and the reliability work around them. Based in Chennai, open to remote.',
  email: 'mrinmoy03das@gmail.com',
  github: 'https://github.com/iam-mkd',
  githubUser: 'iam-mkd',
  linkedin: 'https://www.linkedin.com/in/mrinmoy-kumar-das-749a32121',
  resume: '/Mrinmoy-Kumar-Das-Resume.pdf',
}

/* ───────────────────────── What I build ───────────────────────── */

export type Track = {
  title: string
  body: string
  proof: { value: string; label: string }
  tools: (keyof typeof ToolMap)[]
  /** The simulated service whose faults this track reacts to. */
  service: ServiceId
}

export const tracks: Track[] = [
  {
    title: 'Backend systems',
    body: 'Secure Spring Boot microservices, REST and SOAP APIs, Kafka event-driven services and React frontends for Citi’s fraud, disputes and payments work.',
    proof: { value: '21', label: 'microservices, 100% of fraud and dispute cases automated' },
    tools: ['java', 'springBoot', 'kafka', 'react'],
    service: 'work',
  },
  {
    title: 'Reliability and platform',
    body: 'Production that stays calm: 7 internet-facing services on AWS, JVM tuning, circuit breakers and fallbacks, and canary and blue-green releases on Kubernetes and OpenShift.',
    proof: { value: '30+', label: 'production releases coordinated a year' },
    tools: ['aws', 'kubernetes', 'openshift', 'jenkins'],
    service: 'exp',
  },
  {
    title: 'AI engineering',
    body: 'Production RAG, agent evaluation and LLM tooling that is tested like any other code, with fallbacks when the model fails.',
    proof: { value: '28 → 24', label: 'minutes per dispute call with a RAG service' },
    tools: ['python', 'langgraph', 'qdrant', 'fastapi'],
    service: 'ai',
  },
]

/** Before/after bars. Widths are percentages of the larger value. */
export const impact = [
  {
    value: '−48.7%',
    label: 'memory in a production rules service',
    before: { width: 100, label: '100%' },
    after: { width: 51.3, label: '51.3%' },
    note: 'Metaspace exhaustion caused about 3 restarts a month; now none.',
  },
  {
    value: '−50%',
    label: 'latency on six rule services',
    before: { width: 100, label: 'JBoss' },
    after: { width: 50, label: 'Boot' },
    note: 'Moved from JBoss to Spring Boot with Kogito. 85% faster startup.',
  },
  {
    value: '+42%',
    label: 'throughput on the same services',
    before: { width: 70.4, label: '1.00×' },
    after: { width: 100, label: '1.42×' },
    note: 'Async processing, lazy loading and JVM tuning.',
  },
  {
    value: '28 → 24',
    label: 'minutes per dispute call',
    before: { width: 100, label: '28 min' },
    after: { width: 85.7, label: '24 min' },
    note: 'A production RAG service I built end to end, frontend included.',
  },
]

/* ───────────────────────── Experience ───────────────────────── */

export type CaseStudy = {
  title: string
  metric: { value: string; label: string }
  system: string
  constraint: string
  change: string
  result: string
}

export const role = {
  company: 'Tata Consultancy Services',
  title: 'Senior Engineer (IT Analyst)',
  period: 'Jun 2019 – present',
  start: '2019-06',
  client: 'Citigroup, US Credit Retail Services',
  location: 'Chennai',
  summary:
    'Seven years across the full development life cycle, building secure Spring Boot microservices, REST APIs, Kafka event-driven services and React frontends for Citi’s fraud, disputes and payments work, including 7 internet-facing services on AWS.',
}

/** Résumé figures for the counters at the top of Experience. */
export const stats = [
  { value: 21, label: 'Spring Boot microservices built and maintained' },
  { value: 7, label: 'internet-facing services running on AWS' },
  { value: 30, suffix: '+', label: 'production releases coordinated a year' },
  { value: 13, label: 'engineers mentored as team lead' },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Stopped a rules service from restarting in production',
    metric: { value: '48.7%', label: 'less memory, 0 forced restarts' },
    system: 'A production Drools rules service.',
    constraint: 'Metaspace exhaustion forced about 3 production restarts a month.',
    change:
      'Restructured the rules hierarchically, removed redundant rule evaluations, fixed fact lifecycle management and tuned G1GC.',
    result: 'Memory use dropped 48.7% and the recurring restarts stopped.',
  },
  {
    title: 'Moved six rule services off JBoss onto Spring Boot',
    metric: { value: '50%', label: 'lower latency, 42% more throughput' },
    system: 'Six Drools/KIE rule services running on JBoss EAP and WildFly.',
    constraint: 'Slow startup and slow deployments on the JBoss and WildFly application servers.',
    change:
      'Migrated them to Spring Boot on Java 17/21 with Kogito, asynchronous processing, lazy loading and JVM tuning.',
    result: '85% faster startup and deployments, 50% lower latency and 42% higher throughput.',
  },
  {
    title: 'Cut dispute call time with a production RAG service',
    metric: { value: '28 → 24 min', label: 'average call, about 14% shorter' },
    system: 'Reporting for lost/stolen card and dispute cases, handled on customer calls.',
    constraint: 'These calls averaged 28 minutes each.',
    change:
      'Built the entire backend of a production RAG reporting service: document chunking, embeddings in a Qdrant vector database, retrieval and context injection, and the model selection and deployment decisions. Delivered its React frontend with GitHub Copilot.',
    result: 'Average call time for these cases fell from 28 to 24 minutes.',
  },
]

export const alsoOwned: string[] = [
  'Moved 100% of fraud and dispute cases off manual back-office work onto application workflows by designing Spring Boot REST APIs and backend services across 21 microservices, several built from scratch.',
  'Built and run 7 internet-facing services on AWS, working across EC2, EKS, Lambda, S3 and CloudWatch, alongside Kubernetes and OpenShift.',
  'Coordinate 30+ production releases a year with canary, blue-green, rolling and feature-flag deployments to Kubernetes and OpenShift through Jenkins, Harness and Tekton, with JUnit/Mockito test gates and ServiceNow change and incident management.',
  'Hardened integrations with downstream banking systems (Apache Camel, CXF, Apigee, Spring Security, Spring Cloud) with retries, timeouts, circuit breakers and fallbacks, and Kafka events for event-driven processing.',
  'Mentored 13 engineers as team technical lead: reviewing and approving pull requests, setting coding standards, guiding implementation design and leading estimations in grooming.',
  'Brought AI coding assistants into daily engineering: enterprise-approved GitHub Copilot and Devin for code generation, refactoring, tests, debugging, root-cause analysis and code review, with output validated through peer review, automated testing and internal security policy.',
]

export const credentials = [
  { label: 'B.Tech, Computer Science and Engineering', detail: 'SRM University, Chennai, 2019' },
  {
    label: 'Google Cloud skill badge',
    detail: 'Develop Serverless Applications on Cloud Run',
    url: 'https://www.credly.com/badges/9157ea15-c81b-41aa-a7f1-a1b2156e3468/public_url',
  },
]

/* ───────────────────────── Projects ───────────────────────── */

export type Detail = { heading: string; body: string }

export type ProofRow = { label: string; value: number; max: number }

export const scoutflow = {
  name: 'ScoutFlow',
  language: 'Python',
  summary:
    'An agent that turns “best DDR5 deals under ₹50,000” into its own tool calls, typed product records and a recommendation grounded in scraped prices. Runs on a local model through Ollama, with Groq or Gemini as fallback.',
  proof: {
    title: 'Live model, cases passed per category',
    rows: [
      { label: 'Intent and constraints', value: 8, max: 8 },
      { label: 'Ranking and value score', value: 6, max: 6 },
      { label: 'Tool selection', value: 2, max: 6 },
      { label: 'Edge cases', value: 1, max: 4 },
      { label: 'Grounding in scraped prices', value: 1, max: 6 },
    ] as ProofRow[],
    conclusion:
      'The live agent reads intent and ranks products correctly every time, but quotes exact prices in only 1 of 6 grounding cases. Catching that gap is what the 30-case suite is for.',
    note: '18 of 30 cases pass end to end with a live model. Offline, with recorded fixtures, all 30 pass, which checks the graders and ranking logic rather than the model.',
  },
  stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Ollama', 'Groq', 'Pydantic'],
  repo: 'https://github.com/iam-mkd/ScoutFlow',
  evalLink: {
    label: 'ScoutFlow evaluation suite on GitHub',
    href: 'https://github.com/iam-mkd/ScoutFlow#-deterministic-golden-evaluation-suite',
  },
  details: [
    {
      heading: 'The agent picks its tools',
      body: 'Given a task, it decides between search, product details, comparison, scraping and RAG search. Results are extracted into a validated Pydantic model instead of handing raw HTML to the model.',
    },
    {
      heading: 'Value, not lowest price',
      body: 'A deterministic score weighs speed, CAS latency, capacity, rating and review confidence against price per GB, so a cheap 8 GB stick never wins “best deal”. Desktop and laptop memory are told apart so recommendations always fit.',
    },
    {
      heading: 'What the 30 cases cover',
      body: 'Intent and constraint extraction (8), tool selection and argument hygiene (6), ranking and value scoring (6), grounding against scraped prices (6), and edge cases like a ₹100 budget or conflicting constraints (4).',
    },
    {
      heading: 'Staying up under rate limits',
      body: 'Bounded retries and a model fallback handle 429 responses, and ingestion and question answering run as separate RAG pipelines over ChromaDB.',
    },
  ] as Detail[],
}

export const worldtree = {
  name: 'WorldTree',
  language: 'Go',
  summary:
    'Gives every parallel AI coding agent its own local runtime, not just its own git worktree. One Go binary turns any docker-compose project into an isolated world: collision-free ports, its own Postgres and Redis, and cleanup that survives crashes. Released as v0.1.0.',
  report: {
    caption: 'Two agents, one app: output from the README',
    lines: [
      { text: '$ worldtree up ../agent-a', tone: 'cmd' },
      { text: 'world 094eee10 ready: project wt-agent-a-094eee10', tone: 'ok' },
      { text: '  postgres  *:29727 -> container 5432/tcp', tone: 'plain' },
      { text: '$ worldtree up ../agent-b', tone: 'cmd' },
      { text: 'world 685b5880 ready: project wt-agent-b-685b5880', tone: 'ok' },
      { text: '  postgres  *:27750 -> container 5432/tcp', tone: 'plain' },
      { text: '$ worldtree doctor --prove', tone: 'cmd' },
      { text: 'postgres  ok  a token written in each is absent in the other', tone: 'plain' },
      { text: 'isolation proved for 2 world(s)', tone: 'ok' },
    ] as { text: string; tone: 'cmd' | 'ok' | 'plain' }[],
    note: 'Without it, the second agent fails on a taken container name or port 5432, or silently shares the first agent’s database and runs its migrations against the wrong schema.',
  },
  stack: ['Go', 'Docker Compose', 'PostgreSQL', 'Redis', 'GoReleaser', 'GitHub Actions'],
  repo: 'https://github.com/iam-mkd/WorldTree',
  install: 'brew install iam-mkd/tap/worldtree',
  details: [
    {
      heading: 'Your compose files are never modified',
      body: 'It reads the resolved project from docker compose config and generates an override: fixed container names are dropped, every published port is swapped for a leased one, and each world gets its own compose project, networks and volumes.',
    },
    {
      heading: 'Ports that really are free',
      body: 'Ports come from a file-locked per-user registry, and each one is probe-bound on 127.0.0.1, ::1, 0.0.0.0 and :: first, because Docker will publish [::]:5432 while a native Postgres holds 0.0.0.0:5432.',
    },
    {
      heading: 'Crash-safe and provable',
      body: 'A world is recorded before anything is created, and every step of up is idempotent; tests kill it after each step and check that a re-run converges. gc cleans up after killed runs and deleted worktrees, and doctor --prove writes a token into each world’s Postgres and Redis and checks no other world sees it.',
    },
    {
      heading: 'Honest about its limits',
      body: 'It refuses what it cannot isolate (host networking, pinned subnets, static IPs) instead of pretending, and it prevents accidental collisions between cooperating agents; it is not a sandbox. CI runs lint, unit tests on Linux, macOS and Windows, and real-Docker integration tests.',
    },
  ] as Detail[],
}

export const runweave = {
  name: 'RunWeave',
  language: 'Python',
  summary:
    'A test harness for AI agents: evals with pass-rate gates, load tests, seeded provider faults and version comparisons. Runs locally and offline, no API key. Released as v0.1 on PyPI.',
  report: {
    caption: 'Example output from the RunWeave docs',
    lines: [
      { text: '$ runweave eval', tone: 'cmd' },
      { text: 'word-count on smoke: 4/4 cases passed (100%), p95 2.8 ms, 0 tokens, $0', tone: 'ok' },
      { text: 'Gates passed.', tone: 'ok' },
      { text: '$ runweave bench', tone: 'cmd' },
      { text: 'faults none, concurrency 1:  164.5 runs/s, p95 1.2 ms, 0/32 failed', tone: 'plain' },
      { text: 'faults none, concurrency 4:  173.85 runs/s, p95 2.9 ms, 0/32 failed', tone: 'plain' },
      { text: 'faults none, concurrency 16: 151.12 runs/s, p95 9.9 ms, 0/32 failed', tone: 'plain' },
    ] as { text: string; tone: 'cmd' | 'ok' | 'plain' }[],
    note: 'A failed gate exits 1, so the pull request fails. RunWeave’s own regression gate runs 13 offline cases and 68 assertions.',
  },
  stack: ['Python', 'FastAPI', 'asyncio', 'PostgreSQL', 'OpenTelemetry', 'React'],
  repo: 'https://github.com/iam-mkd/RunWeave',
  install: 'uv tool install runweave',
  details: [
    {
      heading: 'What it checks',
      body: 'Each eval case asserts on output, schema, tools called, latency and cost. With a baseline, any case that passed before and fails now fails the gate, even if the pass rate is still above the minimum.',
    },
    {
      heading: 'Faults and load',
      body: 'Seeded faults inject rate limits, 5xx errors, timeouts, cut-off streams and broken tool calls. Load tests sweep concurrency and report throughput, p95/p99, queue wait, event-loop lag and duplicate writes after lost responses.',
    },
    {
      heading: 'Bring any agent',
      body: 'A decorated Python function, any HTTP service, or the OpenAI Agents SDK, Claude Agent SDK and LangGraph. An LLM proxy replays fixtures so tests are free and deterministic.',
    },
  ] as Detail[],
}

export type MoreProject = {
  slug: string
  name: string
  language: 'Java' | 'Python'
  summary: string
  stack: string[]
  repo: string
  details: Detail[]
  example?: { label: string; code: string }[]
  link?: { label: string; href: string }
}

export const moreProjects: MoreProject[] = [
  {
    slug: 'url-shortener',
    name: 'URL Shortener',
    language: 'Java',
    summary:
      'Spring Boot service with Snowflake-style IDs, Base62 codes, a Redis-first redirect path, rate limiting and click analytics in MongoDB.',
    stack: ['Java 17', 'Spring Boot 3', 'MongoDB', 'Redis'],
    repo: 'https://github.com/iam-mkd/URL-Shortener',
    details: [
      {
        heading: 'When codes stay unique',
        body: 'A 64-bit ID is built from a timestamp, a worker ID and a per-millisecond sequence, then Base62-encoded. Codes stay unique as long as every running instance has its own worker ID and no instance’s clock moves backwards. Those are the two assumptions a deployment has to guarantee.',
      },
      {
        heading: 'Redirect path',
        body: 'Redirects read Redis first and fall back to MongoDB, which also stores click events and expires links through a TTL index. A Redis fixed-window limiter guards link creation.',
      },
    ],
  },
  {
    slug: 'log-analyser',
    name: 'Production Issue Analyser',
    language: 'Python',
    summary:
      'A FastAPI endpoint that turns an error and its logs into a summary, a severity and the next thing to check, with a schema-validated response.',
    stack: ['Python', 'FastAPI', 'Gemini API', 'Pydantic'],
    repo: 'https://github.com/iam-mkd/AI-Powered-Production-Issue-Analyser',
    details: [
      {
        heading: 'What goes to Gemini',
        body: 'Exactly the three fields you post (service, error and logs), unredacted, wrapped in a prompt that marks them as untrusted input rather than instructions. Nothing is stored. Strip credentials and customer data from logs before sending them.',
      },
    ],
    example: [
      {
        label: 'Request',
        code: `{
  "service": "payment-service",
  "error": "Database connection pool exhausted",
  "logs": "ERROR HikariPool-1 - Connection is not available"
}`,
      },
      {
        label: 'Response',
        code: `{
  "summary": "The payment service cannot acquire a PostgreSQL connection because pool capacity is exhausted.",
  "severity": "HIGH",
  "recommendation": "Inspect active sessions for leaked or long-running connections and review pool size against the PostgreSQL limit."
}`,
      },
    ],
  },
]

/* ───────────────────────── Recently ───────────────────────── */

export type Update = { date: string; title: string; body: string; url: string; source: 'GitHub' | 'LinkedIn' }

/** Curated, newest first. Add LinkedIn posts here with source: 'LinkedIn'. */
export const updates: Update[] = [
  {
    date: '2026-12-03',
    title: 'WorldTree v0.1.0 is out',
    body: 'A Go CLI that gives each parallel AI coding agent its own Docker Compose runtime: leased ports, its own Postgres and Redis, crash-safe cleanup and an isolation check. Install with Homebrew, go install or a release archive.',
    url: 'https://github.com/iam-mkd/WorldTree',
    source: 'GitHub',
  },
  {
    date: '2026-11-23',
    title: 'RunWeave now catches agents that write twice',
    body: 'When a response is lost after a write and the agent retries, the run often succeeds anyway. Load tests now count those duplicate writes, and evals can assert exactly-once effects.',
    url: 'https://github.com/iam-mkd/RunWeave',
    source: 'GitHub',
  },
  {
    date: '2026-11-20',
    title: 'RunWeave v0.1 is public',
    body: 'First public release: install with uv or pip, a quickstart that CI runs exactly as written, framework examples that run offline, and a desktop app around the workspace.',
    url: 'https://github.com/iam-mkd/RunWeave',
    source: 'GitHub',
  },
  {
    date: '2026-10-14',
    title: 'ScoutFlow gets a live-model benchmark',
    body: 'Added bounded retries and a fallback for 429 rate limits, and ran the 30-case suite against a live model as well as mocks. Intent and ranking pass; grounding prices exactly is the open problem.',
    url: 'https://github.com/iam-mkd/ScoutFlow',
    source: 'GitHub',
  },
]
