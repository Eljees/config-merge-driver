import { mergeObjects } from './types.js';
import type { MergeDriver } from './types.js';

export const jsonDriver: MergeDriver = {
  name: 'json',
  description: '3-way structural JSON object merge driver.',
  match: (filename) => /\.json$/i.test(filename) && !/i18n|locales?\//i.test(filename) && !/lock\.json$/i.test(filename),
  merge(base, ours, theirs) {
    const conflicts: string[] = [];
    const merged = mergeObjects(JSON.parse(base), JSON.parse(ours), JSON.parse(theirs), '', conflicts, false);
    return { content: `${JSON.stringify(merged, null, 2)}\n`, conflicts, resolved: conflicts.length === 0 };
  },
};
