# Farm Together 2: Tree Season, Farm Level & Harvest Finder

Static page. A filterable, sortable, searchable table of the 63 trees (CONFIRMED by a full parse of the source file, not a sample: `parse.py` reads `source.html` in full and regex-matches every `<article id="item-...">` card, finding 63, matching the source page's own "All 63 Trees" title and its per-category item counts): name, seasons, farm level unlock, cost per plot, base harvest (coins and XP, or Diamonds for event trees), yields, and requirements. A "Planner" view picks a season and a farm level and lists every tree that can be planted, sorted by a derived harvest-coins-per-plot-cost ratio or by base harvest coins.

## Data

Parsed from `../source.html` (bloxodes.com, "Farm Together 2 Trees", https://bloxodes.com/wiki/farm-together-2/trees, fetched 2026-12-06) via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

62 of the 63 trees have a Requires value in the source (16 of those are a "-" placeholder, meaning no requirement); Flowering Cherry Tree has no Requires field at all (not even a dash) and is stored and shown as "-" here rather than guessed. Fruit Bat Tree has no season listed in the source (a dash, since it is bought with Diamonds during the Spooky Harvest event) and its seasons array is empty; it is excluded from season filtering. Money Tree and Fruit Bat Tree are priced and harvested in Diamonds rather than coins (`costDiamonds`/`harvestDiamonds` fields); they have no `harvestCoinsPerCostCoin_derived` value, since that ratio only applies to coin-cost trees. There is no growth time field in the source for any tree; none is invented here.

`harvestCoinsPerCostCoin_derived` is computed here (base harvest coins divided by cost per plot in coins) and is not a value stated by the source; it is labeled `_derived` in the data and called out as derived in the page footer.

## Files

- `index.html` — the page (two views: All trees, Planner)
- `data.js` — the 63 trees' data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source. Verify in game.
