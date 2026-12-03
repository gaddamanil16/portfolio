/**
 * ✏️  Projects. `featured: true` ones appear on the home page.
 * `category` splits the Projects page into "Professional" (work systems from the résumé, internal to
 * Bell / Infosys, so no public links) and "Personal" (side projects and experiments).
 * Repos that are private simply omit `repo`.
 */
export interface Project {
  name: string;
  description: string;
  tech: string[];
  category: 'professional' | 'personal';
  org?: string;
  repo?: string;
  demo?: string;
  year: string;
  status: 'live' | 'wip' | 'experiment' | 'archived';
  featured?: boolean;
}

const gh = (name: string) => `https://github.com/gaddamanil16/${name}`;

export const projects: Project[] = [
  // ---------- Personal ----------
  { name: 'BuildMyLife', category: 'personal', description: 'A free, public tool that maps education paths to the career streams they open up, so students can visualise where a degree can take them. Built with a focus on India.', tech: ['Career mapping', 'Data visualisation', 'Education'], demo: 'https://thelittlestoryteller.click/', year: 'now', status: 'live', featured: true },
  { name: 'dealscout', category: 'personal', description: 'Shopping deal finder: a Google ADK agent that uses OpenRouter models and an MCP server to hunt for the best price.', tech: ['Google ADK', 'OpenRouter', 'MCP', 'Python'], repo: gh('dealscout'), year: 'now', status: 'wip', featured: true },
  { name: 'local-ai-observability', category: 'personal', description: 'Observability for AI workloads that runs entirely on your own machine: containers plus locally hosted LLMs, no data leaves the laptop.', tech: ['Containers', 'Local LLMs', 'Observability', 'Python'], repo: gh('local-ai-observability'), year: 'now', status: 'wip', featured: true },
  { name: 'stock-tracker', category: 'personal', description: 'Tracks stock prices in real time and fires alerts when they move.', tech: ['Python', 'Real-time data', 'Alerts'], repo: gh('stock-tracker'), year: 'now', status: 'live' },
  { name: 'football-analytics', category: 'personal', description: 'Football experiments: fan sentiment analysis from tweets, transfer-market valuation models and team metrics analysis.', tech: ['Python', 'NLP', 'Regression', 'Jupyter'], repo: gh('TransferMarketValuation'), year: 'experiment', status: 'experiment' },
  { name: 'tennis-analytics', category: 'personal', description: 'Tennis experiments: patterns of play and match outcome forecasting.', tech: ['Python', 'Forecasting', 'Sports analytics'], year: 'experiment', status: 'experiment' },
  { name: 'cricket-analytics', category: 'personal', description: 'Cricket experiments around the IPL: player valuation, plus metrics to forecast match wins and player performance.', tech: ['Python', 'Forecasting', 'Valuation models'], year: 'experiment', status: 'experiment' },
  { name: 'portfolio', category: 'personal', description: 'This site: a VS Code-style portfolio built with Astro and deployed on Vercel.', tech: ['Astro', 'TypeScript', 'Vercel'], repo: gh('portfolio'), year: 'now', status: 'live' },

  // ---------- Professional ----------
  { name: 'sre-agent', category: 'professional', org: 'Bell', description: 'Enterprise-wide multi-agent orchestration platform for autonomous incident triage and resolution across 10 teams; MTTR down 30%+.', tech: ['Google ADK', 'OpenShift', 'GCP', 'OpenTelemetry'], year: '2019–now', status: 'live', featured: true },
  { name: 'rag-knowledge-retrieval', category: 'professional', org: 'Bell', description: 'High-scale RAG architecture over code-indexed repositories with an automated feedback loop; +50% agent accuracy on 200+ production incidents.', tech: ['RAG', 'Vector DBs', 'LLMs'], year: '2019–now', status: 'live' },
  { name: 'streaming-pipelines', category: 'professional', org: 'Bell', description: 'Distributed pipelines processing 30K+ msgs/sec with real-time data quality & freshness checks; saves $250K annually.', tech: ['Kafka', 'Spark', 'Airflow'], year: '2019–now', status: 'live' },
  { name: 'forecasting-anomaly-detection', category: 'professional', org: 'Bell', description: 'Large-scale time-series forecasting and anomaly detection (transformer-based and probabilistic) for proactive capacity planning.', tech: ['Python', 'Transformers', 'Time-series'], year: '2019–now', status: 'live' },
  { name: 'agent-platform-ci-cd', category: 'professional', org: 'Bell', description: 'CI/CD standards and spec-driven guardrail / audit-logging templates for releasing agents, skills and prompts to 10+ teams.', tech: ['GitLab', 'OpenShift', 'GCP'], year: '2019–now', status: 'live' },
  { name: 'toyota-inventory-backend', category: 'professional', org: 'Infosys · Toyota Motors Europe', description: 'High-concurrency Spring Boot backend and real-time data sync for an inventory management platform.', tech: ['Java', 'Spring Boot', 'SQLJ'], year: '2015–2017', status: 'archived' },
];
