/* PANIER + MINI-PANIER CAFEGRAAL — simulation en mémoire locale (démonstration).
   Barre de progression 3 états : < 39 € / 39–44,99 € / >= 45 €.
   Un panier d'abonnement : livraison offerte dans les deux modes. */
(function () {
  var KEY = "cafegraal_cart";
  function fmt(n) {
    return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  }
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save(c) { localStorage.setItem(KEY, JSON.stringify(c)); renderBadge(); }
  function add(slug, qty, mode) {
    var c = load(), found = false;
    for (var i = 0; i < c.length; i++) {
      if (c[i].slug === slug && c[i].mode === (mode || "achat")) {
        c[i].qty += qty; found = true; break;
      }
    }
    if (!found) c.push({ slug: slug, qty: qty, mode: mode || "achat" });
    save(c);
  }
  function setQty(idx, qty) {
    var c = load();
    if (qty <= 0) { c.splice(idx, 1); } else { c[idx].qty = qty; }
    save(c);
  }
  function lines() {
    var c = load(), out = [];
    for (var i = 0; i < c.length; i++) {
      var p = PRODUITS[c[i].slug];
      if (!p || p.prix == null) continue;
      var unit = p.prix;
      if (c[i].mode === "abonnement") unit = Math.round(unit * 0.95 * 100) / 100;
      out.push({ idx: i, slug: c[i].slug, titre: p.titre, qty: c[i].qty, mode: c[i].mode, unit: unit, total: Math.round(unit * c[i].qty * 100) / 100 });
    }
    return out;
  }
  function totals() {
    var l = lines(), t = 0, abo = false;
    for (var i = 0; i < l.length; i++) { t += l[i].total; if (l[i].mode === "abonnement") abo = true; }
    return { total: Math.round(t * 100) / 100, abo: abo, count: l.reduce(function (a, x) { return a + x.qty; }, 0) };
  }
  /* Barre de progression 3 états */
  function shipState(total, abo) {
    if (abo) return { pct: 100, msg: "Livraison offerte en point relais et à domicile (abonnement)" };
    if (total >= 45) return { pct: 100, msg: "Livraison offerte en point relais et à domicile" };
    if (total >= 39) return { pct: Math.round((total / 45) * 100), msg: "Livraison offerte en point relais · Plus que " + fmt(45 - total) + " pour la livraison offerte à domicile" };
    return { pct: Math.round((total / 45) * 100), msg: "Plus que " + fmt(39 - total) + " pour la livraison offerte en point relais" };
  }
  function renderBar(el) {
    var t = totals(), s = shipState(t.total, t.abo);
    el.innerHTML =
      '<div class="cgbar-msg">' + s.msg + "</div>" +
      '<div class="cgbar-track" role="progressbar" aria-valuenow="' + s.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progression vers la livraison offerte"><div class="cgbar-fill" style="width:' + s.pct + '%"></div></div>' +
      '<div class="cgbar-modes"><span>Point relais : offerte dès 39 €</span><span>Domicile : offerte dès 45 €</span></div>';
  }
  function renderBadge() {
    var b = document.querySelector(".cg-cart-count");
    if (b) { var n = totals().count; b.textContent = n; b.style.display = n ? "inline-flex" : "none"; }
  }
  /* Suggestions sous le seuil (2 max) */
  function suggestions() {
    var t = totals();
    if (t.total >= 39 || t.abo) return [];
    var out = [], c = load();
    function has(s) { return c.some(function (x) { return x.slug === s; }); }
    if (!has("louxor")) out.push("louxor");
    if (out.length < 2 && !has("tasse")) out.push("tasse");
    return out.filter(function (s) { return PRODUITS[s] && PRODUITS[s].prix != null; }).slice(0, 2);
  }
  /* MINI-PANIER (tiroir latéral, présent sur les fiches et l'abonnement) */
  function injectDrawer() {
    if (document.getElementById("cgmini")) return;
    var d = document.createElement("div");
    d.id = "cgmini"; d.className = "cgmini"; d.setAttribute("aria-hidden", "true");
    d.innerHTML =
      '<div class="cgmini-bg" data-cgclose></div>' +
      '<aside class="cgmini-panel" aria-label="Mini-panier">' +
      '<div class="cgmini-head"><b>Panier</b><button type="button" class="cgmini-x" data-cgclose aria-label="Fermer">×</button></div>' +
      '<div class="cgmini-bar"></div>' +
      '<div class="cgmini-lines"></div>' +
      '<div class="cgmini-sugg"></div>' +
      '<div class="cgmini-foot"><div class="cgmini-total"><span>Sous-total</span><b class="cgmini-sum"></b></div>' +
      '<a class="btn" href="panier.html" style="width:100%">Voir le panier</a></div>' +
      "</aside>";
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target.hasAttribute("data-cgclose")) closeMini(); });
    document.querySelectorAll("[data-cgopen]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openMini(); }); });
  }
  function lineHTML(l, compact) {
    return '<div class="cgline">' +
      '<div class="cgline-i">' + l.titre + (l.mode === "abonnement" ? ' <span class="cgline-abo">Abonnement −5 %</span>' : "") + "</div>" +
      '<div class="cgline-q">' + (compact ? "" : '<button type="button" onclick="CGCart.setQty(' + l.idx + "," + (l.qty - 1) + ')" aria-label="Retirer un">−</button>') +
      "<span>" + l.qty + "</span>" +
      (compact ? "" : '<button type="button" onclick="CGCart.setQty(' + l.idx + "," + (l.qty + 1) + ')" aria-label="Ajouter un">+</button>') + "</div>" +
      '<div class="cgline-t">' + fmt(l.total) + "</div></div>";
  }
  function renderMini() {
    var d = document.getElementById("cgmini"); if (!d) return;
    var l = lines();
    d.querySelector(".cgmini-lines").innerHTML = l.length ? l.map(function (x) { return lineHTML(x, true); }).join("") : '<p class="cgmini-empty">Votre panier est vide.</p>';
    renderBar(d.querySelector(".cgmini-bar"));
    d.querySelector(".cgmini-sum").textContent = fmt(totals().total);
    var sg = suggestions();
    d.querySelector(".cgmini-sugg").innerHTML = sg.length ? '<div class="cgsugg"><b>Complétez votre commande</b>' + sg.map(function (s) {
      var p = PRODUITS[s];
      return '<div class="cgsugg-item"><span>' + p.titre + '</span><button type="button" class="cgsugg-add" onclick="CGCart.add(\'' + s + "',1);CGCart.refresh()\">Ajouter — " + fmt(p.prix) + "</button></div>";
    }).join("") + "</div>" : "";
  }
  function openMini() { renderMini(); var d = document.getElementById("cgmini"); if (d) { d.classList.add("open"); d.setAttribute("aria-hidden", "false"); } }
  function closeMini() { var d = document.getElementById("cgmini"); if (d) { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); } }
  function refresh() { renderBadge(); renderMini(); if (typeof window.cgRenderPanier === "function") window.cgRenderPanier(); }
  document.addEventListener("DOMContentLoaded", function () { injectDrawer(); renderBadge(); });
  window.CGCart = { add: add, setQty: function (i, q) { setQty(i, q); refresh(); }, lines: lines, totals: totals, shipState: shipState, fmt: fmt, openMini: openMini, refresh: refresh, suggestions: suggestions };
})();
