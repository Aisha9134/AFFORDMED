export interface Notification {
  ID: string;
  Type: 'Placement' | 'Result' | 'Event';
  Message: string;
  Timestamp: string;
}

export interface NotificationsResponse {
  notifications: Notification[];
}

const TYPE_WEIGHT: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function getPriorityScore(n: Notification, index: number): number {
  const typeWeight = TYPE_WEIGHT[n.Type] ?? 1;
  const tsMs = new Date(n.Timestamp).getTime();
  const recencyScore = tsMs / (1000 * 60 * 60 * 24 * 30);
  return typeWeight * 1000 + recencyScore + 1 / (index + 1);
}

export function getTopPriorityNotifications(
  notifications: Notification[],
  limit: number
): Notification[] {
  return [...notifications]
    .map((n, i) => ({ n, score: getPriorityScore(n, i) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ n }) => n);
}

export function relativeTime(ts: string): string {
  try {
    const diff = Date.now() - new Date(ts).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const d = Math.floor(h / 24);
    if (d < 30) return `${d}d ago`;
    return new Date(ts).toLocaleDateString();
  } catch {
    return ts;
  }
}

export const SAMPLE_NOTIFICATIONS: Notification[] = [
  { ID: 'd146095a-0d86-4a34-9e69-3900a14576bc', Type: 'Result',    Message: 'mid-sem results published',          Timestamp: '2026-04-22T17:51:30' },
  { ID: 'b283218f-ea5a-4b7c-93a9-1f2f240d64b0', Type: 'Placement', Message: 'CSX Corporation hiring',              Timestamp: '2026-04-22T17:51:18' },
  { ID: '81589ada-0ad3-4f77-9554-f52fb558e09d', Type: 'Event',     Message: 'farewell ceremony',                   Timestamp: '2026-04-22T17:51:06' },
  { ID: '0005513a-142b-4bbc-8678-eefec65e1ede', Type: 'Result',    Message: 'mid-sem results updated',             Timestamp: '2026-04-22T17:50:54' },
  { ID: 'ea836726-c25e-4f21-a72f-544a6af8a37f', Type: 'Result',    Message: 'project-review scores out',           Timestamp: '2026-04-22T17:50:42' },
  { ID: '003cb427-8fc6-47f7-bb00-be228f6b0d2c', Type: 'Result',    Message: 'external evaluation result',          Timestamp: '2026-04-22T17:50:30' },
  { ID: 'e5c4ff20-31bf-4d40-8f02-72fda59e8918', Type: 'Result',    Message: 'project-review round 2',              Timestamp: '2026-04-22T17:50:18' },
  { ID: '1cfce5ee-ad37-4894-8946-d707627176a5', Type: 'Event',     Message: 'tech-fest registration open',         Timestamp: '2026-04-22T17:50:06' },
  { ID: 'cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8', Type: 'Result',    Message: 'project-review final',                Timestamp: '2026-04-22T17:49:54' },
  { ID: '8a7412bd-6065-4d09-8501-a37f11cc848b', Type: 'Placement', Message: 'Advanced Micro Devices Inc. hiring',  Timestamp: '2026-04-22T17:49:42' },
];
