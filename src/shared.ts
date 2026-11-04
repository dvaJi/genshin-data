/**
 * Shared (language-independent) tables, synced from format-genshindata's `readable/shared/`.
 * These mirror dump tables verbatim — see format-genshindata docs/genshindata-format.md for the
 * source tables and docs/yatta-cache.md for the yatta-backed `upgrade` table.
 */
import * as curvesJson from './shared/curves.json';
import * as artifactsJson from './shared/artifacts.json';
import * as upgradeJson from './shared/upgrade.json';
import type { SharedCurves, SharedArtifacts, SharedUpgrade } from './types/shared';

// Namespace imports (no esModuleInterop in tsconfig); the casts assert the hand-written shapes
// in ./types/shared.
export const sharedCurves = curvesJson as unknown as SharedCurves;
export const sharedArtifacts = artifactsJson as unknown as SharedArtifacts;
export const sharedUpgrade = upgradeJson as unknown as SharedUpgrade;
