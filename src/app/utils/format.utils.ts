import { SessionFormat, SessionLanguage } from '@app/models';

/**
 * Human-readable labels for session screening formats.
 * Keeps enum-to-label mapping in one place so templates stay clean.
 */
export const SESSION_FORMAT_LABELS: Record<SessionFormat, string> = {
  [SessionFormat.TWO_D]: '2D',
  [SessionFormat.THREE_D]: '3D',
  [SessionFormat.IMAX]: 'IMAX',
};

/**
 * Human-readable labels for session languages.
 */
export const SESSION_LANGUAGE_LABELS: Record<SessionLanguage, string> = {
  [SessionLanguage.ENGLISH]: 'English',
  [SessionLanguage.RUSSIAN]: 'Russian',
  [SessionLanguage.UZBEK]: 'Uzbek',
};

/**
 * Formats an ISO time string ("19:30:00") as a short "HH:MM" value.
 * Returns an em dash when the value is missing.
 */
export function formatSessionTime(time?: string): string {
  if (!time) {
    return '—';
  }

  // "HH:MM:SS" → "HH:MM"
  return time.split(':').slice(0, 2).join(':');
}

/**
 * Generic grouping helper: groups items of a list by a key selector.
 *
 * @example groupBy(sessions, (s) => s.movieId)
 */
export function groupBy<T, K>(items: readonly T[], keySelector: (item: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>();

  for (const item of items) {
    const key = keySelector(item);
    const group = groups.get(key);

    if (group) {
      group.push(item);
    } else {
      groups.set(key, [item]);
    }
  }

  return groups;
}
