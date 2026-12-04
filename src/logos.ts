import type * as Icons from './brand-icons'
import camelPng from './assets/logos/camel.png'
import cloudwatchPng from './assets/logos/cloudwatch.png'
import devinPng from './assets/logos/devin.png'
import oraclePng from './assets/logos/oracle.png'
import servicenowPng from './assets/logos/servicenow.png'

export type IconKey = keyof typeof Icons

/**
 * A tool shown with its logo: a vector mark from the generated icon set,
 * a supplied raster logo (`img`, 64 px square in src/assets/logos), or a
 * lettered tile for brands with neither, so nothing is drawn from memory.
 */
export type Tool = { name: string; icon?: IconKey; mono?: string; img?: string }

const t = (name: string, icon?: IconKey, mono?: string): Tool => ({ name, icon, mono })
const img = (name: string, src: string): Tool => ({ name, img: src })

export const tools = {
  java: t('Java', 'diJava'),
  python: t('Python', 'siPython'),
  go: t('Go', 'siGo'),
  sql: t('SQL', undefined, 'SQL'),
  javascript: t('JavaScript', 'siJavascript'),
  react: t('React', 'siReact'),
  springBoot: t('Spring Boot', 'siSpringboot'),
  springCloud: t('Spring Cloud', 'siSpring'),
  springSecurity: t('Spring Security', 'siSpringsecurity'),
  springData: t('Spring Data JPA', 'siSpring'),
  hibernate: t('Hibernate', 'siHibernate'),
  fastapi: t('FastAPI', 'siFastapi'),
  camel: img('Apache Camel', camelPng),
  kafka: t('Apache Kafka', 'siApachekafka'),
  apigee: t('Apigee', undefined, 'AG'),
  cxf: t('Apache CXF', undefined, 'CXF'),
  oracle: img('Oracle', oraclePng),
  postgres: t('PostgreSQL', 'siPostgresql'),
  mongodb: t('MongoDB', 'siMongodb'),
  redis: t('Redis', 'diRedis'),
  qdrant: t('Qdrant', 'siQdrant'),
  kubernetes: t('Kubernetes', 'siKubernetes'),
  openshift: t('OpenShift', 'siRedhatopenshift'),
  docker: t('Docker', 'siDocker'),
  jenkins: t('Jenkins', 'siJenkins'),
  tekton: t('Tekton', 'siTekton'),
  harness: t('Harness', undefined, 'HN'),
  maven: t('Maven', 'siApachemaven'),
  git: t('Git', 'siGit'),
  aws: t('AWS', 'diAws'),
  gcp: t('Google Cloud', 'siGooglecloud'),
  grafana: t('Grafana', 'siGrafana'),
  splunk: t('Splunk', 'siSplunk'),
  elastic: t('ELK', 'siElastic'),
  cloudwatch: img('CloudWatch', cloudwatchPng),
  servicenow: img('ServiceNow', servicenowPng),
  otel: t('OpenTelemetry', 'siOpentelemetry'),
  junit: t('JUnit 5', 'siJunit5'),
  mockito: t('Mockito', undefined, 'MO'),
  sonar: t('SonarQube', 'siSonarqubeserver'),
  snyk: t('Snyk', 'siSnyk'),
  jwt: t('OAuth2, JWT, mTLS', 'siJsonwebtokens'),
  langchain: t('LangChain', 'siLangchain'),
  langgraph: t('LangGraph', 'siLanggraph'),
  ollama: t('Ollama', 'siOllama'),
  pydantic: t('Pydantic', 'siPydantic'),
  claude: t('Claude Code', 'siClaude'),
  copilot: t('GitHub Copilot', 'siGithubcopilot'),
  devin: img('Devin', devinPng),
} satisfies Record<string, Tool>

export const companyLogo: IconKey = 'siTcs'

/** The strip under the hero: the core of the day job first. */
export const marquee: Tool[] = [
  tools.java,
  tools.springBoot,
  tools.kafka,
  tools.aws,
  tools.react,
  tools.camel,
  tools.redis,
  tools.postgres,
  tools.oracle,
  tools.mongodb,
  tools.kubernetes,
  tools.openshift,
  tools.docker,
  tools.jenkins,
  tools.grafana,
  tools.splunk,
  tools.junit,
  tools.python,
  tools.fastapi,
  tools.langgraph,
  tools.qdrant,
  tools.claude,
]

export const toolbox: { group: string; items: Tool[] }[] = [
  { group: 'Languages', items: [tools.java, tools.python, tools.go, tools.sql] },
  {
    group: 'Backend',
    items: [
      tools.springBoot,
      tools.springCloud,
      tools.springSecurity,
      tools.springData,
      tools.hibernate,
      tools.fastapi,
    ],
  },
  { group: 'Frontend', items: [tools.react, tools.javascript] },
  { group: 'Integration', items: [tools.camel, tools.kafka, tools.apigee, tools.cxf] },
  { group: 'Data', items: [tools.oracle, tools.postgres, tools.mongodb, tools.redis, tools.qdrant] },
  {
    group: 'Cloud and delivery',
    items: [
      tools.aws,
      tools.kubernetes,
      tools.openshift,
      tools.docker,
      tools.jenkins,
      tools.tekton,
      tools.harness,
      tools.maven,
      tools.git,
      tools.gcp,
    ],
  },
  {
    group: 'Observability and operations',
    items: [tools.cloudwatch, tools.grafana, tools.splunk, tools.elastic, tools.otel, tools.servicenow],
  },
  { group: 'Quality and security', items: [tools.junit, tools.mockito, tools.jwt, tools.sonar, tools.snyk] },
  {
    group: 'AI tooling',
    items: [tools.langchain, tools.langgraph, tools.ollama, tools.pydantic, tools.claude, tools.copilot, tools.devin],
  },
]

let cache: typeof Icons | null = null
let pending: Promise<typeof Icons> | null = null
const listeners = new Set<() => void>()

/** Brand paths live in their own chunk so they never delay the first paint. */
export function loadIcons() {
  pending ??= import('./brand-icons').then((mod) => {
    cache = mod
    listeners.forEach((l) => l())
    return mod
  })
  return pending
}
export const iconStore = {
  subscribe(l: () => void) {
    listeners.add(l)
    void loadIcons()
    return () => listeners.delete(l)
  },
  get: () => cache,
}

/** Relative luminance of a hex colour, 0 (black) to 1 (white). */
export function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
