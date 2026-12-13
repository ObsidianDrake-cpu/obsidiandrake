const RARITY = { legendary: "Legendary", mythic: "Mythic", limited: "Limited", secret: "Secret", divine: "Divine" };
const ELEMENT = { F: "Огонь", W: "Вода", N: "Природа", L: "Свет", D: "Тьма" };

// === Карта картинок: "Имя из массива" : "путь к файлу" ===
const IMAGES = {
  "Wish Dragon": "img/Wish Dragon.png",
  "Ten-Tails": "img/Ten-Tails.png",
  "Cursed Queen": "img/Cursed Queen.png",
  "Five-Tail Worze": "img/Five-Tail Worze.png",   // не «Horse», а как в имени файла
  "Wheel Guardian": "img/Wheel Guardian.png",
  "Two-Tail Cat": "img/Two-Tail Cat.png",
  "Eight-Tail Ox": "img/Eight-Tail Ox.png",
  "Nine-Tail Chakra Fox": "img/Nine-Tail Chakra Fox.png", // без «x» на конце
  "Monkey King": "img/Monkey King.png",
  "Four-Tail Ape": "img/Four-Tail Ape.png",
  "Seven-Tail Beetle": "img/Seven-Tail Beetle.png",
  "Six-Tail Slug": "img/Six-Tail Slug.png",
  "One-Tail Tanuki": "img/One-Tail Tanuki.png",
  "Three-Tail Turtle": "img/Three-Tail Turtle.png",
  "Sky Cat": "img/Sky Cat.png",
  "Boss Toad": "img/Boss Toad.png",
  "Pilot Duck": "img/Pilot Duck.png",
  "Sage Cat": "img/Sage Cat.png"
};


  // Персонажи и предметы добавляешь сюда по мере загрузки:
  // "Soul King": "img/soul-king.png",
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
