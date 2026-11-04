/**
 * Hand-written types for the language-neutral tables in `src/shared/` (synced from
 * format-genshindata's `readable/shared/`). Values are the dump's, verbatim.
 */

export interface CurveInfo {
  /** e.g. "ARITH_MULTI" (value present) or "ARITH_ADD" (no value). */
  arith: string;
  /** Growth-curve id, e.g. "GROW_CURVE_HP_S5", "GROW_CURVE_ATTACK_101", "GROW_CURVE_HP_LITTLEMONSTER". */
  type: string;
  /** Multiplier for the stat at this level (absent on ARITH_ADD rows). */
  value?: number;
}

export interface CurveRow {
  level: number;
  curveInfos: CurveInfo[];
}

/** stat(level) = base * curve(level) [+ promotion/ascension bonus] */
export interface SharedCurves {
  /** Character growth curves (100 levels). */
  avatar: CurveRow[];
  /** Weapon growth curves (100 levels). */
  weapon: CurveRow[];
  /** Monster/enemy growth curves (200 levels). */
  monster: CurveRow[];
}

export interface ArtifactLevelRow {
  level: number;
  addProps: { propType: string; value: number }[];
}

export interface ArtifactMainProp {
  affixName?: string;
  id: number;
  propDepotId: number;
  propType: string;
}

export interface ArtifactAffix {
  depotId: number;
  groupId?: number;
  id: number;
  propType: string;
  propValue: number;
}

export interface ArtifactAffixNormalizedParam {
  id: number;
  propType?: string;
  param?: number;
}

export interface ArtifactSet {
  bagSortValue?: number;
  containsList: number[];
  equipAffixId: number;
  setIcon: string;
  setId: number;
  setNeedNum: number[];
  textList: number[];
}

/**
 * The dump does not label which `level` group belongs to which artifact rarity — the six groups
 * are emitted in dump order and consumers should not assume a rarity mapping.
 */
export interface SharedArtifacts {
  level: ArtifactLevelRow[];
  mainProp: ArtifactMainProp[];
  affix: ArtifactAffix[];
  affixNormalizedParam: ArtifactAffixNormalizedParam[];
  sets: ArtifactSet[];
}

export interface UpgradeMaterial {
  id: number;
  rarity: number;
}

/**
 * Checklist of DISTINCT materials required per character (`avatar`, keyed by dump avatar id) and
 * weapon (keyed by dump weapon id). NOT quantities.
 */
export interface SharedUpgrade {
  avatar: Record<string, UpgradeMaterial[]>;
  weapon: Record<string, UpgradeMaterial[]>;
}
