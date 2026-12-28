import { isPlainObject, mergeObjects } from './types.js';
import type { MergeDriver } from './types.js';

export const lockfileDriver: MergeDriver = {
  name: 'lockfile',
  description: '3-way package-lock.json packages-section structural merge driver.',
  match: (filename) => /package-lock\.json$/i.test(filename),
  merge(base, ours, theirs) {
    const conflicts: string[] = [];
    const b = JSON.parse(base) as unknown;
    const o = JSON.parse(ours) as unknown;
    const t = JSON.parse(theirs) as unknown;
    const merged = mergeObjects(b, o, t, '', conflicts, false);
    if (isPlainObject(merged) && isPlainObject(merged['packages'])) {
      const sortedPkgs: Record<string, unknown> = {};
      for (const key of Object.keys(merged['packages']).sort()) {
        sortedPkgs[key] = merged['packages'][key];
      }
      merged['packages'] = sortedPkgs;
    }
    return { content: `${JSON.stringify(merged, null, 2)}\n`, conflicts, resolved: conflicts.length === 0 };
  },
};
