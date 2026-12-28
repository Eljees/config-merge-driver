# Contributing to config-merge-driver

## First PR in 2 Minutes
1. Create `src/drivers/<name>-driver.ts` implementing `MergeDriver`.
2. Register it in `src/drivers/registry.ts`.
3. Add 3-way merge tests in `tests/merge.test.mjs`.
4. Run `npm run typecheck && npm run build && npm test`.
5. Open a PR.
