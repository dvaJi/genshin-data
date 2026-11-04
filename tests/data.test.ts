import { assert, expect, test } from 'vitest';
import fs from 'fs/promises';

test('All data folders are equal', async () => {
  const locales = await fs.readdir('src/data');

  const files = await Promise.all(
    locales.map(async (locale) => {
      const files = await fs.readdir(`src/data/${locale}`);
      return { locale, files };
    })
  );

  // console.log(files);
  expect(files.length).toEqual(15);

  // Compare all files result recursively
  files.forEach((file) => {
    files.forEach((file2) => {
      if (file.locale !== file2.locale) {
        expect(file.files).toEqual(file2.files);
      }
    });
  });
});

test('All files are equal', async () => {
  const locales = await fs.readdir('src/data');

  let allFiles = {};
  for await (const locale of locales) {
    const folders = await fs.readdir(`src/data/${locale}`);

    for (const folder of folders) {
      if (folder.endsWith('.json')) continue;
      const files = await fs.readdir(`src/data/${locale}/${folder}`);
      if (!allFiles[locale]) {
        allFiles[locale] = [];
      }

      allFiles[locale].push(...files);
    }
  }

  // Compare all files result recursively
  console.log(allFiles);
  Object.values(allFiles).forEach((file) => {
    Object.values(allFiles).forEach((file2) => {
      expect(file).toEqual(file2);
    });
  });
});

test('Shared (language-neutral) tables are present and shaped', async () => {
  const curves = (await import('../src/shared/curves.json')).default;
  const artifacts = (await import('../src/shared/artifacts.json')).default;
  const upgrade = (await import('../src/shared/upgrade.json')).default;

  for (const kind of ['avatar', 'weapon', 'monster']) {
    expect(Array.isArray(curves[kind])).toBe(true);
    expect(curves[kind].length).toBeGreaterThan(0);
    expect(curves[kind][0].curveInfos.length).toBeGreaterThan(0);
  }
  for (const key of ['level', 'mainProp', 'affix', 'affixNormalizedParam', 'sets']) {
    expect(Array.isArray(artifacts[key])).toBe(true);
    expect(artifacts[key].length).toBeGreaterThan(0);
  }
  expect(Object.keys(upgrade.avatar).length).toBeGreaterThan(100);
  expect(Object.keys(upgrade.weapon).length).toBeGreaterThan(200);
  // Values are rarities, not quantities (see docs in the generator repo).
  const first = upgrade.avatar['10000002'];
  expect(first.every((m) => typeof m.id === 'number' && typeof m.rarity === 'number')).toBe(true);
});
