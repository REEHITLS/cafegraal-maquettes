/* GÉNÉRATEUR DE FICHES PRODUIT CAFEGRAAL — gabarit unique.
   Usage : node generer-fiches.mjs  → produit toutes les fiches à partir de produits-data.js.
   Une seule trame, trois variantes (pack, cafe, accessoire).
   Les sections réutilisées de l'accueil viennent de blocs.js (source unique,
   sans copie) ; le mode aperçu vient de produits-data.js (MODE_APERCU). */
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { PRODUITS, MODE_APERCU } = require("./produits-data.js");
const CG_BLOCS = require("./blocs.js");

const fmt = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const prixCapsule = (p) => fmt(Math.round((p.prix / p.custom.nombre_capsules) * 100) / 100);

/* 7 grains SVG 16 px : plein marine / vide beige / demi pour les impairs */
function beans(v) {
  const full = Math.floor(v / 2), half = v % 2 === 1;
  let s = '<span class="beans" aria-label="Intensité ' + v + ' sur 14">';
  for (let i = 0; i < 7; i++) {
    let fill = "#e6dfc8", stroke = "#c9c0a5";
    if (i < full) { fill = "#1e2a5e"; stroke = "#faf6ec"; }
    if (i === full && half) { fill = "url(#bgf)"; stroke = "#c9c0a5"; }
    s += '<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="6.5" ry="7.5" fill="' + fill + '"/><path d="M8 1.5 Q6.2 8 8 14.5" stroke="' + stroke + '" stroke-width="1" fill="none"/></svg>';
  }
  return s + "</span>";
}
const DEFS = '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="bgf"><stop offset="50%" stop-color="#1e2a5e"/><stop offset="50%" stop-color="#e6dfc8"/></linearGradient></defs></svg>';

/* Carte café style accueil (utilisée dans le pack et « Goûtez-les tous ») */
function cafeCard(slug, link) {
  const p = PRODUITS[slug];
  const inner =
    '<div class="pv">' + (p.custom.macaron ? '<span class="bdg">' + p.custom.macaron + "</span>" : "") + "Visuel " + p.titre + " — à venir</div>" +
    "<h3>" + p.titre + "</h3>" +
    (p.custom.phrase_accroche ? '<p class="desc">' + p.custom.phrase_accroche + "</p>" : "") +
    (p.custom.intensite ? '<div class="intens">' + beans(p.custom.intensite) + "<span>" + p.custom.intensite + "/14</span></div>" : "") +
    (p.custom.nombre_capsules ? '<p class="caps">' + p.custom.nombre_capsules + " capsules</p>" : "") +
    '<span class="disc">Découvrir →</span>';
  return link ? '<a class="prod proda" href="' + slug + '.html">' + inner + "</a>" : '<div class="prod">' + inner + "</div>";
}

function header(active) {
  return '<div class="promo">Livraison offerte dès <b>39&nbsp;€</b> en point relais · dès <b>45&nbsp;€</b> à domicile · −5&nbsp;% avec l\'abonnement</div>' +
  '<header><div class="logo"><a href="da-home-15.html">Cafegraal<i>.</i></a></div>' +
  '<nav><a href="da-home-15.html">Nos cafés</a><a href="pack-decouverte.html">Pack découverte</a><a href="abonnement.html">Abonnement</a><span>Hôtels &amp; pros</span></nav>' +
  '<div class="hdr-r"><span class="pill">Compte</span><a class="pill solid" href="panier.html" data-cgopen>Panier <span class="cg-cart-count" style="display:none">0</span></a>' +
  '<button class="menubtn" aria-expanded="false" aria-controls="mmenu">MENU</button></div></header>' +
  '<div class="mmenu" id="mmenu"><a href="da-home-15.html">Nos cafés</a><a href="pack-decouverte.html">Pack découverte</a><a href="abonnement.html">Abonnement</a><span>Hôtels &amp; pros</span><span>Compte</span></div>';
}

function footer() {
  return '<div class="nws"><div class="in"><h2>−10&nbsp;% sur votre première commande.</h2>' +
  '<p class="sub">Inscrivez-vous à nos e-mails : nouveautés, offres et conseils.</p>' +
  '<form><input type="email" placeholder="Votre e-mail" aria-label="Votre e-mail" required><button type="submit">Recevoir mon code</button></form>' +
  '<p class="petit">En vous inscrivant, vous acceptez de recevoir nos e-mails. Désinscription à tout moment. Offre valable une fois, sur la première commande, non cumulable avec l\'abonnement.</p></div></div>' +
  '<footer><div class="wrap" style="padding:0"><div class="fcols">' +
  '<details class="fcol" open><summary>Boutique</summary><div class="fc-b">' +
  '<span>Tous les cafés</span><span><a style="color:inherit;text-decoration:none" href="pack-decouverte.html">Pack découverte</a></span><span><a style="color:inherit;text-decoration:none" href="abonnement.html">Abonnement</a></span><span>Tasses &amp; accessoires</span><span>Machines</span></div></details>' +
  '<details class="fcol" open><summary>Aide</summary><div class="fc-b"><span><a style="color:inherit;text-decoration:none" href="faq.html">FAQ</a></span><span><a style="color:inherit;text-decoration:none" href="livraison-et-retours.html">Livraison et retours</a></span><span>Suivi de commande</span><span>contact@cafegraal.fr</span><span>Hôtels &amp; pros</span></div></details>' +
  '<details class="fcol" open><summary>Informations</summary><div class="fc-b"><span>CGV</span><span>Mentions légales</span><span>Politique de confidentialité</span></div></details>' +
  '</div><div class="payt">Paiement sécurisé</div><div class="pay" aria-label="Moyens de paiement acceptés">' +
  '<!-- Pictogrammes de paiement simplifiés et provisoires : à remplacer par les pictogrammes officiels de Shopify à l\'intégration -->' +
  '<svg viewBox="0 0 38 24" role="img" aria-label="CB"><rect x="1" y="1" width="36" height="22" rx="3" fill="none" stroke="#9aa3c7" stroke-width="1.5"/><text x="19" y="16.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#9aa3c7">CB</text></svg>' +
  '<svg viewBox="0 0 44 24" role="img" aria-label="Visa"><text x="22" y="17" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="800" font-style="italic" fill="#9aa3c7">VISA</text></svg>' +
  '<svg viewBox="0 0 40 24" role="img" aria-label="Mastercard"><circle cx="16" cy="12" r="8" fill="none" stroke="#9aa3c7" stroke-width="1.5"/><circle cx="24" cy="12" r="8" fill="none" stroke="#9aa3c7" stroke-width="1.5"/></svg>' +
  '<svg viewBox="0 0 56 24" role="img" aria-label="PayPal"><text x="28" y="17" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="800" font-style="italic" fill="#9aa3c7">PayPal</text></svg>' +
  '</div><div class="legal">© Cafegraal — Tous droits réservés</div></div></footer>';
}

const CSS = `
:root{--vert:#1e2a5e;--vert2:#16204a;--vert3:#0f1738;--lime:#e4c878;--jaune:#ffd23f;--creme:#faf6ec;--sable:#f2e9d2;--blanc:#ffffff;--ink:#101a3f;--mut:#5d6280;--line:#e6dfc8}
*{margin:0;padding:0;box-sizing:border-box}
body{background:var(--creme);color:var(--ink);font-family:'Outfit',sans-serif;font-size:18px;line-height:1.55}
h1,h2,h3{font-weight:800;line-height:1.1;letter-spacing:-.01em}
section{padding:96px 20px}
.wrap{max-width:1120px;margin:0 auto}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;background:var(--jaune);color:var(--ink);font-weight:800;font-size:17px;padding:14px 32px;border-radius:99px;border:none;cursor:pointer;text-decoration:none;font-family:inherit}
.lnk{color:var(--vert);font-weight:700;font-size:16px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.kick{font-size:14px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;margin-bottom:14px;display:block}
.promo{background:var(--ink);color:var(--lime);text-align:center;padding:12px 16px;font-size:14px;font-weight:600;letter-spacing:.03em;line-height:1.5}
.promo b{color:var(--jaune)}
header{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 20px;background:var(--creme);position:sticky;top:0;z-index:30}
.logo{font-weight:900;font-size:22px;flex:none}
.logo a{color:var(--vert);text-decoration:none}
.logo i{color:var(--lime);font-style:normal;-webkit-text-stroke:.6px var(--vert)}
nav{display:flex;gap:20px;font-weight:600;font-size:14px;color:var(--mut)}
nav a,nav span{white-space:nowrap;cursor:pointer;color:inherit;text-decoration:none}
.hdr-r{display:flex;gap:10px;align-items:center;font-size:13px;font-weight:700;flex:none}
.hdr-r .pill{border:1.5px solid var(--ink);border-radius:99px;padding:8px 16px;min-height:44px;display:inline-flex;align-items:center;white-space:nowrap;color:var(--ink);text-decoration:none;cursor:pointer}
.hdr-r .pill.solid{background:var(--ink);color:var(--creme)}
.cg-cart-count{background:var(--jaune);color:var(--ink);border-radius:99px;min-width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;margin-left:6px}
.menubtn{display:none;border:1.5px solid var(--ink);background:transparent;color:var(--ink);border-radius:99px;padding:8px 16px;min-height:44px;align-items:center;gap:8px;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:.08em;cursor:pointer}
.mmenu{display:none;background:var(--creme);