const TREES = [
  {
    "name": "Apple Tree",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "farmLevel": 1,
    "costPerPlotRaw": "100 coins",
    "costCoins": 100,
    "costDiamonds": null,
    "baseHarvestRaw": "8 coins, 1 XP",
    "harvestCoins": 8,
    "harvestXp": 1,
    "harvestDiamonds": null,
    "yields": [
      "Apples"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.08
  },
  {
    "name": "Royal Gala Apple Tree",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "farmLevel": 19,
    "costPerPlotRaw": "1,700 coins",
    "costCoins": 1700,
    "costDiamonds": null,
    "baseHarvestRaw": "80 coins, 11 XP",
    "harvestCoins": 80,
    "harvestXp": 11,
    "harvestDiamonds": null,
    "yields": [
      "Apples"
    ],
    "requires": "Apple Tree Lv. 20",
    "harvestCoinsPerCostCoin_derived": 0.0471
  },
  {
    "name": "Reinette Apple Tree",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 31,
    "costPerPlotRaw": "3,440 coins",
    "costCoins": 3440,
    "costDiamonds": null,
    "baseHarvestRaw": "120 coins, 10 XP",
    "harvestCoins": 120,
    "harvestXp": 10,
    "harvestDiamonds": null,
    "yields": [
      "Apples"
    ],
    "requires": "Apple Tree Lv. 40; Royal Gala Apple Tree Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.0349
  },
  {
    "name": "Granny Smith Apple Tree",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "farmLevel": 58,
    "costPerPlotRaw": "8,650 coins",
    "costCoins": 8650,
    "costDiamonds": null,
    "baseHarvestRaw": "190 coins, 13 XP",
    "harvestCoins": 190,
    "harvestXp": 13,
    "harvestDiamonds": null,
    "yields": [
      "Apples"
    ],
    "requires": "Apple Tree Lv. 60; Royal Gala Apple Tree Lv. 25; Reinette Apple Tree Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.022
  },
  {
    "name": "Golden Apple Tree",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "farmLevel": 79,
    "costPerPlotRaw": "13,650 coins",
    "costCoins": 13650,
    "costDiamonds": null,
    "baseHarvestRaw": "155 coins, 10 XP",
    "harvestCoins": 155,
    "harvestXp": 10,
    "harvestDiamonds": null,
    "yields": [
      "Apples"
    ],
    "requires": "Apple Tree Lv. 80; Royal Gala Apple Tree Lv. 35; Reinette Apple Tree Lv. 25; Granny Smith Apple Tree Lv. 15Read more",
    "harvestCoinsPerCostCoin_derived": 0.0114
  },
  {
    "name": "Lemon Tree",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "farmLevel": 2,
    "costPerPlotRaw": "150 coins",
    "costCoins": 150,
    "costDiamonds": null,
    "baseHarvestRaw": "20 coins, 3 XP",
    "harvestCoins": 20,
    "harvestXp": 3,
    "harvestDiamonds": null,
    "yields": [
      "Citrus"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.1333
  },
  {
    "name": "Orange Tree",
    "seasons": [
      "Spring"
    ],
    "farmLevel": 17,
    "costPerPlotRaw": "1,460 coins",
    "costCoins": 1460,
    "costDiamonds": null,
    "baseHarvestRaw": "120 coins, 11 XP",
    "harvestCoins": 120,
    "harvestXp": 11,
    "harvestDiamonds": null,
    "yields": [
      "Citrus"
    ],
    "requires": "Lemon Tree Lv. 15; Pear Tree Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0822
  },
  {
    "name": "Lime Tree",
    "seasons": [
      "Spring"
    ],
    "farmLevel": 26,
    "costPerPlotRaw": "2,665 coins",
    "costCoins": 2665,
    "costDiamonds": null,
    "baseHarvestRaw": "160 coins, 13 XP",
    "harvestCoins": 160,
    "harvestXp": 13,
    "harvestDiamonds": null,
    "yields": [
      "Citrus"
    ],
    "requires": "Lemon Tree Lv. 25; Orange Tree Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.06
  },
  {
    "name": "Tangerine Tree",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 51,
    "costPerPlotRaw": "7,125 coins",
    "costCoins": 7125,
    "costDiamonds": null,
    "baseHarvestRaw": "175 coins, 12 XP",
    "harvestCoins": 175,
    "harvestXp": 12,
    "harvestDiamonds": null,
    "yields": [
      "Citrus"
    ],
    "requires": "Lemon Tree Lv. 40; Orange Tree Lv. 25; Lime Tree Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.0246
  },
  {
    "name": "Yuzu Tree",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "farmLevel": 72,
    "costPerPlotRaw": "12,000 coins",
    "costCoins": 12000,
    "costDiamonds": null,
    "baseHarvestRaw": "225 coins, 14 XP",
    "harvestCoins": 225,
    "harvestXp": 14,
    "harvestDiamonds": null,
    "yields": [
      "Citrus"
    ],
    "requires": "Orange Tree Lv. 40; Lime Tree Lv. 25; Tangerine Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.0187
  },
  {
    "name": "Blood Tangerine",
    "seasons": [
      "Spring"
    ],
    "farmLevel": 81,
    "costPerPlotRaw": "14,200 coins",
    "costCoins": 14200,
    "costDiamonds": null,
    "baseHarvestRaw": "390 coins, 23 XP",
    "harvestCoins": 390,
    "harvestXp": 23,
    "harvestDiamonds": null,
    "yields": [
      "Citrus"
    ],
    "requires": "Tangerine Tree Lv. 30",
    "harvestCoinsPerCostCoin_derived": 0.0275
  },
  {
    "name": "Pear Tree",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn"
    ],
    "farmLevel": 4,
    "costPerPlotRaw": "250 coins",
    "costCoins": 250,
    "costDiamonds": null,
    "baseHarvestRaw": "20 coins, 3 XP",
    "harvestCoins": 20,
    "harvestXp": 3,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": "Apple Tree Lv. 10; Lemon Tree Lv. 5",
    "harvestCoinsPerCostCoin_derived": 0.08
  },
  {
    "name": "Peach Tree",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "farmLevel": 13,
    "costPerPlotRaw": "1,000 coins",
    "costCoins": 1000,
    "costDiamonds": null,
    "baseHarvestRaw": "60 coins, 6 XP",
    "harvestCoins": 60,
    "harvestXp": 6,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.06
  },
  {
    "name": "Apricot Tree",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "farmLevel": 23,
    "costPerPlotRaw": "2,250 coins",
    "costCoins": 2250,
    "costDiamonds": null,
    "baseHarvestRaw": "95 coins, 8 XP",
    "harvestCoins": 95,
    "harvestXp": 8,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": "Peach Tree Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0422
  },
  {
    "name": "Prickly Pear Cactus",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "farmLevel": 37,
    "costPerPlotRaw": "4,440 coins",
    "costCoins": 4440,
    "costDiamonds": null,
    "baseHarvestRaw": "135 coins, 10 XP",
    "harvestCoins": 135,
    "harvestXp": 10,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0304
  },
  {
    "name": "Plum Tree",
    "seasons": [
      "Spring",
      "Autumn",
      "Winter"
    ],
    "farmLevel": 45,
    "costPerPlotRaw": "5,925 coins",
    "costCoins": 5925,
    "costDiamonds": null,
    "baseHarvestRaw": "120 coins, 9 XP",
    "harvestCoins": 120,
    "harvestXp": 9,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0203
  },
  {
    "name": "Quince Tree",
    "seasons": [
      "Spring",
      "Autumn",
      "Winter"
    ],
    "farmLevel": 68,
    "costPerPlotRaw": "10,925 coins",
    "costCoins": 10925,
    "costDiamonds": null,
    "baseHarvestRaw": "160 coins, 11 XP",
    "harvestCoins": 160,
    "harvestXp": 11,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": "Peach Tree Lv. 40; Apricot Tree Lv. 30",
    "harvestCoinsPerCostCoin_derived": 0.0146
  },
  {
    "name": "Wonderful Pomegranate",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 96,
    "costPerPlotRaw": "18,300 coins",
    "costCoins": 18300,
    "costDiamonds": null,
    "baseHarvestRaw": "285 coins, 16 XP",
    "harvestCoins": 285,
    "harvestXp": 16,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0156
  },
  {
    "name": "Purple Heart Pomegranate",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "farmLevel": 116,
    "costPerPlotRaw": "24,300 coins",
    "costCoins": 24300,
    "costDiamonds": null,
    "baseHarvestRaw": "330 coins, 18 XP",
    "harvestCoins": 330,
    "harvestXp": 18,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": "Wonderful Pomegranate Lv. 25",
    "harvestCoinsPerCostCoin_derived": 0.0136
  },
  {
    "name": "Haku Botan Pomegranate",
    "seasons": [
      "Autumn"
    ],
    "farmLevel": 140,
    "costPerPlotRaw": "32,275 coins",
    "costCoins": 32275,
    "costDiamonds": null,
    "baseHarvestRaw": "600 coins, 30 XP",
    "harvestCoins": 600,
    "harvestXp": 30,
    "harvestDiamonds": null,
    "yields": [
      "Fruits"
    ],
    "requires": "Wonderful Pomegranate Lv. 50; Purple Heart Pomegranate Lv. 25",
    "harvestCoinsPerCostCoin_derived": 0.0186
  },
  {
    "name": "Pine Tree",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 7,
    "costPerPlotRaw": "460 coins",
    "costCoins": 460,
    "costDiamonds": null,
    "baseHarvestRaw": "40 coins, 4 XP",
    "harvestCoins": 40,
    "harvestXp": 4,
    "harvestDiamonds": null,
    "yields": [
      "Nuts"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.087
  },
  {
    "name": "Walnut Tree",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "farmLevel": 66,
    "costPerPlotRaw": "10,500 coins",
    "costCoins": 10500,
    "costDiamonds": null,
    "baseHarvestRaw": "210 coins, 13 XP",
    "harvestCoins": 210,
    "harvestXp": 13,
    "harvestDiamonds": null,
    "yields": [
      "Nuts"
    ],
    "requires": "Pine Tree Lv. 25",
    "harvestCoinsPerCostCoin_derived": 0.02
  },
  {
    "name": "Black Walnut Tree",
    "seasons": [
      "Autumn"
    ],
    "farmLevel": 84,
    "costPerPlotRaw": "15,000 coins",
    "costCoins": 15000,
    "costDiamonds": null,
    "baseHarvestRaw": "400 coins, 23 XP",
    "harvestCoins": 400,
    "harvestXp": 23,
    "harvestDiamonds": null,
    "yields": [
      "Nuts"
    ],
    "requires": "Walnut Tree Lv. 20",
    "harvestCoinsPerCostCoin_derived": 0.0267
  },
  {
    "name": "Almond Tree",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 86,
    "costPerPlotRaw": "15,500 coins",
    "costCoins": 15500,
    "costDiamonds": null,
    "baseHarvestRaw": "260 coins, 15 XP",
    "harvestCoins": 260,
    "harvestXp": 15,
    "harvestDiamonds": null,
    "yields": [
      "Nuts"
    ],
    "requires": "Pine Tree Lv. 40; Walnut Tree Lv. 20",
    "harvestCoinsPerCostCoin_derived": 0.0168
  },
  {
    "name": "Livermore Walnut Tree",
    "seasons": [
      "Winter"
    ],
    "farmLevel": 108,
    "costPerPlotRaw": "22,000 coins",
    "costCoins": 22000,
    "costDiamonds": null,
    "baseHarvestRaw": "490 coins, 26 XP",
    "harvestCoins": 490,
    "harvestXp": 26,
    "harvestDiamonds": null,
    "yields": [
      "Nuts"
    ],
    "requires": "Walnut Tree Lv. 40; Black Walnut Tree Lv. 20",
    "harvestCoinsPerCostCoin_derived": 0.0223
  },
  {
    "name": "Pistachio Tree",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "farmLevel": 112,
    "costPerPlotRaw": "23,000 coins",
    "costCoins": 23000,
    "costDiamonds": null,
    "baseHarvestRaw": "320 coins, 18 XP",
    "harvestCoins": 320,
    "harvestXp": 18,
    "harvestDiamonds": null,
    "yields": [
      "Nuts"
    ],
    "requires": "Pine Tree Lv. 50; Walnut Tree Lv. 25; Almond Tree Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.0139
  },
  {
    "name": "Banana Tree",
    "seasons": [
      "Summer"
    ],
    "farmLevel": 9,
    "costPerPlotRaw": "625 coins",
    "costCoins": 625,
    "costDiamonds": null,
    "baseHarvestRaw": "70 coins, 8 XP",
    "harvestCoins": 70,
    "harvestXp": 8,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.112
  },
  {
    "name": "Coconut Tree",
    "seasons": [
      "Summer"
    ],
    "farmLevel": 20,
    "costPerPlotRaw": "1,835 coins",
    "costCoins": 1835,
    "costDiamonds": null,
    "baseHarvestRaw": "130 coins, 11 XP",
    "harvestCoins": 130,
    "harvestXp": 11,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Banana Tree Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0708
  },
  {
    "name": "Burro Banana Tree",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "farmLevel": 47,
    "costPerPlotRaw": "6,300 coins",
    "costCoins": 6300,
    "costDiamonds": null,
    "baseHarvestRaw": "160 coins, 12 XP",
    "harvestCoins": 160,
    "harvestXp": 12,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Banana Tree Lv. 40",
    "harvestCoinsPerCostCoin_derived": 0.0254
  },
  {
    "name": "Mango",
    "seasons": [
      "Summer"
    ],
    "farmLevel": 53,
    "costPerPlotRaw": "7,540 coins",
    "costCoins": 7540,
    "costDiamonds": null,
    "baseHarvestRaw": "280 coins, 13 XP",
    "harvestCoins": 280,
    "harvestXp": 13,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Apricot Tree Lv. 20; Coconut Tree Lv. 20; Pear Tree Lv. 30",
    "harvestCoinsPerCostCoin_derived": 0.0371
  },
  {
    "name": "Haden Mango",
    "seasons": [
      "Winter"
    ],
    "farmLevel": 59,
    "costPerPlotRaw": "8,850 coins",
    "costCoins": 8850,
    "costDiamonds": null,
    "baseHarvestRaw": "305 coins, 20 XP",
    "harvestCoins": 305,
    "harvestXp": 20,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Mango Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0345
  },
  {
    "name": "Kent Mango",
    "seasons": [
      "Autumn"
    ],
    "farmLevel": 64,
    "costPerPlotRaw": "10,000 coins",
    "costCoins": 10000,
    "costDiamonds": null,
    "baseHarvestRaw": "325 coins, 21 XP",
    "harvestCoins": 325,
    "harvestXp": 21,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Mango Lv. 20; Haden Mango Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0325
  },
  {
    "name": "Mango Alphonso",
    "seasons": [
      "Spring"
    ],
    "farmLevel": 70,
    "costPerPlotRaw": "11,400 coins",
    "costCoins": 11400,
    "costDiamonds": null,
    "baseHarvestRaw": "350 coins, 22 XP",
    "harvestCoins": 350,
    "harvestXp": 22,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Mango Lv. 25; Haden Mango Lv. 15; Kent Mango Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0307
  },
  {
    "name": "Red Dacca Banana Tree",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "farmLevel": 88,
    "costPerPlotRaw": "16,000 coins",
    "costCoins": 16000,
    "costDiamonds": null,
    "baseHarvestRaw": "265 coins, 16 XP",
    "harvestCoins": 265,
    "harvestXp": 16,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Banana Tree Lv. 60; Burro Banana Tree Lv. 40",
    "harvestCoinsPerCostCoin_derived": 0.0166
  },
  {
    "name": "Blue Java Banana Tree",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "farmLevel": 118,
    "costPerPlotRaw": "25,000 coins",
    "costCoins": 25000,
    "costDiamonds": null,
    "baseHarvestRaw": "335 coins, 18 XP",
    "harvestCoins": 335,
    "harvestXp": 18,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Banana Tree Lv. 80; Burro Banana Tree Lv. 60; Red Dacca Banana Tree Lv. 40",
    "harvestCoinsPerCostCoin_derived": 0.0134
  },
  {
    "name": "Hass Avocado",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "farmLevel": 149,
    "costPerPlotRaw": "35,500 coins",
    "costCoins": 35500,
    "costDiamonds": null,
    "baseHarvestRaw": "400 coins, 20 XP",
    "harvestCoins": 400,
    "harvestXp": 20,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0113
  },
  {
    "name": "Common Dragonfruit Tree",
    "seasons": [
      "Winter"
    ],
    "farmLevel": 160,
    "costPerPlotRaw": "40,000 coins",
    "costCoins": 40000,
    "costDiamonds": null,
    "baseHarvestRaw": "670 coins, 32 XP",
    "harvestCoins": 670,
    "harvestXp": 32,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0168
  },
  {
    "name": "Gwen Avocado",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "farmLevel": 175,
    "costPerPlotRaw": "45,000 coins",
    "costCoins": 45000,
    "costDiamonds": null,
    "baseHarvestRaw": "460 coins, 22 XP",
    "harvestCoins": 460,
    "harvestXp": 22,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Hass Avocado Lv. 30",
    "harvestCoinsPerCostCoin_derived": 0.0102
  },
  {
    "name": "Yellow Dragonfruit Tree",
    "seasons": [
      "Spring"
    ],
    "farmLevel": 188,
    "costPerPlotRaw": "50,250 coins",
    "costCoins": 50250,
    "costDiamonds": null,
    "baseHarvestRaw": "760 coins, 35 XP",
    "harvestCoins": 760,
    "harvestXp": 35,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Common Dragonfruit Tree Lv. 25",
    "harvestCoinsPerCostCoin_derived": 0.0151
  },
  {
    "name": "Pinkerton Avocado",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 220,
    "costPerPlotRaw": "64,000 coins",
    "costCoins": 64000,
    "costDiamonds": null,
    "baseHarvestRaw": "550 coins, 25 XP",
    "harvestCoins": 550,
    "harvestXp": 25,
    "harvestDiamonds": null,
    "yields": [
      "Tropicals"
    ],
    "requires": "Hass Avocado Lv. 60; Gwen Avocado Lv. 30",
    "harvestCoinsPerCostCoin_derived": 0.0086
  },
  {
    "name": "Black Mulberry",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "farmLevel": 21,
    "costPerPlotRaw": "1,975 coins",
    "costCoins": 1975,
    "costDiamonds": null,
    "baseHarvestRaw": "88 coins, 13 XP",
    "harvestCoins": 88,
    "harvestXp": 13,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0446
  },
  {
    "name": "Red Mulberry",
    "seasons": [
      "Autumn"
    ],
    "farmLevel": 32,
    "costPerPlotRaw": "3,600 coins",
    "costCoins": 3600,
    "costDiamonds": null,
    "baseHarvestRaw": "190 coins, 15 XP",
    "harvestCoins": 190,
    "harvestXp": 15,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": "Black Mulberry Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0528
  },
  {
    "name": "Raspberry",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "farmLevel": 39,
    "costPerPlotRaw": "4,800 coins",
    "costCoins": 4800,
    "costDiamonds": null,
    "baseHarvestRaw": "140 coins, 10 XP",
    "harvestCoins": 140,
    "harvestXp": 10,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": "Black Mulberry Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.0292
  },
  {
    "name": "White Mulberry",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "farmLevel": 44,
    "costPerPlotRaw": "5,740 coins",
    "costCoins": 5740,
    "costDiamonds": null,
    "baseHarvestRaw": "155 coins, 12 XP",
    "harvestCoins": 155,
    "harvestXp": 12,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": "Black Mulberry Lv. 15; Red Mulberry Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.027
  },
  {
    "name": "Blueberry",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "farmLevel": 92,
    "costPerPlotRaw": "17,200 coins",
    "costCoins": 17200,
    "costDiamonds": null,
    "baseHarvestRaw": "275 coins, 16 XP",
    "harvestCoins": 275,
    "harvestXp": 16,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.016
  },
  {
    "name": "Redcurrant",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 128,
    "costPerPlotRaw": "28,200 coins",
    "costCoins": 28200,
    "costDiamonds": null,
    "baseHarvestRaw": "350 coins, 19 XP",
    "harvestCoins": 350,
    "harvestXp": 19,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": "Blueberry Lv. 30",
    "harvestCoinsPerCostCoin_derived": 0.0124
  },
  {
    "name": "Bing Cherry",
    "seasons": [
      "Spring"
    ],
    "farmLevel": 133,
    "costPerPlotRaw": "30,000 coins",
    "costCoins": 30000,
    "costDiamonds": null,
    "baseHarvestRaw": "580 coins, 30 XP",
    "harvestCoins": 580,
    "harvestXp": 30,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": "Flowering Cherry Tree Lv. 60",
    "harvestCoinsPerCostCoin_derived": 0.0193
  },
  {
    "name": "Rainier Cherry",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "farmLevel": 156,
    "costPerPlotRaw": "38,000 coins",
    "costCoins": 38000,
    "costDiamonds": null,
    "baseHarvestRaw": "420 coins, 21 XP",
    "harvestCoins": 420,
    "harvestXp": 21,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": "Flowering Cherry Tree Lv. 70; Bing Cherry Lv. 25",
    "harvestCoinsPerCostCoin_derived": 0.0111
  },
  {
    "name": "Black Pearl Cherry",
    "seasons": [
      "Autumn"
    ],
    "farmLevel": 200,
    "costPerPlotRaw": "55,300 coins",
    "costCoins": 55300,
    "costDiamonds": null,
    "baseHarvestRaw": "800 coins, 35 XP",
    "harvestCoins": 800,
    "harvestXp": 35,
    "harvestDiamonds": null,
    "yields": [
      "Berries"
    ],
    "requires": "Flowering Cherry Tree Lv. 80; Bing Cherry Lv. 50",
    "harvestCoinsPerCostCoin_derived": 0.0145
  },
  {
    "name": "Flowering Cherry Tree",
    "seasons": [
      "Autumn"
    ],
    "farmLevel": 30,
    "costPerPlotRaw": "3,275 coins",
    "costCoins": 3275,
    "costDiamonds": null,
    "baseHarvestRaw": "180 coins, 14 XP",
    "harvestCoins": 180,
    "harvestXp": 14,
    "harvestDiamonds": null,
    "yields": [
      "Stellate Flowers"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.055
  },
  {
    "name": "Bamboo",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "farmLevel": 35,
    "costPerPlotRaw": "4,500 coins",
    "costCoins": 4500,
    "costDiamonds": null,
    "baseHarvestRaw": "80 coins, 6 XP",
    "harvestCoins": 80,
    "harvestXp": 6,
    "harvestDiamonds": null,
    "yields": [
      "Greens"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0178
  },
  {
    "name": "Fargesia Bamboo",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "farmLevel": 42,
    "costPerPlotRaw": "5,350 coins",
    "costCoins": 5350,
    "costDiamonds": null,
    "baseHarvestRaw": "150 coins, 11 XP",
    "harvestCoins": 150,
    "harvestXp": 11,
    "harvestDiamonds": null,
    "yields": [
      "Greens"
    ],
    "requires": "Bamboo Lv. 15",
    "harvestCoinsPerCostCoin_derived": 0.028
  },
  {
    "name": "Golden Bamboo",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "farmLevel": 49,
    "costPerPlotRaw": "6,715 coins",
    "costCoins": 6715,
    "costDiamonds": null,
    "baseHarvestRaw": "170 coins, 12 XP",
    "harvestCoins": 170,
    "harvestXp": 12,
    "harvestDiamonds": null,
    "yields": [
      "Greens"
    ],
    "requires": "Bamboo Lv. 25; Fargesia Bamboo Lv. 10",
    "harvestCoinsPerCostCoin_derived": 0.0253
  },
  {
    "name": "Clove Tree",
    "seasons": [
      "Summer"
    ],
    "farmLevel": 75,
    "costPerPlotRaw": "12,650 coins",
    "costCoins": 12650,
    "costDiamonds": null,
    "baseHarvestRaw": "365 coins, 22 XP",
    "harvestCoins": 365,
    "harvestXp": 22,
    "harvestDiamonds": null,
    "yields": [
      "Spices"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0289
  },
  {
    "name": "Ceylon Cinnamon Tree",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "farmLevel": 90,
    "costPerPlotRaw": "16,600 coins",
    "costCoins": 16600,
    "costDiamonds": null,
    "baseHarvestRaw": "270 coins, 16 XP",
    "harvestCoins": 270,
    "harvestXp": 16,
    "harvestDiamonds": null,
    "yields": [
      "Spices"
    ],
    "requires": "Plum Tree Lv. 30",
    "harvestCoinsPerCostCoin_derived": 0.0163
  },
  {
    "name": "Cassia Cinnamon Tree",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "farmLevel": 104,
    "costPerPlotRaw": "20,650 coins",
    "costCoins": 20650,
    "costDiamonds": null,
    "baseHarvestRaw": "300 coins, 17 XP",
    "harvestCoins": 300,
    "harvestXp": 17,
    "harvestDiamonds": null,
    "yields": [
      "Spices"
    ],
    "requires": "Ceylon Cinnamon Tree Lv. 20",
    "harvestCoinsPerCostCoin_derived": 0.0145
  },
  {
    "name": "Forastero Cocoa Tree",
    "seasons": [
      "Summer"
    ],
    "farmLevel": 120,
    "costPerPlotRaw": "25,600 coins",
    "costCoins": 25600,
    "costDiamonds": null,
    "baseHarvestRaw": "530 coins, 28 XP",
    "harvestCoins": 530,
    "harvestXp": 28,
    "harvestDiamonds": null,
    "yields": [
      "Spices"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0207
  },
  {
    "name": "Criollo Cocoa Tree",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "farmLevel": 136,
    "costPerPlotRaw": "31,000 coins",
    "costCoins": 31000,
    "costDiamonds": null,
    "baseHarvestRaw": "375 coins, 18 XP",
    "harvestCoins": 375,
    "harvestXp": 18,
    "harvestDiamonds": null,
    "yields": [
      "Spices"
    ],
    "requires": "Forastero Cocoa Tree Lv. 20",
    "harvestCoinsPerCostCoin_derived": 0.0121
  },
  {
    "name": "Trinitario Cocoa Tree",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "farmLevel": 152,
    "costPerPlotRaw": "36,500 coins",
    "costCoins": 36500,
    "costDiamonds": null,
    "baseHarvestRaw": "410 coins, 21 XP",
    "harvestCoins": 410,
    "harvestXp": 21,
    "harvestDiamonds": null,
    "yields": [
      "Spices"
    ],
    "requires": "Forastero Cocoa Tree Lv. 40; Criollo Cocoa Tree Lv. 20",
    "harvestCoinsPerCostCoin_derived": 0.0112
  },
  {
    "name": "Brown Turkey Fig Tree",
    "seasons": [
      "Spring",
      "Summer",
      "Winter"
    ],
    "farmLevel": 127,
    "costPerPlotRaw": "27,800 coins",
    "costCoins": 27800,
    "costDiamonds": null,
    "baseHarvestRaw": "275 coins, 15 XP",
    "harvestCoins": 275,
    "harvestXp": 15,
    "harvestDiamonds": null,
    "yields": [
      "Melons"
    ],
    "requires": null,
    "harvestCoinsPerCostCoin_derived": 0.0099
  },
  {
    "name": "Adriatic Fig Tree",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "farmLevel": 145,
    "costPerPlotRaw": "34,000 coins",
    "costCoins": 34000,
    "costDiamonds": null,
    "baseHarvestRaw": "395 coins, 20 XP",
    "harvestCoins": 395,
    "harvestXp": 20,
    "harvestDiamonds": null,
    "yields": [
      "Melons"
    ],
    "requires": "Brown Turkey Fig Tree Lv. 25",
    "harvestCoinsPerCostCoin_derived": 0.0116
  },
  {
    "name": "Money Tree",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "farmLevel": 19,
    "costPerPlotRaw": "15 Diamonds",
    "costCoins": null,
    "costDiamonds": 15,
    "baseHarvestRaw": "1 Diamond, 8 XP",
    "harvestCoins": null,
    "harvestXp": 8,
    "harvestDiamonds": 1,
    "yields": [
      "Diamonds",
      "Confetti"
    ],
    "requires": "Clover Parade event",
    "harvestCoinsPerCostCoin_derived": null
  },
  {
    "name": "Fruit Bat Tree",
    "seasons": [],
    "farmLevel": 25,
    "costPerPlotRaw": "15 Diamonds",
    "costCoins": null,
    "costDiamonds": 15,
    "baseHarvestRaw": "1 Diamond, 13 XP",
    "harvestCoins": null,
    "harvestXp": 13,
    "harvestDiamonds": 1,
    "yields": [
      "Diamonds"
    ],
    "requires": "Spooky Harvest event",
    "harvestCoinsPerCostCoin_derived": null
  }
];

if (typeof module !== "undefined") {
  module.exports = TREES;
}
