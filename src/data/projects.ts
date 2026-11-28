/**
 * ✏️  Projects. `featured: true` ones appear on the home page.
 * The résumé lists no side projects, so these are the work systems from it (internal to Bell — no public links).
 * TODO: add personal / open-source projects with repo + demo URLs.
 */
export interface Project {
  name: string;
  description: string;
  tech: string[];
  org?: string;
  repo?: string;
  demo?: string;
  year: string;
  status: 'live' | 'wip' | 'archived';
  featured?: boolean;
}

export const projects: Project[] = [
  { name: 'sre-agent', org: 'Bell', description: 'Enterprise-wide multi-agent orchestration platform for autonomous incident triage and resolution across 10 teams; MTTR down 30%+.', tech: ['Google ADK', 'OpenShift', 'GCP', 'OpenTelemetry'], year: '2019–now', status: 'live', featured: true },
  { name: 'rag-knowledge-retrieval', org: 'Bell', description: 'High-scale RAG architecture over code-indexed repositories with an automated feedback loop; +50% agent accuracy on 200+ production incidents.', tech: ['RAG', 'Vector DBs', 'LLMs'], year: '2019–now', status: 'live', featured: true },
  { name: 'streaming-pipelines', org: 'Bell', description: 'Distributed pipelines processing 30K+ msgs/sec with real-time data quality & freshness checks; saves $250K annually.', tech: ['Kafka', 'Spark', 'Airflow'], year: '2019–now', status: 'live', featured: true },
  { name: 'forecasting-anomaly-detection', org: 'Bell', description: 'Large-scale time-series forecasting and anomaly detection (transformer-based and probabilistic) for proactive capacity planning.', tech: ['Python', 'Transformers', 'Time-series'], year: '2019–now', status: 'live' },
  { name: 'agent-platform-ci-cd', org: 'Bell', description: 'CI/CD standards and spec-driven guardrail / audit-logging templates for releasing agents, skills and prompts to 10+ teams.', tech: ['GitLab', 'OpenShift', 'GCP'], year: '2019–now', status: 'live' },
  { name: 'toyota-inventory-backend', org: 'Infosys · Toyota Motors Europe', description: 'High-concurrency Spring Boot backend and real-time data sync for an inventory management platform.', tech: ['Java', 'Spring Boot', 'SQLJ'], year: '2015–2017', status: 'archived' },
];
