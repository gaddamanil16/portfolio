/** ✏️  Achievements shown as unlockable badges. Sourced from the résumé. */
export interface Achievement {
  title: string;
  description: string;
  icon: string; // any emoji or short glyph
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  date?: string; // YYYY-MM
  unlocked: boolean; // false = shown as a locked "???" badge (fun teaser)
}

export const achievements: Achievement[] = [
  { title: '4× Bell Merit Gold Award', description: 'Recipient of 4 Bell Merit Gold Awards for a leading role in successful automation initiatives and execution at Bell Canada.', icon: '🏅', rarity: 'legendary', unlocked: true },
  { title: 'Graduate Excellence Fellowship', description: 'Awarded by McGill University.', icon: '🎓', rarity: 'epic', date: '2017-09', unlocked: true },
  { title: 'MTTR −30%', description: 'SRE Agent cut mean-time-to-resolution by over 30% across 10 teams.', icon: '⚡', rarity: 'epic', unlocked: true },
  { title: 'Agent Accuracy +50%', description: 'RAG feedback loop boosted agent accuracy by 50% across 200+ live production incidents.', icon: '🎯', rarity: 'rare', unlocked: true },
  { title: '$250K Saved / Year', description: 'Real-time data quality & freshness frameworks reduced remediation costs by $250K annually.', icon: '💰', rarity: 'rare', unlocked: true },
  { title: '30K msgs/sec', description: 'Engineered streaming pipelines processing 30K+ messages per second.', icon: '🌊', rarity: 'rare', unlocked: true },
  { title: '???', description: 'Locked — more to come.', icon: '🔒', rarity: 'legendary', unlocked: false },
];
