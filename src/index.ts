import { createDefaultDrivers } from './drivers/registry.js';
import type { MergeDriver, MergeResult } from './drivers/types.js';

export function mergeConfig(
  filename: string,
  base: string,
  ours: string,
  theirs: string,
  drivers: readonly MergeDriver[] = createDefaultDrivers(),
): MergeResult {
  const driver = drivers.find((d) => d.match(filename));
  if (!driver) {
    throw new Error(`No merge driver registered for "${filename}"`);
  }
  return driver.merge(base, ours, theirs);
}

export { createDefaultDrivers, i18nDriver, jsonDriver, lockfileDriver, yamlDriver } from './drivers/registry.js';
export type { MergeDriver, MergeResult } from './drivers/types.js';
