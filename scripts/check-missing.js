import GenshinData, { languages } from '../dist/index.js';

const METHODS = [
  'achievements',
  'characters',
  'weapons',
  'artifacts',
  'commonMaterials',
  'elementalStoneMaterials',
  'materials',
  'food',
  'furnishings',
  'furnishingSets',
  'ingredients',
  'jewelsMaterials',
  'localMaterials',
  'namecards',
  'potions',
  'quests',
  'books',
  'talentLvlUpMaterials',
  'tcgActions',
  'tcgCharacters',
  'tcgCards',
  'weaponPrimaryMaterials',
  'weaponSecondaryMaterials',
  'domainsList',
  'weaponSkins',
  // NOTE: `domains` is deliberately NOT here — it returns a single DomainsJSON object, not an
  // array, and compareData maps over it (that crash is why this entry was removed).
];

const data = languages.reduce((obj, key) => {
  obj[key] = new GenshinData({ language: key });
  return obj;
}, {});

async function main() {
  const keys = Object.keys(data).filter((k) => k !== 'english');
  for (const method of METHODS) {
    const dataEN = await data.english[method]();
    const comp = compareData(dataEN, method);

    for (const key of keys) {
      const dataLang = await data[key][method]();
      comp(dataLang, key);
    }
  }
}

function compareData(original, collectionName) {
  const originalIds = original.map((c) => c.id);
  console.log(`[EN] Total ${collectionName}:`, original.length);

  return (loc = [], lang) => {
    const locIds = loc.map((c) => c.id);
    const missings = originalIds.filter((c) => !locIds.includes(c));
    console.log(
      `[${lang}] Missing ${collectionName}: ${missings.length}:`,
      missings
    );
  };
}

main();
