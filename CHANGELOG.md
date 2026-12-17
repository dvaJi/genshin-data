## [0.66.0](https://github.com/dvaJi/genshin-data/compare/0.65.1...0.66.0) (2026-12-16)

### Features

- GI data **v7.3**: 2 new characters (Danica, Anastasya), 3 new weapons (Starsealed Edict,
  Silverdawn, Torrents of Spring), 2 new artifact sets (Epochal Advent, Empyrean Sojourn), new
  Snezhnaya foods, 36 furnishings, 2 living beings, 3 namecards, 4 archive books, 17 Travel Log
  quests and 5 new TCG cards (Linnea + 4 action cards)
- food/: 2 new collectible ice creams backfilled from yatta (Anastasya-/Danica-Themed — no
  `CookRecipeExcelConfigData` row exists in the dump), same pattern as the 7.1/7.2 ice creams
- weapon_skins/: the Exaiphanes Blade skin split upstream into Brilliance and First Light
- achievements/: the Snezhnaya series renamed upstream to "Pale Star's Sacred City of Ice"
- `getGameVersion()` bumped to 7.3

## [0.65.1](https://github.com/dvaJi/genshin-data/compare/0.65.0...0.65.1) (2026-11-04)

### Fixes

- shared tables (`curves()`/`artifactTables()`/`upgradeMaterials()`) no longer leak a phantom
  `default` key from the JSON module namespace import — they now return only the data keys

## [0.65.0](https://github.com/dvaJi/genshin-data/compare/0.64.0...0.65.0) (2026-11-04)

### Features

- new per-language categories: **namecards** (298, yatta-backed — no dump source exists),
  **books** (archive books with volumes and localized text), **quests** (Travel Log chapters with
  sub-quests, descriptions and rewards; dialogue trees deliberately excluded), **furnishing sets**
  (Serenitea Pot suits with furniture membership)
- monsters/ now includes the codex "living beings" (birds, beasts, fish, critters — +225 entries)
- characters/ gained a machine-friendly `stats` block: raw base HP/ATK/DEF, crit rate/damage,
  growth-curve ids and cumulative promotion bonuses (for damage calculators)
- language-neutral tables in `src/shared/` + new instance methods: `curves()` (avatar/weapon/
  monster growth curves per level), `artifactTables()` (main-stat values per level, substat rolls,
  set metadata) and `upgradeMaterials()` (distinct required materials + rarity per character/
  weapon — a checklist, not quantities)
- new loaders: `namecards()`, `books()`, `quests()`, `furnishingSets()`
- `getGameVersion()` bumped to 7.2

## [0.64.0](https://github.com/dvaJi/genshin-data/compare/0.63.2...0.64.0) (2026-11-02)

### Features

- GI data **v7.2**: 2 new characters (Mitya, Valeriy), 1 new weapon, new Snezhnaya foods,
  furnishings, achievements and TCG cards

### Fixes

- strip every remaining inline game markup from emitted strings (7.2 census): `{M#…}/{F#…}`
  gender variants (~22k occurrences across voices, geography, domains, weapon passives, outfits,
  material sources, achievements), `{NON_BREAK_SPACE}` (523), generic `{MATEAVATAR#SEXPRO[a|b]}` /
  `{PLAYERAVATAR#SEXPRO[a|b]}` pronouns and orphan `{LINK#…}` tokens. Convention: the male variant
  wins, and lone/unterminated variant tokens keep their content instead of being silently dropped
- 7.2 marker syntax: `{PARAM#…|nSn:I}` integer format, `{RUBY#…}` reading guides,
  `{REGEX#UNICODE[…]}` glyph refs, and `{LINK#TE…}` enhanced-constellation links
- malformed upstream markers are tolerated: `{/LINK` without a closing brace and
  `{LAYOUT_…}` triples in any language order no longer leak raw syntax
- TCG descriptions: `{PLURAL#…}` selectors resolve to their first variant when the skill has no
  damage base (raw tokens leaked in es/fr/pt/ru TCG descriptions since forever)
- achievements: drop the stale 7.1 `land_of_surging_shadows` category (renamed upstream to
  `land_of_surging_shadows_i/ii`), which duplicated goal id 70

### Backfill (yatta, dump gaps)

- food: Mitya's Ice Cream (132054) and Valeriy's Ice Cream (132055) — exploration collectibles
  with no CookRecipe row
- monsters: Shaleshell (28021004) and Tiny Ironquill (28021603) — absent from
  MonsterExcelConfigData

## [0.63.2](https://github.com/dvaJi/genshin-data/compare/0.63.1...0.63.2) (2026-10-29)

### Fixes

- strip every remaining inline game markup from emitted strings: `{M#…}/{F#…}` gender
  variants (~22k occurrences across voices, geography, domains, weapon passives, outfits,
  material sources, achievements), `{NON_BREAK_SPACE}` (523), generic
  `{MATEAVATAR#SEXPRO[a|b]}` pronouns and orphan `{LINK#…}` tokens. Convention: the male
  variant wins, and lone/unterminated variant tokens keep their content instead of being
  silently dropped
- malformed upstream markers are tolerated: `{/LINK` without a closing brace and
  `{LAYOUT_…}` triples in any language order no longer leak raw syntax

## [0.63.1](https://github.com/dvaJi/genshin-data/compare/0.63.0...0.63.1) (2026-10-28)

### Features

- rich interactive character kit descriptions: skill/passive/constellation strings now carry
  `<link kind="...">` tags compiled from the dump's `{LINK#...}` markup (named effects,
  in-kit skill/passive/constellation cross-references), and `{PARAM#...}` dynamic numbers
  are resolved inline at build time
- new optional `Character.effects` map on kits that reference named effects: full tooltip
  content per effect id (`{ name, description, color }`), localized with EN fallback
  (e.g. "Lead Vocal"/"Chorus" in Vodyanitsa's kit)
- schemas + typings updated for the new optional field (additive, no breaking changes)

## [0.63.0](https://github.com/dvaJi/genshin-data/compare/0.62.0...0.63.0) (2026-09-30)

### Features

- update genshin data v7.1
- add `voices` (character voice lines) to every character

### Fixes

- restore the entire `furnishing` collection: a stale `nameTextMapHash` anchor on the
  non-obfuscated `HomeWorldFurnitureExcelConfigData` made every name resolve to `undefined`,
  so 0 of 2501 furnishings were emitted. Includes all 30 furnishings added in 7.1.
- restore `dull_blade`: 28 dump rows share weapon `id` 11101, so the `id -> slug` lookup
  resolved to a row with an unresolved EN textmap hash and the weapon was silently dropped.
- reclassify 15 materials from `local_materials` to `common_materials`, matching the 7.x dump.
- remove 3 stale duplicate-`_id` pairs left over from older generations (`food/consomme`,
  `food/sour_sauce_kipper`, `geography/tower_piercing_at_the_sky`).

### Features (tooling)

- add `pnpm validate-data`: zod schema validation of `src/data/**` covering structure,
  filename/id agreement, cross-language parity and `domains.json` referential integrity
- add `pnpm check-changelog`: cross-checks the dataset against the yatta.moe changelog for a
  given game version
- add `pnpm sync-data`: safe import from format-genshindata's `readable/` (never deletes on
  absence; `--prune` required to remove slugs)
- run data validation in CI

## [0.56.0](https://github.com/dvaJi/genshin-data/compare/0.55.0...0.56.0) (2025-12-01)

### Features

- update genshin data v6.2

## [0.55.0](https://github.com/dvaJi/genshin-data/compare/0.54.0...0.55.0) (2025-10-22)

### Features

- update genshin data v6.1

## [0.54.0](https://github.com/dvaJi/genshin-data/compare/0.53.0...0.54.0) (2025-09-10)

### Features

- Added `monsters`, `geography`, and `domains` data [#22](https://github.com/dvaJi/genshin-data/issues/22)
- Added `outfits` to `characters`
- types are now automatically generated. [#16](https://github.com/dvaJi/genshin-data/issues/16), [#14](https://github.com/dvaJi/genshin-data/issues/14), [#15](https://github.com/dvaJi/genshin-data/issues/15)

### Fixes

- portable_bearing is missing [#23](https://github.com/dvaJi/genshin-data/issues/23)
- Fontaine's talent book location description is wrong [#19](https://github.com/dvaJi/genshin-data/issues/19)

## [0.53.0](https://github.com/dvaJi/genshin-data/compare/0.52.0...0.53.0) (2025-09-10)

### Features

- bump version to 0.53.0

## [0.52.0](https://github.com/dvaJi/genshin-data/compare/0.50.0...0.52.0) (2025-06-06)

### Features

- bump version to 0.52.0

## [0.50.1](https://github.com/dvaJi/genshin-data/compare/0.50.0...0.50.1) (2025-06-06)

### Fixes

- fix ascension stats for CRIT Rate #21
- remove non playable characters
- add missing attributes to some tcg cards

## [0.48.0](https://github.com/dvaJi/genshin-data/compare/0.48.0...0.47.0) (2024-12-30)

### Features

- update GI data v5.4 [3c10240](https://github.com/dvaJi/genshin-data/commit/3c1024064b8e9c896b16bcc586317422cfed2c5e) [@dvaJi](https://github.com/dvaJi)

## [0.47.0](https://github.com/dvaJi/genshin-data/compare/0.47.0...0.46.0) (2024-12-30)

### Features

- update GI data v5.3 [c8d59be](https://github.com/dvaJi/genshin-data/commit/c8d59beca7c09b44556ca30f016f04d28850aef6) [@dvaJi](https://github.com/dvaJi)

## [0.46.0](https://github.com/dvaJi/genshin-data/compare/0.45.0...0.46.0) (2024-11-18)

### Features

- update GI data v5.2 [f8646aa](https://github.com/dvaJi/genshin-data/commit/f8646aa3422f70c0f78adb817cc3240dc768f516) [@dvaJi](https://github.com/dvaJi)

## [0.45.0](https://github.com/dvaJi/genshin-data/compare/0.44.1...0.45.0) (2024-10-07)

### Features

- update GI data v5.1 [65c1274](https://github.com/dvaJi/genshin-data/commit/65c127413800465ea706eb99c98c34a149e9cb67) [@dvaJi](https://github.com/dvaJi)

## [0.44.1](https://github.com/dvaJi/genshin-data/compare/0.44.0...0.44.1) (2024-08-28)

### Fixes

- add missing properties, specifically domains related [9e0f24a](https://github.com/dvaJi/genshin-data/commit/9e0f24a8858916b5f47e6d9774d9a7c5d82ee9d8) [@dvaJi](https://github.com/dvaJi)

## [0.44.0](https://github.com/dvaJi/genshin-data/compare/0.43.0...0.44.0) (2024-08-26)

### Features

- update GI data v5.0 [19f639e](https://github.com/dvaJi/genshin-data/commit/19f639e2aff7f9a44730474f59f166eb3752d480) [@dvaJi](https://github.com/dvaJi)

## [0.43.0](https://github.com/dvaJi/genshin-data/compare/0.42.0...0.43.0) (2024-07-15)

### Features

- update GI data v4.8 [7bf9b41](https://github.com/dvaJi/genshin-data/commit/7bf9b412d2c41323dec92a8e318bfda7be9a39a2) [@dvaJi](https://github.com/dvaJi)

## [0.42.0](https://github.com/dvaJi/genshin-data/compare/0.41.0...0.42.0) (2024-06-04)

### Features

- update GI data v4.7 [af66c28](https://github.com/dvaJi/genshin-data/commit/af66c28cd11688d29d476f21b0de21d9652f76d2) [@dvaJi](https://github.com/dvaJi)

## [0.41.0](https://github.com/dvaJi/genshin-data/compare/0.40.0...0.41.0) (2024-4-22)

### Features

- update GI data v4.6 [d6fbc94](https://github.com/dvaJi/genshin-data/commit/d6fbc9468d64689ef8ba5ba5174f85b6905250ef) [@dvaJi](https://github.com/dvaJi)

## [0.40.0](https://github.com/dvaJi/genshin-data/compare/0.39.2...0.40.0) (2024-03-11)

### Features

- update GI data v4.5 [a65abf9](https://github.com/dvaJi/genshin-data/commit/a65abf9fde838e06af96da72d86393b5f8efd85f) [@dvaJi](https://github.com/dvaJi)

## [0.39.2](https://github.com/dvaJi/genshin-data/compare/0.39.1...0.39.2) (2024-02-06)

### Fixes

- **tcg** fix wanderer name [f191f74](https://github.com/dvaJi/genshin-data/commit/f191f745019da3212900a28a28610150973456be) [@dvaJi](https://github.com/dvaJi)

## [0.39.0](https://github.com/dvaJi/genshin-data/compare/0.38.0...0.39.0) (2024-01-29)

### Features

- update data to GI v4.4 [f449d13](https://github.com/dvaJi/genshin-data/commit/f449d133ad4d3bd3ab1f9e6b45cc658daa5ece07) [@dvaJi](https://github.com/dvaJi)

## [0.38.0](https://github.com/dvaJi/genshin-data/compare/0.37.1...0.38.0) (2023-12-20)

### Features

- update data to GI v4.3 [1600eba](https://github.com/dvaJi/genshin-data/commit/1600ebaf89d135ba2428150adda428da81503740) [@dvaJi](https://github.com/dvaJi)

## [0.37.1](https://github.com/dvaJi/genshin-data/compare/0.37.0...0.37.1) (2023-12-18)

### Fixes

- include domains in generate script [07fb24e](https://github.com/dvaJi/genshin-data/commit/07fb24ec504dca8d0e35b3cadf825e197e199826) [@dvaJi](https://github.com/dvaJi)

## [0.37.0](https://github.com/dvaJi/genshin-data/compare/0.36.0...0.37.0) (2023-12-18)

### Features

- generate file per language and resource [d8d8534](https://github.com/dvaJi/genshin-data/commit/d8d853461c19490eea6f99d94b689a6e9bd6c788) [@dvaJi](https://github.com/dvaJi)

## [0.36.0](https://github.com/dvaJi/genshin-data/compare/0.35.0...0.36.0) (2023-11-06)

### Features

- update data to GI v4.2 [e1af7b2](https://github.com/dvaJi/genshin-data/commit/e1af7b207b6830a575e7219993b67ac813be0c89) [@dvaJi](https://github.com/dvaJi)

## [0.35.0](https://github.com/dvaJi/genshin-data/compare/0.34.0...0.35.0) (2023-09-26)

### Features

- update data to GI v4.1 [bbdc0b5](https://github.com/dvaJi/genshin-data/commit/bbdc0b5c8dd37b006cfd9787220f2a07b77f6b39) [@dvaJi](https://github.com/dvaJi)

## [0.34.0](https://github.com/dvaJi/genshin-data/compare/0.33.0...0.34.0) (2023-09-14)

### Features

- improve character stats [450b28b](https://github.com/dvaJi/genshin-data/commit/450b28b7f00f98df055a19d07c328de7185c6825) [@dvaJi](https://github.com/dvaJi)

## [0.33.0](https://github.com/dvaJi/genshin-data/compare/0.32.0...0.33.0) (2023-08-14)

### Features

- update data to GI v4.0 [38489b6](https://github.com/dvaJi/genshin-data/commit/38489b6c5b01b2c2ea35cf7a0c021ae23684427a) [@dvaJi](https://github.com/dvaJi)

## [0.32.0](https://github.com/dvaJi/genshin-data/compare/0.31.2...0.32.0) (2023-07-05)

### Features

- update data to GI v3.8 [8a63447](https://github.com/dvaJi/genshin-data/commit/8a63447e524b92c8a32d5ab0db9a2f75cddcf9c6) [@dvaJi](https://github.com/dvaJi)

### Fixes

- multiple typings fixes ([#17](https://github.com/dvaJi/genshin-data/pull/17)) ([c9cb07e](https://github.com/dvaJi/genshin-data/commit/c9cb07e8d658acbd31697883c90561ee8717a20b)) [@Victorsitou](https://github.com/Victorsitou)

## [0.31.2](https://github.com/dvaJi/genshin-data/compare/0.31.1...0.31.2) (2023-05-24)

### Fixes

- **tcg** add missing action cards, Closes ([#13](https://github.com/dvaJi/genshin-data/pull/13)) ([ed517b3](https://github.com/dvaJi/genshin-data/commit/ed517b3004e0dbb467979b3ace6e2a3a96de6039))

- **characters** Missing stats field in Kirara's ascension Closes ([#12](https://github.com/dvaJi/genshin-data/pull/12)) ([d91fab5](https://github.com/dvaJi/genshin-data/commit/d91fab546dc2ae0a9e5cb4b3639e2fd15543db60))

## [0.31.1](https://github.com/dvaJi/genshin-data/compare/0.31.0...0.31.1) (2023-05-23)

### Features

- **Character** region is optional ([#11](https://github.com/dvaJi/genshin-data/pull/11)) ([c8fb1b4](https://github.com/dvaJi/genshin-data/commit/c8fb1b4c0334bc8991c3c2124485299f47b9090e)) [@Victorsitou](https://github.com/Victorsitou)

## [0.31.0](https://github.com/dvaJi/genshin-data/compare/0.30.1...0.31.0) (2023-05-23)

### Features

- add update data to GI v3.7 ([3d7cbc5](https://github.com/dvaJi/genshin-data/commit/3d7cbc595668cb59a909b76e26783cb3a216347b))

## [0.30.1](https://github.com/dvaJi/genshin-data/compare/0.30.0...0.30.1) (2023-04-17)

### Fixes

- feat: add missing artifacts from v3.6 ([33edeb3](https://github.com/dvaJi/genshin-data/commit/33edeb38a403f97fab15e850a1f21ea80b4d2ef5))

## [0.30.0](https://github.com/dvaJi/genshin-data/compare/0.29.0...0.30.0) (2023-04-17)

### Features

- feat: update data to GI v3.6 ([388d16c](https://github.com/dvaJi/genshin-data/commit/388d16c6f1ad3118f38365b77dbf9bc32474c837))

## [0.29.0](https://github.com/dvaJi/genshin-data/compare/0.28.2...0.29.0) (2023-03-01)

### Features

- feat: update data to GI v3.5 ([1dc79da](https://github.com/dvaJi/genshin-data/commit/1dc79da5ad494b4e98d9d3c273e13bd1259759f0))

## [0.28.2](https://github.com/dvaJi/genshin-data/compare/0.28.1...0.28.2) (2023-01-31)

### Fixes

- update workflows ([ee8b3f2](https://github.com/dvaJi/genshin-data/commit/ee8b3f23b562ada3c432e11d4c41488099320598))

- increase max_old_space_size workflow ([1f7d0b6](https://github.com/dvaJi/genshin-data/commit/1f7d0b6d05d849645161365f981d7bbbd280dd85))

- add id to 'special' food ([00e0ffd](https://github.com/dvaJi/genshin-data/commit/00e0ffdbba53703690eb0c6d12d68f8b0c3a07db))

## [0.28.1](https://github.com/dvaJi/genshin-data/compare/0.28.0...0.28.1) (2023-01-31)

### Features

- add missing ingredients ([5f484e9](https://github.com/dvaJi/genshin-data/commit/5f484e9eae1a52446e1683f67e87302dc1a53619))

## [0.28.0](https://github.com/dvaJi/genshin-data/compare/0.27.3...0.28.0) (2023-01-18)

### Features

- feat: update data to GI v3.4 ([03ee634](https://github.com/dvaJi/genshin-data/commit/03ee634c1b6da56cfd107f3aa82711aa1a1ccb41))

## [0.27.3](https://github.com/dvaJi/genshin-data/compare/0.27.2...0.27.3) (2022-12-21)

### Features

- **tcg**: add monster cards ([b861060](https://github.com/dvaJi/genshin-data/commit/b861060c51dc0aa6b01cde86e9c9a519b27e69e7))

## [0.27.2](https://github.com/dvaJi/genshin-data/compare/0.27.1...0.27.2) (2022-12-19)

### Features

- add italian and turkish ([b667094](https://github.com/dvaJi/genshin-data/commit/b667094f767e25d14e67927e85303ca03a55a52a))

## [0.27.1](https://github.com/dvaJi/genshin-data/compare/0.27.0...0.27.1) (2022-12-17)

### Fixes

- fix typing for ascension ([cce3c2e](https://github.com/dvaJi/genshin-data/commit/cce3c2eb8e6fed17d62b7f72075eb03e0a54130b))

## [0.27.0](https://github.com/dvaJi/genshin-data/compare/0.26.0...0.27.0) (2022-12-17)

### Fixes

- **achievements**: replace {param0} with actual value ([3d20442](https://github.com/dvaJi/genshin-data/commit/3d2044284b9ce4bb1ee184eaaf8209dadbbcf381))

- remove {NON_BREAK_SPACE} from descriptions ([d17a9b75](https://github.com/dvaJi/genshin-data/commit/d17a9b7551fc71388dbcc924700082d2764a5fd7))

### Features

- **tcg**: add Genius Invokation TCG Cards data ([3bdb5e0](https://github.com/dvaJi/genshin-data/commit/3bdb5e001469a562b71370b0ab18bd2c7d77961a))

- **characters**: modify ascension to include stats. Now it includes level 1, so the first ascend will not have mat1, mat3, and mat4 ([db273d8](https://github.com/dvaJi/genshin-data/commit/db273d898ca29d688c025d0ec3b9a4ac3a5a7ec8))

- **tcg**: fix character card skill description ([3c77ce0](https://github.com/dvaJi/genshin-data/commit/3c77ce026d49da9d93f4be0c209db96940d4ae11))

## [0.26.0](https://github.com/dvaJi/genshin-data/compare/0.25.0...0.26.0) (2022-12-07)

### Features

- feat: update data to GI v3.3 ([4d41dc2](https://github.com/dvaJi/genshin-data/commit/4d41dc2716202c41b714fba94032580391a6e75f))

## [0.25.0](https://github.com/dvaJi/genshin-data/compare/0.24.1...0.25.0) (2022-11-02)

### Features

- feat: update data to GI v3.2 ([3365b71](https://github.com/dvaJi/genshin-data/commit/3365b718ed4ca1e200e380daba7d4d06ff17c19f))

## [0.24.1](https://github.com/dvaJi/genshin-data/compare/0.24.0...0.24.1) (2022-10-11)

### Fixes

- fix exports definition ([6003661](https://github.com/dvaJi/genshin-data/commit/6003661049f1015b72ec1f48a48249250078db5e))

## [0.24.0](https://github.com/dvaJi/genshin-data/compare/0.23.1...0.24.0) (2022-10-11)

### Features

- build library using vite to generate CJS and ESM exports ([a4940cc](https://github.com/dvaJi/genshin-data/commit/a4940cc44120b0fd8cb97263e9502aa55a3f0802))

## [0.23.1](https://github.com/dvaJi/genshin-data/compare/0.23.0...0.23.1) (2022-10-06)

### Fixes

- add missing local materials ([34e8c18](https://github.com/dvaJi/genshin-data/commit/34e8c180a94aa5c5c4249a56701832a52bcb34ea))

## [0.23.0](https://github.com/dvaJi/genshin-data/compare/0.22.2...0.23.0) (2022-09-26)

### Features

- feat: update data to GI v3.1 ([0eae320](https://github.com/dvaJi/genshin-data/commit/0eae32051e0f7098b1da9e1f11c0b61cf4aeceb6))

- add \_id (original id) field to all data type ([ad5bf99](https://github.com/dvaJi/genshin-data/commit/ad5bf999b94a919098191b3ccc23898900b7b0c7))

## [0.22.2](https://github.com/dvaJi/genshin-data/compare/0.22.1...0.22.2) (2022-08-25)

### Fixes

- **domains**: fix domains returning array instead of object ([1cce295](https://github.com/dvaJi/genshin-data/commit/1cce2954ce967744b1b40892d47d92a217eb1052))

## [0.22.1](https://github.com/dvaJi/genshin-data/compare/0.22.0...0.22.1) (2022-08-24)

### Fixes

- **artifacts**: fix names and pieces bonus ([1f17adc](https://github.com/dvaJi/genshin-data/commit/1f17adc76da2e4953b01dd6b0f9223271604ae2e))

## [0.22.0](https://github.com/dvaJi/genshin-data/compare/0.21.0...0.22.0) (2022-08-24)

### Features

- update GI data to v3.0 ([bbadd15](https://github.com/dvaJi/genshin-data/commit/bbadd155e1f0850b5ed771ffc42124c8b4c37f04))

## [0.21.0](https://github.com/dvaJi/genshin-data/compare/0.20.1...0.21.0) (2022-07-12)

### Features

- update GI data to v2.8 ([71a9529](https://github.com/dvaJi/genshin-data/commit/71a9529a1085cb3c8132d5bd0c93996416c9e2bf))

## [0.20.1](https://github.com/dvaJi/genshin-data/compare/0.20.0...0.20.1) (2022-06-08)

### Fixes

- **achievements** remove duplicated and disused achievements ([6c3f5ab](https://github.com/dvaJi/genshin-data/commit/6c3f5ab08e315d507a49d286f96483d4ea101ce6))

### CI

- use nodejs 14, 16 and 18 for testing ([ae58b1f](https://github.com/dvaJi/genshin-data/commit/ae58b1fd1c826dd5eb8049bc7887f7deed1fa25a))

## [0.20.0](https://github.com/dvaJi/genshin-data/compare/0.19.0...0.20.0) (2022-05-28)

### Features

- update GI data to v2.7 ([29c8ff2](https://github.com/dvaJi/genshin-data/commit/29c8ff259ca37d56e5baddded3a328a07bdb7411))

## [0.19.0](https://github.com/dvaJi/genshin-data/compare/0.18.1...0.19.0) (2022-03-29)

### Features

- update GI data to v2.6 ([e9511f0](https://github.com/dvaJi/genshin-data/commit/e9511f05b6399ea6d34e893787605ec08732fa55))

## [0.18.1 ](https://github.com/dvaJi/genshin-data/compare/0.18.0...0.18.1) (2022-03-12)

### Fixes

- **characters** fix wrong constellation number in some characters ([fef36a1](https://github.com/dvaJi/genshin-data/commit/fef36a1c4882fad4c1b86c4590f30fcb2561ace8))

## [0.18.0](https://github.com/dvaJi/genshin-data/compare/0.17.2...0.18.0) (2022-02-14)

### Features

- update GI data to v2.5 ([c3af337](https://github.com/dvaJi/genshin-data/commit/c3af33741c25582c14b35f5f354ae6c10ab0dbdc))

## [0.17.2](https://github.com/dvaJi/genshin-data/compare/0.17.1...0.17.2) (2022-01-30)

### Fixes

- strip all gender choices from furnishings and achievements ([32d1d01](https://github.com/dvaJi/genshin-data/commit/32d1d01c9251a66fc3139c17f4cc682f869dd7af))

## [0.17.1](https://github.com/dvaJi/genshin-data/compare/0.17.0...0.17.1) (2022-01-16)

### Fixes

- add bait to Divda Ray and Formalo Ray fishes ([4e7cfa9](https://github.com/dvaJi/genshin-data/commit/4e7cfa911eed7d12f50c4f4226ac8036ecfbc135))

## [0.17.0](https://github.com/dvaJi/genshin-data/compare/0.16.0...0.17.0) (2022-01-16)

### Features

- drop tdsx library ([#6](https://github.com/dvaJi/genshin-data/pull/6)) ([784543e](https://github.com/dvaJi/genshin-data/commit/784543eb3eb7bf124ef6e3570c98fbdf90282c9f))

- implement all achievements ([f588006](https://github.com/dvaJi/genshin-data/commit/f5880066fb43d4577a235b07da0c30a879d18f84))

- add furnishings data ([c9c5778](https://github.com/dvaJi/genshin-data/commit/c9c57788edd683e23bb99f8c51dfd33b93776223))

- add method to get all materials ([194c58d](https://github.com/dvaJi/genshin-data/commit/194c58d08975f2885c34dd728fd191af3bb7b434))

## [0.16.0](https://github.com/dvaJi/genshin-data/compare/0.15.0...0.16.0) (2021-12-31)

### Features

- update GI data to v2.4 ([f6e7c02b](https://github.com/dvaJi/genshin-data/commit/f6e7c02b9d7a70566d6f55e63c15bafcef7df7c6))

### Fixes

- **french** remove {NON_BREAK_SPACE} from all data ([8d91e7c7](https://github.com/dvaJi/genshin-data/commit/8d91e7c70f06720f5d5e1a2dbbc2501e3ebc15f3))

## [0.15.0](https://github.com/dvaJi/genshin-data/compare/0.14.1...0.15.0) (2021-11-22)

### Features

- update GI data to v2.3 ([ae8ae7e](https://github.com/dvaJi/genshin-data/commit/ae8ae7e336c1e2435af964927cf444bf21f0595b))

## [0.14.1](https://github.com/dvaJi/genshin-data/compare/0.14.0...0.14.1) (2021-11-07)

### BREAKING CHANGES

- artifacts properties '1pc', '2pc', and '4pc' were renamed to 'one_pc', 'two_pc', and 'four_pc' respectively.

### Fixes

- ignore json files at src directory in package to reduce file size ([dc0ecfb](https://github.com/dvaJi/genshin-data/commit/dc0ecfb6adcdef0b4c1e8627031ffa36c3232d0a))

- remove type on potions, ingredients, baits, fish, fishing_rods ([8758963](https://github.com/dvaJi/genshin-data/commit/8758963587d8c906ab6de5d0bc4c6cdc66cefc73))

## [0.14.0](https://github.com/dvaJi/genshin-data/compare/0.13.1...0.14.0) (2021-10-11)

### Features

- update data to version 2.2 ([8b406aa](https://github.com/dvaJi/genshin-data/commit/8b406aa4a13a4d11f6fff218590a94c100cd9cda))

- refactor character attributes skills ([599e499](https://github.com/dvaJi/genshin-data/commit/599e499fce3cf4eaa270aa3a5b51288e86e7766b))

## [0.13.1](https://github.com/dvaJi/genshin-data/compare/0.13.0...0.13.1) (2021-09-05)

### Features

- add fishing materials (fish, fishing rod and bait) ([5ca8638](https://github.com/dvaJi/genshin-data/commit/5ca863817795d57005b46dc7198f9e8105069c42))

- add 'domain' to characters and weapons ([7f24b11](https://github.com/dvaJi/genshin-data/commit/7f24b1197c11bebf60182322c81ea1324d5d080d))

## [0.13.0](https://github.com/dvaJi/genshin-data/compare/0.12.0...0.13.0) (2021-09-03)

### Features

- update data to GI v 2.1 ([d56ebab](https://github.com/dvaJi/genshin-data/commit/d56ebab867ca8415419d277c45e06521e5d251e4))

## [0.12.0](https://github.com/dvaJi/genshin-data/compare/0.11.2...0.12.0) (2021-08-13)

### Features

- **weapons** refactor ascensions array and implement 'stats' object that include all values by level and ascension ([262ae13](https://github.com/dvaJi/genshin-data/commit/262ae13cbb1030a4e33b9f61c50b991fcc8354b7))

## [0.11.2](https://github.com/dvaJi/genshin-data/compare/0.11.1...0.11.2) (2021-08-01)

### Fixes

- update food typings ([a0d7679](https://github.com/dvaJi/genshin-data/commit/a0d7679d5a0445002da0dde382f84d9a16bff072))

## [0.11.1](https://github.com/dvaJi/genshin-data/compare/0.11.0...0.11.1) (2021-07-21)

### Features

- added electro traveler ([08e436b](https://github.com/dvaJi/genshin-data/commit/08e436b9ff17a2a3afc94dd828e6184524dbf008))

## [0.11.0](https://github.com/dvaJi/genshin-data/compare/0.10.0...0.11.0) (2021-07-21)

### Features

- update data to version 2.0 ([14fb9d1](https://github.com/dvaJi/genshin-data/commit/14fb9d167f88f430d1c66a814f235bea01a8947c))

## [0.10.0](https://github.com/dvaJi/genshin-data/compare/0.9.1...0.10.0) (2021-06-08)

### Features

- update data to v1.6 ([a12cd47](https://github.com/dvaJi/genshin-data/commit/a12cd47b68bab17b1fed7079e78d5196a5571772))

## [0.9.1](https://github.com/dvaJi/genshin-data/compare/0.9.0...0.9.1) (2021-05-28)

### Fixes

- resolve primordial_jade_cutter error, add rarity to talent_materials and ascension, and export some character typings ([59e6b04](https://github.com/dvaJi/genshin-data/commit/59e6b043c401e89b5999f7b9739283812b0bab86))

## [0.9.0](https://github.com/dvaJi/genshin-data/compare/0.8.1...0.9.0) (2021-04-28)

### Features

- update data to v1.5 (#4) ([98755f7](https://github.com/dvaJi/genshin-data/commit/98755f7c179aea22663006d4bf94700e6a7f63f7))

## [0.8.1](https://github.com/dvaJi/genshin-data/compare/0.8.0...0.8.1) (2021-04-23)

### Fixes

- resolve error on CI

## [0.8.0](https://github.com/dvaJi/genshin-data/compare/0.7.5...0.8.0) (2021-04-23)

### Features

- restructure the data and have only one directory for the data ([8f6fab8](https://github.com/dvaJi/genshin-data/commit/8f6fab808e1e35296280a9dda6f46e72327b5eac))

- implement chs, cht, fr, de, id, ko, pt, th and vi languages ([e8f0824](https://github.com/dvaJi/genshin-data/commit/e8f08240acfdb9ae5985cc3f13274bf69a4b9ecf))

- improve unit test to implement all languages and fix characters attributes ([f5740b4](https://github.com/dvaJi/genshin-data/commit/f5740b4cc758bf6e26cdf14859e236e4b56fdb4e))

## [0.7.5](https://github.com/dvaJi/genshin-data/compare/0.7.4...0.7.5) (2021-04-15)

### Fixes

- **characters** format and organize attribute skills and update unit test ([36b5a3e](https://github.com/dvaJi/genshin-data/commit/36b5a3e460e4b8367f87e2442ea8c7c6243f05b9))

## [0.7.4](https://github.com/dvaJi/genshin-data/compare/0.7.3...0.7.4) (2021-04-13)

### Features

- **characters** add talent materials ([e0fe3ff](https://github.com/dvaJi/genshin-data/commit/e0fe3ff37ee92ae39d5bcfdf0333dd61eb63aea8))

## [0.7.3](https://github.com/dvaJi/genshin-data/compare/0.7.2...0.7.3) (2021-04-12)

### Fixes

- **characters** update descriptions and resolve some attributes for characters ([9d46f11](https://github.com/dvaJi/genshin-data/commit/9d46f1154d24f85f949e8a1d9acf3de3cea374a6))

## [0.7.2](https://github.com/dvaJi/genshin-data/compare/0.7.1...0.7.2) (2021-03-25)

### Features

- **characters** add info to skills and format all descriptions ([7033467](https://github.com/dvaJi/genshin-data/commit/7033467e342b524c400122927e1a480f66145261))

- **weapons** add ascension cost and move passive name attribute ([12026c9](https://github.com/dvaJi/genshin-data/commit/12026c96e0f8bf18d0244f1c4ce816ca38380624))

## [0.7.1](https://github.com/dvaJi/genshin-data/compare/0.7.0...0.7.1) (2021-03-25)

### Features

- **weapons** add bonus and round values ([6a069e5](https://github.com/dvaJi/genshin-data/commit/6a069e51b3e5fb094e8b5912a885f3f5fdf0bc3b))

## [0.7.0](https://github.com/dvaJi/genshin-data/compare/0.6.0...0.7.0) (2021-03-24)

### Features

- **weapons** update weapons to include ascensions and refinements ([373a5c6](https://github.com/dvaJi/genshin-data/commit/373a5c6bb5fdfa66804e1c53e644838bd1d5aa71))

- **artifacts** update artifacts ([c87ab33](https://github.com/dvaJi/genshin-data/commit/c87ab33e5261de052262f7329c12782a0946a5db))

- **characters** update all characters and typings ([f31ec2c](https://github.com/dvaJi/genshin-data/commit/f31ec2cbacc12c766d8a16ffb7fbf030423ebce1))

- **weapons** update weapons to v1.4.0 ([484cdec](https://github.com/dvaJi/genshin-data/commit/484cdec09ff6c8d1581f5e54dd06ff11756fc84c))

- **food** update foods data to v1.4.0 ([d90415f](https://github.com/dvaJi/genshin-data/commit/d90415f5548e613bb441b0c6153f13331923256c))

### Fixes

- update character types ([1f30862](https://github.com/dvaJi/genshin-data/commit/1f30862f0da6cab181ef384b1b30825f2d754c99))

- update typescript-eslint to resolve errors ([3d1bc4e](https://github.com/dvaJi/genshin-data/commit/3d1bc4ea1d3006ae40a46f5e12c2c7e5903c1c54))

## [0.6.0](https://github.com/dvaJi/genshin-data/compare/0.5.0...0.6.0) (2021-03-13)

### Features

- **core** refactor generate script and remove tierlist and builds ([49304ce](https://github.com/dvaJi/genshin-data/commit/49304ce18e1048ee5b0fd69dda229787a6fef52d))

- **materials** implement missing materials ([8077708](https://github.com/dvaJi/genshin-data/commit/8077708e843b5c7b81605ef39b06dd88219717b6))

### Fixes

- **ci** support nodejs v13 and v14 ([1e78196](https://github.com/dvaJi/genshin-data/commit/1e781963cbe6f1d4e9e2f0d2f00187c5bc4b7bbd))

## [0.5.0](https://github.com/dvaJi/genshin-data/compare/0.4.0...0.5.0) (2021-03-04)

### Features

- update to v1.3 part 2 (Hu Tao) ([e20d3a6](https://github.com/dvaJi/genshin-data/commit/e20d3a6d648c898478b2e328e01c3f019e938007))

- **builds** add Hu Tao build ([261c187](https://github.com/dvaJi/genshin-data/commit/261c1873ef35dc059826c431187042162bbe4110))

### Fixes

- **builds** fix weapons for chongyun and update xingqiu build ([f310135](https://github.com/dvaJi/genshin-data/commit/f31013541bff9973ab355b2092c8f66efc6fe469))

### Japanese

- **characters** remove useless text on all constellations name ([9313850](https://github.com/dvaJi/genshin-data/commit/931385070c839ddd5853c5703803e9d3ee917121))

## [0.4.0](https://github.com/dvaJi/genshin-data/compare/0.3.0...0.4.0) (2021-02-27)

### Features

- implement query argument for characters, materials, artifacts and weapons, it will accept 'select' property to return only the specified props ([a914452](https://github.com/dvaJi/genshin-data/commit/a91445203544d1fac37d1c11c8622d1f9f5d3274))

- implement rollup-plugin-dynamic-import-variables to support variables in dynamic imports ([02682b9](https://github.com/dvaJi/genshin-data/commit/02682b944986bc5d70750cda2a36c43180f8aae6))

- **characters:** added builds for albedo, amber, barbara, beidou, bennet, chongyun, diluc, diona, fischl, ganyu, jean, kaeya and keqing ([6afcdc3](https://github.com/dvaJi/genshin-data/commit/6afcdc3eb7bc88bc9c5accb498ebfa3bae130dd9))

- **characters:** add builds for klee, lisa, mona, ningguang, noelle, qiqi, razor, sucrose, tartaglia, venti, xiangling, xiao, xingqiu, xinyan and zhongli ([0ad5f75](https://github.com/dvaJi/genshin-data/commit/0ad5f75ea4f081058dafce2560362744412a16a3))

- **weapons:** update all weapons to v1.3 (added: staff of homa) ([7067dd7](https://github.com/dvaJi/genshin-data/commit/7067dd7b63c0cfba9a6a5e9adeced6f10bc49ae8))

### Fixes

- resolve 'Cannot read property 'options' of undefined' error ([7444934](https://github.com/dvaJi/genshin-data/commit/74449342eb6c39d8969eba76d21c04c86a3dfc63))

## [0.3.0](https://github.com/dvaJi/genshin-data/compare/0.2.1...0.3.0) (2021-02-13)

### Fixes

- **builds:** improve generate script to avoid data mutation ([0773aeb](https://github.com/dvaJi/genshin-data/commit/0773aeb421db2294ddcecc160a28d62083f0fc80))

### Japanese

- **weapons:** add all weapons in japanese ([ef836fb](https://github.com/dvaJi/genshin-data/commit/ef836fb22eaf0a013f3a00909c39cbf9e7a3f4b2))

- **materials:** add all current materials in japanese ([4f4cf22](https://github.com/dvaJi/genshin-data/commit/4f4cf2207ad1aedef209a6bb8512ea4086fd2329))

- **characters:** add current characters in japanese ([7598765](https://github.com/dvaJi/genshin-data/commit/7598765fe7005933ef023e67d79a6b5bfae9b403))

### Spanish

- **characters:** fix mona skills and passives ([7fc4482](https://github.com/dvaJi/genshin-data/commit/7fc44826d4b9ad0946bd595b22e2f32a918d5e14))

## [0.2.1](https://github.com/dvaJi/genshin-data/compare/0.2.0...0.2.1) (2021-02-06)

### Fixes

- **characters:** remove null value on Xiao data ([75d4232](https://github.com/dvaJi/genshin-data/commit/75d42329697b7f453a591176ee844792a05debd6))

## [0.2.0](https://github.com/dvaJi/genshin-data/compare/0.1.1...0.2.0) (2021-02-06)

### Features

- **weapons:** remove unreleased weapons ([e27248c](https://github.com/dvaJi/genshin-data/commit/e27248cdeefbaf28a415b1349ae7ea8fe8cc4695))

- implement tierlist() method to return current tierlist ([765d620](https://github.com/dvaJi/genshin-data/commit/765d620242a153c89c36a8c33273efd8ec818b01))

- update data to v1.3 ([e9f0e9d](https://github.com/dvaJi/genshin-data/commit/e9f0e9d6ef9eb0960ec5e2cd8435dca328746a63))

- improve builds by adding all recommended stats ([b99828d](https://github.com/dvaJi/genshin-data/commit/b99828d98ea3f51be284332227f6afd6ede9120d))

### Japanese

- **common:** add common.json in japanese ([c8c6a45](https://github.com/dvaJi/genshin-data/commit/c8c6a45742fd56c23ae7cb3ddbe946307b5813b6))

### Spanish

- **weapons:** remove quote character in weapons ([20b26a3](https://github.com/dvaJi/genshin-data/commit/20b26a32c6ec55de5f8f66f26c8bcadcbed2500d))

## [0.1.1](https://github.com/dvaJi/genshin-data/compare/0.1.0...0.1.1) (2021-01-30)

### Bug Fixes

- **core:** remove <br> tags from all descriptions ([2872899](https://github.com/dvaJi/genshin-data/commit/2872899891fe41cc40e3d18274e5710540a52cc4))

### Features

- export types ([41ddf86](https://github.com/dvaJi/genshin-data/commit/41ddf864fe1a77e72e121361c2b8a76455eaeb21))

### Japanese

- **artifacts:** implement artifacts in japanese ([0c8fce9](https://github.com/dvaJi/genshin-data/commit/0c8fce945c1ecab10be73cbdb4d8d3c876d900f3))

### Spanish

- **materials:** remove empty and null properties in some materials ([20b26a3](https://github.com/dvaJi/genshin-data/commit/20b26a32c6ec55de5f8f66f26c8bcadcbed2500d))

# 0.1.0 (2021-01-29)

### Features

- **core:** first commit ([a0b6f52](https://github.com/dvaJi/genshin-data/commit/a0b6f52232d37a056b50f7f099e7adedf3aa881f))
