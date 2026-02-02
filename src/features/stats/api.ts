import { gqlFetchClient } from '@/src/lib/gqlFetch.client';
import { Q_STATS } from './queries';
import type { StatsQueryData } from './types';

export function fetchStats() {
    return gqlFetchClient<StatsQueryData>(Q_STATS);
}
