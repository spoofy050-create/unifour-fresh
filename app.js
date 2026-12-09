/* Unifour Fresh. Plain JavaScript, no build step. Listings live in data.js, settings in config.js. */
(function () {
"use strict";
var CFG = window.UF_CONFIG || {}, DATA = window.UF_DATA, T = DATA.towns, L = window.L;
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

/* ---------- reference tables ---------- */
var PROD = [["all", "Everything"], ["veg", "Vegetables"], ["fruit", "Fruit and berries"], ["meat", "All meat"], ["beef", "Beef"], ["pork", "Pork"], ["poultry", "Chicken and poultry"], ["lamb", "Lamb and goat"], ["eggs", "Eggs"], ["dairy", "Milk and cheese"], ["honey", "Honey"], ["mushrooms", "Mushrooms"], ["seafood", "Seafood"], ["flowers", "Flowers"], ["pantry", "Bread, jams, grits"], ["drinks", "Drinks"]];
var TYPE = [["all", "All"], ["open", "Open today"], ["stand", "Farm stands"], ["market", "Farmers markets"], ["upick", "U-pick"], ["csa", "CSA boxes"], ["online", "Order online"], ["preorder", "Pre-order"], ["hfm", "At Hickory market"], ["store", "Local stores"], ["eat", "Restaurants"], ["maker", "Food makers"], ["appt", "By appointment"]];
var KLABEL = { stand: "Farm stand", market: "Farmers market", upick: "U-pick", csa: "CSA", online: "Order online", preorder: "Pre-order", hfm: "At Hickory Farmers Market", store: "Store", eat: "Restaurant", maker: "Food maker", appt: "By appointment", mine: "Added by you" };
var PLABEL = {}; PROD.forEach(function (p) { PLABEL[p[0]] = p[1]; });
var MEAT = ["beef", "pork", "poultry", "lamb"];
var INK = "#0e1f17";
var COL = { veg: ["#1f7a47", "#fff"], fruit: ["#e2412b", "#fff"], beef: ["#7a2e1d", "#fff"], pork: ["#7a2e1d", "#fff"], lamb: ["#7a2e1d", "#fff"], poultry: ["#7a2e1d", "#fff"], eggs: ["#f5c23e", INK], dairy: ["#f5c23e", INK], honey: ["#e09a1a", INK], mushrooms: ["#6b5b4a", "#fff"], seafood: ["#2a79b8", "#fff"], flowers: ["#c2478c", "#fff"], pantry: ["#b0692a", "#fff"], drinks: ["#5a2b6b", "#fff"], market: ["#0e3b2a", "#f5c23e"], eat: ["#23395d", "#fff"], none: ["#55675d", "#fff"] };
var MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var CROPS = [["Asparagus", "veg", [[4, 5]]], ["Strawberries", "fruit", [[4, 6]]], ["Lettuce", "veg", [[4, 6], [10, 11]]], ["Broccoli", "veg", [[5, 6], [10, 11]]], ["Cabbage", "veg", [[5, 6], [10, 12]]], ["Potatoes", "veg", [[5, 7]]], ["Cucumbers", "veg", [[5, 9]]], ["Squash and zucchini", "veg", [[5, 10]]], ["Green beans", "veg", [[5, 10]]], ["Blueberries", "fruit", [[6, 8]]], ["Blackberries", "fruit", [[6, 8]]], ["Sweet corn", "veg", [[6, 8]]], ["Cantaloupe", "fruit", [[6, 8]]], ["Peaches", "fruit", [[6, 9]]], ["Watermelon", "fruit", [[6, 9]]], ["Okra", "veg", [[6, 9]]], ["Tomatoes", "veg", [[6, 10]]], ["Peppers", "veg", [[6, 10]]], ["Muscadine grapes", "fruit", [[8, 10]]], ["Apples", "fruit", [[8, 11]]], ["Pumpkins", "veg", [[9, 11]]], ["Sweet potatoes", "veg", [[9, 3]]], ["Pecans", "pantry", [[10, 12]]], ["Collards", "veg", [[10, 4]]], ["Kale", "veg", [[10, 5]]], ["Turnips", "veg", [[10, 3]]]];
/* title, months, what to buy, product filter, optional search word, method */
var RECIPES = [
  ["Slow collards with smoked turkey", [10, 4], "Collards, smoked turkey leg, onion", "veg", "", "Strip and slice two big bunches of collards. Simmer a smoked turkey leg with a chopped onion in two quarts of water for 45 minutes, then add the greens, a splash of cider vinegar and a pinch of red pepper. Cook low about an hour, until silky. Pull the turkey meat back into the pot and salt to taste."],
  ["Roasted sweet potatoes with sorghum butter", [9, 3], "Sweet potatoes, sorghum syrup, butter", "pantry", "sorghum", "Cut sweet potatoes into wedges, toss with oil and salt, and roast at 425°F for 30 to 35 minutes, turning once. Melt 3 tablespoons of butter with 2 tablespoons of sorghum syrup and a pinch of cayenne, and pour it over while they are hot."],
  ["Skillet cabbage and sausage", [10, 12], "Cabbage, pork sausage, onion", "pork", "", "Brown a pound of sliced smoked or fresh pork sausage in a wide skillet. Add a sliced onion, then half a head of chopped cabbage. Cover and cook 10 minutes, uncover, and let the edges brown. Finish with black pepper and a spoon of vinegar."],
  ["Turnips and their greens", [10, 3], "Turnips with tops, bacon or side meat", "veg", "", "Crisp two slices of chopped bacon. Add diced turnip roots and cook 5 minutes, then the washed, chopped greens and a cup of water. Simmer 25 minutes until the roots are tender. A little sugar takes off the bite."],
  ["Kale and white bean soup", [10, 5], "Kale, onion, garlic, dried or canned white beans", "veg", "", "Soften an onion and three garlic cloves in olive oil. Add two cans of white beans with their liquid, four cups of stock and a bunch of chopped kale. Simmer 20 minutes, mash a few beans against the pot to thicken, and finish with lemon."],
  ["Skillet cornbread with toasted pecans", [10, 12], "Stone-ground cornmeal, eggs, buttermilk, pecans", "pantry", "cornmeal", "Heat a greased cast iron skillet in a 425°F oven. Stir 2 cups cornmeal, 1 teaspoon each salt and baking soda, 2 eggs and 1 3/4 cups buttermilk. Fold in a handful of toasted pecans, pour into the hot skillet and bake 20 to 25 minutes."],
  ["Asparagus and soft eggs", [4, 5], "Asparagus, eggs, butter", "eggs", "", "Cook trimmed asparagus in a buttered skillet over medium-high heat for 4 to 5 minutes. Push it aside, crack in four eggs, cover and cook until the whites set. Salt, pepper and a squeeze of lemon."],
  ["Strawberry shortcake biscuits", [4, 6], "Strawberries, cream, biscuits", "fruit", "strawberr", "Slice a quart of strawberries, stir in 3 tablespoons of sugar and leave them 30 minutes to make their own syrup. Split warm biscuits, spoon over the berries and juice, and top with softly whipped cream."],
  ["Squash casserole", [5, 10], "Yellow squash, onion, eggs, cheese", "veg", "", "Simmer two pounds of sliced yellow squash with a chopped onion until tender, and drain well. Mix with 2 beaten eggs, a cup of grated cheese, salt and pepper. Top with buttered cracker crumbs and bake at 350°F for 30 minutes."],
  ["Blueberry cobbler", [6, 8], "Blueberries, butter, milk, flour", "fruit", "blueberr", "Melt a stick of butter in a baking dish in a 350°F oven. Whisk 1 cup self-rising flour, 1 cup sugar and 1 cup milk, pour over the butter without stirring, and scatter 3 cups of blueberries on top. Bake 45 minutes until golden."],
  ["Tomato sandwiches, the right way", [6, 10], "Ripe tomatoes, soft white bread, mayonnaise", "veg", "", "Slice a ripe tomato thick and salt it. Spread mayonnaise on two slices of soft bread, edge to edge. Add the tomato, plenty of black pepper, and eat it over the sink."],
  ["Fried okra and corn", [6, 9], "Okra, sweet corn, cornmeal", "veg", "", "Toss sliced okra in seasoned cornmeal and fry in a shallow layer of hot oil until crisp. In another pan, cook corn cut from four ears in butter for 5 minutes. Combine and salt well."],
  ["Grilled peaches with honey", [6, 9], "Peaches, local honey", "honey", "", "Halve and pit ripe peaches, brush the cut sides with oil and grill cut side down for 3 to 4 minutes. Turn, drizzle with honey, and give them 2 minutes more. Good with ice cream or over grilled pork."],
  ["Fried apples", [8, 11], "Tart apples, butter, cinnamon", "fruit", "apple", "Slice four apples, skins on. Cook in 3 tablespoons of butter with 1/4 cup brown sugar and cinnamon over medium heat for 12 to 15 minutes, until tender and glazed. Serve with biscuits or pork chops."],
  ["Roasted pumpkin soup", [9, 11], "Pie pumpkin, onion, cream", "veg", "pumpkin", "Roast a halved, seeded pie pumpkin at 400°F until soft. Scoop the flesh into a pot with a cooked onion and 4 cups of stock, simmer 15 minutes and blend smooth. Stir in a little cream and nutmeg."],
  ["Seared lion's mane mushrooms", [1, 12], "Lion's mane or oyster mushrooms, butter, garlic", "mushrooms", "", "Tear the mushrooms into thick pieces. Sear in a dry hot skillet, pressing down with a spatula, until browned on both sides. Add butter, a crushed garlic clove and salt, and baste for a minute."]
];

/* ---------- small helpers ---------- */
function inM(m, r) { return !r || (r[0] <= r[1] ? (m >= r[0] && m <= r[1]) : (m >= r[0] || m <= r[1])); }
function mins(s) { var a = s.split(":"); return +a[0] * 60 + +a[1]; }
function clock(s) { var a = s.split(":"), h = +a[0], m = a[1]; return ((h + 11) % 12 + 1) + (m === "00" ? "" : ":" + m) + (h < 12 ? " am" : " pm"); }
function miles(a, b) { var R = 3958.8, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r; var x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) * Math.sin(dn / 2); return 2 * R * Math.asin(Math.sqrt(x)); }
function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function toast(msg) { var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 2600); }
var IC = {
  bag: '<path d="M5 8h14l-1.200 12H6.200z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>', mail: '<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>', truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.500" r="1.800"/><circle cx="17.500" cy="17.500" r="1.800"/>', box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>', car: '<path d="M5 16V12l2-5h10l2 5v4"/><path d="M3.500 12h17v4h-17z"/><circle cx="7.500" cy="17" r="1.600"/><circle cx="16.500" cy="17" r="1.600"/>', tent: '<path d="M4 9l1.500-5h13L20 9"/><path d="M4 9a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0A2.700 2.700 0 0 0 20 9"/><path d="M5.500 11.500V20h13v-8.500"/>',
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', list: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', map: '<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  week: '<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>', run: '<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.500"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', back: '<path d="M14.500 5.500L8 12l6.500 6.500"/>',
  nav: '<path d="M20 4L4 11l7 2 2 7z"/>', phone: '<path d="M6 3h3.500l1.500 5-2 1.500a12 12 0 0 0 5.500 5.500l1.500-2 5 1.500V18a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>', web: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c3 3 3 14 0 17M12 3.500c-3 3-3 14 0 17"/>', share: '<path d="M12 15V4M8 7.500L12 3.500l4 4M5 13v6h14v-6"/>'
};
function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }

/* ---------- what this device remembers ---------- */
var KEY = "unifour-fresh-v1";
var U = { saved: {}, notes: {}, flag: {}, custom: [], lists: {}, home: "Hickory", geo: null, ts: 0 };
try {
  var raw = JSON.parse(localStorage.getItem(KEY) || "null");
  if (raw) { ["saved", "notes", "flag", "lists"].forEach(function (k) { if (raw[k] && typeof raw[k] === "object") U[k] = raw[k]; }); if (Array.isArray(raw.custom)) U.custom = raw.custom; if (T[raw.home]) U.home = raw.home; if (Array.isArray(raw.geo)) U.geo = raw.geo; U.ts = raw.ts || 0; }
  else { var old = JSON.parse(localStorage.getItem("hickory-farm-finder-saved") || "null"); if (old) U.saved = old; }
} catch (e) {}
function persist() { U.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(U)); } catch (e) {} pushSoon(); }

/* ---------- listings ---------- */
var ALL = [], BYID = {}, BYNAME = {}, NOW = new Date();
function origin() { return U.geo || T[U.home]; }
function statusOn(f, date, live) {
  if (!f.o) return null;
  var mon = date.getMonth() + 1, dow = date.getDay(), season = false, today = [];
  f.o.forEach(function (r) { if (inM(mon, r.m)) { season = true; if (!r.d || r.d.indexOf(dow) >= 0) today.push(r); } });
  if (!season) return { code: "season", label: "Out of season" };
  if (!today.length) return { code: "closed", label: "Closed today" };
  var r = today[0];
  if (!r.s || !live) return { code: "open", label: "Open today", rule: r };
  var n = date.getHours() * 60 + date.getMinutes();
  if (n < mins(r.s)) return { code: "later", label: "Opens " + clock(r.s) + " today", rule: r };
  if (n < mins(r.e)) return { code: "open", label: "Open now until " + clock(r.e), rule: r };
  return { code: "closed", label: "Closed for today", rule: r };
}
function primary(f) { if (f.k.indexOf("market") >= 0) return "market"; if (f.k.indexOf("eat") >= 0) return "eat"; return f.p[0] || (f.k.indexOf("maker") >= 0 ? "pantry" : "none"); }
function prep() {
  NOW = new Date(); BYID = {}; BYNAME = {};
  ALL = DATA.places.concat(U.custom.map(function (c) { return { n: c.n, id: "mine-" + slugify(c.n), t: c.t, k: ["mine"], p: [], d: c.d || "Added by you.", ph: c.ph, w: c.w, mine: true, src: "You" }; }));
  var o = origin();
  ALL.forEach(function (f) {
    f.c = f.ll || T[f.t] || T.Hickory; f.approx = !f.ll; f.mi = miles(o, f.c); f.st = statusOn(f, NOW, true);
    var col = COL[primary(f)] || COL.none; f.col = col[0]; f.tx = col[1];
    f.hay = (f.n + " " + f.t + " " + (f.tl || "") + " " + f.d + " " + f.p.map(function (p) { return PLABEL[p]; }).join(" ") + " " + f.k.map(function (k) { return KLABEL[k]; }).join(" ")).toLowerCase();
    BYID[f.id] = f; BYNAME[f.n] = f;
  });
}
function isOpen(f) { return f.st && (f.st.code === "open" || f.st.code === "later") && !U.flag[f.n]; }
function distText(f) { if (f.mi < 1.5) return U.geo ? "under 2 mi away" : "in " + U.home; return "about " + Math.round(f.mi) + " mi"; }
function whereText(f) { var w = f.tl || f.t; if (f.mi < 1.5 && !U.geo && w.indexOf(U.home) >= 0) return esc(w); return esc(w) + ", " + distText(f); }
function dest(f) { return encodeURIComponent(f.a ? f.a : (f.n + ", " + f.t + ", NC")); }
function initial(f) { return esc(f.n.replace(/^The /, "").charAt(0).toUpperCase()); }
function lab(f) { return '<span class="lab" style="--c:' + f.col + ';--t:' + f.tx + '"><span>' + initial(f) + '</span></span>'; }
function pill(f) { if (U.flag[f.n]) return '<span class="pill">You marked this closed or wrong</span>'; return f.st ? '<span class="pill ' + f.st.code + '">' + f.st.label + '</span>' : ''; }
function stars(f) { var r = RAT[f.id]; return r ? '<span class="stars">★ ' + r.avg.toFixed(1) + ' (' + r.n + ')</span>' : ''; }
/* ---------- how to get it ---------- */
function digits(s) { return String(s || "").replace(/\D/g, ""); }
function howTo(f) {
  var out = [], hfm = BYNAME["Hickory Farmers Market"];
  (f.how || []).forEach(function (h) {
    if (h.m === "online") out.push({ s: "Order online", ic: "bag", t: "Order online", d: h.n, href: h.url, b: h.btn || "Open their shop", ext: 1, hot: 1 });
    else if (h.m === "ship") out.push({ s: "Ships to you", ic: "box", t: "Order online, shipped to you", d: h.n, href: h.url, b: h.btn || "Open their shop", ext: 1, hot: 1 });
    else if (h.m === "preorder") out.push({ s: "Pre-order", ic: h.via === "email" ? "mail" : h.via === "text" ? "chat" : "phone", t: "Pre-order by " + (h.via === "email" ? "email" : h.via === "text" ? "text" : "phone"), d: h.n, href: (h.via === "email" ? "mailto:" + h.to : h.via === "text" ? "sms:" + digits(h.to) : "tel:" + digits(h.to)), b: (h.via === "email" ? "Email " : h.via === "text" ? "Text " : "Call ") + h.to, hot: 1 });
    else if (h.m === "deliver") out.push({ s: "Delivers", ic: "truck", t: "Delivery", d: h.n, href: "tel:" + digits(h.to), b: "Call " + h.to, hot: 1 });
    else if (h.m === "csa") out.push({ s: "CSA", ic: "box", t: "Join their CSA", d: h.n, href: h.url, b: h.btn || "See the CSA", ext: 1 });
  });
  var has = function (m) { return (f.how || []).some(function (h) { return h.m === m; }); };
  if (f.k.indexOf("csa") >= 0 && !has("csa")) out.push({ s: "CSA", ic: "box", t: "Join their CSA", d: "They sell a CSA share: you pay up front and get a regular box. Ask them for this season's details.", href: f.w || (f.ph ? "tel:" + digits(f.ph) : ""), b: f.w ? "Their website" : f.ph ? "Call " + f.ph : "", ext: !!f.w });
  if (f.k.indexOf("hfm") >= 0 && hfm) out.push({ s: "At Hickory market", ic: "tent", t: "Buy at the Hickory Farmers Market", d: "They sell at the market downtown under the sails. Market hours: " + hfm.h + ".", href: "#farm-" + hfm.id, b: "Market details" });
  var walk = f.k.filter(function (k) { return ["stand", "store", "upick", "market", "eat"].indexOf(k) >= 0; });
  if (walk.length) {
    var eat = f.k.indexOf("eat") >= 0, up = f.k.indexOf("upick") >= 0;
    out.push({ s: eat ? "Eat in" : up ? "Pick your own" : "Walk in", ic: "car", t: eat ? "Go eat there" : up ? "Drive there and pick your own" : f.k.indexOf("market") >= 0 ? "Go to the market" : "Drive there and shop", d: f.h ? "Hours: " + f.h + "." + (f.a ? " Address: " + f.a + "." : " No street address is listed, so call for directions.") : "No set hours are listed. Call before you drive out.", href: "https://www.google.com/maps/dir/?api=1&destination=" + dest(f), b: "Directions", ext: 1 });
  }
  if (f.k.indexOf("appt") >= 0) out.push({ s: "By appointment", ic: "phone", t: "Buy by appointment", d: "Call to set a time to pick up at the farm.", href: f.ph ? "tel:" + digits(f.ph) : f.w || "", b: f.ph ? "Call " + f.ph : "Contact them", ext: !f.ph });
  if (!out.length) out.push({ s: "Call first", ic: "phone", t: "Contact them to buy", d: "No shop, stand or set hours are listed. " + (f.ph ? "Call to ask how to buy." : "Message them through their page to ask how to buy."), href: f.ph ? "tel:" + digits(f.ph) : f.w || "", b: f.ph ? "Call " + f.ph : "Their page", ext: !f.ph });
  return out;
}
function howLine(f) { var seen = {}; return howTo(f).map(function (h) { return h.s; }).filter(function (x) { return seen[x] ? false : (seen[x] = 1); }).slice(0, 3).join(", "); }
function howBox(f) {
  return '<div class="hows">' + howTo(f).map(function (h) {
    return '<div class="how' + (h.hot ? " hot" : "") + '"><span class="howic">' + ic(h.ic) + '</span><div class="howtx"><b>' + esc(h.t) + '</b><p>' + esc(h.d) + '</p>' +
      (h.href ? '<a class="btn' + (h.hot ? " primary" : "") + '" href="' + esc(h.href) + '"' + (h.ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(h.b) + '</a>' : '') + '</div></div>';
  }).join("") + '</div>';
}
function row(f) {
  var sv = !!U.saved[f.n];
  return '<div class="row' + (U.flag[f.n] ? " flagged" : "") + '"><a class="rowmain" href="#farm-' + f.id + '">' + lab(f) +
    '<span class="rtxt"><span class="rname">' + esc(f.n) + '</span><span class="rmeta">' + whereText(f) + ' ' + stars(f) + '</span>' +
    '<span class="rkinds">' + esc(howLine(f)) + '</span>' + pill(f) + '</span></a>' +
    '<button type="button" class="addbtn" data-add="' + esc(f.n) + '" aria-pressed="' + sv + '" aria-label="' + (sv ? "Remove " : "Add ") + esc(f.n) + (sv ? " from my run" : " to my run") + '">' + ic(sv ? "check" : "plus") + '</button></div>';
}

/* ---------- browse filters ---------- */
var S = { q: "", prod: "all", type: "all", dist: 999, sort: "near", mtype: "all" };
function matchProd(f, p) { return p === "all" || (p === "meat" ? f.p.some(function (x) { return MEAT.indexOf(x) >= 0; }) : f.p.indexOf(p) >= 0); }
function filtered() {
  var q = S.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  var out = ALL.filter(function (f) {
    if (!matchProd(f, S.prod)) return false;
    if (S.type === "open") { if (!isOpen(f)) return false; } else if (S.type !== "all" && f.k.indexOf(S.type) < 0) return false;
    if (f.mi > S.dist) return false;
    for (var i = 0; i < q.length; i++) if (f.hay.indexOf(q[i]) < 0) return false;
    return true;
  });
  var az = function (a, b) { return a.n.replace(/^The /, "").localeCompare(b.n.replace(/^The /, "")); };
  var rank = function (f) { return (U.flag[f.n] ? 10 : 0) + (S.sort === "open" ? (isOpen(f) ? 0 : 1) : 0); };
  out.sort(function (a, b) { return rank(a) - rank(b) || (S.sort === "az" ? az(a, b) : S.sort === "top" ? ((RAT[b.id] ? RAT[b.id].avg : 0) - (RAT[a.id] ? RAT[a.id].avg : 0)) || a.mi - b.mi : a.mi - b.mi); });
  return out;
}
function chipRow(items, key) { return items.map(function (it) { return '<button type="button" class="chip" data-set="' + key + '" data-v="' + it[0] + '" aria-pressed="' + (String(S[key]) === String(it[0])) + '">' + esc(it[1]) + '</button>'; }).join(""); }
function resetFilters() { S.q = ""; S.prod = "all"; S.type = "all"; S.dist = 999; }

/* ---------- views ---------- */
var view = "home", param = "", mapObj = null, miniObj = null;
function killMaps() { [mapObj, miniObj].forEach(function (m) { if (m) { try { m.remove(); } catch (e) {} } }); mapObj = miniObj = null; }

function vHome() {
  var open = ALL.filter(isOpen).sort(function (a, b) { return a.mi - b.mi; });
  var seasonNow = CROPS.filter(function (c) { return c[2].some(function (r) { return inM(NOW.getMonth() + 1, r); }); });
  var near = ALL.filter(function (f) { return f.k.indexOf("eat") < 0 && f.k.indexOf("maker") < 0; }).sort(function (a, b) { return a.mi - b.mi; }).slice(0, 5);
  var cats = [["Vegetables", "prod", "veg", "veg"], ["Fruit and berries", "prod", "fruit", "fruit"], ["Meat", "prod", "meat", "beef"], ["Eggs", "prod", "eggs", "eggs"], ["Milk and cheese", "prod", "dairy", "honey"], ["Honey", "prod", "honey", "pantry"], ["U-pick", "type", "upick", "flowers"], ["Farmers markets", "type", "market", "market"], ["Restaurants", "type", "eat", "eat"], ["Food makers", "type", "maker", "drinks"]];
  var h = '<section class="hero"><h1>Fresh food, close to home.</h1><p>' + DN[NOW.getDay()] + ', ' + MN[NOW.getMonth()] + ' ' + NOW.getDate() + '. <b>' + open.length + ' of ' + ALL.length + '</b> local places are open today.</p></section>' +
    '<div class="searchwrap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg><input class="search" id="homeq" type="search" placeholder="Search eggs, beef, blueberries, a town…" aria-label="Search" autocomplete="off"></div>';
  if (open.length) h += '<div class="pad sechead"><h2>Open today</h2><a href="#week">This week</a></div><div class="hscroll">' + open.slice(0, 12).map(function (f) {
    return '<a class="tile" href="#farm-' + f.id + '">' + lab(f) + '<b>' + esc(f.n) + '</b><small>' + whereText(f) + '</small><span class="pill ' + f.st.code + '">' + f.st.label + '</span></a>'; }).join("") + '</div>';
  var ahead = ALL.filter(function (f) { return f.k.indexOf("online") >= 0 || f.k.indexOf("preorder") >= 0; }).sort(function (a, b) { return a.mi - b.mi; });
  if (ahead.length) h += '<div class="pad sechead"><h2>Order ahead, skip the guesswork</h2><a href="#find" data-cat="type" data-v="online">See all</a></div><div class="hscroll">' + ahead.map(function (f) {
    var m = howTo(f)[0]; return '<a class="tile" href="#farm-' + f.id + '">' + lab(f) + '<b>' + esc(f.n) + '</b><small>' + whereText(f) + '</small><span class="pill open">' + esc(m.s) + '</span></a>'; }).join("") + '</div>';
  h += '<div class="pad sechead"><h2>In season in ' + MN[NOW.getMonth()] + '</h2><a href="#season">Recipes</a></div><div class="chips">' + seasonNow.map(function (c) { return '<button type="button" class="chip" data-crop="' + esc(c[0]) + '" data-p="' + c[1] + '">' + esc(c[0]) + '</button>'; }).join("") + '</div>';
  h += '<div class="pad"><h2 class="sec">Shop by what you need</h2><div class="cats">' + cats.map(function (c) {
    var n = ALL.filter(function (f) { return c[1] === "prod" ? matchProd(f, c[2]) : f.k.indexOf(c[2]) >= 0; }).length, col = COL[c[3]];
    return '<button type="button" class="cat" style="--c:' + col[0] + ';--t:' + col[1] + '" data-cat="' + c[1] + '" data-v="' + c[2] + '"><span>' + c[0] + '</span><small>' + n + ' places</small></button>'; }).join("") + '</div>';
  h += '<div class="sechead"><h2>Closest to ' + (U.geo ? "you" : esc(U.home)) + '</h2><a href="#me">Change</a></div><div class="rows">' + near.map(row).join("") + '</div>' +
    '<p style="margin-top:14px"><a class="btn primary wide" href="#find">Browse all ' + ALL.length + ' places</a></p></div>';
  return h;
}

function vFind() {
  return '<div style="padding-top:14px"><div class="searchwrap" style="margin-top:0"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg><input class="search" id="q" type="search" placeholder="Search farms, towns or products" aria-label="Search" autocomplete="off" value="' + esc(S.q) + '"></div>' +
    '<div class="rowlabel">What they sell</div><div class="chips">' + chipRow(PROD, "prod") + '</div>' +
    '<div class="rowlabel">How you buy</div><div class="chips">' + chipRow(TYPE, "type") + '</div>' +
    '<div class="pad"><div class="bar"><span class="count" id="count"></span><span><select id="dist" aria-label="Distance limit"><option value="999">Any distance</option><option value="10">Within 10 mi</option><option value="20">Within 20 mi</option><option value="30">Within 30 mi</option></select> ' +
    '<select id="sort" aria-label="Sort"><option value="near">Nearest first</option><option value="open">Open today first</option>' + (sb ? '<option value="top">Top rated</option>' : '') + '<option value="az">A to Z</option></select></span></div>' +
    '<div class="rows" id="results"></div></div></div>';
}
function drawResults() {
  var out = filtered(), el = $("results"); if (!el) return;
  $("count").textContent = out.length + (out.length === 1 ? " place" : " places");
  el.innerHTML = out.length ? out.map(row).join("") : '<div class="empty">' + (S.type === "open" ? "Nothing matching is listed as open today. Many stands are seasonal or by appointment. " : "No matches for those filters. ") + '<button type="button" class="linkbtn" data-act="reset">Show everything</button></div>';
}

function vMap() {
  return '<div class="rowlabel" style="margin-top:12px">Showing</div><div class="chips">' + chipRow([["all", "Everything"], ["open", "Open today"], ["stand", "Farm stands"], ["market", "Markets"], ["upick", "U-pick"], ["eat", "Restaurants"], ["maker", "Makers"]], "mtype") + '</div>' +
    '<div id="bigmap"></div><p class="mapnote" id="mapnote">Pins without a street address sit on the town center. <button type="button" class="linkbtn" data-act="locate">Show where I am</button></p>';
}
function pinIcon(f) { return L.divIcon({ className: "", html: '<span class="mk" style="background:' + f.col + '"></span>', iconSize: [26, 26], iconAnchor: [13, 26], popupAnchor: [0, -24] }); }
function tiles(map, noteEl) {
  var warned = false;
  return L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' })
    .on("tileerror", function () { if (!warned && noteEl) { warned = true; noteEl.textContent = "Street tiles could not load here, so only the pins show. They load once the app is on the web or you are back online."; } }).addTo(map);
}
function initMap() {
  if (!L || !$("bigmap")) return;
  var o = origin(); mapObj = L.map("bigmap", { zoomControl: true }).setView(o, 10); tiles(mapObj, $("mapnote"));
  var group = L.markerClusterGroup ? L.markerClusterGroup({ maxClusterRadius: 44, showCoverageOnHover: false, iconCreateFunction: function (c) { return L.divIcon({ className: "", html: '<span class="cl">' + c.getChildCount() + '</span>', iconSize: [38, 38] }); } }) : L.layerGroup();
  var keep = { q: S.q, prod: S.prod, dist: S.dist, type: S.type }; S.q = ""; S.prod = "all"; S.dist = 999; S.type = S.mtype; var list = filtered(); S.q = keep.q; S.prod = keep.prod; S.dist = keep.dist; S.type = keep.type;
  list.forEach(function (f) { L.marker(f.c, { icon: pinIcon(f), title: f.n }).bindPopup('<b>' + esc(f.n) + '</b>' + whereText(f) + (f.st ? '<br>' + f.st.label : '') + '<br><a href="#farm-' + f.id + '">See details</a>').addTo(group); });
  group.addTo(mapObj);
  L.circleMarker(o, { radius: 7, color: "#fff", weight: 3, fillColor: "#e2412b", fillOpacity: 1 }).bindPopup(U.geo ? "You are here" : esc(U.home)).addTo(mapObj);
  if (list.length) { try { mapObj.fitBounds(L.latLngBounds(list.map(function (f) { return f.c; }).concat([o])).pad(0.08), { maxZoom: 13 }); } catch (e) {} }
}

function vFarm(id) {
  var f = BYID[id];
  if (!f) return '<div class="pad empty" style="padding-top:40px">That place is not in the list any more. <a href="#find">Browse all places</a></div>';
  var sv = !!U.saved[f.n], fl = !!U.flag[f.n];
  var onMenu = ALL.filter(function (x) { return x.buys && x.buys.indexOf(f.n) >= 0; });
  var h = '<div class="dhead" style="--c:' + f.col + ';--t:' + f.tx + '"><a class="back" href="#find" data-act="back">' + ic("back").replace("<svg", '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"') + 'Back</a><h1>' + esc(f.n) + '</h1><p class="kline">' + whereText(f) + '</p></div><div class="pad">';
  h += '<div class="dmeta">' + pill(f) + stars(f) + f.k.map(function (k) { return '<span class="tag">' + KLABEL[k] + '</span>'; }).join("") + '</div>';
  var shop = (f.how || []).filter(function (x) { return x.m === "online" || x.m === "ship"; })[0];
  h += '<div class="acts">' + (shop ? '<a class="btn hot" href="' + esc(shop.url) + '" target="_blank" rel="noopener">' + ic("bag") + 'Order online</a>' : '') + '<a class="btn' + (shop ? '' : ' hot') + '" href="https://www.google.com/maps/dir/?api=1&destination=' + dest(f) + '" target="_blank" rel="noopener">' + ic("nav") + 'Directions</a>';
  if (f.ph) h += '<a class="btn" href="tel:' + esc(f.ph.replace(/\D/g, "")) + '">' + ic("phone") + esc(f.ph) + '</a>';
  if (f.w && /^https?:\/\//.test(f.w)) h += '<a class="btn" href="' + esc(f.w) + '" target="_blank" rel="noopener">' + ic("web") + (/usdalocalfoodportal/.test(f.w) ? "USDA listing" : /facebook|instagram|etsy/.test(f.w) ? "Their page" : "Website") + '</a>';
  h += '<button type="button" class="btn' + (sv ? "" : " primary") + '" data-add="' + esc(f.n) + '" data-rerender="1" aria-pressed="' + sv + '">' + ic(sv ? "check" : "plus") + (sv ? "In my run" : "Add to my run") + '</button>' +
    '<button type="button" class="btn" data-act="share" data-id="' + f.id + '" aria-label="Share this place">' + ic("share") + 'Share</button></div>';
  h += '<p class="lede" style="margin-top:16px;font-size:1.05rem">' + esc(f.d) + '</p>';
  h += '<h2 class="sec">How to get it</h2>' + howBox(f);
  h += '<h2 class="sec">Details</h2><dl class="facts">' + (f.h ? '<dt>Hours</dt><dd>' + esc(f.h) + '</dd>' : '') + (f.a ? '<dt>Address</dt><dd>' + esc(f.a) + '</dd>' : '') + (f.p.length ? '<dt>Sells</dt><dd>' + f.p.map(function (p) { return PLABEL[p]; }).join(", ") + '</dd>' : '') + '</dl>';
  var cal = (f.k.indexOf("market") < 0 ? [] : f.o || []).map(function (r, i) { return r.s && r.d ? '<button type="button" class="btn" data-ics="' + f.id + '" data-r="' + i + '">' + ic("week") + 'Add ' + r.d.map(function (d) { return DN[d].slice(0, 3); }).join(", ") + ' ' + clock(r.s) + ' to ' + clock(r.e) + ' to my calendar</button>' : ''; }).join("");
  if (cal) h += '<div class="acts" style="margin-top:12px">' + cal + '</div>';
  if (f.buys && f.buys.length) h += '<h2 class="sec">Buys from</h2><div class="rows">' + f.buys.map(function (n) { return BYNAME[n] ? row(BYNAME[n]) : ''; }).join("") + '</div>';
  if (onMenu.length) h += '<h2 class="sec">On the menu at</h2><div class="rows">' + onMenu.map(row).join("") + '</div>';
  h += '<h2 class="sec">Where it is</h2><div id="mini"></div><p class="note" style="margin-top:6px">' + (f.approx ? "No street address is listed, so the pin sits on " + esc(f.t) + ". Call for the exact spot." : "Tap Directions for turn-by-turn.") + '</p>';
  if (sv) h += '<h2 class="sec">Shopping list for this stop</h2>' + listBox(f);
  h += '<h2 class="sec">Your note</h2><textarea class="field" data-note="' + esc(f.n) + '" placeholder="Prices, what was good, who to ask for" aria-label="Your note">' + esc(U.notes[f.n] || "") + '</textarea>';
  if (sb) h += '<h2 class="sec">Reviews</h2><div class="box" id="reviews"><p class="note" style="margin:0">Loading reviews…</p></div>';
  h += '<h2 class="sec">Something wrong?</h2><div class="box stack"><p class="note" style="margin:0">Listings come from public guides and can go stale.</p>' +
    (canSuggest() ? '<textarea class="field" id="fixtext" placeholder="What should change? New hours, closed, moved, new phone" aria-label="What should change"></textarea><button type="button" class="btn" data-act="suggest" data-id="' + f.id + '">Send correction</button>' : '') +
    '<button type="button" class="linkbtn" data-flag="' + esc(f.n) + '" style="align-self:flex-start">' + (fl ? "Undo: this place is fine" : "Hide it for me: closed or wrong") + '</button>' +
    (f.mine ? '<button type="button" class="linkbtn" data-del="' + esc(f.n) + '" style="align-self:flex-start">Delete this place</button>' : '') + '</div>';
  h += '<p class="note" style="margin-top:16px">Source: ' + esc(f.src) + (f.mine ? "" : ", checked " + esc(DATA.checked)) + '.</p></div>';
  return h;
}
function initMini(id) {
  var f = BYID[id]; if (!f || !L || !$("mini")) return;
  miniObj = L.map("mini", { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false, boxZoom: false, keyboard: false, attributionControl: true }).setView(f.c, f.approx ? 12 : 14);
  tiles(miniObj, null); L.marker(f.c, { icon: pinIcon(f), interactive: false }).addTo(miniObj);
}

function listBox(f) {
  var items = U.lists[f.n] || [];
  return '<div class="box"><ul class="items">' + items.map(function (it, i) { return '<li class="' + (it.done ? "done" : "") + '"><input type="checkbox" id="it-' + f.id + '-' + i + '" data-tick="' + esc(f.n) + '" data-i="' + i + '"' + (it.done ? " checked" : "") + '><label for="it-' + f.id + '-' + i + '"><span>' + esc(it.t) + '</span></label><button type="button" class="x" data-rm="' + esc(f.n) + '" data-i="' + i + '" aria-label="Remove ' + esc(it.t) + '">×</button></li>'; }).join("") + '</ul>' +
    '<form class="additem" data-list="' + esc(f.n) + '"><input class="field" name="t" placeholder="' + (items.length ? "Add another item" : "What are you buying here?") + '" maxlength="60" aria-label="Add an item for ' + esc(f.n) + '" autocomplete="off"><button class="btn" type="submit">Add</button></form></div>';
}
function runOrder() {
  var left = ALL.filter(function (f) { return U.saved[f.n]; }), at = origin(), out = [];
  while (left.length) { var bi = 0, bd = 1e9; left.forEach(function (f, i) { var d = miles(at, f.c); if (d < bd) { bd = d; bi = i; } }); var f = left.splice(bi, 1)[0]; out.push({ f: f, leg: bd }); at = f.c; }
  return out;
}
function vRun() {
  var r = runOrder(), n = r.length;
  if (!n) return '<div class="pad"><h2 class="sec">My farm run</h2><p class="lede">Tap the plus on any farm, stand, market or restaurant and it lands here. You get a shopping list for each stop and one Google Maps route for the whole trip, nearest stop first.</p><a class="btn primary" href="#find">Find places to add</a></div>';
  var total = 0, shut = 0, todo = 0; r.forEach(function (s) { total += s.leg; if (s.f.st && !isOpen(s.f)) shut++; (U.lists[s.f.n] || []).forEach(function (it) { if (!it.done) todo++; }); });
  var ten = r.slice(0, 10), last = ten[ten.length - 1].f, way = ten.slice(0, -1).map(function (s) { return dest(s.f); }).join("%7C");
  var h = '<div class="pad"><h2 class="sec">My farm run</h2><p class="lede">' + n + (n === 1 ? " stop" : " stops") + ', ' + (total < 1 ? 'under a mile' : 'about ' + Math.round(total) + ' miles') + ' in a straight line from ' + (U.geo ? "where you are" : esc(U.home)) + '.' + (todo ? ' ' + todo + (todo === 1 ? " item" : " items") + ' left to buy.' : '') + (shut ? ' ' + shut + (shut === 1 ? " stop is" : " stops are") + ' not open today.' : '') + '</p>' +
    '<div class="acts" style="margin-bottom:14px"><a class="btn hot" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + dest(last) + (way ? "&waypoints=" + way : "") + '">' + ic("nav") + 'Open route in Google Maps</a><button type="button" class="btn" data-act="clearrun">Clear my run</button></div>' +
    (n > 10 ? '<p class="note">Google Maps takes 10 stops at a time, so the route uses the first 10.</p>' : '') + '<div class="stack">';
  r.forEach(function (s, i) { var f = s.f; h += '<div class="stop"><div class="stophead"><span class="i">' + (i + 1) + '</span><a href="#farm-' + f.id + '">' + esc(f.n) + '</a><span class="m">' + (s.leg < 1 ? "under 1" : Math.round(s.leg)) + ' mi</span></div><div style="margin:4px 0 8px">' + pill(f) + '</div>' + listBox(f) + '<p style="margin:8px 0 0"><button type="button" class="linkbtn" data-add="' + esc(f.n) + '" data-rerender="1">Remove this stop</button></p></div>'; });
  return h + '</div></div>';
}

function vWeek() {
  var h = '<div class="pad"><h2 class="sec">Open this week</h2><p class="note">From each place\'s listed days and season. Many farms sell by appointment and are not shown here, so call ahead.</p>';
  for (var i = 0; i < 7; i++) {
    var d = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + i), slots = [];
    ALL.forEach(function (f) { if (U.flag[f.n]) return; var st = statusOn(f, d, false); if (st && st.code === "open") slots.push({ f: f, r: st.rule }); });
    slots.sort(function (a, b) { return (b.f.k.indexOf("market") >= 0) - (a.f.k.indexOf("market") >= 0) || (a.r.s ? mins(a.r.s) : 0) - (b.r.s ? mins(b.r.s) : 0) || a.f.mi - b.f.mi; });
    h += '<section class="day"><h2>' + (i === 0 ? "Today" : i === 1 ? "Tomorrow" : DN[d.getDay()]) + ' <small>' + MN[d.getMonth()] + ' ' + d.getDate() + '</small></h2>' +
      (slots.length ? slots.map(function (s) { return '<div class="slot"><span class="tm">' + (s.r.s ? clock(s.r.s) + " to " + clock(s.r.e) : "Call for hours") + '</span><span><a class="nm" href="#farm-' + s.f.id + '">' + esc(s.f.n) + '</a><span class="sub">' + KLABEL[s.f.k[0]] + ', ' + esc(s.f.t) + '</span></span></div>'; }).join("") : '<p class="note" style="padding:10px 0;border-top:1px solid var(--line);margin:8px 0 0">Nothing with listed hours.</p>') + '</section>';
  }
  return h + '</div>';
}

function vSeason() {
  var mon = NOW.getMonth() + 1;
  var now = CROPS.filter(function (c) { return c[2].some(function (r) { return inM(mon, r); }); });
  var rec = RECIPES.filter(function (r) { return inM(mon, r[1]); });
  var h = '<div class="pad"><h2 class="sec">In season in ' + MN[mon - 1] + '</h2><p class="note">Tap one to see who sells it. Eggs, meat, milk, cheese, honey and mushrooms are sold all year.</p><div class="chips wrap">' + now.map(function (c) { return '<button type="button" class="chip" data-crop="' + esc(c[0]) + '" data-p="' + c[1] + '">' + esc(c[0]) + '</button>'; }).join("") + '</div>';
  h += '<h2 class="sec">Cook it this month</h2><div class="stack">' + rec.map(function (r) { return '<details class="recipe"><summary>' + esc(r[0]) + '<small>' + esc(r[2]) + '</small></summary><p>' + esc(r[5]) + '</p><button type="button" class="btn" data-cat="prod" data-v="' + r[3] + '" data-q="' + esc(r[4]) + '">Who sells ' + (r[4] ? "the ingredients" : PLABEL[r[3]].toLowerCase()) + '</button></details>'; }).join("") + '</div>';
  h += '<h2 class="sec">Harvest calendar</h2><p class="note">Typical months for the North Carolina foothills. Weather moves them a few weeks either way.</p><div class="grid"><table><tr><th></th>' + "JFMAMJJASOND".split("").map(function (l, i) { return '<th' + (i + 1 === mon ? ' class="now"' : '') + ' scope="col" aria-label="' + MN[i] + '">' + l + '</th>'; }).join("") + '</tr>';
  CROPS.forEach(function (c) { h += '<tr><td class="nm">' + esc(c[0]) + '</td>'; for (var m = 1; m <= 12; m++) { var y = c[2].some(function (r) { return inM(m, r); }); h += '<td class="c' + (y ? " y" : "") + (m === mon ? " now" : "") + '"></td>'; } h += '</tr>'; });
  return h + '</table></div></div>';
}

function vMe() {
  var towns = Object.keys(T).sort();
  var h = '<div class="pad"><h2 class="sec">Where you are</h2><div class="box stack"><p class="note" style="margin:0">Distances are measured from ' + (U.geo ? "your location" : esc(U.home)) + '.</p>' +
    '<select class="field" id="home" aria-label="Measure distance from">' + towns.map(function (t) { return '<option value="' + esc(t) + '"' + (!U.geo && t === U.home ? " selected" : "") + '>' + esc(t) + '</option>'; }).join("") + (U.geo ? '<option selected value="">My location</option>' : '') + '</select>' +
    '<button type="button" class="btn" data-act="locate">' + ic("nav") + 'Use my location</button></div>';
  if (sb) {
    h += '<h2 class="sec">Account</h2><div class="box stack">' + (user ? '<p style="margin:0">Signed in as <b>' + esc(user.email || "") + '</b>. Your run, lists and notes sync across your devices.</p><div class="acts"><button type="button" class="btn" data-act="syncnow">Sync now</button><button type="button" class="btn" data-act="signout">Sign out</button></div>' :
      '<p class="note" style="margin:0">Sign in to keep your run, shopping lists and notes on every device, and to leave reviews. We email you a link; there is no password.</p><form id="signin" class="stack"><input class="field" type="email" name="email" required placeholder="you@example.com" aria-label="Email address" autocomplete="email"><button class="btn primary" type="submit">Email me a sign-in link</button></form>') + '</div>';
  }
  h += '<h2 class="sec">Put it on your phone</h2><div class="box stack"><p style="margin:0" id="installtext">' + installText() + '</p>' + (deferredInstall ? '<button type="button" class="btn primary" data-act="install">Install Unifour Fresh</button>' : '') + '</div>';
  h += '<h2 class="sec">Add a place that is missing</h2><form class="box stack" id="addForm"><input class="field" name="n" placeholder="Farm, stand or shop name" required maxlength="80" aria-label="Name"><select class="field" name="t" aria-label="Nearest town">' + towns.map(function (t) { return '<option' + (t === U.home ? " selected" : "") + '>' + esc(t) + '</option>'; }).join("") + '</select><input class="field" name="d" placeholder="What they sell, hours, anything useful" maxlength="240" aria-label="Details"><input class="field" name="ph" placeholder="Phone (optional)" maxlength="20" inputmode="tel" aria-label="Phone"><input class="field" name="w" placeholder="Website (optional)" maxlength="200" inputmode="url" aria-label="Website"><button class="btn" type="submit">Add to my list</button><p class="note" style="margin:0">Only you see places you add.' + (canSuggest() ? " To get one listed for everyone, send a correction from any farm page." : "") + '</p></form>';
  h += '<h2 class="sec">About</h2><div class="box stack"><p style="margin:0">Unifour Fresh is free. No ads, no paid placements.</p><p style="margin:0">Most listings come from the Local Food Guide published by Catawba County Cooperative Extension (<a href="https://www.catawbacountyfood.com/" target="_blank" rel="noopener">catawbacountyfood.com</a>), checked ' + esc(DATA.checked) + '. A few come from the <a href="https://www.usdalocalfoodportal.com/" target="_blank" rel="noopener">USDA Local Food Directories</a>. Descriptions are shortened summaries, recipes are our own, and harvest months are typical for the foothills.</p><p style="margin:0">Open today goes by listed days, hours and season. Market dates are the 2026 season. Hours change, so call before you drive.</p>' +
    '<p style="margin:0"><b>Your data.</b> Your run, lists, notes and added places are stored on this device' + (sb ? ", and in your account if you sign in. Reviews you post are public with the name you give." : ".") + ' Using your location only measures distance; it is not sent anywhere.</p>' +
    (CFG.contactEmail ? '<p style="margin:0">Questions or a farm to add: <a href="mailto:' + esc(CFG.contactEmail) + '">' + esc(CFG.contactEmail) + '</a></p>' : '') +
    '<button type="button" class="linkbtn" data-act="erase" style="align-self:flex-start">Erase everything saved on this device</button></div></div>';
  return h;
}

/* ---------- router ---------- */
var NAV = [["home", "Home", "home"], ["find", "Browse", "list"], ["map", "Map", "map"], ["week", "This week", "week"], ["run", "My run", "run"]];
function drawNav() {
  var n = Object.keys(U.saved).filter(function (k) { return BYNAME[k]; }).length;
  $("nav").innerHTML = NAV.map(function (t) { return '<a href="#' + t[0] + '"' + (view === t[0] ? ' aria-current="page"' : '') + '><span class="ic">' + ic(t[2]) + '</span>' + t[1] + (t[0] === "run" && n ? '<span class="badge">' + n + '</span>' : '') + '</a>'; }).join("");
}
function render(keepScroll) {
  var y = window.pageYOffset; killMaps();
  var h = (location.hash || "").slice(1), m = /^farm-(.+)$/.exec(h);
  if (m) { view = "farm"; param = m[1]; } else if (/^(home|find|map|week|run|season|me)$/.test(h)) { view = h; } else { view = "home"; }
  var v = $("view");
  v.innerHTML = view === "home" ? vHome() : view === "find" ? vFind() : view === "map" ? vMap() : view === "week" ? vWeek() : view === "run" ? vRun() : view === "season" ? vSeason() : view === "me" ? vMe() : vFarm(param);
  drawNav();
  if (view === "find") { $("dist").value = String(S.dist); $("sort").value = S.sort; drawResults(); }
  if (view === "map") initMap();
  if (view === "farm") { initMini(param); loadReviews(param); document.title = (BYID[param] ? BYID[param].n + " | " : "") + "Unifour Fresh"; } else document.title = "Unifour Fresh";
  try { window.scrollTo(0, keepScroll ? y : 0); } catch (e) {}
}
function go(h) { if ((location.hash || "").slice(1) === h) render(); else location.hash = h; }
window.addEventListener("hashchange", function () { render(); });

/* ---------- calendar file ---------- */
function p2(n) { return (n < 10 ? "0" : "") + n; }
function makeIcs(f, r) {
  var d = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
  if (r.m && !inM(d.getMonth() + 1, r.m)) { d = new Date(d.getFullYear() + (r.m[0] <= d.getMonth() + 1 ? 1 : 0), r.m[0] - 1, 1); }
  for (var i = 0; i < 8 && r.d.indexOf(d.getDay()) < 0; i++) d.setDate(d.getDate() + 1);
  var day = "" + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()), t = function (s) { var a = s.split(":"); return p2(+a[0]) + a[1] + "00"; };
  var rule = "FREQ=WEEKLY;BYDAY=" + r.d.map(function (x) { return ["SU", "MO", "TU", "WE", "TH", "FR", "SA"][x]; }).join(",");
  if (r.m) { var ey = d.getFullYear() + (r.m[1] < d.getMonth() + 1 ? 1 : 0), last = new Date(ey, r.m[1], 0); rule += ";UNTIL=" + ey + p2(r.m[1]) + p2(last.getDate()) + "T235959Z"; }
  var e = function (s) { return String(s).replace(/([,;\\])/g, "\\$1"); };
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Unifour Fresh//EN", "BEGIN:VEVENT", "UID:" + f.id + "-" + day + "@unifourfresh", "DTSTAMP:" + day + "T000000Z", "DTSTART:" + day + "T" + t(r.s), "DTEND:" + day + "T" + t(r.e), "RRULE:" + rule, "SUMMARY:" + e(f.n), "LOCATION:" + e(f.a || f.t + ", NC"), "DESCRIPTION:" + e("Hours can change. Call ahead." + (f.ph ? " " + f.ph : "")), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

/* ---------- accounts, sync, reviews (only when config.js has a Supabase project) ---------- */
var sb = null, user = null, RAT = {}, pushT = null, deferredInstall = null;
function canSuggest() { return !!(sb || CFG.contactEmail); }
function merge(remote) {
  if (!remote || typeof remote !== "object") return;
  var newer = (remote.ts || 0) > (U.ts || 0);
  ["saved", "flag"].forEach(function (k) { Object.keys(remote[k] || {}).forEach(function (n) { U[k][n] = 1; }); });
  ["notes", "lists"].forEach(function (k) { Object.keys(remote[k] || {}).forEach(function (n) { if (newer || U[k][n] == null) U[k][n] = remote[k][n]; }); });
  (remote.custom || []).forEach(function (c) { if (!U.custom.some(function (x) { return x.n === c.n; })) U.custom.push(c); });
}
function cloudCopy() { return { saved: U.saved, notes: U.notes, flag: U.flag, custom: U.custom, lists: U.lists, ts: U.ts }; }
function pushNow() { if (!sb || !user) return Promise.resolve(); return sb.from("user_data").upsert({ user_id: user.id, data: cloudCopy(), updated_at: new Date().toISOString() }).then(function (r) { if (r.error) throw r.error; }); }
function pushSoon() { if (!sb || !user) return; clearTimeout(pushT); pushT = setTimeout(function () { pushNow().catch(function () {}); }, 1500); }
function pull() {
  if (!sb || !user) return Promise.resolve();
  return sb.from("user_data").select("data").eq("user_id", user.id).maybeSingle().then(function (r) {
    if (r.error) throw r.error; if (r.data) merge(r.data.data);
    U.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(U)); } catch (e) {} prep(); return pushNow();
  });
}
function loadRatings() {
  if (!sb) return;
  sb.from("reviews").select("place_id,rating").then(function (r) {
    if (r.error || !r.data) return; var acc = {};
    r.data.forEach(function (x) { var a = acc[x.place_id] || (acc[x.place_id] = { s: 0, n: 0 }); a.s += x.rating; a.n++; });
    RAT = {}; Object.keys(acc).forEach(function (k) { RAT[k] = { avg: acc[k].s / acc[k].n, n: acc[k].n }; });
    if (view === "find") drawResults();
  });
}
function loadReviews(id) {
  var box = $("reviews"); if (!sb || !box) return;
  sb.from("reviews").select("user_id,name,rating,body,created_at").eq("place_id", id).order("created_at", { ascending: false }).limit(50).then(function (r) {
    if (!$("reviews") || view !== "farm" || param !== id) return;
    if (r.error) { box.innerHTML = '<p class="note" style="margin:0">Reviews could not load. Check your connection.</p>'; return; }
    var mine = user && r.data.filter(function (x) { return x.user_id === user.id; })[0];
    var h = r.data.length ? r.data.map(function (x) { return '<div class="review"><span class="stars">' + "★★★★★".slice(0, x.rating) + '</span> <b>' + esc(x.name || "A neighbor") + '</b> <span class="rmeta">' + esc(String(x.created_at).slice(0, 10)) + '</span>' + (x.body ? '<p style="margin:4px 0 0">' + esc(x.body) + '</p>' : '') + '</div>'; }).join("") : '<p class="note" style="margin:0 0 8px">No reviews yet. Be the first.</p>';
    h += user ? '<form id="reviewForm" class="stack" data-id="' + esc(id) + '" style="margin-top:10px"><select class="field" name="rating" aria-label="Rating"><option value="5">★★★★★ Great</option><option value="4">★★★★ Good</option><option value="3">★★★ Okay</option><option value="2">★★ Poor</option><option value="1">★ Bad</option></select><input class="field" name="name" maxlength="40" placeholder="Name to show (first name is fine)" aria-label="Name to show" value="' + esc(mine ? mine.name || "" : "") + '"><textarea class="field" name="body" maxlength="600" placeholder="What did you buy? How was it?" aria-label="Your review">' + esc(mine ? mine.body || "" : "") + '</textarea><button class="btn primary" type="submit">' + (mine ? "Update my review" : "Post review") + '</button></form>' : '<p style="margin:10px 0 0"><a href="#me">Sign in to leave a review</a></p>';
    box.innerHTML = h;
  });
}
function startCloud() {
  if (!CFG.supabaseUrl || !CFG.supabaseKey) return;
  var s = document.createElement("script"); s.src = "vendor/supabase.js";
  s.onload = function () {
    try { sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey); } catch (e) { sb = null; return; }
    sb.auth.onAuthStateChange(function (ev, session) {
      var was = user && user.id; user = session ? session.user : null;
      if (user && user.id !== was) setTimeout(function () { pull().then(function () { render(true); }).catch(function () { toast("Could not sync. Check your connection."); }); }, 0);
      else if (!user && was) render(true);
    });
    loadRatings(); render(true);
  };
  document.head.appendChild(s);
}
function installText() {
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone;
  if (standalone) return "Unifour Fresh is installed on this device.";
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) return "On iPhone: open this page in Safari, tap the Share button, then Add to Home Screen.";
  if (deferredInstall) return "Install it for a home screen icon and offline use.";
  return "On Android: open the browser menu and tap Install app or Add to Home screen. On a computer, look for the install icon in the address bar.";
}

/* ---------- actions ---------- */
function showFor(key, v, q) { resetFilters(); S[key] = v; if (q) { S.q = q; if (!filtered().length) S.q = ""; } go("find"); }
document.addEventListener("click", function (e) {
  var t = e.target, b;
  if ((b = t.closest("[data-add]"))) { e.preventDefault(); var n = b.dataset.add; if (U.saved[n]) { delete U.saved[n]; toast("Removed from your run"); } else { U.saved[n] = 1; toast("Added to your run"); } persist();
    if (b.dataset.rerender || view === "run") render(true); else { var sv = !!U.saved[n]; b.setAttribute("aria-pressed", sv); if (b.classList.contains("addbtn")) b.innerHTML = ic(sv ? "check" : "plus"); drawNav(); } return; }
  if ((b = t.closest("[data-set]"))) { var k = b.dataset.set; S[k] = b.dataset.v; Array.prototype.forEach.call(b.parentNode.children, function (c) { c.setAttribute("aria-pressed", c === b); }); if (view === "map") { killMaps(); initMap(); } else drawResults(); return; }
  if ((b = t.closest("[data-cat]"))) { showFor(b.dataset.cat, b.dataset.v, b.dataset.q); return; }
  if ((b = t.closest("[data-crop]"))) { var crop = b.dataset.crop, word = /berr|Apple|Peach|Pumpkin|Muscadine|Watermelon|Cantaloupe|Pecan/.test(crop) ? crop.toLowerCase().replace(/ies$/, "").replace(/e?s$/, "").split(" ")[0] : ""; showFor("prod", b.dataset.p, word); return; }
  if ((b = t.closest("[data-flag]"))) { var f = b.dataset.flag; if (U.flag[f]) delete U.flag[f]; else U.flag[f] = 1; persist(); render(true); return; }
  if ((b = t.closest("[data-del]"))) { var d = b.dataset.del; U.custom = U.custom.filter(function (c) { return c.n !== d; }); delete U.saved[d]; delete U.notes[d]; delete U.flag[d]; delete U.lists[d]; persist(); prep(); go("find"); return; }
  if ((b = t.closest("[data-rm]"))) { var l = U.lists[b.dataset.rm]; if (l) { l.splice(+b.dataset.i, 1); persist(); render(true); } return; }
  if ((b = t.closest("[data-ics]"))) { var pf = BYID[b.dataset.ics], rr = pf && pf.o[+b.dataset.r]; if (!rr) return; try { var a = document.createElement("a"); a.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(makeIcs(pf, rr)); a.download = pf.id + ".ics"; document.body.appendChild(a); a.click(); a.remove(); } catch (er) { toast("Your browser blocked the calendar file."); } return; }
  if ((b = t.closest("[data-act]"))) {
    var act = b.dataset.act;
    if (act === "back") { e.preventDefault(); if (history.length > 1) history.back(); else go("find"); }
    else if (act === "reset") { resetFilters(); render(); }
    else if (act === "clearrun") { U.saved = {}; persist(); render(); }
    else if (act === "locate") { if (!navigator.geolocation) { toast("This browser cannot share location."); return; } toast("Finding you…"); navigator.geolocation.getCurrentPosition(function (p) { U.geo = [p.coords.latitude, p.coords.longitude]; persist(); prep(); render(); toast("Distances now measure from you"); }, function () { toast("Location is off or blocked. Pick a town instead."); }, { timeout: 10000, maximumAge: 300000 }); }
    else if (act === "share") { var sf = BYID[b.dataset.id], url = location.href.split("#")[0] + "#farm-" + sf.id; if (navigator.share) navigator.share({ title: sf.n, text: sf.n + " on Unifour Fresh", url: url }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("Link copied"); }, function () { toast(url); }); else toast(url); }
    else if (act === "suggest") { var txt = ($("fixtext").value || "").trim(), pl = BYID[b.dataset.id]; if (!txt) { toast("Write what should change first."); return; }
      if (sb) sb.from("suggestions").insert({ place_id: pl.id, place_name: pl.n, body: txt.slice(0, 1000), user_id: user ? user.id : null }).then(function (r) { if (r.error) toast("Could not send. Try again later."); else { $("fixtext").value = ""; toast("Sent. Thank you."); } });
      else location.href = "mailto:" + encodeURIComponent(CFG.contactEmail) + "?subject=" + encodeURIComponent("Correction: " + pl.n) + "&body=" + encodeURIComponent(txt); }
    else if (act === "signout") { sb.auth.signOut(); toast("Signed out"); }
    else if (act === "syncnow") { pull().then(function () { render(true); toast("Synced"); }).catch(function () { toast("Could not sync. Check your connection."); }); }
    else if (act === "install") { if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; } }
    else if (act === "erase") { if (b.dataset.sure) { U = { saved: {}, notes: {}, flag: {}, custom: [], lists: {}, home: "Hickory", geo: null, ts: 0 }; try { localStorage.removeItem(KEY); } catch (er2) {} prep(); render(); toast("Erased from this device"); } else { b.dataset.sure = "1"; b.textContent = "Tap again to erase your run, lists, notes and added places"; } }
    return;
  }
});
document.addEventListener("change", function (e) {
  var t = e.target;
  if (t.dataset && t.dataset.tick != null) { var l = U.lists[t.dataset.tick]; if (l && l[+t.dataset.i]) { l[+t.dataset.i].done = t.checked; persist(); t.closest("li").className = t.checked ? "done" : ""; } return; }
  if (t.id === "dist") { S.dist = +t.value; drawResults(); }
  else if (t.id === "sort") { S.sort = t.value; drawResults(); }
  else if (t.id === "home" && t.value) { U.home = t.value; U.geo = null; persist(); prep(); render(true); toast("Distances now measure from " + U.home); }
});
document.addEventListener("input", function (e) {
  var t = e.target;
  if (t.id === "q") { S.q = t.value; drawResults(); }
  else if (t.dataset && t.dataset.note != null) { var n = t.dataset.note; if (t.value.trim()) U.notes[n] = t.value.slice(0, 600); else delete U.notes[n]; persist(); }
});
document.addEventListener("keydown", function (e) { if (e.target.id === "homeq" && e.key === "Enter") { resetFilters(); S.q = e.target.value; go("find"); } });
document.addEventListener("submit", function (e) {
  var f = e.target; e.preventDefault();
  if (f.dataset.list != null) { var v = f.elements.t.value.trim(); if (!v) return; (U.lists[f.dataset.list] = U.lists[f.dataset.list] || []).push({ t: v.slice(0, 60), done: false }); persist(); render(true); return; }
  if (f.id === "addForm") { var n = f.elements.n.value.trim(); if (!n) return; if (BYNAME[n]) { toast("That name is already listed."); return; } var w = f.elements.w.value.trim(); if (w && !/^https?:\/\//i.test(w)) w = "https://" + w;
    U.custom.push({ n: n.slice(0, 80), t: f.elements.t.value, d: f.elements.d.value.trim(), ph: f.elements.ph.value.trim(), w: w }); persist(); prep(); toast("Added"); go("farm-mine-" + slugify(n)); return; }
  if (f.id === "signin" && sb) { var em = f.elements.email.value.trim(); sb.auth.signInWithOtp({ email: em, options: { emailRedirectTo: location.href.split("#")[0] } }).then(function (r) { toast(r.error ? "Could not send the link. Check the address." : "Check your email for the sign-in link."); }); return; }
  if (f.id === "reviewForm" && sb && user) { var id = f.dataset.id; sb.from("reviews").upsert({ place_id: id, user_id: user.id, rating: +f.elements.rating.value, name: f.elements.name.value.trim().slice(0, 40), body: f.elements.body.value.trim().slice(0, 600) }, { onConflict: "place_id,user_id" }).then(function (r) { if (r.error) toast("Could not post. Try again."); else { toast("Review posted"); loadRatings(); loadReviews(id); } }); return; }
});
window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredInstall = e; if (view === "me") render(true); });
document.addEventListener("visibilitychange", function () { if (!document.hidden && Date.now() - NOW.getTime() > 600000) { prep(); if (view === "home" || view === "week") render(true); } });

/* ---------- start ---------- */
prep(); render(); startCloud();
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) { try { navigator.serviceWorker.register("sw.js").catch(function () {}); } catch (e) {} }
})();
