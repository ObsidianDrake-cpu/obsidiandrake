const RARITY = { legendary: "Legendary", mythic: "Mythic", limited: "Limited", secret: "Secret", divine: "Divine" };
const ELEMENT = { F: "Огонь", W: "Вода", N: "Природа", L: "Свет", D: "Тьма" };

// === Карта картинок: "Имя из массива" : "путь к файлу" ===
const IMAGES = {
  // Питомцы
  "Wish Dragon": "Img/wish-dragon.png",
  "Ten-Tails": "Img/ten-tails.png",
  "Cursed Queen": "Img/cursed-queen.png",
  "Five-Tail Horse": "Img/five-tail-worse.png",
  "Wheel Guardian": "Img/wheel-guardian.png",
  "Two-Tail Cat": "Img/two-tail-cat.png",
  "Eight-Tail Ox": "Img/eight-tail-ox.png",
  "Nine-Tail Chakra Fox": "Img/nine-tail-chakra-fox.png",
  "Monkey King": "Img/monkey-king.png",
  "Four-Tail Ape": "Img/four-tail-ape.png",
  "Seven-Tail Beetle": "Img/seven-tail-beetle.png",
  "Six-Tail Slug": "Img/six-tail-slug.png",
  "One-Tail Tanuki": "Img/one-tail-tanuki.png",
  "Three-Tail Turtle": "Img/three-tail-turtle.png",
  "Sky Cat": "Img/sky-cat.png",
  "Boss Toad": "Img/boss-toad.png",
  "Pilot Duck": "Img/pilot-duck.png",
  "Sage Cat": "Img/sage-cat.png",

  // Предметы — DPS
  "Hellfire Fang": "Img/hellare-fang.png",
  "Mad Clown Scythe": "Img/mad-clown-scythe.png",
  "Fused Devil Scythe": "Img/fused-devil-scythe.png",
  "Judgment Flail": "Img/judgment-flail.png",
  "Gun Devil's Maw": "Img/gun-devils-maw.png",
  "Blazing Bat": "Img/blazing-bat.png",
  "Beast's End Scythe": "Img/thousand-wand-walo.png",
  "Thousand-Hand Fan": "Img/thousand-hand-fan.png",
  "Three-Section Staff": "Img/three-section-staff.png",
  "Lance of the First": "Img/lance-of-the-first.png",
  "Staff of Seven Jewels": "Img/staff-of-seven-jewels.png",
  "Slime Lord's Katana": "Img/slime-lords-katana.png",
  "Skeleton Knight Gauntlet": "Img/skeleton-knight-qauntlet.png",
  "Event Horizon": "Img/event-worizon.png",
  "Devilbreaker": "Img/devilbreaker.png",
  "Lanza del Relampago": "Img/lanza-del-relampago.png",
  "Dragon Knuckle": "Img/dragon-knuckle.png",
  "Behelit Sword": "Img/behelit-sword.png",
  "Reversal Blade": "Img/reversal-blade.png",
  "Sun Palm Gauntlet": "Img/sun-palm-qauntlet.png",
  "Hand of God Charm": "Img/hand-of-god-charm.png",
  "Adolla Insect Core": "Img/adolla-insect-core.png",
  "Hellmouth Revolver": "Img/hellmouth-revolver.png",
  "Magician's Aces": "Img/magicians-aces.png",
  "Frostfire Bow": "Img/frostfire-bow.png",
  "Gun Devil Rifle": "Img/gun-devil-rifle.png",
  "Kishin Madness Wrap": "Img/kishin-madness-wrap.png",
  "Crimson Behelit": "Img/crimson-behelit.png",
  "Frostbite Katana": "Img/frostbite-katana.png",
  "Emperor Nova Core": "Img/emperor-nava-core.png",
  "Thousand Hand Halo": "Img/thousand-wand-walo.png",
  "Ribcage Arm Cannon": "Img/aibcage-arm-cannon.png",
  "Frieza Bio Bracer": "Img/frieza-bio-bracer.png",
  "Darkquake King": "Img/darkquake-ring.png",
  "Twin Devil Claws": "Img/twin-devil-claws.png",
  "Yoru": "Img/yoru.png",
  "Labyrinth Cube": "Img/labyrinth-cube.png",
  "MiFune Sword Bundle": "Img/mifune-sword-bundle.png",
  "Pantera Claw Gauntlet": "Img/pantera-claw-qauntlet.png",
  "Glaok Headband": "Img/black-headband.png",
  "Sealing Cube": "Img/sealing-cube.png",
  "Darkness Pact Mantle": "Img/darkness-pact-mantle.png",
  "Crossbow Armguard": "Img/crossbow-armguard.png",
  "Kusanagi Sword": "Img/kusanagi-sword.png",
  "Impact Shard": "Img/impact-shard.png",
  "Idol's Eye": "Img/idols-eye.png",
  "Cloud Walker Sandals": "Img/cloud-walker-sandals.png",
  "Beast's Brand": "Img/beasts-brand.png",
  "Cinder Crone": "Img/cinder-crane.png",
  "Frost Ribbon": "Img/frost-ribbon.png",
  "Stagnation Shackle": "Img/stagnation-shackle.png",
  "Sho Katana": "Img/sho-katana.png",
  "Molten Heart": "Img/malten-heart.png",
  "Hand Demon Bracer": "Img/wand-demon-bracer.png",
  "Devil's Pendant": "Img/devils-pendant.png",
  "Commander Greatsword": "Img/commander-qreatsword.png",
  "Admiral Magma Gauntlet": "Img/admiral-magma-qauntlet.png",
  "Iron Fist Bonsai": "Img/iron-fist-bonsai.png",
  "Crimson Core": "Img/crimson-core.png",

  // Предметы — TANK
  "Undying Rose Bulwark": "Img/undying-rose-bulwark.png",
  "Abyssal Carapace": "Img/abyssal-carapace.png",
  "Dragon Emperor Robe": "Img/dragon-emperor-robe.png",
  "Core Plate": "Img/core-plate.png",
  "Witch's Hat": "Img/witchs-hat.png",
  "Mane of the Beast": "Img/mane-of-the-beast.png",
  "Void Mantle": "Img/void-mantle.png",
  "Rose Shield": "Img/rose-shield.png",
  "Idol's Crown": "Img/idols-crown.png",
  "Crown of Thorns": "Img/crown-of-thorns.png",
  "Ulquiorra's Horn": "Img/ulquiorras-horn.png",
  "Thousand Hands Mantle": "Img/thousand-hands-mantle.png",
  "Hero's Mask": "Img/heros-mask.png",
  "Cosmos Shroud": "Img/cosmos-shroud.png",
  "Shukoku Sand Mantle": "Img/shukoku-sand-mantle.png",
  "Twin Soul Pendant": "Img/twin-soul-pendant.png",
  "Flame Lord's Helm": "Img/flame-lords-helm.png",
  "Twin Devil Mantle": "Img/twin-devil-mantle.png",
  "Jade Lotus": "Img/jade-lotus.png",
  "Primordial Elixir": "Img/primordial-elixir.png",
  "Skeleton Knight Shroud": "Img/skeleton-knight-shroud.png",
  "Ribcage Plate": "Img/ribcage-plate.png",
  "Spirit Globe": "Img/spirit-globe.png",
  "Smiling Mask": "Img/smilling-mask.png",
  "Hundred-Hand Gauntlet": "Img/hundred-hand-gauntlet.png",
  "Dragon Emperor Sash": "Img/dragon-emperor-sash.png",
  "Crown of Despair": "Img/crown-of-despair.png",
  "Shroud of the Supreme": "Img/shroud-of-the-supreme.png",
  "Gaara Sand Gourd": "Img/gaara-sand-gourd.png",
  "Abyssal Crown": "Img/abyssal-crown.png",
  "Charon Counter Gauntlets": "Img/charon-counter-gauntlets.png",
  "Grute Horn Helm": "Img/grute-horn-helm.png",

  // Предметы — SUPPORT
  "Crown of the Black Eclipse": "Img/crown-of-the-black-eclipse.png",
  "Eclipse Scepter": "Img/eclipse-scepter.png",
  "Gun Devil Heart": "Img/gun-devil-heart.png",
  "Crown of the Void": "Img/crown-of-the-void.png",
  "High Shaman Crown": "Img/high-shaman-crown.png",
  "Hunter's Book": "Img/hunters-book.png",
  "Kargalgan Staff": "Img/kargalgan-staff.png",
  "Arachne Spider Brooch": "Img/arachne-spider-brooch.png",
  "Control Chain": "Img/control-chain.png",
  "Golden Prayer Beads": "Img/golden-prayer-beads.png",
  "Ginyu Horn Helmet": "Img/ginyu-horn-helmet.png",
  "Frozen Hour": "Img/frozen-hour.png",
  "Praying Hands": "Img/praying-hands.png",
  "Offering Hands": "Img/offering-hands.png",
  "Tome of the Dead": "Img/tome-of-the-dead.png",
  "Tome of Causality": "Img/tome-of-causality.png",
  "First Seed": "Img/first-seed.png",

  // Персонажи — DPS
  "Soul King": "Img/soul-king.png",
  "Number One Hero": "Img/number-one-hero.png",
  "Final Moon Fang": "Img/final-moon-fang.png",
  "Crimson Lioness": "Img/crimson-lioness.png",
  "Spirit Saint": "Img/spirit-saint.png",
  "All-Creation Devil": "Img/all-creation-devil.png",
  "Conqueror of Flames": "Img/conqueror-of-flames.png",
  "Absolute Despair": "Img/absolute-despair.png",
  "The One": "Img/the-one.png",
  "Demon Lord of the Tempest": "Img/demon-lord-of-the-tempest.png",
  "Twin Wolf Lord": "Img/twin-wolf-lord.png",
  "Knight of the Severed Universe": "Img/knight-of-the-severed-universe.png",
  "Beast of Darkness": "Img/beast-of-darkness.png",
  "King of Curses": "Img/king-of-curses.png",
  "Cosmic Fear Monster": "Img/cosmic-fear-monster.png",
  "Overlord of Death": "Img/overlord-of-death.png",
  "Devil Union": "Img/devil-union.png",
  "Inferno Colonel": "Img/inferno-colonel.png",
  "Child of Thorns": "Img/child-of-thorns.png",
  "Archmage of Ruin": "Img/archmage-of-ruin.png",
  "Demon Emperor": "Img/demon-emperor.png",
  "Gilded Tyrant": "Img/gilded-tyrant.png",
  "Radiant Admiral": "Img/radiant-admiral.png",
  "Shadow Monarch": "Img/shadow-monarch.png",
  "Nine-Tails Sage": "Img/nine-tails-sage.png",
  "Serious Hero": "Img/serious-hero.png",
  "Limitless Sorcerer": "Img/limitless-sorcerer.png",
  "Bloody Valkyrie": "Img/bloody-valkyrie.png",
  "Winged Gunslinger": "Img/winged-gunslinger.png",
  "Golden Warrior": "Img/golden-warrior.png",
  "Eternal Eye Avenger": "Img/eternal-eye-avenger.png",
  "Haki Emperor": "Img/haki-emperor.png",
  "Sun God Pirate": "Img/sun-god-pirate.png",

  // Персонажи — TANK
  "Thousand Blades Knight": "Img/thousand-blades-knight.png",
  "Guardian Overseer": "Img/guardian-overseer.png", 
  "Wrath Shield Hero": "Img/wrath-shield-hero.png",
  "Six Paths Warlord": "Img/six-paths-warlord.png",
  "Libra Gold Saint": "Img/libra-gold-saint.png",

  // Персонажи — SUPPORT
  "Chief of the Kingdom of Science": "Img/chief-of-the-kingdom-of-science.png",
  "Wing of Darkness": "Img/wing-of-darkness.png",
  "Requiem Gangstar": "Img/requiem-gangstar.png",
  "Goddess of Light": "Img/goddess-of-light.png",
  "Dragon's Curse": "Img/dragons-curse.png",
  "Rejection Princess": "Img/rejection-princess.png",
  "Goddess of the Sacred Flood": "Img/goddess-of-the-sacred-flood.png",
  "Bankai Captain": "Img/bankai-captain.png"
};


// === Персонажи ===
const UNITS = [
  { sec: "DPS", sub: "Урон", list: [
    ["Soul King","S","divine","L","",""], ["Number One Hero","S","secret","L","",""], ["Final Moon Fang","S","secret","D","",""],
    ["Crimson Lioness","A","mythic","F","",""], ["Spirit Saint","A","legendary","N","WAVES",""],
    ["All-Creation Devil","B","mythic","F","WAVES",""], ["Conqueror of Flames","B","mythic","F","WAVES",""], ["Absolute Despair","B","secret","L","WAVES",""], ["The One","B","legendary","F","",""],
    ["Demon Lord of the Tempest","C","mythic","W","",""], ["Twin Wolf Lord","C","mythic","D","WAVES",""], ["Knight of the Severed Universe","C","mythic","L","",""], ["Beast of Darkness","C","mythic","D","WAVES",""], ["King of Curses","C","mythic","D","BOSS",""],
    ["Cosmic Fear Monster","C","legendary","L","",""], ["Overlord of Death","C","mythic","D","WAVES",""], ["Devil Union","C","mythic","D","BOSS",""],
    ["Inferno Colonel","D","legendary","F","WAVES",""], ["Child of Thorns","D","mythic","N","WAVES",""], ["Archmage of Ruin","D","legendary","F","WAVES",""], ["Demon Emperor","D","mythic","F","WAVES",""],
    ["Gilded Tyrant","D","legendary","D","",""], ["Radiant Admiral","D","legendary","L","",""], ["Shadow Monarch","D","mythic","D","BOSS",""], ["Nine-Tails Sage","D","legendary","N","",""], ["Serious Hero","D","legendary","L","",""],
    ["Limitless Sorcerer","D","legendary","L","WAVES",""], ["Bloody Valkyrie","D","mythic","D","",""], ["Winged Gunslinger","D","legendary","L","WAVES",""], ["Golden Warrior","D","legendary","L","WAVES",""], ["Eternal Eye Avenger","D","legendary","F","BOSS",""], ["Haki Emperor","D","legendary","L","BOSS",""], ["Sun God Pirate","D","legendary","L","BOSS",""]
  ]},
  { sec: "TANK", sub: "Передняя линия", list: [
    ["Thousand Blades Knight","S","mythic","L","",""], ["Guardian Overseer","S","mythic","D","",""],
    ["Wrath Shield Hero","A","legendary","D","BOSS",""],
    ["Six Paths Warlord","B","legendary","D","",""], ["Libra Gold Saint","B","mythic","W",""]
  ]},
  { sec: "SUPPORT", sub: "Хилы, баффы и щиты", list: [
    ["Chief of the Kingdom of Science","S","legendary","N","",""],
    ["Wing of Darkness","A","legendary","D","",""], ["Requiem Gangstar","A","legendary","N","BOSS",""], ["Goddess of Light","A","legendary","L","BOSS",""], ["Dragon's Curse","A","legendary","N","BOSS",""], ["Rejection Princess","A","legendary","L","BOSS",""],
    ["Goddess of the Sacred Flood","B","mythic","W","",""], ["Bankai Captain","B","legendary","W","BOSS",""]
  ]}
];

// === Предметы ===
const ITEMS = [
  { sec: "DPS", sub: "Урон", list: [
    ["Hellfire Fang","S","mythic","",""], ["Mad Clown Scythe","S","secret",""], ["Fused Devil Scythe","S","divine",""], ["Judgment Flail","S","secret",""], ["Gun Devil's Maw","S","secret",""], ["Blazing Bat","S","mythic",""], ["Beast's End Scythe","S","secret",""], ["Thousand-Hand Fan","S","legendary",""], ["Three-Section Staff","S","mythic",""], ["Lance of the First","S","mythic",""],
    ["Staff of Seven Jewels","A","legendary",""], ["Slime Lord's Katana","A","mythic","WAVES"], ["Skeleton Knight Gauntlet","A","limited",""], ["Event Horizon","A","secret",""], ["Devilbreaker","A","mythic","WAVES"],
    ["Lanza del Relampago","B","limited",""], ["Dragon Knuckle","B","mythic",""], ["Behelit Sword","B","mythic",""], ["Reversal Blade","B","legendary",""], ["Sun Palm Gauntlet","B","legendary",""], ["Hand of God Charm","B","limited","WAVES"], ["Adolla Insect Core","B","limited",""], ["Hellmouth Revolver","B","mythic",""], ["Magician's Aces","B","secret",""], ["Frostfire Bow","B","limited",""],
    ["Gun Devil Rifle","C","legendary",""], ["Kishin Madness Wrap","C","mythic",""], ["Crimson Behelit","C","limited",""], ["Frostbite Katana","C","legendary",""], ["Emperor Nova Core","C","legendary",""], ["Thousand Hand Halo","C","legendary","WAVES"], ["Ribcage Arm Cannon","C","legendary",""], ["Frieza Bio Bracer","C","legendary","BOSS"], ["Darkquake King","C","secret",""], ["Twin Devil Claws","C","limited",""], ["Yoru","C","legendary",""], ["Labyrinth Cube","C","mythic",""], ["MiFune Sword Bundle","C","legendary","WAVES"],
    ["Pantera Claw Gauntlet","D","legendary","WAVES"], ["Glaok Headband","D","mythic",""], ["Sealing Cube","D","mythic",""], ["Darkness Pact Mantle","D","legendary",""], ["Crossbow Armguard","D","legendary","BOSS"], ["Kusanagi Sword","D","legendary","BOSS"], ["Impact Shard","D","legendary",""], ["Idol's Eye","D","legendary",""], ["Cloud Walker Sandals","D","legendary",""], ["Beast's Brand","D","mythic",""], ["Cinder Crone","D","mythic",""], ["Frost Ribbon","D","legendary",""], ["Stagnation Shackle","D","mythic",""], ["Sho Katana","D","legendary",""], ["Molten Heart","D","legendary",""], ["Hand Demon Bracer","D","legendary",""], ["Devil's Pendant","D","mythic","BOSS"], ["Commander Greatsword","D","legendary",""], ["Admiral Magma Gauntlet","D","legendary",""], ["Iron Fist Bonsai","D","legendary",""], ["Crimson Core","D","legendary",""]
  ]},
  { sec: "TANK", sub: "Защита", list: [
    ["Undying Rose Bulwark","S","mythic",""], ["Abyssal Carapace","S","mythic",""],
    ["Dragon Emperor Robe","A","legendary",""],
    ["Core Plate","B","limited",""], ["Witch's Hat","B","mythic",""], ["Mane of the Beast","B","limited",""], ["Void Mantle","B","limited",""], ["Rose Shield","B","mythic",""], ["Idol's Crown","B","limited",""], ["Crown of Thorns","B","limited",""], ["Ulquiorra's Horn","B","limited",""], ["Thousand Hands Mantle","B","mythic",""],
    ["Hero's Mask","C","mythic",""], ["Osmos Shroud","C","mythic",""], ["Shukoku Sand Mantle","C","limited",""], ["Twin Soul Pendant","C","limited",""], ["Flame Lord's Helm","C","mythic",""], ["Twin Devil Mantle","C","limited",""], ["Jade Lotus","C","legendary",""], ["Primordial Elixir","C","legendary",""], ["Skeleton Knight Shroud","C","limited",""], ["Ribcage Plate","C","mythic",""], ["Spirit Globe","C","limited",""], ["Smiling Mask","C","legendary",""], ["Hundred-Hand Gauntlet","C","mythic",""],
    ["Dragon Emperor Sash","D","legendary",""], ["Crown of Despair","D","mythic",""], ["Shroud of the Supreme","D","legendary",""], ["Gaara Sand Gourd","D","legendary",""], ["Abyssal Crown","D","mythic",""], ["Charon Counter Gauntlets","D","legendary",""], ["Grute Horn Helm","D","legendary",""]
  ]},
  { sec: "SUPPORT", sub: "Энергия и командные предметы", list: [
    ["Crown of the Black Eclipse","S","mythic",""], ["Eclipse Scepter","S","limited",""],
    ["Gun Devil Heart","A","mythic",""], ["Crown of the Void","A","limited",""], ["High Shaman Crown","A","mythic",""],
    ["Hunter's Book","B","limited",""], ["Kargalgan Staff","B","mythic",""], ["Arachne Spider Brooch","B","mythic",""],
    ["Control Chain","C","legendary",""], ["Golden Prayer Beads","C","legendary",""], ["Ginyu Horn Helmet","C","limited",""], ["Frozen Hour","C","legendary",""], ["Praying Hands","C","legendary",""], ["Offering Hands","C","limited",""], ["Tome of the Dead","C","legendary",""], ["Tome of Causality","C","legendary",""], ["First Seed","D","limited",""]
  ]}
];

// === Team-up ===
const TEAMS = [
  { sec: "TEAM-UPS", sub: "Поставь всех бойцов в отряд, чтобы активировать эффект", list: [
    ["Promise of the Wizard King","S","+35% ATK, +20% CRIT, +30% SP DMG, WEAKENS FOES",""],
    ["The Inherited Mask","S","+35% ATK, +30% CRIT DMG, +25% SP DMG, ARMOR BREAKS FOES",""],
    ["Brothers of the Flame","A","+30% ATK, +20% SPD, +25% SP DMG, SLOWS FOES",""],
    ["Band of the Hawk","A","+30% ATK, +25% SP DMG, ARMOR BREAKS FOES",""],
    ["Supreme Being and Overseer","A","+30% ATK, +30% SP DMG, +20% DEF",""],
    ["The Vessel and the King","B","+30% ATK, +30% CRIT, +40% CRIT DMG, WEAKENS FOES","BOSS"],
    ["Gang-Star and Gunman","B","+50% ATK, +30% CRIT, +20% LIFESTEAL",""],
    ["Explosion Party","B","+45% ATK, +35% SP DMG, +20% DEF",""],
    ["Colonel and Hawk's Eye","B","+30% ATK, +20% CRIT, +40% SP DMG",""],
    ["Magus and Bride","B","+30% ATK, +20% HP",""],
    ["Sniper and Doctor","B","+60% ATK, +50% HP, +20% DODGE","BOSS EARLY"],
    ["Hero and Monster","C","+35% ATK, +30% CRIT DMG, WEAKENS FOES",""],
    ["Guild Mates","C","+60% ATK, +40% SP DMG, +25% ENERGY","BOSS EARLY"],
    ["Earth's Defenders","C","+50% ATK, +25% CRIT, +40% SP DMG",""],
    ["Brothers of the Crimson Eye","C","+45% ATK, +30% CRIT, +35% SP DMG",""],
    ["Floor Guardians","C","+45% ATK, +35% SP DMG, +25% LIFESTEAL",""],
    ["I'll Protect You","C","+45% ATK, +30% HP, +30% SP DMG",""],
    ["Best Friends","D","+35% ATK, +30% SPD, +40% CRIT DMG","BOSS EARLY"],
    ["Flame and Butterfly","D","+60% ATK, +30% HP, +20% CRIT","BOSS EARLY"],
    ["Thunder and Beast","D","+10% ATK, +25% SPD, +25% CRIT","BOSS EARLY"],
    ["Classmates","D","+45% ATK, +40% SP DMG, +25% ENERGY","BOSS"],
    ["Monster Trio","D","+55% ATK, +20% SPD, +30% CRIT DMG","BOSS"],
    ["Beast Hosts","D","+50% ATK, +40% HP, +20% DEF","BOSS"],
    ["Siblings' Bond","D","+10% ATK, +50% HP, +15% LIFESTEAL","BOSS EARLY"]
  ]}
];

// === Питомцы ===
const PETS = [
  { sec: "PETS", sub: "Один питомец активен, его пассивный бонус работает на всю команду", list: [
    ["Wish Dragon","S","support",""], ["Ten-Tails","S","attack",""],
    ["Cursed Queen","A","attack",""],
    ["Five-Tail Horse","B","support",""], ["Wheel Guardian","B","attack",""], ["Two-Tail Cat","B","attack",""], ["Eight-Tail Ox","B","attack",""], ["Nine-Tail Chakra Fox","B","attack",""], ["Monkey King","B","attack",""],
    ["Four-Tail Ape","C","attack","BOSS"], ["Seven-Tail Beetle","C","support",""], ["Six-Tail Slug","C","support",""], ["One-Tail Tanuki","C","defense",""], ["Three-Tail Turtle","C","defense",""], ["Sky Cat","C","support",""],
    ["Boss Toad","D","defense",""], ["Pilot Duck","D","attack",""], ["Sage Cat","D","support",""]
  ]}
];

const DATA = { units: UNITS, items: ITEMS, teams: TEAMS, pets: PETS };
const TIER_ORDER = ["S","A","B","C","D"];

const content = document.getElementById("tierContent");
const tabs = document.querySelectorAll(".tier-tabs button");
const modalBg = document.getElementById("modalBg");
const modalBox = document.getElementById("modalBox");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.tab);
  });
});
render("units");

function render(key) {
  content.innerHTML = "";
  DATA[key].forEach(sec => {
    const h = document.createElement("h2");
    h.className = "sec-title"; h.textContent = sec.sec;
    const p = document.createElement("p");
    p.className = "sec-sub"; p.textContent = sec.sub;
    content.appendChild(h); content.appendChild(p);

    const byTier = {};
    TIER_ORDER.forEach(t => byTier[t] = []);
    sec.list.forEach(item => byTier[item[1]].push(item));

    TIER_ORDER.forEach(t => {
      if (!byTier[t].length) return;
      const row = document.createElement("div");
      row.className = "tier-row";
      const badge = document.createElement("div");
      badge.className = "tier-badge tb-" + t;
      badge.textContent = t;
      const cells = document.createElement("div");
      cells.className = "tier-cells";
      byTier[t].forEach(item => cells.appendChild(makeCard(item, key)));
      row.appendChild(badge); row.appendChild(cells);
      content.appendChild(row);
    });
  });
}

function makeCard(item, key) {
  const [name, tier] = item;
  const card = document.createElement("div");
  card.className = "card";

  const imgHtml = IMAGES[name]
    ? `<img src="${IMAGES[name]}" alt="${name}" style="width:100%;border-radius:6px;margin-bottom:4px" onerror="this.style.display='none'">`
    : "";

  if (key === "units") {
    const [, , rarity, element, tags] = item;
    const r = RARITY[rarity] || "";
    const el = ELEMENT[element] || "";
    card.innerHTML = imgHtml +
      `<div style="font-size:10px;color:#9d8fb5">${r} ${el} ${tags}</div>` +
      `<div class="card-name">${name}</div>`;
  } else if (key === "items") {
    const [, , rarity, tags] = item;
    const r = RARITY[rarity] || "";
    card.innerHTML = imgHtml +
      `<div style="font-size:10px;color:#9d8fb5">${r} ${tags}</div>` +
      `<div class="card-name">${name}</div>`;
  } else if (key === "pets") {
    const [, , type, tags] = item;
    card.innerHTML = imgHtml +
      `<div style="font-size:10px;color:#9d8fb5">${type} ${tags}</div>` +
      `<div class="card-name">${name}</div>`;
  } else {
    const bonus = item[2] || "";
    card.innerHTML = imgHtml +
      `<div style="font-size:10px;color:#9d8fb5;text-align:left">${bonus}</div>` +
      `<div class="card-name">${name}</div>`;
  }

  card.addEventListener("click", () => open(name, tier, item, key));
  return card;
}

function open(name, tier, item, key) {
  let lines = [`Тир: ${tier}`, `Информация: ${item[item.length - 1] || "Пока пусто — заполним из Discord"}`];
  if (key === "units") lines.push(`Редкость: ${RARITY[item[2]]}, Элемент: ${ELEMENT[item[3]] || ""}, Теги: ${item[4] || ""}`);
  if (key === "items") lines.push(`Редкость: ${RARITY[item[2]] || ""}, Теги: ${item[3] || ""}`);
  if (key === "pets") lines.push(`Тип: ${item[2]}, Теги: ${item[3] || ""}`);
  if (key === "teams") lines.push(`Бонус: ${item[2]}`);

  const img = IMAGES[name]
    ? `<img src="${IMAGES[name]}" alt="${name}" style="width:90px;border-radius:10px;margin-bottom:10px" onerror="this.style.display='none'">`
    : "";

  modalBox.innerHTML = img + `<h3>${name}</h3><div>${lines.map(l => `<span class="pill" style="margin:2px">${l}</span>`).join("")}</div><div class="note">Добавляем характеристики из официального Discord.</div>`;
  modalBg.style.display = "flex";
}

modalBg.addEventListener("click", e => { if (e.target === modalBg) modalBg.style.display = "none"; });
