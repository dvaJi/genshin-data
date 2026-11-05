/**
 * Shared (language-independent) tables, synced from format-genshindata's `readable/shared/`.
 * These mirror dump tables verbatim — see format-genshindata docs/genshindata-format.md for the
 * source tables and docs/yatta-cache.md for the yatta-backed `upgrade` table.
 */
import curvesJson from './shared/curves.json';
import artifactsJson from './shared/artifacts.json';
import upgradeJson from './shared/upgrade.json';
import type { SharedCurves, SharedArtifacts, SharedUpgrade } from './types/shared';

// Default imports (allowSyntheticDefaultImports) so the returned objects carry ONLY the data
// keys — a namespace import leaks a phantom `default` property to consumers.
export const sharedCurves = curvesJson as SharedCurves;
export const sharedArtifacts = artifactsJson as SharedArtifacts;
export const sharedUpgrade = upgradeJson as SharedUpgrade;
