import { i18nDriver } from './i18n-driver.js';
import { jsonDriver } from './json-driver.js';
import { lockfileDriver } from './lockfile-driver.js';
import type { MergeDriver } from './types.js';
import { yamlDriver } from './yaml-driver.js';

export function createDefaultDrivers(): MergeDriver[] {
  return [lockfileDriver, i18nDriver, jsonDriver, yamlDriver];
}

export { i18nDriver, jsonDriver, lockfileDriver, yamlDriver };
export type { MergeDriver, MergeResult } from './types.js';
