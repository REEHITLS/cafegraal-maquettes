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

/* 7 grains SVG 16 px, dessinés au chargement par le script inline (data-v = intensité sur 14) */
function beans(v) {
  return '<span class="beans" data-v="' + v + '" aria-label="Intensité ' + v + ' sur 14"></span>';
}
const DEFS = '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="bgf"><stop offset="50%" stop-color="#33222a"/><stop offset="50%" stop-color="#ecdfd6"/></linearGradient></defs></svg>';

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

/* Icônes d'en-tête : trait fin, une seule épaisseur, marine ; aucune loupe */
const IC_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>';
const IC_BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 13H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

function header(active) {
  return '<div class="promo">Livraison offerte dès <b>39&nbsp;€</b> en point relais · dès <b>45&nbsp;€</b> à domicile · −5&nbsp;% avec l\'abonnement</div>' +
  '<header><div class="logo"><a href="da-home-15.html">Cafegraal<i>.</i></a></div>' +
  '<nav><a href="da-home-15.html">Nos cafés</a><a href="pack-decouverte.html">Pack découverte</a><a href="abonnement.html">Abonnement</a><a href="hotels-et-pros.html">Hôtels &amp; pros</a></nav>' +
  '<div class="hdr-r"><span class="hdic" role="button" tabindex="0" aria-label="Mon compte">' + IC_USER + '</span>' +
  '<a class="hdic" href="panier.html" data-cgopen aria-label="Panier">' + IC_BAG + '<span class="cg-cart-count" style="display:none">0</span></a>' +
  '<button class="menubtn" aria-expanded="false" aria-controls="mmenu">MENU</button></div></header>' +
  '<div class="mmenu" id="mmenu"><a href="da-home-15.html">Nos cafés</a><a href="pack-decouverte.html">Pack découverte</a><a href="abonnement.html">Abonnement</a><a href="hotels-et-pros.html">Hôtels &amp; pros</a><span>Compte</span></div>';
}

function footer() {
  return '<div class="nws"><div class="in"><h2>−10&nbsp;% sur votre première commande.</h2>' +
  '<p class="sub">Inscrivez-vous à nos e-mails : nouveautés, offres et conseils.</p>' +
  '<form><input type="email" placeholder="Votre e-mail" aria-label="Votre e-mail" required><button type="submit">Recevoir mon code</button></form>' +
  '<p class="petit">En vous inscrivant, vous acceptez de recevoir nos e-mails. Désinscription à tout moment. Offre valable une fois, sur la première commande, non cumulable avec l\'abonnement.</p></div></div>' +
  '<footer><div class="wrap" style="padding:0"><div class="fcols">' +
  '<details class="fcol" open><summary>Boutique</summary><div class="fc-b">' +
  '<span>Tous les cafés</span><span><a style="color:inherit;text-decoration:none" href="pack-decouverte.html">Pack découverte</a></span><span><a style="color:inherit;text-decoration:none" href="abonnement.html">Abonnement</a></span><span>Tasses &amp; accessoires</span><span>Machines</span></div></details>' +
  '<details class="fcol" open><summary>Aide</summary><div class="fc-b"><span><a style="color:inherit;text-decoration:none" href="faq.html">FAQ</a></span><span><a style="color:inherit;text-decoration:none" href="livraison-et-retours.html">Livraison et retours</a></span><span>Suivi de commande</span><span>contact@cafegraal.fr</span><span><a style="color:inherit;text-decoration:none" href="hotels-et-pros.html">Hôtels &amp; pros</a></span></div></details>' +
  '<details class="fcol" open><summary>Informations</summary><div class="fc-b"><span>CGV</span><span>Mentions légales</span><span>Politique de confidentialité</span></div></details>' +
  '</div><div class="payt">Paiement sécurisé</div><div class="pay" aria-label="Moyens de paiement acceptés">' +
  '<!-- Pictogrammes de paiement simplifiés et provisoires : à remplacer par les pictogrammes officiels de Shopify à l\'intégration -->' +
  '<svg viewBox="0 0 38 24" role="img" aria-label="CB"><rect x="1" y="1" width="36" height="22" rx="3" fill="none" stroke="#ddbdc8" stroke-width="1.5"/><text x="19" y="16.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#ddbdc8">CB</text></svg>' +
  '<svg viewBox="0 0 44 24" role="img" aria-label="Visa"><text x="22" y="17" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="800" font-style="italic" fill="#ddbdc8">VISA</text></svg>' +
  '<svg viewBox="0 0 40 24" role="img" aria-label="Mastercard"><circle cx="16" cy="12" r="8" fill="none" stroke="#ddbdc8" stroke-width="1.5"/><circle cx="24" cy="12" r="8" fill="none" stroke="#ddbdc8" stroke-width="1.5"/></svg>' +
  '<svg viewBox="0 0 56 24" role="img" aria-label="PayPal"><text x="28" y="17" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="800" font-style="italic" fill="#ddbdc8">PayPal</text></svg>' +
  '</div><div class="legal">© Cafegraal — Tous droits réservés</div></div></footer>';
}

const CSS = `
:root{--vert:#33222a;--vert2:#22161c;--vert3:#1a1116;--lime:#f2b8c6;--jaune:#f2b8c6;--creme:#fbf4f1;--sable:#f3e3dc;--blanc:#ffffff;--ink:#33222a;--mut:#6b675f;--line:#ecdfd6}
*{margin:0;padding:0;box-sizing:border-box}
body{background:var(--creme);color:var(--ink);font-family:'Outfit',sans-serif;font-size:18px;line-height:1.55}
h1,h2,h3{font-weight:800;line-height:1.1;letter-spacing:-.01em}
section{padding:96px 20px}
.wrap{max-width:1120px;margin:0 auto}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--ink);font-weight:800;font-size:17px;padding:14px 32px;border-radius:99px;border:none;cursor:pointer;text-decoration:none;font-family:inherit}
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
.hdic{position:relative;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;color:var(--vert);cursor:pointer;text-decoration:none;border-radius:50%;flex:none}
.hdic:hover{background:rgba(51,34,42,.06)}
.hdic svg{width:24px;height:24px}
.cg-cart-count{position:absolute;top:1px;right:-1px;background:var(--vert);color:var(--creme);border-radius:99px;min-width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;padding:0 4px}
.menubtn{display:none;border:1.5px solid var(--ink);background:transparent;color:var(--ink);border-radius:99px;padding:8px 16px;min-height:44px;align-items:center;gap:8px;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:.08em;cursor:pointer}
.mmenu{display:none;background:var(--creme);flex-direction:column;padding:8px 20px 16px;position:sticky;top:72px;z-index:29}
.mmenu.open{display:flex}
.mmenu a,.mmenu span{padding:12px 4px;font-weight:700;font-size:16px;color:var(--ink);cursor:pointer;min-height:44px;display:flex;align-items:center;text-decoration:none}
/* FIL D'ARIANE */
.crumb{max-width:1120px;margin:0 auto;padding:20px 20px 0;font-size:14px;color:var(--mut)}
.crumb a{color:var(--vert);text-decoration:none;font-weight:600}
/* HAUT DE FICHE */
.fiche{background:var(--creme);padding:32px 20px 80px}
.fiche .cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:44px;max-width:1120px;margin:0 auto;align-items:start}
.gal,.buy{min-width:0}
.gal-main{border:2px dashed var(--line);border-radius:26px;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:14px;text-align:center;padding:20px;background:#fff}
.gal-thumbs{display:grid;grid-template-columns:repeat(var(--thcols,5),1fr);gap:8px;margin-top:12px}
.gal-thumbs .th{border:2px dashed var(--line);border-radius:12px;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:11px;text-align:center;padding:4px;background:#fff;position:relative}
.th .play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.th .play svg{width:26px;height:26px}
.buy .bdg{display:inline-block;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--ink);font-weight:800;font-size:12px;letter-spacing:.07em;text-transform:uppercase;border-radius:99px;padding:6px 14px;margin-bottom:12px}
.buy h1{font-size:clamp(30px,4vw,44px);color:var(--vert)}
.buy .accroche{font-size:18px;color:var(--mut);margin-top:8px}
.buy .avisline{display:flex;gap:8px;align-items:center;margin-top:14px;font-size:14px;font-weight:600;color:var(--ink)}
.buy .avisline .st{color:#f2b8c6;letter-spacing:2px}
.buy .avisline a{color:var(--vert)}
.buy .prix{font-size:clamp(30px,3.6vw,40px);font-weight:900;color:var(--ink);margin-top:18px}
.buy .capsline{font-size:16px;color:var(--mut);font-weight:600;margin-top:2px}
.buy .intens{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:14px;color:var(--mut);font-weight:600}
.beans{display:inline-flex;gap:3px}
.beans svg{width:16px;height:16px}
.puces{list-style:none;margin-top:18px;display:flex;flex-direction:column;gap:10px}
.puces li{display:flex;gap:10px;align-items:flex-start;font-size:16px;color:var(--ink)}
.puces svg{width:20px;height:20px;flex:none;margin-top:2px}
.qtyrow{display:flex;gap:12px;align-items:stretch;margin-top:22px}
.qty{display:inline-flex;align-items:center;border:1.5px solid var(--line);border-radius:99px;overflow:hidden;flex:none}
.qty button{width:40px;min-height:44px;border:none;background:transparent;font-size:20px;cursor:pointer;color:var(--ink)}
.qty span{min-width:28px;text-align:center;font-weight:700;font-size:16px}
.addbtn{flex:1;min-height:48px;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--ink);font-weight:800;font-size:17px;border:none;border-radius:99px;cursor:pointer;font-family:inherit;padding:14px 20px}
.addbtn:hover{filter:brightness(.96)}
.buy .compat-note{font-size:14px;color:var(--mut);margin-top:14px;line-height:1.5}
.buy .compat-note a{color:var(--vert);font-weight:700}
.buy .abo-note{font-size:14px;margin-top:16px;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:14px 10px;text-align:center}
@media(min-width:901px){.buy .abo-note{white-space:nowrap}}
.buy .abo-note a{color:var(--vert);font-weight:700}
.ship2{display:flex;flex-direction:column;gap:10px;margin-top:18px}
.ship2 div{display:flex;gap:10px;align-items:center;font-size:15px;color:var(--mut);font-weight:600}
.ship2 svg{width:20px;height:20px;flex:none}
/* CONTENU DU PACK */
.contenu{background:var(--blanc)}
.contenu h2{font-size:clamp(24px,3vw,32px);color:var(--vert);text-align:center}
.contenu .kick{text-align:center;color:var(--mut)}
.prods{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:30px}
.prod{background:#fff;border-radius:24px;padding:20px;display:flex;flex-direction:column;gap:8px;min-width:0;box-shadow:0 2px 10px rgba(26,17,22,.06);text-decoration:none;color:inherit}
.proda:hover{box-shadow:0 8px 24px rgba(26,17,22,.14)}
.prod .pv{position:relative;background:var(--creme);border-radius:16px;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:14px;text-align:center;padding:12px}
.prod .bdg{position:absolute;top:10px;left:10px;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--ink);font-weight:800;font-size:10px;letter-spacing:.06em;text-transform:uppercase;border-radius:99px;padding:5px 12px}
.prod h3{font-size:20px}
.prod .desc{font-size:16px;color:var(--mut);font-weight:500;margin:0}
.prod .caps{font-size:14px;color:var(--mut);font-weight:600;margin:0}
.prod .intens{font-size:14px;color:var(--mut);font-weight:600;display:flex;align-items:center;gap:8px}
.disc{margin-top:auto;border:1.5px solid var(--vert);color:var(--vert);background:transparent;text-align:center;font-weight:800;font-size:14px;border-radius:12px;padding:12px;min-height:44px;display:flex;align-items:center;justify-content:center;transition:background .15s,color .15s}
.proda:hover .disc{background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--ink);border-color:var(--jaune)}
.contenu .tubes{text-align:center;margin-top:22px;font-weight:700;font-size:16px;color:var(--vert)}
/* BANDEAU D'ARGUMENTS — même composant visuel que la bande de l'accueil */
.argband{background:var(--creme);padding:26px 20px 34px}
.argband .abgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.argband .ab{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;font-size:15px;font-weight:700;color:var(--ink);line-height:1.35}
.argband .abic{width:52px;height:52px;border-radius:50%;background:var(--vert);display:flex;align-items:center;justify-content:center;flex:none}
.argband .abic svg{width:26px;height:26px}
@media(max-width:900px){.argband .abgrid{grid-template-columns:1fr 1fr;gap:18px}.argband{padding:22px 16px 28px}}
/* EN BREF */
.enbref{background:var(--blanc)}
.enbref .ebgrid{display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:start}
.enbref .kick{color:var(--mut)}
.enbref h2{font-size:clamp(24px,3vw,32px);color:var(--vert);margin-bottom:18px}
.eb-row{display:grid;grid-template-columns:130px 1fr;gap:14px;padding:12px 0;border-top:1px solid var(--line);font-size:16px;text-align:left}
.eb-row b{color:var(--vert);font-weight:800}
.eb-row span{color:var(--ink)}
.eb-dot{display:block;min-height:1.3em;border-bottom:2px dotted #cbb3a6}
.enbref .eb-row:last-child span:not(.eb-dot){display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.eb-photo{aspect-ratio:4/5;background:var(--creme);border:2px dashed #cbb3a6;border-radius:16px;display:flex;align-items:center;justify-content:center;text-align:center;color:var(--mut);font-size:14px;font-weight:600;padding:16px}
@media(max-width:900px){.enbref .ebgrid{grid-template-columns:1fr;gap:26px}.eb-photo{max-width:340px}}
/* FAQ À ONGLETS — fiches et page FAQ */
.faq{background:var(--blanc)}
.faq .kick{color:var(--vert);text-align:center}
.faq h2{font-size:clamp(26px,3.6vw,40px);text-align:center}
.faq-tabs{display:flex;gap:8px;justify-content:center;margin-top:26px;flex-wrap:wrap}
.faq-tab{border:1.5px solid var(--line);background:#fff;border-radius:99px;padding:10px 20px;min-height:44px;font-family:inherit;font-size:15px;font-weight:800;color:var(--vert);cursor:pointer}
.faq-tab[aria-selected="true"]{background:var(--vert);color:#fff;border-color:var(--vert)}
.faq-panel{max-width:820px;margin:22px auto 0}
.faq-panel[hidden]{display:none}
.faq .more{text-align:center;margin-top:26px;font-size:15px}
.faq .more .lnk{margin-bottom:8px;display:inline-block}
.faq .more .mc{font-size:15px;color:var(--mut)}
@media(max-width:900px){.faq-tabs{justify-content:flex-start;flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px}.faq-tab{flex:none}}
/* BLOCS PARTAGÉS — COMMENT ÇA MARCHE (identique accueil + cadres photo sur fiches) */
.steps{background:var(--blanc)}
.steps h2{font-size:clamp(26px,3.6vw,40px);text-align:center}
.steps .kick{text-align:center;color:var(--vert)}
.steps .grid{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:16px;margin-top:34px;align-items:stretch;max-width:1120px;margin-left:auto;margin-right:auto}
.starrow{display:flex;align-items:center;justify-content:center;padding:0 2px}
.steps .st{background:var(--creme);border-radius:18px;padding:22px 20px;text-align:center}
.steps .ic{width:52px;height:52px;border-radius:50%;background:var(--vert);color:#fff;font-size:19px;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 12px}
.steps .st b{display:block;font-size:16px;margin-bottom:6px}
.steps .st span{font-size:16px;color:#22161c}
.steps .st a{display:inline-block;font-size:14px;font-weight:700;color:var(--vert);margin-top:8px;text-decoration:underline;text-underline-offset:3px}
.steps-fiche{background:var(--creme)}
.steps-fiche .st{background:#fff;box-shadow:0 2px 10px rgba(26,17,22,.06)}
.steps-fiche .stph{position:relative;aspect-ratio:4/3;background:var(--creme);border:2px dashed var(--line);border-radius:14px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:13px;text-align:center;padding:10px;margin:0 0 34px}
.steps-fiche .stph .ic{position:absolute;left:50%;bottom:-26px;transform:translateX(-50%);margin:0}
/* BLOCS PARTAGÉS — ET LA CAPSULE, ELLE FINIT OÙ ? (identique accueil, sans bouton sur fiches) */
.comp{background:var(--vert);color:#fff;text-align:center}
.comp .kick{color:var(--jaune)}
.comp h2{font-size:clamp(28px,3.6vw,40px);margin:0 auto}
.compvis{margin:26px auto 0;width:min(420px,100%);height:160px;border:2px dashed rgba(255,255,255,.4);border-radius:18px;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.75);font-size:14px;font-weight:600}
.vs2{display:grid;grid-template-columns:.85fr 1.2fr .95fr;gap:4px;margin-top:34px;text-align:left;max-width:960px;margin-left:auto;margin-right:auto}
.v2h{font-weight:900;text-transform:uppercase;letter-spacing:.08em;padding:16px 18px;font-size:15px;border-radius:14px 14px 0 0}
.v2h.cg{background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--ink);font-size:19px;position:relative}
.v2h.alu{background:rgba(255,255,255,.14);color:rgba(255,255,255,.65);font-size:14px}
.v2sub{display:block;font-size:14px;font-weight:700;letter-spacing:.02em;text-transform:none;margin-top:4px;cursor:help;position:relative}
.v2pop{display:none;position:absolute;top:calc(100% + 8px);left:0;z-index:5;width:250px;background:#fff;color:var(--ink);font-size:14px;font-weight:600;line-height:1.45;border-radius:12px;padding:12px 14px;box-shadow:0 14px 34px rgba(0,0,0,.3);text-align:left}
.v2sub:hover .v2pop,.v2sub:focus .v2pop{display:block}
.v2l{font-size:14px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.75);display:flex;align-items:center;padding:14px 6px 14px 0}
.v2c{padding:16px 18px;font-size:15px;line-height:1.45}
.v2c.cg{background:rgba(242,184,198,.14);color:#fff;font-weight:700}
.v2c.alu{background:rgba(255,255,255,.06);color:rgba(255,255,255,.6);font-weight:500}
.v2c .ok{color:var(--jaune);font-weight:900;margin-right:6px}
.v2c .ko{color:#ff9d8a;font-weight:900;margin-right:6px}
.v2c.cg.last{border-radius:0 0 14px 0}
.v2c.alu.last{border-radius:0 0 14px 14px}
.vscta{margin-top:34px;display:flex;flex-direction:column;gap:20px;align-items:center}
.vscta .byeline{font-weight:400;font-size:22px;color:#fff}
.vscta .yj{color:var(--jaune)}
/* BLOCS PARTAGÉS — ILS NOUS FONT CONFIANCE (bande défilante, aperçu) */
.confiance{background:var(--blanc);text-align:center}
.confiance .kick{color:var(--mut);margin-bottom:10px}
.confiance .cf-sub{font-size:24px;font-weight:600;color:var(--ink);max-width:46ch;margin:0 auto 34px}
.logoslot{background:#f5efec;border-radius:12px;width:150px;height:40px;flex:none}
.logomarq{overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.logotrack{display:flex;gap:72px;width:max-content;animation:cglogo 32s linear infinite}
@keyframes cglogo{to{transform:translateX(calc(-50% - 36px))}}
.conf-more{margin-top:26px}
/* BLOCS PARTAGÉS — AVIS (aperçu : trois cartes vides pointillées) */
.avis{background:var(--sable)}
.avis h2{font-size:clamp(26px,3.6vw,40px);text-align:center}
.avis .kick{text-align:center;color:var(--vert)}
.avis .notebig{display:flex;justify-content:center;gap:10px;align-items:center;margin-top:14px;font-weight:700;font-size:16px;color:var(--vert)}
.avis .notebig .st{color:#f2b8c6;letter-spacing:2px}
.avisgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px}
.avislot{background:#fff;border:2px dashed var(--line);border-radius:16px;min-height:150px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:14px;box-shadow:0 2px 10px rgba(26,17,22,.05)}
/* BLOCS PARTAGÉS — ABONNEMENT VERSION COMPACTE (fiches) */
.aboc{background:var(--vert3);color:var(--creme)}
.aboc .kick{color:var(--jaune)}
.aboc h2{font-size:clamp(26px,3.6vw,40px)}
.abocgrid{display:grid;grid-template-columns:55fr 45fr;gap:44px;align-items:start;max-width:1120px;margin:0 auto}
.aboc .avt{display:flex;flex-direction:column;gap:24px;margin-top:30px}
.aboc .av{display:flex;gap:14px;align-items:flex-start;font-size:16px;color:#fff;font-weight:400}
.aboc .av b{color:var(--jaune);font-size:18px;font-weight:800}
.aboc .avic{width:40px;height:40px;flex:none;border-radius:50%;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);display:flex;align-items:center;justify-content:center}
.aboc .avic svg{width:20px;height:20px}
.abocard2{background:#fff;color:var(--ink);border-radius:20px;padding:26px;display:flex;flex-direction:column;gap:12px;box-shadow:0 18px 40px rgba(26,17,22,.3)}
.abocard2 .pill5{align-self:flex-start;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--vert);font-weight:900;font-size:clamp(30px,4vw,40px);border-radius:14px;padding:6px 18px;line-height:1}
.abocard2 b{font-size:18px;font-weight:800}
.abocard2 .ab-line{font-size:14px;color:var(--mut);font-weight:600}
.abocard2 .btn{width:100%;margin-top:6px}
/* BLOCS PARTAGÉS — NOTRE HISTOIRE (aperçu) */
.histoire{background:var(--sable)}
.histoire .card{display:grid;grid-template-columns:55fr 45fr;border-radius:26px;overflow:hidden}
.histoire .txt{background:var(--vert);color:#fff;padding:44px}
.histoire .txt .kick{color:var(--jaune)}
.histoire .txt h2{font-size:clamp(26px,3.6vw,40px);margin-bottom:16px}
.histoire .nums{display:flex;gap:30px;margin:22px 0}
.histoire .numslot{width:96px;height:64px;border:2px dashed rgba(251,244,241,.45);border-radius:12px}
.histoire .ph{background:var(--creme);display:flex;align-items:center;justify-content:center;color:var(--vert);border:2px dashed #cbb3a6;font-size:14px;text-align:center;padding:24px;font-weight:600}
/* DÉTAILS */
.details{background:var(--creme)}
.details .wrap{max-width:820px}
.acc{border-bottom:1px solid var(--line)}
.acc summary{cursor:pointer;list-style:none;padding:20px 4px;font-weight:800;font-size:18px;color:var(--ink);display:flex;justify-content:space-between;align-items:center;min-height:44px}
.acc summary::-webkit-details-marker{display:none}
.acc summary::after{content:'+';color:var(--vert);font-size:24px;font-weight:400}
.acc[open] summary::after{content:'–'}
.acc .ans{padding:0 4px 20px;font-size:16px;color:var(--mut)}
.acc .ans a{color:var(--vert);font-weight:700}
/* QUESTIONS RAPIDES */
.qr{background:var(--blanc)}
.qr .kick{color:var(--vert);text-align:center}
.qr h2{font-size:clamp(26px,3.6vw,40px);text-align:center}
.qrtiles{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:30px}
.qtile{background:var(--creme);border-radius:16px;padding:22px 20px}
.qtile b{display:block;font-size:16px;margin-bottom:8px;color:var(--vert)}
.qtile p{font-size:15px;color:var(--mut);margin:0}
.qr .more{text-align:center;margin-top:26px;font-size:15px}
.qr .more .lnk{margin-bottom:8px;display:inline-block}
.qr .more .mc{font-size:15px;color:var(--mut)}
/* GOÛTEZ-LES TOUS / POUR ALLER AVEC */
.plus{background:var(--blanc)}
.plus h2{font-size:clamp(22px,2.6vw,28px);font-weight:800;color:var(--vert);margin-bottom:24px}
.plus .prods{grid-template-columns:repeat(5,1fr)}
.pouraller{background:var(--creme)}
.pouraller h2{font-size:clamp(22px,2.6vw,28px);font-weight:800;color:var(--vert);margin-bottom:24px}
.pouraller .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.tile{display:flex;flex-direction:column;gap:10px;background:#fff;border-radius:18px;padding:24px;box-shadow:0 2px 12px rgba(26,17,22,.08);text-decoration:none;color:inherit}
.tile .tp{width:100%;aspect-ratio:4/3;background:var(--creme);border:2px dashed var(--line);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:14px;color:var(--mut);text-align:center;padding:8px}
.tile b{display:block;font-size:20px}
.tile .lnk{margin-top:auto}
/* NEWSLETTER + FOOTER */
.nws{background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--vert);padding:64px 20px}
.nws .in{max-width:760px;margin:0 auto;text-align:center}
.nws h2{font-size:clamp(24px,3.2vw,36px);margin-bottom:10px}
.nws .sub{font-size:16px;font-weight:500;margin-bottom:24px}
.nws form{display:flex;gap:10px;max-width:520px;margin:0 auto}
.nws input{flex:1;background:#fff;border:2px solid var(--vert);border-radius:12px;padding:12px 16px;color:var(--ink);font-family:inherit;font-size:15px;min-height:48px;min-width:0}
.nws button{border:none;background:var(--vert);color:#fff;font-weight:800;font-size:14px;border-radius:12px;padding:12px 22px;min-height:48px;cursor:pointer;font-family:inherit;white-space:nowrap}
.nws .petit{margin-top:14px;font-size:14px;font-weight:500;color:rgba(51,34,42,.8)}
footer{background:var(--vert3);color:#ddbdc8;padding:72px 20px 48px}
.fcols{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;max-width:1120px;margin:0 auto;font-size:14px}
.fcol summary{cursor:default;list-style:none;color:var(--creme);font-weight:700;font-size:15px;margin-bottom:12px;padding:0;display:flex;justify-content:space-between;align-items:center}
.fcol summary::-webkit-details-marker{display:none}
.fc-b span{display:block;margin-bottom:6px;cursor:pointer;line-height:1.5}
.payt{max-width:1120px;margin:40px auto 10px;font-size:14px;font-weight:700;color:#ddbdc8;text-transform:uppercase;letter-spacing:.1em}
.pay{max-width:1120px;margin:0 auto;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.pay svg{height:24px;width:auto;display:block}
.legal{max-width:1120px;margin:26px auto 0;padding-top:18px;font-size:14px;line-height:1.7}
/* BARRE D'ACHAT COLLANTE MOBILE */
.stickybuy{display:none;position:fixed;left:0;right:0;bottom:0;z-index:40;background:#fff;border-top:1px solid var(--line);padding:10px 16px;align-items:center;gap:12px;box-shadow:0 -6px 20px rgba(26,17,22,.12)}
.stickybuy .sb-p{font-weight:900;font-size:18px;color:var(--vert);flex:none}
.stickybuy .addbtn{margin:0;font-size:15px;padding:12px 16px}
@media(max-width:900px){.stickybuy{display:flex}}
/* PANIER / MINI-PANIER */
.cgbar-msg{font-size:15px;font-weight:700;color:var(--ink);margin-bottom:8px}
.cgbar-track{height:10px;border-radius:99px;background:var(--line);overflow:hidden}
.cgbar-fill{height:100%;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);border-radius:99px;transition:width .3s ease}
.cgbar-modes{display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:13px;color:var(--mut);flex-wrap:wrap}
.cgmini{position:fixed;inset:0;z-index:50;display:none}
.cgmini.open{display:block}
.cgmini-bg{position:absolute;inset:0;background:rgba(26,17,22,.45)}
.cgmini-panel{position:absolute;top:0;right:0;bottom:0;width:min(420px,92vw);background:var(--creme);padding:20px;overflow-y:auto;display:flex;flex-direction:column;gap:16px}
.cgmini-head{display:flex;justify-content:space-between;align-items:center}
.cgmini-head b{font-size:20px}
.cgmini-x{border:none;background:transparent;font-size:26px;cursor:pointer;color:var(--ink);min-width:44px;min-height:44px}
.cgline{display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:8px}
.cgline-v{width:56px;height:56px;background:var(--creme);border:2px dashed var(--line);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:9px;text-align:center;padding:2px}
.cgline-i{font-weight:700;font-size:15px}
.cgline-abo{display:inline-block;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--vert);font-size:11px;font-weight:800;border-radius:99px;padding:2px 8px;margin-left:6px;text-transform:uppercase}
.cgline-f{font-size:13px;color:var(--mut);font-weight:600;margin-top:2px}
.cgline-q{display:flex;align-items:center;gap:8px;font-weight:700;margin-top:8px}
.cgline-q button{width:30px;height:30px;border:1px solid var(--line);background:#fff;border-radius:8px;cursor:pointer;font-size:16px}
.cgline-r{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.cgline-t{font-weight:800;font-size:15px;white-space:nowrap}
.cgline-u{font-size:12px;color:var(--mut);font-weight:600;white-space:nowrap}
.cgline-x{border:none;background:transparent;cursor:pointer;color:var(--mut);width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px}
.cgline-x:hover{color:var(--vert);background:var(--creme)}
.cgline-x svg{width:16px;height:16px}
.cgmini-empty{color:var(--mut);font-size:15px;text-align:center;margin:18px 0}
.cgmini-empty-actions{display:flex;flex-direction:column;gap:10px}
.cgmini-empty-actions .btn{width:100%}
.cgmini-link{display:block;text-align:center;font-size:14px;color:var(--mut);text-decoration:underline;text-underline-offset:3px}
.cgm-pay{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:4px}
.cgm-pay svg{height:18px;width:auto;display:block}
@media(max-width:480px){.cgmini-panel{width:100%}}
.cgsugg b{display:block;font-size:15px;margin-bottom:8px}
.cgsugg-item{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:10px 14px;margin-bottom:8px;font-size:15px;font-weight:600}
.cgsugg-add{border:1.5px solid var(--vert);background:transparent;color:var(--vert);font-weight:800;font-size:13px;border-radius:99px;padding:8px 14px;min-height:44px;cursor:pointer;font-family:inherit;white-space:nowrap}
.cgmini-foot{margin-top:auto;border-top:1px solid var(--line);padding-top:14px;display:flex;flex-direction:column;gap:12px}
.cgmini-foot .btn{width:100%}
@media(prefers-reduced-motion:reduce){.cgbar-fill{transition:none}.logotrack{animation:none}}
@media(max-width:900px){
section{padding:64px 16px}
nav{display:none}
.menubtn{display:inline-flex}
.fiche .cols{grid-template-columns:1fr;gap:28px}
.fiche{padding:24px 16px 60px}
.gal-thumbs{grid-template-columns:repeat(3,1fr)}
.prods,.plus .prods{display:flex;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:8px;scrollbar-width:none}
.prods::-webkit-scrollbar{display:none}
.prod{flex:0 0 64%;scroll-snap-align:start}
.steps .grid{grid-template-columns:1fr}
.starrow{display:none}
.abocgrid{grid-template-columns:1fr}
.histoire .card{grid-template-columns:1fr}
.histoire .ph{aspect-ratio:4/3}
.avisgrid{grid-template-columns:1fr}
.confiance .cf-sub{font-size:19px}
.v2h{padding:12px 10px;font-size:12px}
.v2h.cg{font-size:15px}
.v2l{font-size:11px;padding:10px 4px 10px 0}
.v2c{padding:12px 10px;font-size:13px}
.v2sub{font-size:12px}
.vscta .byeline{font-size:18px}
.qrtiles{grid-template-columns:1fr 1fr}
.pouraller .grid{grid-template-columns:1fr}
.fcols{grid-template-columns:1fr}
.fcol{border-bottom:1px solid rgba(251,244,241,.15)}
.fcol summary{cursor:pointer;margin-bottom:0;padding:14px 0;min-height:44px}
.fcol summary::after{content:'+';font-size:20px;font-weight:400;color:var(--jaune)}
.fcol[open] summary::after{content:'–'}
.fc-b{padding:0 0 14px}
.nws form{flex-wrap:wrap}
.nws input{flex:1 1 100%}
.nws button{width:100%}
.qtyrow{flex-wrap:wrap}
.addbtn{flex:1 1 100%}
}
`;

const JS = `
document.querySelectorAll('.beans[data-v]').forEach(function(el){var v=+el.getAttribute('data-v'),full=Math.floor(v/2),half=v%2===1,s='';for(var i=0;i<7;i++){var f='#ecdfd6',st='#cbb3a6';if(i<full){f='#33222a';st='#fbf4f1';}if(i===full&&half){f='url(#bgf)';}s+='<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="6.5" ry="7.5" fill="'+f+'"/><path d="M8 1.5 Q6.2 8 8 14.5" stroke="'+st+'" stroke-width="1" fill="none"/></svg>';}el.innerHTML=s;});
if(typeof MODE_APERCU!=="undefined"&&!MODE_APERCU){document.querySelectorAll('[data-apercu]').forEach(function(e){e.remove();});}
var mb=document.querySelector('.menubtn'),mm=document.getElementById('mmenu');
if(mb){mb.addEventListener('click',function(){var o=mm.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');});}
var qv=document.getElementById('qv');
document.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){var v=Math.max(1,parseInt(qv.textContent,10)+parseInt(b.getAttribute('data-q'),10));qv.textContent=v;syncBtn();});});
function syncBtn(){var b=document.getElementById('addmain');if(!b)return;var u=parseFloat(b.getAttribute('data-unit'));if(!isNaN(u)){b.textContent='Ajouter au panier — '+(u*parseInt(qv.textContent,10)).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';}}
var am=document.getElementById('addmain');
if(am){am.addEventListener('click',function(){CGCart.add(am.getAttribute('data-slug'),parseInt(qv.textContent,10));CGCart.openMini();});}
var sb=document.querySelector('.stickybuy');
if(sb){
  var sbBtn=sb.querySelector('.addbtn');
  if(sbBtn){sbBtn.addEventListener('click',function(){CGCart.add(sbBtn.getAttribute('data-slug'),1);CGCart.openMini();});}
  var buy=document.querySelector('.buy .addbtn');
  var ft=document.querySelector('footer');
  function vis(){
    var show=true;
    if(buy){var r=buy.getBoundingClientRect();show=r.bottom<0;}
    if(ft&&ft.getBoundingClientRect().top<window.innerHeight){show=false;}
    sb.style.display=(show&&window.innerWidth<=900)?'flex':'none';
  }
  window.addEventListener('scroll',vis,{passive:true});window.addEventListener('resize',vis);vis();
}
/* FAQ À ONGLETS — clics et clavier (flèches, Début, Fin) */
document.querySelectorAll('.faq').forEach(function(f){
  var tabs=Array.prototype.slice.call(f.querySelectorAll('.faq-tab'));
  function act(i){tabs.forEach(function(t,j){var on=(i===j);t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;var p=document.getElementById(t.getAttribute('aria-controls'));if(p){p.hidden=!on;}});}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){act(i);});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight'){n=(i+1)%tabs.length;}
      if(e.key==='ArrowLeft'){n=(i-1+tabs.length)%tabs.length;}
      if(e.key==='Home'){n=0;}
      if(e.key==='End'){n=tabs.length-1;}
      if(n!==null){e.preventDefault();act(n);tabs[n].focus();}
    });
  });
});
/* Mode test des longueurs : uniquement via ?test=longueur, jamais actif par défaut. */
if(/[?&]test=longueur/.test(location.search)){
  var T=function(n){var s='TEST';while(s.length<n){s+=' xxxxx';}return s.slice(0,n);};
  document.querySelectorAll('.accroche').forEach(function(e){e.textContent=T(60);});
  var eb=document.querySelector('.enbref');
  if(eb){
    eb.removeAttribute('data-apercu');
    var tv=[T(80),'TEST composition','TEST lungo',T(220)];
    var vals=eb.querySelectorAll('.eb-row span');
    vals.forEach(function(v,i){v.textContent=tv[i]||T(80);v.classList.remove('eb-dot');});
  }
}
`;

/* GALERIE — vidéo en première vignette (symbole seul), légendes = photo attendue */
function gallery(p) {
  let main, labels;
  if (p.type_fiche === "pack") {
    main = "Packshot du pack";
    labels = ["Packshot du pack", "Les cinq tubes alignés", "Capsule à l'échelle dans une main", "Capsule dans la machine", "Tasse servie", "Capsule au composteur"];
  } else if (p.type_fiche === "cafe") {
    main = "Packshot du tube";
    labels = ["Packshot du tube", "Capsule à l'échelle dans une main", "Capsule dans la machine", "Tasse servie", "Capsule au composteur"];
  } else {
    main = "Visuel produit — à venir";
    labels = ["Visuel détail — à venir", "Visuel en situation — à venir"];
  }
  const video = p.type_fiche !== "accessoire"
    ? '<div class="th th-video" aria-label="Vidéo"><span class="play"><svg viewBox="0 0 24 24" fill="none" stroke="#6b675f" stroke-width="1.75"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="#6b675f" stroke="none"/></svg></span></div>'
    : "";
  let thumbs = (video ? [video] : []).concat(labels.map((l) => '<div class="th">' + l + "</div>"));
  if (p.custom.certificat) thumbs.push('<div class="th">Certificat</div>');
  const cols = Math.min(7, Math.max(3, thumbs.length));
  return '<div class="gal-main">' + main + "</div>" +
    '<div class="gal-thumbs" style="--thcols:' + cols + '">' + thumbs.join("") + "</div>";
}

function buyZone(p) {
  let s = "";
  if (p.custom.macaron) s += '<span class="bdg">' + p.custom.macaron + "</span>";
  s += "<h1>" + p.titre + "</h1>";
  if (p.custom.phrase_accroche) s += '<p class="accroche">' + p.custom.phrase_accroche + "</p>";
  s += '<div class="avisline"><span class="st">★★★★★</span><span>9,9/10 · <a href="#avis">24 avis vérifiés</a></span></div>';
  if (p.prix != null) {
    s += '<div class="prix">' + fmt(p.prix) + "</div>";
    if (p.custom.nombre_capsules) s += '<div class="capsline">' + p.custom.nombre_capsules + " capsules · soit " + prixCapsule(p) + " la capsule</div>";
  }
  if (p.custom.intensite) s += '<div class="intens">' + beans(p.custom.intensite) + "<span>" + p.custom.intensite + "/14</span></div>";
  const puces = p.type_fiche === "accessoire"
    ? ["Compatible capsules Nespresso® Original"]
    : ["Compatible Nespresso® Original (pas Vertuo)", "Certifié OK Compost HOME (TÜV Austria), compostable à la maison", "Sans aluminium"];
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="#33222a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
  s += '<ul class="puces">' + puces.map((x) => "<li>" + check + "<span>" + x + "</span></li>").join("") + "</ul>";
  const unit = p.prix != null ? ' data-unit="' + p.prix + '"' : "";
  const btnLabel = p.prix != null ? "Ajouter au panier — " + fmt(p.prix) : "Ajouter au panier";
  s += '<div class="qtyrow"><span class="qty"><button type="button" data-q="-1" aria-label="Retirer un">−</button><span id="qv">1</span><button type="button" data-q="1" aria-label="Ajouter un">+</button></span>' +
       '<button type="button" class="addbtn" id="addmain" data-slug="' + p.slug + '"' + unit + ">" + btnLabel + "</button></div>";
  if (p.type_fiche !== "accessoire")
    s += '<p class="compat-note">Pour machines Nespresso® Original. Incompatible avec Vertuo. Un doute ? <a href="faq.html">Guide de compatibilité →</a></p>';
  if (p.type_fiche === "pack" || p.type_fiche === "cafe")
    s += '<div class="abo-note"><a href="abonnement.html">Composez votre abonnement</a>&nbsp;: −5&nbsp;%, livraison offerte dès 10&nbsp;tubes.</div>';
  s += '<div class="ship2"><div><svg viewBox="0 0 24 24" fill="none" stroke="#33222a" stroke-width="1.75" stroke-linecap="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>Expédié sous 48 h ouvrées</div>' +
       (p.type_fiche === "accessoire" ? '<div><svg viewBox="0 0 24 24" fill="none" stroke="#33222a" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>Livraison offerte dès 39 € en point relais, dès 45 € à domicile</div>' : "") + '</div>';
  return s;
}

/* BANDEAU D'ARGUMENTS — quatre éléments, cercle marine + icône crème, texte en dessous */
function argband() {
  const it = function (svg, txt) {
    return '<div class="ab"><span class="abic">' + svg + '</span><span>' + txt + '</span></div>';
  };
  return '<section class="argband"><div class="wrap"><div class="abgrid">' +
    it('<svg viewBox="0 0 24 24" fill="none" stroke="#fbf4f1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="10" rx="3"/><path d="M9 7V5h6v2M9 12h6"/></svg>', 'Compatible Nespresso® Original') +
    it('<svg viewBox="0 0 24 24" fill="none" stroke="#fbf4f1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-4 4-6 6.5-6 10a6 6 0 0 0 12 0c0-3.5-2-6-6-10z"/><path d="M12 13v6"/></svg>', 'Compostable à la maison, certifié OK Compost HOME') +
    it('<svg viewBox="0 0 24 24" fill="none" stroke="#fbf4f1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/></svg>', 'Sans aluminium') +
    it('<svg viewBox="0 0 24 24" fill="none" stroke="#fbf4f1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>', 'Livraison offerte dès 39 €') +
    '</div></div></section>';
}

/* DÉTAILS — deux accordéons seulement ; Description ouverte par défaut */
function detailsAccordions(p, fond) {
  let out = "";
  const desc = p.description ||
    (p.type_fiche === "pack" ? "Le pack découverte réunit nos cinq cafés, un tube de 10 capsules chacun, soit 50 capsules. Capsules en PHA, un matériau produit à partir d'huile végétale, sans aluminium, certifiées OK Compost HOME par TÜV Austria." : "");
  if (desc) out += '<details class="acc" open><summary>Description</summary><div class="ans"><p>' + desc + "</p></div></details>";
  out += '<details class="acc"><summary>Livraison et retours</summary><div class="ans"><p>Point relais : 2 € sous 39 € d\'achat, offerte dès 39 €. À domicile : 4 € sous 45 € d\'achat, offerte dès 45 €. Expédié sous 48 h ouvrées. Droit de rétractation : voir nos CGV. <a href="livraison-et-retours.html">Livraison et retours →</a></p></div></details>';
  return '<section class="details"' + (fond ? ' style="background:var(--' + fond + ')"' : "") + '><div class="wrap">' + out + "</div></section>";
}

/* EN BREF — fiches café : deux colonnes (lignes libellé/valeur + photo 4:5).
   Champs : Notes (custom.notes_degustation), Composition (custom.composition),
   Format (custom.format), Description (description). Moins de deux champs
   renseignés : bande masquée (mode aperçu : affichée avec lignes pointillées). */
function enbref(p) {
  const champs = [
    ["Notes", p.custom.notes_degustation],
    ["Composition", p.custom.composition],
    ["Format", p.custom.format],
    ["Description", p.description]
  ];
  const remplis = champs.filter((c) => c[1]).length;
  const rows = champs.map((c) =>
    '<div class="eb-row"><b>' + c[0] + '</b>' + (c[1] ? "<span>" + c[1] + "</span>" : '<span class="eb-dot"></span>') + "</div>"
  ).join("");
  return '<section class="enbref"' + (remplis < 2 ? " data-apercu" : "") + '><div class="wrap"><div class="ebgrid">' +
    '<div><span class="kick">En bref</span><h2>' + p.titre + ', en quelques mots.</h2>' + rows + '</div>' +
    '<div class="eb-photo">Photo — la tasse de ' + p.titre + '</div>' +
    '</div></div></section>';
}

/* FAQ À ONGLETS — réponses reprises mot pour mot de faq.html */
const FAQ_FICHE = [
  ["Produit", [
    ["Mes capsules sont-elles compatibles avec ma machine&nbsp;?", "Oui, avec toutes les machines Nespresso® Original (hors Vertuo). Nos capsules s'insèrent et s'éjectent sans blocage."],
    ["De quoi sont faites vos capsules&nbsp;?", "Nos capsules sont fabriquées à partir d'un PHA (polyhydroxyalcanoate), un matériau produit à partir d'huile végétale. Elles ne contiennent pas d'aluminium."],
    ["Vos capsules sont-elles compostables&nbsp;?", "Oui, à la maison. Elles sont certifiées OK Compost HOME par TÜV Austria&nbsp;: elles se composent dans un composteur de jardin, sans installation industrielle."],
    ["Combien de temps met une capsule à se composter&nbsp;?", "Environ 24 à 26 semaines dans un composteur de jardin, à température ambiante. La durée varie selon votre composteur (température, humidité, entretien)."],
    ["Comment composter ma capsule&nbsp;?", "Après votre café, mettez la capsule, marc compris, dans votre composteur de jardin. Il n'y a rien à séparer."],
    ["Et si je n'ai pas de composteur&nbsp;?", "Pas de panique. Vous pouvez la confier à un composteur partagé (voisin, jardin partagé, point de compostage de quartier) si son gestionnaire l'accepte. À défaut, elle va avec vos ordures ménagères. Dans tous les cas, ne la jetez jamais dans la nature."]
  ]],
  ["Livraison", [
    ["Quels sont les frais de livraison&nbsp;?", "En point relais&nbsp;: 2&nbsp;€ sous 39&nbsp;€ d'achat, offerte dès 39&nbsp;€. À domicile&nbsp;: 4&nbsp;€ sous 45&nbsp;€ d'achat, offerte dès 45&nbsp;€."],
    ["Quand vais-je recevoir ma commande&nbsp;?", "Votre commande est expédiée sous 48&nbsp;h ouvrées. Livraison en point relais avec Chronopost Shop2Shop en 2 à 4 jours, à domicile avec Colis Privé en 2 à 3 jours ouvrés après l'expédition. Ces délais sont indicatifs."],
    ["Comment suivre mon colis&nbsp;?", "Un lien de suivi vous est envoyé par e-mail dès l'expédition."],
    ["Mon colis est en retard, abîmé ou perdu. Que faire&nbsp;?", "Écrivez-nous à <a href=\"mailto:contact@cafegraal.fr\">contact@cafegraal.fr</a>, 7 jours sur 7. Nous nous occupons du reste."]
  ]],
  ["Abonnement", [
    ["Comment fonctionne l'abonnement&nbsp;?", "L'abonnement démarre à 10 tubes (100 capsules) par livraison, soit 39,90&nbsp;€. Vous choisissez vos cafés, en mélange libre, et votre rythme. Vous bénéficiez de 5&nbsp;% de remise et de la livraison offerte, en point relais comme à domicile."],
    ["Puis-je modifier, mettre en pause ou arrêter mon abonnement&nbsp;?", "Oui, à tout moment, sans engagement."]
  ]]
];
function faqTabs(fond) {
  let tabs = "", panels = "";
  FAQ_FICHE.forEach((rub, i) => {
    const id = "faqt" + i;
    tabs += '<button type="button" class="faq-tab" role="tab" id="' + id + '-t" aria-controls="' + id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? "0" : "-1") + '">' + rub[0] + "</button>";
    panels += '<div class="faq-panel" role="tabpanel" id="' + id + '" aria-labelledby="' + id + '-t"' + (i === 0 ? "" : " hidden") + ">" +
      rub[1].map((qa, j) => '<details class="acc"' + (j === 0 ? " open" : "") + "><summary>" + qa[0] + '</summary><div class="ans"><p>' + qa[1] + "</p></div></details>").join("") +
      "</div>";
  });
  return '<section class="faq"' + (fond ? ' style="background:var(--' + fond + ')"' : "") + '><div class="wrap"><span class="kick">FAQ</span><h2>Les questions qu\'on nous pose.</h2>' +
    '<div class="faq-tabs" role="tablist" aria-label="Rubriques de la FAQ">' + tabs + "</div>" + panels +
    '<div class="more"><a class="lnk" href="faq.html">Toutes les questions →</a><br><span class="mc">Une question ? <a class="lnk" href="mailto:contact@cafegraal.fr">contact@cafegraal.fr</a></span></div></div></section>';
}

/* POUR ALLER AVEC — deux cartes blanches, cadre photo 4:3, nom, lien ; aucun texte de description tant que le champ est vide */
function pourAller(tiles, fond) {
  return '<section class="pouraller"' + (fond ? ' style="background:var(--' + fond + ')"' : "") + '><div class="wrap"><h2>Le bon café mérite la bonne tasse.</h2><div class="grid">' +
    tiles.map((t) => '<a class="tile" href="' + t.href + '"><div class="tp">' + t.vis + "</div><b>" + t.nom + '</b><span class="lnk">Découvrir →</span></a>').join("") +
    "</div></div></section>";
}

function page(p) {
  const crumbCat = p.type_fiche === "accessoire" ? "Tasses &amp; accessoires" : "Nos cafés";
  let body = '<div class="crumb"><a href="da-home-15.html">Accueil</a> / <span>' + crumbCat + "</span> / <b>" + p.titre + "</b></div>";
  body += '<section class="fiche"><div class="cols"><div class="gal">' + gallery(p) + '</div><div class="buy">' + buyZone(p) + "</div></div></section>";

  if (p.type_fiche === "accessoire") {
    body += detailsAccordions(p, "blanc");
    body += CG_BLOCS.avisApercu();
    body += faqTabs("creme");
    body += pourAller([
      { href: "da-home-15.html", vis: "Visuel cafés — à venir", nom: "Nos cafés" },
      { href: "pack-decouverte.html", vis: "Visuel pack — à venir", nom: "Le pack découverte" }], "blanc");
  } else {
    body += argband();
    if (p.type_fiche === "pack") {
      body += '<section class="contenu"><div class="wrap"><span class="kick">Ce que contient le pack</span><h2>Cinq cafés à découvrir.</h2>' +
        '<div class="prods">' + p.custom.produits_du_pack.map((s) => cafeCard(s, true)).join("") + "</div>" +
        '<p class="tubes">5 tubes · 50 capsules</p></div></section>';
    }
    if (p.type_fiche === "cafe") {
      body += enbref(p);
    }
    body += CG_BLOCS.ccm("fiche");
    body += CG_BLOCS.fin("fiche");
    body += CG_BLOCS.confiance("fiche");
    body += CG_BLOCS.avisApercu();
    if (p.type_fiche === "cafe") {
      const autres = Object.keys(PRODUITS).filter((s) => PRODUITS[s].type_fiche !== "accessoire" && s !== p.slug);
      body += '<section class="plus"><div class="wrap"><h2>Goûtez-les tous. Gardez vos préférés.</h2><div class="prods">' +
        autres.map((s) => cafeCard(s, true)).join("") + "</div></div></section>";
    }
    body += CG_BLOCS.aboCompact();
    body += detailsAccordions(p);
    body += CG_BLOCS.histoire();
    body += faqTabs();
    body += pourAller([
      { href: "tasse.html", vis: "Visuel tasse — à venir", nom: PRODUITS["tasse"].titre },
      { href: "machine-essenza-mini.html", vis: "Visuel machine — à venir", nom: PRODUITS["machine-essenza-mini"].titre }]);
  }
  const sticky = '<div class="stickybuy"><span class="sb-p">' + (p.prix != null ? fmt(p.prix) : p.titre) + '</span><button type="button" class="addbtn" data-slug="' + p.slug + '">Ajouter au panier</button></div>';
  return '<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    "<title>" + p.titre + " — Cafegraal</title>\n" +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">\n' +
    '<link rel="stylesheet" href="fiche.css">\n</head>\n<body>\n' + DEFS + header() + body + footer() + sticky +
    '\n<script src="produits-data.js"></scr' + 'ipt>\n<script src="panier.js"></scr' + 'ipt>\n<script>' + JS + "</scr" + "ipt>\n</body>\n</html>\n";
}

fs.writeFileSync("fiche.css", CSS);
for (const slug of Object.keys(PRODUITS)) {
  fs.writeFileSync(slug + ".html", page(PRODUITS[slug]));
  console.log("généré :", slug + ".html", "(mode aperçu :", MODE_APERCU + ")");
}
