export interface MergeResult {
  readonly content: string;
  readonly conflicts: readonly string[];
  readonly resolved: boolean;
}

export interface MergeDriver {
  readonly name: string;
  readonly description: string;
  match(filename: string): boolean;
  merge(base: string, ours: string, theirs: string): MergeResult;
}

export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => deepEqual(item, b[i]));
  }
  if (typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    const ka = Object.keys(a as Record<string, unknown>);
    const kb = Object.keys(b as Record<string, unknown>);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
  }
  return false;
}

export function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function mergeObjects(
  base: unknown,
  ours: unknown,
  theirs: unknown,
  path: string,
  conflicts: string[],
  sortKeys = false,
): unknown {
  if (deepEqual(ours, theirs)) return ours;
  if (deepEqual(base, ours)) return theirs;
  if (deepEqual(base, theirs)) return ours;

  if (isPlainObject(ours) && isPlainObject(theirs)) {
    const b = isPlainObject(base) ? base : {};
    const keys = [...new Set([...Object.keys(b), ...Object.keys(ours), ...Object.keys(theirs)])];
    if (sortKeys) keys.sort();
    const out: Record<string, unknown> = {};
    for (const key of keys) {
      const inB = Object.prototype.hasOwnProperty.call(b, key);
      const inO = Object.prototype.hasOwnProperty.call(ours, key);
      const inT = Object.prototype.hasOwnProperty.call(theirs, key);
      if (inO && !inT && deepEqual(b[key], ours[key]) && inB) continue;
      if (inT && !inO && deepEqual(b[key], theirs[key]) && inB) continue;
      if (!inO && !inT) continue;
      if (inO && !inT && !inB) { out[key] = ours[key]; continue; }
      if (inT && !inO && !inB) { out[key] = theirs[key]; continue; }
      out[key] = mergeObjects(b[key], ours[key], theirs[key], path ? `${path}.${key}` : key, conflicts, sortKeys);
    }
    return out;
  }

  conflicts.push(path || '(root)');
  return ours;
}
