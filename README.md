# Genshin Data

This information is from fandom and various other sources (credits are at the bottom).

## What's inside

Per-language folders (`src/data/<lang>/`): characters (with raw base stats/growth curves/promotion
bonuses for calculators), weapons, artifacts, materials, food, furnishing, furnishing sets,
achievements, domains, TCG, monsters (enemies AND living beings), geography, namecards, books,
quests (journal/Travel Log chapters with sub-quests and rewards — no dialogue trees).

Language-neutral tables (`src/shared/`): growth curves (`curves()`), artifact level/affix tables
(`artifactTables()`), and the per-character/weapon upgrade material checklist (`upgradeMaterials()`).

## How To Use

Use npm to install it from the npm registry by running `npm install genshin-data`

Put the following in a `server.js` file.

```Javascript

var GenshinData = require('genshin-data');

const genshinData = new GenshinData();

// Promises
genshinData.characters()
.then(function (characters) {
    console.log(characters);
});

// Async/await
const characters = await genshinData.characters();
const books = await genshinData.books();
const quests = await genshinData.quests();
const namecards = await genshinData.namecards();
const furnishingSets = await genshinData.furnishingSets();
const curves = genshinData.curves();          // avatar/weapon/monster growth curves
const artifactTables = genshinData.artifactTables();
const upgradeMaterials = genshinData.upgradeMaterials(); // checklist, NOT quantities
console.log(characters);
```

Run `npm install` followed by `node server.js`

# Sources

Data: GenshinData repo

English data: [Genshin Impact Wiki](https://genshin-impact.fandom.com/)

Spanish data: [Genshin Impact Spanish Wiki](https://genshin-impact.fandom.com/es/)

Japanese data: [Kamigame Genshin Wiki](https://kamigame.jp/genshin/index.html)


# [License](LICENSE)
"Genshin Data" isn’t endorsed by MiHoyo and doesn’t reflect the views or opinions of MiHoyo or anyone officially involved in producing or managing Genshin Impact. Genshin Impact and MiHoyo are trademarks or registered trademarks of MiHoyo,
