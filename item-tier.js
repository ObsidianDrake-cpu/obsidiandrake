// Тир-лист аксессуаров — Anime Pixel Legends

const IMG = "Img/"; // папка с картинками; если у тебя другая — поменяй здесь

const SECTIONS = [
  {
    title: "DPS", subtitle: "Damage items",
    tiers: {
      S: [
        { n: "Hellfire Fang", f: "hellare-fang.png" },
        { n: "Mad Clown Scythe", f: "mad-clown-scythe.png" },
        { n: "Fused Devil Scythe", f: "fused-devil-scythe.png" },
        { n: "Judgment Flail", f: "judgment-flail.png" },
        { n: "Gun Devil's Maw", f: "gun-devils-maw.png" },
        { n: "Blazing Bat", f: "blazing-bat.png" },
        { n: "Beast's End Scythe", f: "beasts-end-scythe.png" },
        { n: "Thousand-Hand Fan", f: "thousand-hand-fan.png" },
        { n: "Three-Section Staff", f: "three-section-staff.png" },
        { n: "Lance of the First", f: "lance-of-the-first.png" }
      ],
      A: [
        { n: "Staff of Seven Jewels", f: "staff-of-seven-jewels.png" },
        { n: "Slime Lord's Katana", f: "slime-lords-katana.png" },
        { n: "Skeleton Knight Gauntlet", f: "skeleton-knight-gauntlet.png" },
        { n: "Event Horizon", f: "event-horizon.png" },
        { n: "Devilbreaker", f: "devilbreaker.png" }
      ],
      B: [
        { n: "Lanza del Relampago", f: "lanza-del-relampago.png" },
        { n: "Dragon Knuckle", f: "dragon-knuckle.png" },
        { n: "Behelit Sword", f: "behelit-sword.png" },
        { n: "Reversal Blade", f: "reversal-blade.png" },
        { n: "Sun Palm Gauntlet", f: "sun-palm-gauntlet.png" },
        { n: "Hand of God Charm", f: "hand-of-god-charm.png" },
        { n: "Adolla Insect Core", f: "adolla-insect-core.png" },
        { n: "Hellmouth Revolver", f: "hellmouth-revolver.png" },
        { n: "Magician's Aces", f: "magicians-aces.png" },
        { n: "Frostfire Bow", f: "frostfire-bow.png" }
      ],
      C: [
        { n: "Gun Devil Rifle", f: "gun-devil-rifle.png" },
        { n: "Kishin Madness Wrap", f: "kishin-madness-wrap.png" },
        { n: "Crimson Behelit", f: "crimson-behelit.png" },
        { n: "Frostbite Katana", f: "frostbite-katana.png" },
        { n: "Emperor Nova Core", f: "emperor-nova-core.png" },
        { n: "Thousand Hand Halo", f: "thousand-wand-halo.png" },
        { n: "Ribcage Arm Cannon", f: "ribcage-arm-cannon.png" },
        { n: "Frieza Bio Bracer", f: "frieza-bio-bracer.png" },
        { n: "Darkquake King", f: "darkquake-ring.png" },
        { n: "Twin Devil Claws", f: "twin-devil-claws.png" },
        { n: "Yoru", f: "yoru.png" },
        { n: "Labyrinth Cube", f: "labyrinth-cube.png" },
        { n: "Mifune Sword Bundle", f: "mifune-sword-bundle.png" }
      ],
      D: [
        { n: "Pantera Claw Gauntlet", f: "pantera-claw-gauntlet.png" },
        { n: "Glaok Headband", f: "black-headband.png" },
        { n: "Sealing Cube", f: "sealing-cube.png" },
        { n: "Darkness Pact Mantle", f: "darkness-pact-mantle.png" },
        { n: "Crossbow Armguard", f: "crossbow-armguard.png" },
        { n: "Kusanagi Sword", f: "kusanagi-sword.png" },
        { n: "Impact Shard", f: "impact-shard.png" },
        { n: "Idol's Eye", f: "idols-eye.png" },
        { n: "Cloud Walker Sandals", f: "cloud-walker-sandals.png" },
        { n: "Beast's Brand", f: "beasts-brand.png" },
        { n: "Cinder Crone", f: "cinder-crone.png" },
        { n: "Frost Ribbon", f: "frost-ribbon.png" },
        { n: "Stagnation Shackle", f: "stagnation-shackle.png" },
        { n: "Sho Katana", f: "sho-katana.png" },
        { n: "Molten Heart", f: "molten-heart.png" },
        { n: "Hand Demon Bracer", f: "hand-demon-bracer.png" },
        { n: "Devil's Pendant", f: "devils-pendant.png" },
        { n: "Commander Greatsword", f: "commander-greatsword.png" },
        { n: "Admiral Magma Gauntlet", f: "admiral-magma-gauntlet.png" },
        { n: "Iron Fist Bonsai", f: "iron-fist-bonsai.png" },
        { n: "Crimson Core", f: "crimson-core.png" }
      ]
    }
  },
  {
    title: "TANK", subtitle: "Defense items",
    tiers: {
      S: [
        { n: "Undying Rose Bulwark", f: "undying-rose-bulwark.png" },
        { n: "Abyssal Carapace", f: "abyssal-carapace.png" }
      ],
      A: [
        { n: "Dragon Emperor Robe", f: "dragon-emperor-robe.png" }
      ],
      B: [
        { n: "Core Plate", f: "core-plate.png" },
        { n: "Witch's Hat", f: "witchs-hat.png" },
        { n: "Mane of the Beast", f: "mane-of-the-beast.png" },
        { n: "Void Mantle", f: "void-mantle.png" },
        { n: "Rose Shield", f: "rose-shield.png" },
        { n: "Idol's Crown", f: "idols-crown.png" },
        { n: "Crown of Thorns", f: "crown-of-thorns.png" },
        { n: "Ulquiorra's Horn Helm", f: "ulquiorras-horn.png" },
        { n: "Thousand Hands Mantle", f: "thousand-hands-mantle.png" }
      ],
      C: [
        { n: "Hero's Mask", f: "heros-mask.png" },
        { n: "Osmos Shroud", f: "cosmos-shroud.png" },
        { n: "Shukoku Sand Mantle", f: "shukoku-sand-mantle.png" },
        { n: "Twin Soul Pendant", f: "twin-soul-pendant.png" },
        { n: "Flame Lord's Helm", f: "flame-lords-helm.png" },
        { n: "Twin Devil Mantle", f: "twin-devil-mantle.png" },
        { n: "Jade Lotus", f: "jade-lotus.png" },
        { n: "Primordial Elixir", f: "primordial-elixir.png" },
        { n: "Skeleton Knight Shroud", f: "skeleton-knight-shroud.png" },
        { n: "Ribcage Plate", f: "ribcage-plate.png" },
        { n: "Spirit Globe", f: "spirit-globe.png" },
        { n: "Smiling Mask", f: "smiling-mask.png" },
        { n: "Hundred-Hand Gauntlet", f: "hundred-hand-gauntlet.png" }
      ],
      D: [
        { n: "Dragon Emperor Sash", f: "dragon-emperor-sash.png" },
        { n: "Crown of Despair", f: "crown-of-despair.png" },
        { n: "Shroud of the Supreme", f: "shroud-of-the-supreme.png" },
        { n: "Gaara Sand Gourd", f: "gaara-sand-gourd.png" },
        { n: "Abyssal Crown", f: "abyssal-crown.png" },
        { n: "Charon Counter Gauntlets", f: "charon-counter-gauntlets.png" },
        { n: "Grute Horn Helm", f: "grute-horn-helm.png" }
      ]
    }
  },
  {
    title: "SUPPORT", subtitle: "Energy, buffs and team items",
    tiers: {
      S: [
        { n: "Crown of the Black Eclipse", f: "crown-of-the-black-eclipse.png" },
        { n: "Eclipse Scepter", f: "eclipse-scepter.png" }
      ],
      A: [
        { n: "Gun Devil Heart", f: "gun-devil-heart.png" },
        { n: "Crown of the Void", f: "crown-of-the-void.png" },
        { n: "High Shaman Crown", f: "high-shaman-crown.png" }
      ],
      B: [
        { n: "Hunter's Book", f: "hunters-book.png" },
        { n: "Kargalgan Staff", f: "kargalgan-staff.png" },
        { n: "Arachne Spider Brooch", f: "arachne-spider-brooch.png" }
      ],
      C: [
        { n: "Control Chain", f: "control-chain.png" },
        { n: "Golden Prayer Beads", f: "golden-prayer-beads.png" },
        { n: "Ginyu Horn Helmet", f: "ginyu-horn-helmet.png" },
        { n: "Frozen Hour", f: "frozen-hour.png" },
        { n: "Praying Hands", f: "praying-hands.png" },
        { n: "Offering Hands", f: "offering-hands.png" },
        { n: "Tome of the Dead", f: "tome-of-the-dead.png" },
        { n: "Tome of Causality", f: "tome-of-causality.png" }
      ],
      D: [
        { n: "First Seed", f: "first-seed.png" }
      ]
    }
  }
];

const BADGES = {
  "Slime Lord's Katana": "WAVES",
  "Devilbreaker": "WAVES",
  "Hand of God Charm": "WAVES",
  "Adolla Insect Core": "WAVES",
  "Thousand Hand Halo": "WAVES",
  "Mifune Sword Bundle": "WAVES",
  "Pantera Claw Gauntlet": "WAVES",
  "Frieza Bio Bracer": "BOSS",
  "Crossbow Armguard": "BOSS",
  "Kusanagi Sword": "BOSS"
};

const root = document.getElementById("tier-root");
const ORDER = ["S", "A", "B", "C", "D"];

SECTIONS.forEach(sec => {
  const secEl = document.createElement("section");
  secEl.className = "sec";

  const h = document.createElement("h2");
  h.innerHTML = sec.title + ' <span class="sec-sub">' + sec.subtitle + "</span>";
  secEl.appendChild(h);

  ORDER.forEach(t => {
    const items = sec.tiers[t];
    if (!items || !items.length) return;

    const row = document.createElement("div");
    row.className = "tier-row";

    const chip = document.createElement("div");
    chip.className = "tier-chip tier-" + t;
    chip.textContent = t;

    const grid = document.createElement("div");
    grid.className = "tier-items";

    items.forEach(it => {
      const card = document.createElement("div");
      card.className = "card";

      const thumb = document.createElement("div");
      thumb.className = "thumb";

      const img = document.createElement("img");
      img.src = IMG + it.f;
      img.alt = it.n;
      img.loading = "lazy";
      img.onerror = function () { card.classList.add("noimg"); img.remove(); };
      thumb.appendChild(img);

      const badge = BADGES[it.n];
      if (badge) {
        const b = document.createElement("span");
        b.className = "badge badge-" + badge;
        b.textContent = badge;
        thumb.appendChild(b);
      }

      card.appendChild(thumb);

      const name = document.createElement("span");
      name.className = "name";
      name.textContent = it.n;
      card.appendChild(name);

      grid.appendChild(card);
    });

    row.appendChild(chip);
    row.appendChild(grid);
    secEl.appendChild(row);
  });

  root.appendChild(secEl);
});

