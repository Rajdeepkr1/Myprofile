(function(){
  "use strict";

  var TYPES = ["Infantry","Cavalry","Ranged","Siege","Support"];
  var RARITIES = ["Common","Rare","Epic","Legendary"];
  var RARITY_COLOR = { Common:"var(--r-common)", Rare:"var(--r-rare)", Epic:"var(--r-epic)", Legendary:"var(--r-legendary)" };
  var STAT_MAX = { atk:180, def:140, hp:1450, spd:100 };

  var ICONS = {
    Infantry:'<path d="M6 20l5-14M18 20l-5-14M6 6h12"/>',
    Cavalry:'<circle cx="8" cy="16" r="3"/><circle cx="17" cy="16" r="3"/><path d="M8 13V9a3 3 0 013-3h3l3 4"/>',
    Ranged:'<path d="M4 4c8 0 14 6 14 16M9 4c5 3 9 8 9 16M12 12l9-9M17 3h4v4"/>',
    Siege:'<rect x="4" y="10" width="4" height="10"/><rect x="16" y="10" width="4" height="10"/><path d="M8 10l8-6 8 6M4 20h20"/>',
    Support:'<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>'
  };

  var TROOPS = [
    {name:"Emberline Legionnaire", type:"Infantry", rarity:"Common", faction:"Frontier Militia", cost:40, atk:55, def:60, hp:620, spd:30, blurb:"Levied from the border towns; holds a line better than it advances one."},
    {name:"Rimehide Pikeman", type:"Infantry", rarity:"Common", faction:"Ironclad Vanguard", cost:45, atk:50, def:70, hp:700, spd:25, blurb:"Iron-shod formation fighter, trained to anchor the flank."},
    {name:"Ashfall Skirmisher", type:"Infantry", rarity:"Rare", faction:"Ashfall Raiders", cost:65, atk:72, def:48, hp:540, spd:45, blurb:"Fights in loose order, vanishing into cinder-smoke between strikes."},
    {name:"Brassguard Sentinel", type:"Infantry", rarity:"Epic", faction:"Ironclad Vanguard", cost:110, atk:88, def:105, hp:980, spd:28, blurb:"Plated in salvaged foundry brass; nearly impossible to dislodge."},
    {name:"Cindermarch Breaker", type:"Infantry", rarity:"Legendary", faction:"Ashfall Raiders", cost:180, atk:130, def:95, hp:1100, spd:35, blurb:"Leads every Raider assault into the Vanguard's outer wall."},

    {name:"Dustrunner Scout", type:"Cavalry", rarity:"Common", faction:"Frontier Militia", cost:50, atk:60, def:40, hp:480, spd:75, blurb:"First to spot movement on the ridge, first to report it."},
    {name:"Ironclad Lancer", type:"Cavalry", rarity:"Rare", faction:"Ironclad Vanguard", cost:80, atk:85, def:55, hp:620, spd:68, blurb:"Charges in wedge formation to split enemy lines at the seam."},
    {name:"Wildfire Raider", type:"Cavalry", rarity:"Rare", faction:"Ashfall Raiders", cost:78, atk:90, def:42, hp:560, spd:82, blurb:"Rides ahead of the main force to burn supply before it arrives."},
    {name:"Emberline Cataphract", type:"Cavalry", rarity:"Epic", faction:"Ironclad Vanguard", cost:130, atk:100, def:88, hp:850, spd:60, blurb:"Heavy horse built to punch through a stalled infantry line."},
    {name:"Wraithhoof Vanguard", type:"Cavalry", rarity:"Legendary", faction:"Ashfall Raiders", cost:195, atk:140, def:70, hp:780, spd:95, blurb:"Outruns every scout the Ironclad field, then outruns the retreat too."},

    {name:"Cragline Longbow", type:"Ranged", rarity:"Common", faction:"Frontier Militia", cost:42, atk:65, def:25, hp:380, spd:32, blurb:"Holds the high ground and makes the enemy pay for every step up."},
    {name:"Steelfeather Archer", type:"Ranged", rarity:"Rare", faction:"Ironclad Vanguard", cost:70, atk:82, def:35, hp:460, spd:38, blurb:"Fletched bolts tipped in foundry steel, built to pierce plate."},
    {name:"Cinderbolt Marksman", type:"Ranged", rarity:"Epic", faction:"Ashfall Raiders", cost:115, atk:105, def:40, hp:520, spd:44, blurb:"Picks the officer out of the formation before the charge even lands."},
    {name:"Duskveil Sniper", type:"Ranged", rarity:"Legendary", faction:"Frontier Militia", cost:175, atk:145, def:38, hp:500, spd:50, blurb:"Fires once from beyond the treeline and is gone before the echo."},

    {name:"Rampart Ballista", type:"Siege", rarity:"Rare", faction:"Ironclad Vanguard", cost:95, atk:120, def:60, hp:700, spd:12, blurb:"Wheeled slow, but nothing standing at range survives its bolt."},
    {name:"Kilnfire Trebuchet", type:"Siege", rarity:"Epic", faction:"Ashfall Raiders", cost:150, atk:160, def:50, hp:640, spd:8, blurb:"Hurls burning kiln-shot clean over the Vanguard's outer wall."},
    {name:"Grimwall Ram", type:"Siege", rarity:"Legendary", faction:"Ironclad Vanguard", cost:200, atk:175, def:130, hp:1400, spd:15, blurb:"Built to end a siege in one afternoon rather than one season."},

    {name:"Fieldmender Corps", type:"Support", rarity:"Common", faction:"Frontier Militia", cost:48, atk:20, def:45, hp:520, spd:40, blurb:"Keeps the line standing longer than the enemy expects it to."},
    {name:"Signal Warden", type:"Support", rarity:"Rare", faction:"Ironclad Vanguard", cost:75, atk:30, def:55, hp:580, spd:42, blurb:"Reads flare and drum to redirect a column mid-battle."},
    {name:"Emberwright Adept", type:"Support", rarity:"Epic", faction:"Ashfall Raiders", cost:120, atk:45, def:60, hp:640, spd:48, blurb:"Coaxes one more volley out of scorched, failing siege engines."}
  ];

  var state = { search:"", types:new Set(), rarities:new Set(), sort:"name", dir:"asc" };

  function buildChips(container, values, set, colorMap){
    values.forEach(function(v){
      var chip = document.createElement("button");
      chip.className = "chip";
      chip.type = "button";
      chip.setAttribute("aria-pressed","false");
      if(colorMap){ chip.style.color = colorMap[v]; }
      chip.innerHTML = (colorMap ? '<span class="swatch"></span>' : '') + v;
      chip.addEventListener("click", function(){
        if(set.has(v)){ set.delete(v); chip.setAttribute("aria-pressed","false"); }
        else { set.add(v); chip.setAttribute("aria-pressed","true"); }
        render();
      });
      container.appendChild(chip);
    });
  }
  buildChips(document.getElementById("typeChips"), TYPES, state.types);
  buildChips(document.getElementById("rarityChips"), RARITIES, state.rarities, RARITY_COLOR);

  document.getElementById("searchInput").addEventListener("input", function(e){
    state.search = e.target.value.trim().toLowerCase();
    render();
  });
  document.getElementById("sortSelect").addEventListener("change", function(e){
    state.sort = e.target.value;
    render();
  });
  var sortDirBtn = document.getElementById("sortDir");
  sortDirBtn.addEventListener("click", function(){
    state.dir = state.dir === "asc" ? "desc" : "asc";
    sortDirBtn.setAttribute("data-dir", state.dir);
    render();
  });

  var grid = document.getElementById("grid");
  var resultRow = document.getElementById("resultRow");

  var observer = ("IntersectionObserver" in window) ? new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 }) : null;

  function statBar(label, value, max, color){
    var pct = Math.max(4, Math.min(100, Math.round((value/max)*100)));
    return '<div class="stat-row">' +
      '<span class="stat-label">' + label + '</span>' +
      '<span class="stat-track"><span class="stat-fill" style="--bar-color:' + color + '; --target-width:' + pct + '%"></span></span>' +
      '<span class="stat-val">' + value + '</span>' +
      '</div>';
  }

  function cardHTML(t){
    var rc = RARITY_COLOR[t.rarity];
    return '<article class="card" style="--rarity-color:' + rc + '">' +
      '<div class="card-stripe"></div>' +
      '<div class="card-body">' +
        '<div class="card-head">' +
          '<div class="type-icon"><svg viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[t.type] + '</svg></div>' +
          '<div class="card-title">' +
            '<h3>' + t.name + '</h3>' +
            '<div class="card-sub">' + t.faction + ' &middot; ' + t.type + '</div>' +
          '</div>' +
          '<span class="rarity-badge">' + t.rarity + '</span>' +
        '</div>' +
        '<div class="stats">' +
          statBar("ATK", t.atk, STAT_MAX.atk, "var(--accent)") +
          statBar("DEF", t.def, STAT_MAX.def, "var(--steel)") +
          statBar("HP", t.hp, STAT_MAX.hp, "var(--r-epic)") +
          statBar("SPD", t.spd, STAT_MAX.spd, rc) +
        '</div>' +
        '<p class="blurb">&ldquo;' + t.blurb + '&rdquo;</p>' +
        '<div class="card-foot">' +
          '<span class="cost"><svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5h4.5a1.5 1.5 0 010 3H10a1.5 1.5 0 000 3h5"/></svg>' + t.cost + ' supply</span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function render(){
    var results = TROOPS.filter(function(t){
      if(state.types.size && !state.types.has(t.type)) return false;
      if(state.rarities.size && !state.rarities.has(t.rarity)) return false;
      if(state.search){
        var hay = (t.name + " " + t.faction + " " + t.type + " " + t.blurb).toLowerCase();
        if(hay.indexOf(state.search) === -1) return false;
      }
      return true;
    });

    results.sort(function(a,b){
      var av = a[state.sort], bv = b[state.sort];
      if(typeof av === "string"){ av = av.toLowerCase(); bv = bv.toLowerCase(); }
      var cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return state.dir === "asc" ? cmp : -cmp;
    });

    resultRow.textContent = "Showing " + results.length + " of " + TROOPS.length + " units";

    if(!results.length){
      grid.innerHTML = '<div class="empty-state">No units match that search. Try clearing a filter.</div>';
      return;
    }

    grid.innerHTML = results.map(cardHTML).join("");

    if(observer){
      Array.prototype.forEach.call(grid.querySelectorAll(".card"), function(card){
        observer.observe(card);
      });
    } else {
      Array.prototype.forEach.call(grid.querySelectorAll(".card"), function(card){
        card.classList.add("in-view");
      });
    }
  }

  render();
})();
