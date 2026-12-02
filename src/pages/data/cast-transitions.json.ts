import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { compactCastTransitions } from '../../lib/castTransitions';

export function GET() {
  const boundaries = readFileSync(fileURLToPath(new URL(
    '../../../public/data/network/character-through-episodes/adjacent_episode_distances.csv',
    import.meta.url,
  )), 'utf-8');
  const contributors = readFileSync(fileURLToPath(new URL(
    '../../../public/data/network/character-through-episodes/character_transition_contributions.csv',
    import.meta.url,
  )), 'utf-8');
  return Response.json(compactCastTransitions(boundaries, contributors));
}
