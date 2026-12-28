import { mergeObjects } from './types.js';
import type { MergeDriver } from './types.js';

export const i18nDriver: MergeDriver = {
  name: 'i18n',
  description: '3-way JSON i18n translation merge driver keeping keys deterministically sorted.',
  match: (filename) => /(?:i18n|locales?|translations?).*\.json$/i.test(filename),
  merge(base, ours, theirs) {
    const conflicts: string[] = [];
    const merged = mergeObjects(JSON.parse(base), JSON.parse(ours), JSON.parse(theirs), '', conflicts, true);
    return { content: `${JSON.stringify(merged, null, 2)}\n`, conflicts, resolved: conflicts.length === 0 };
  },
};
