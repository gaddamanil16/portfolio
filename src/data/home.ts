/**
 * ✏️  Homepage storytelling sections (who I am, not just where I worked).
 * Impact numbers come straight from the résumé. Everything else is a first draft: edit the wording freely.
 */

/** "What I help businesses achieve": outcome first, tech second. */
export const impact = [
  {
    title: 'Resolve incidents faster',
    metric: '30%+',
    metricLabel: 'lower MTTR',
    body: 'Autonomous multi-agent systems triage and resolve production incidents, so engineers spend less time firefighting and more time building.',
    tags: ['Multi-agent AI', 'Google ADK', 'SRE automation'],
  },
  {
    title: 'Make AI accurate on your own data',
    metric: '50%',
    metricLabel: 'better agent accuracy',
    body: 'RAG over code and knowledge bases with a feedback loop that keeps improving, proven on 200+ real production incidents.',
    tags: ['RAG', 'Vector DBs', 'LLM evaluation'],
  },
  {
    title: 'Move data at scale, cheaply',
    metric: '$250K',
    metricLabel: 'saved every year',
    body: 'Streaming pipelines handling 30K+ messages per second with data quality and freshness checks built in.',
    tags: ['Kafka', 'Spark', 'Airflow'],
  },
  {
    title: 'See problems before they happen',
    metric: 'Proactive',
    metricLabel: 'capacity planning',
    body: 'Time-series forecasting and anomaly detection that flag trouble early, using transformer-based and probabilistic models.',
    tags: ['Forecasting', 'Anomaly detection', 'Python'],
  },
];

/** "What I like doing": the work I enjoy, in plain language. */
export const likes = [
  { title: 'Turning messy problems into systems', body: 'I like taking something people do by hand and making it reliable, observable and automatic.' },
  { title: 'Building things people can use', body: 'BuildMyLife is free and public because useful tools should not sit behind a paywall.' },
  { title: 'Learning in public', body: 'I write about what I learn on the blog and keep experiments running on the side.' },
  { title: 'Mentoring', body: 'Helping other engineers level up is some of the most rewarding work I do.' },
];

/** "My interests": football leads. */
export const interests = {
  headline: 'Football, and the numbers behind it.',
  body: [
    'I follow football closely, and I like asking what the data says about the game: what a player is really worth, how fans feel after a match, and what separates one team from another.',
    'It started as a way to practise machine learning on a topic I care about. It is now a habit of building small analytics experiments for football, tennis and cricket.',
  ],
  tags: ['Football', 'Tennis', 'Cricket', 'IPL', 'Sports analytics'],
};

/** Short strip of the technical toolbox shown on the home page. */
export const toolbox = ['Python', 'Java', 'Node.js', 'Google ADK', 'RAG', 'Kafka', 'Spark', 'Kubernetes', 'OpenShift', 'GCP', 'PostgreSQL', 'OpenTelemetry'];
