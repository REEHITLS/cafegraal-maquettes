/* PANIER + TIROIR DE PANIER CAFEGRAAL — simulation en mémoire locale (démonstration).
   SECTION DE TIROIR — à la conversion Shopify : section de tiroir.
   API PANIER AJAX — à la conversion Shopify : remplacer localStorage par l'API panier AJAX.
   Barre de progression : une seule ligne de texte, trois états (< 39 € / 39–44,99 € / >= 45 €).
   Un panier d'abonnement : livraison offerte dans les deux modes. */
(function () {
  var KEY = "cafegraal_cart";
  var CAFES = ["louxor", "roma", "amazone", "pompei", "atlantide"];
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
      out.push({ idx: i, slug: c[i].slug, titre: p.titre, caps: p.custom.nombre_capsules || null, qty: c[i].qty, mode: c[i].mode, unit: unit, total: Math.round(unit * c[i].qty * 100) / 100 });
    }
    return out;
  }
  function totals() {
    var l = lines(), t = 0, abo = false;
    for (var i = 0; i < l.length; i++) { t += l[i].total; if (l[i].mode === "abonnement") abo = true; }
    return { total: Math.round(t * 100) / 100, abo: abo, count: l.reduce(function (a, x) { return a + x.qty; }, 0) };
  }
  /* Barre de progression — une seule ligne de texte, trois états */
  function shipState(total, abo) {
    if (abo || total >= 45) return { pct: 100, msg: "Livraison offerte en point relais et à domicile" };
    if (total >= 39) return { pct: Math.round((total / 45) * 100), msg: "Livraison offerte en point relais. Plus que " + fmt(45 - total) + " pour la livraison offerte à domicile" };
    return { pct: Math.round((total / 45) * 100), msg: "Plus que " + fmt(39 - total) + " pour la livraison offerte en point relais" };
  }
  function renderBar(el) {
    var t = totals(), s = shipState(t.total, t.abo);
    el.innerHTML =
      '<div class="cgbar-msg">' + s.msg + "</div>" +
      '<div class="cgbar-track" role="progressbar" aria-valuenow="' + s.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progression vers la livraison offerte"><div class="cgbar-fill" style="width:' + s.pct + '%"></div></div>';
  }
  function renderBadge() {
    var b = document.querySelector(".cg-cart-count");
    if (b) { var n = totals().count; b.textContent = n; b.style.display = n ? "inline-flex" : "none"; }
  }
  /* Une seule suggestion : un café absent du panier */
  function suggestions() {
    var c = load();
    function has(s) { return c.some(function (x) { return x.slug === s; }); }
    for (var i = 0; i < CAFES.length; i++) {
      if (!has(CAFES[i]) && PRODUITS[CAFES[i]] && PRODUITS[CAFES[i]].prix != null) return [CAFES[i]];
    }
    return [];
  }
  /* LIGNE DE PANIER — composant unique partagé entre le tiroir et la page panier */
  var IC_TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6 7l1 14h10l1-14M10 11v6M14 11v6"/></svg>';
  function lineHTML(l) {
    return '<div class="cgline">' +
      '<div class="cgline-v">Visuel — à venir</div>' +
      '<div class="cgline-m"><div class="cgline-i">' + l.titre + (l.mode === "abonnement" ? ' <span class="cgline-abo">Abonnement −5 %</span>' : "") + "</div>" +
      (l.caps ? '<div class="cgline-f">' + l.caps + " capsules</div>" : "") +
      '<div class="cgline-q"><button type="button" onclick="CGCart.setQty(' + l.idx + "," + (l.qty - 1) + ')" aria-label="Retirer un">−</button>' +
      "<span>" + l.qty + "</span>" +
      '<button type="button" onclick="CGCart.setQty(' + l.idx + "," + (l.qty + 1) + ')" aria-label="Ajouter un">+</button></div></div>' +
      '<div class="cgline-r"><div class="cgline-t">' + fmt(l.total) + "</div>" +
      (l.caps ? '<div class="cgline-u">' + fmt(l.unit) + " le tube</div>" : "") +
      '<button type="button" class="cgline-x" onclick="CGCart.setQty(' + l.idx + ',0)" aria-label="Retirer ' + l.titre + ' du panier">' + IC_TRASH + "</button></div></div>";
  }
  var PAY_SVGS = '<!-- Pictogrammes de paiement simplifiés et provisoires : à remplacer par les pictogrammes officiels de Shopify à l\'intégration -->' +
    '<svg viewBox="0 0 38 24" role="img" aria-label="CB"><rect x="1" y="1" width="36" height="22" rx="3" fill="none" stroke="#9aa3c7" stroke-width="1.5"/><text x="19" y="16.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#9aa3c7">CB</text></svg>' +
    '<svg viewBox="0 0 44 24" role="img" aria-label="Visa"><text x="22" y="17" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="800" font-style="italic" fill="#9aa3c7">VISA</text></svg>' +
    '<svg viewBox="0 0 40 24" role="img" aria-label="Mastercard"><circle cx="16" cy="12" r="8" fill="none" stroke="#9aa3c7" stroke-width="1.5"/><circle cx="24" cy="12" r="8" fill="none" stroke="#9aa3c7" stroke-width="1.5"/></svg>' +
    '<svg viewBox="0 0 56 24" role="img" aria-label="PayPal"><text x="28" y="17" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="800" font-style="italic" fill="#9aa3c7">PayPal</text></svg>';
  /* TIROIR DE PANIER (s'ouvre à droite à chaque ajout et au clic sur l'icône Panier) */
  function injectDrawer() {
    if (document.getElementById("cgmini")) return;
    var d = document.createElement("div");
    d.id = "cgmini"; d.className = "cgmini"; d.setAttribute("aria-hidden", "true");
    d.innerHTML =
      '<div class="cgmini-bg" data-cgclose></div>' +
      '<aside class="cgmini-panel" role="dialog" aria-modal="true" aria-labelledby="cgmini-titre">' +
      '<div class="cgmini-head"><b id="cgmini-titre">Votre panier</b><button type="button" class="cgmini-x" data-cgclose aria-label="Fermer">×</button></div>' +
      '<div class="cgmini-body"></div>' +
      "</aside>";
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target.hasAttribute("data-cgclose")) closeMini(); });
    document.querySelectorAll("[data-cgopen]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openMini(); }); });
    document.addEventListener("keydown", function (e) {
      if (!d.classList.contains("open")) return;
      if (e.key === "Escape") { e.preventDefault(); closeMini(); return; }
      if (e.key === "Tab") {
        var f = d.querySelectorAll("button,a[href],[tabindex]:not([tabindex='-1']),input,select");
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  function renderMini() {
    var d = document.getElementById("cgmini"); if (!d) return;
    var l = lines(), t = totals();
    d.querySelector("#cgmini-titre").textContent = "Votre panier (" + t.count + ")";
    var body = d.querySelector(".cgmini-body");
    if (!l.length) {
      body.innerHTML = '<p class="cgmini-empty">Votre panier est vide.</p>' +
        '<div class="cgmini-empty-actions"><a class="btn" href="da-home-15.html">Nos cafés</a><a class="btn" href="pack-decouverte.html">Pack découverte</a></div>';
      return;
    }
    var sg = suggestions();
    body.innerHTML =
      '<div class="cgmini-bar"></div>' +
      '<div class="cgmini-lines">' + l.map(function (x) { return lineHTML(x); }).join("") + "</div>" +
      (sg.length ? '<div class="cgsugg"><b>Complétez votre commande</b>' + sg.map(function (s) {
        var p = PRODUITS[s];
        return '<div class="cgsugg-item"><span>' + p.titre + '</span><button type="button" class="cgsugg-add" onclick="CGCart.add(\'' + s + "',1);CGCart.refresh()\">Ajouter — " + fmt(p.prix) + "</button></div>";
      }).join("") + "</div>" : "") +
      '<div class="cgmini-foot">' +
      '<span class="btn" role="button" tabindex="0">Commander • ' + fmt(t.total) + "</span>" +
      '<a class="cgmini-link" href="panier.html">Voir le panier</a>' +
      '<div class="cgm-pay" aria-label="Moyens de paiement acceptés">' + PAY_SVGS + "</div></div>";
    renderBar(body.querySelector(".cgmini-bar"));
  }
  var lastFocus = null;
  function openMini() {
    try { renderMini(); } catch (e) { location.href = "panier.html"; return; }
    var d = document.getElementById("cgmini"); if (!d) return;
    lastFocus = document.activeElement;
    d.classList.add("open"); d.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var x = d.querySelector(".cgmini-x"); if (x) x.focus();
  }
  function closeMini() {
    var d = document.getElementById("cgmini"); if (!d) return;
    d.classList.remove("open"); d.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function refresh() { renderBadge(); renderMini(); if (typeof window.cgRenderPanier === "function") window.cgRenderPanier(); }
  document.addEventListener("DOMContentLoaded", function () { injectDrawer(); renderBadge(); });
  window.CGCart = { add: add, setQty: function (i, q) { setQty(i, q); refresh(); }, lines: lines, totals: totals, shipState: shipState, fmt: fmt, lineHTML: lineHTML, openMini: openMini, refresh: refresh, suggestions: suggestions };
})();
