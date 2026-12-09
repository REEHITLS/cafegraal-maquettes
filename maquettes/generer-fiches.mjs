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
.buy .bdg{display:inline-block;background:var(--jaune);color:var(--ink);font-weight:800;font-size:12px;letter-spacing:.07em;text-transform:uppercase;border-radius:99px;padding:6px 14px;margin-bottom:12px}
.buy h1{font-size:clamp(30px,4vw,44px);color:var(--vert)}
.buy .accroche{font-size:18px;color:var(--mut);margin-top:8px}
.buy .avisline{display:flex;gap:8px;align-items:center;margin-top:14px;font-size:14px;font-weight:600;color:var(--ink)}
.buy .avisline .st{color:#f5a623;letter-spacing:2px}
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
.addbtn{flex:1;min-height:48px;background:var(--jaune);color:var(--ink);font-weight:800;font-size:17px;border:none;border-radius:99px;cursor:pointer;font-family:inherit;padding:14px 20px}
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
.prod{background:#fff;border-radius:24px;padding:20px;display:flex;flex-direction:column;gap:8px;min-width:0;box-shadow:0 2px 10px rgba(15,23,56,.06);text-decoration:none;color:inherit}
.proda:hover{box-shadow:0 8px 24px rgba(15,23,56,.14)}
.prod .pv{position:relative;background:var(--creme);border-radius:16px;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:14px;text-align:center;padding:12px}
.prod .bdg{position:absolute;top:10px;left:10px;background:var(--jaune);color:var(--ink);font-weight:800;font-size:10px;letter-spacing:.06em;text-transform:uppercase;border-radius:99px;padding:5px 12px}
.prod h3{font-size:20px}
.prod .desc{font-size:16px;color:var(--mut);font-weight:500;margin:0}
.prod .caps{font-size:14px;color:var(--mut);font-weight:600;margin:0}
.prod .intens{font-size:14px;color:var(--mut);font-weight:600;display:flex;align-items:center;gap:8px}
.disc{margin-top:auto;border:1.5px solid var(--vert);color:var(--vert);background:transparent;text-align:center;font-weight:800;font-size:14px;border-radius:12px;padding:12px;min-height:44px;display:flex;align-items:center;justify-content:center;transition:background .15s,color .15s}
.proda:hover .disc{background:var(--jaune);color:var(--ink);border-color:var(--jaune)}
.contenu .tubes{text-align:center;margin-top:22px;font-weight:700;font-size:16px;color:var(--vert)}
/* EN BREF */
.enbref{background:var(--blanc);text-align:center}
.enbref .kick{color:var(--mut)}
.enbref h2{font-size:clamp(24px,3vw,32px);color:var(--vert)}
.enbref .bigbeans{margin-top:20px;display:flex;justify-content:center;align-items:center;gap:10px}
.enbref .bigbeans .beans svg{width:24px;height:24px}
.enbref .bigbeans b{font-size:20px;color:var(--vert)}
/* BLOCS PARTAGÉS — COMMENT ÇA MARCHE (identique accueil + cadres photo sur fiches) */
.steps{background:var(--blanc)}
.steps h2{font-size:clamp(26px,3.6vw,40px);text-align:center}
.steps .kick{text-align:center;color:var(--vert)}
.steps .grid{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:16px;margin-top:34px;align-items:stretch;max-width:1120px;margin-left:auto;margin-right:auto}
.starrow{display:flex;align-items:center;justify-content:center;padding:0 2px}
.steps .st{background:var(--creme);border-radius:18px;padding:22px 20px;text-align:center}
.steps .ic{width:52px;height:52px;border-radius:50%;background:var(--vert);color:#fff;font-size:19px;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 12px}
.steps .st b{display:block;font-size:16px;margin-bottom:6px}
.steps .st span{font-size:16px;color:#16204a}
.steps .st a{display:inline-block;font-size:14px;font-weight:700;color:var(--vert);margin-top:8px;text-decoration:underline;text-underline-offset:3px}
.steps-fiche{background:var(--creme)}
.steps-fiche .st{background:#fff;box-shadow:0 2px 10px rgba(15,23,56,.06)}
.steps-fiche .stph{position:relative;aspect-ratio:4/3;background:var(--creme);border:2px dashed var(--line);border-radius:14px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:13px;text-align:center;padding:10px;margin:0 0 34px}
.steps-fiche .stph .ic{position:absolute;left:50%;bottom:-26px;transform:translateX(-50%);margin:0}
/* BLOCS PARTAGÉS — ET LA CAPSULE, ELLE FINIT OÙ ? (identique accueil, sans bouton sur fiches) */
.comp{background:var(--vert);color:#fff;text-align:center}
.comp .kick{color:var(--jaune)}
.comp h2{font-size:clamp(28px,3.6vw,40px);margin:0 auto}
.compvis{margin:26px auto 0;width:min(420px,100%);height:160px;border:2px dashed rgba(255,255,255,.4);border-radius:18px;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.75);font-size:14px;font-weight:600}
.vs2{display:grid;grid-template-columns:.85fr 1.2fr .95fr;gap:4px;margin-top:34px;text-align:left;max-width:960px;margin-left:auto;margin-right:auto}
.v2h{font-weight:900;text-transform:uppercase;letter-spacing:.08em;padding:16px 18px;font-size:15px;border-radius:14px 14px 0 0}
.v2h.cg{background:var(--jaune);color:var(--ink);font-size:19px;position:relative}
.v2h.alu{background:rgba(255,255,255,.14);color:rgba(255,255,255,.65);font-size:14px}
.v2sub{display:block;font-size:14px;font-weight:700;letter-spacing:.02em;text-transform:none;margin-top:4px;cursor:help;position:relative}
.v2pop{display:none;position:absolute;top:calc(100% + 8px);left:0;z-index:5;width:250px;background:#fff;color:var(--ink);font-size:14px;font-weight:600;line-height:1.45;border-radius:12px;padding:12px 14px;box-shadow:0 14px 34px rgba(0,0,0,.3);text-align:left}
.v2sub:hover .v2pop,.v2sub:focus .v2pop{display:block}
.v2l{font-size:14px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.75);display:flex;align-items:center;padding:14px 6px 14px 0}
.v2c{padding:16px 18px;font-size:15px;line-height:1.45}
.v2c.cg{background:rgba(255,210,63,.14);color:#fff;font-weight:700}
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
.logoslot{background:#f4f2ea;border-radius:12px;width:150px;height:40px;flex:none}
.logomarq{overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.logotrack{display:flex;gap:72px;width:max-content;animation:cglogo 32s linear infinite}
@keyframes cglogo{to{transform:translateX(calc(-50% - 36px))}}
.conf-more{margin-top:26px}
/* BLOCS PARTAGÉS — AVIS (aperçu : trois cartes vides pointillées) */
.avis{background:var(--sable)}
.avis h2{font-size:clamp(26px,3.6vw,40px);text-align:center}
.avis .kick{text-align:center;color:var(--vert)}
.avis .notebig{display:flex;justify-content:center;gap:10px;align-items:center;margin-top:14px;font-weight:700;font-size:16px;color:var(--vert)}
.avis .notebig .st{color:#f5a623;letter-spacing:2px}
.avisgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px}
.avislot{background:#fff;border:2px dashed var(--line);border-radius:16px;min-height:150px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:14px;box-shadow:0 2px 10px rgba(15,23,56,.05)}
/* BLOCS PARTAGÉS — ABONNEMENT VERSION COMPACTE (fiches) */
.aboc{background:var(--vert3);color:var(--creme)}
.aboc .kick{color:var(--jaune)}
.aboc h2{font-size:clamp(26px,3.6vw,40px)}
.abocgrid{display:grid;grid-template-columns:55fr 45fr;gap:44px;align-items:start;max-width:1120px;margin:0 auto}
.aboc .avt{display:flex;flex-direction:column;gap:24px;margin-top:30px}
.aboc .av{display:flex;gap:14px;align-items:flex-start;font-size:16px;color:#fff;font-weight:400}
.aboc .av b{color:var(--jaune);font-size:18px;font-weight:800}
.aboc .avic{width:40px;height:40px;flex:none;border-radius:50%;background:var(--jaune);display:flex;align-items:center;justify-content:center}
.aboc .avic svg{width:20px;height:20px}
.abocard2{background:#fff;color:var(--ink);border-radius:20px;padding:26px;display:flex;flex-direction:column;gap:12px;box-shadow:0 18px 40px rgba(15,23,56,.3)}
.abocard2 .pill5{align-self:flex-start;background:var(--jaune);color:var(--vert);font-weight:900;font-size:clamp(30px,4vw,40px);border-radius:14px;padding:6px 18px;line-height:1}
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
.histoire .numslot{width:96px;height:64px;border:2px dashed rgba(255,248,236,.45);border-radius:12px}
.histoire .ph{background:var(--vert2);display:flex;align-items:center;justify-content:center;color:rgba(255,248,236,.7);font-size:14px;text-align:center;padding:24px;font-weight:600}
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
.tile{display:flex;flex-direction:column;gap:10px;background:#fff;border-radius:18px;padding:24px;box-shadow:0 2px 12px rgba(15,23,56,.08);text-decoration:none;color:inherit}
.tile .tp{width:100%;aspect-ratio:4/3;background:var(--creme);border:2px dashed var(--line);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:14px;color:var(--mut);text-align:center;padding:8px}
.tile b{display:block;font-size:20px}
.tile .lnk{margin-top:auto}
/* NEWSLETTER + FOOTER */
.nws{background:var(--jaune);color:var(--vert);padding:64px 20px}
.nws .in{max-width:760px;margin:0 auto;text-align:center}
.nws h2{font-size:clamp(24px,3.2vw,36px);margin-bottom:10px}
.nws .sub{font-size:16px;font-weight:500;margin-bottom:24px}
.nws form{display:flex;gap:10px;max-width:520px;margin:0 auto}
.nws input{flex:1;background:#fff;border:2px solid var(--vert);border-radius:12px;padding:12px 16px;color:var(--ink);font-family:inherit;font-size:15px;min-height:48px;min-width:0}
.nws button{border:none;background:var(--vert);color:#fff;font-weight:800;font-size:14px;border-radius:12px;padding:12px 22px;min-height:48px;cursor:pointer;font-family:inherit;white-space:nowrap}
.nws .petit{margin-top:14px;font-size:14px;font-weight:500;color:rgba(30,42,94,.8)}
footer{background:var(--vert3);color:#9aa3c7;padding:72px 20px 48px}
.fcols{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;max-width:1120px;margin:0 auto;font-size:14px}
.fcol summary{cursor:default;list-style:none;color:var(--creme);font-weight:700;font-size:15px;margin-bottom:12px;padding:0;display:flex;justify-content:space-between;align-items:center}
.fcol summary::-webkit-details-marker{display:none}
.fc-b span{display:block;margin-bottom:6px;cursor:pointer;line-height:1.5}
.payt{max-width:1120px;margin:40px auto 10px;font-size:14px;font-weight:700;color:#9aa3c7;text-transform:uppercase;letter-spacing:.1em}
.pay{max-width:1120px;margin:0 auto;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.pay svg{height:24px;width:auto;display:block}
.legal{max-width:1120px;margin:26px auto 0;padding-top:18px;font-size:14px;line-height:1.7}
/* BARRE D'ACHAT COLLANTE MOBILE */
.stickybuy{display:none;position:fixed;left:0;right:0;bottom:0;z-index:40;background:#fff;border-top:1px solid var(--line);padding:10px 16px;align-items:center;gap:12px;box-shadow:0 -6px 20px rgba(15,23,56,.12)}
.stickybuy .sb-p{font-weight:900;font-size:18px;color:var(--vert);flex:none}
.stickybuy .addbtn{margin:0;font-size:15px;padding:12px 16px}
@media(max-width:900px){.stickybuy{display:flex}}
/* PANIER / MINI-PANIER */
.cgbar-msg{font-size:15px;font-weight:700;color:var(--ink);margin-bottom:8px}
.cgbar-track{height:10px;border-radius:99px;background:var(--line);overflow:hidden}
.cgbar-fill{height:100%;background:var(--jaune);border-radius:99px;transition:width .3s ease}
.cgbar-modes{display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:13px;color:var(--mut);flex-wrap:wrap}
.cgmini{position:fixed;inset:0;z-index:50;display:none}
.cgmini.open{display:block}
.cgmini-bg{position:absolute;inset:0;background:rgba(15,23,56,.45)}
.cgmini-panel{position:absolute;top:0;right:0;bottom:0;width:min(420px,92vw);background:var(--creme);padding:20px;overflow-y:auto;display:flex;flex-direction:column;gap:16px}
.cgmini-head{display:flex;justify-content:space-between;align-items:center}
.cgmini-head b{font-size:20px}
.cgmini-x{border:none;background:transparent;font-size:26px;cursor:pointer;color:var(--ink);min-width:44px;min-height:44px}
.cgline{display:flex;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:8px}
.cgline-i{flex:1;font-weight:700;font-size:15px}
.cgline-abo{display:inline-block;background:var(--jaune);color:var(--vert);font-size:11px;font-weight:800;border-radius:99px;padding:2px 8px;margin-left:6px;text-transform:uppercase}
.cgline-q{display:flex;align-items:center;gap:8px;font-weight:700}
.cgline-q button{width:30px;height:30px;border:1px solid var(--line);background:#fff;border-radius:8px;cursor:pointer;font-size:16px}
.cgline-t{font-weight:800;font-size:15px;white-space:nowrap}
.cgmini-empty{color:var(--mut);font-size:15px}
.cgsugg b{display:block;font-size:15px;margin-bottom:8px}
.cgsugg-item{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;border-radius:12px;padding:10px 14px;margin-bottom:8px;font-size:15px;font-weight:600}
.cgsugg-add{border:1.5px solid var(--vert);background:transparent;color:var(--vert);font-weight:800;font-size:13px;border-radius:99px;padding:8px 14px;min-height:44px;cursor:pointer;font-family:inherit;white-space:nowrap}
.cgmini-foot{margin-top:auto;border-top:1px solid var(--line);padding-top:14px}
.cgmini-total{display:flex;justify-content:space-between;font-size:17px;margin-bottom:12px}
@media(prefers-reduced-motion:reduce){.cgbar-fill{transition:none}.logotrack{animation:none}}
@media(max-width:900px){
section{padding:64px 16px}
nav{display:none}
.menubtn{display:inline-flex}
.hdr-r .pill:not(.solid){display:none}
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
.fcol{border-bottom:1px solid rgba(255,248,236,.15)}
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
    ? '<div class="th th-video" aria-label="Vidéo"><span class="play"><svg viewBox="0 0 24 24" fill="none" stroke="#5d6280" stroke-width="1.75"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="#5d6280" stroke="none"/></svg></span></div>'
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
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="#1e2a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
  s += '<ul class="puces">' + puces.map((x) => "<li>" + check + "<span>" + x + "</span></li>").join("") + "</ul>";
  const unit = p.prix != null ? ' data-unit="' + p.prix + '"' : "";
  const btnLabel = p.prix != null ? "Ajouter au panier — " + fmt(p.prix) : "Ajouter au panier";
  s += '<div class="qtyrow"><span class="qty"><button type="button" data-q="-1" aria-label="Retirer un">−</button><span id="qv">1</span><button type="button" data-q="1" aria-label="Ajouter un">+</button></span>' +
       '<button type="button" class="addbtn" id="addmain" data-slug="' + p.slug + '"' + unit + ">" + btnLabel + "</button></div>";
  if (p.type_fiche !== "accessoire")
    s += '<p class="compat-note">Pour machines Nespresso® Original. Incompatible avec Vertuo. Un doute ? <a href="faq.html">Guide de compatibilité →</a></p>';
  if (p.type_fiche === "pack" || p.type_fiche === "cafe")
    s += '<div class="abo-note"><a href="abonnement.html">Composez votre abonnement</a>&nbsp;: −5&nbsp;%, livraison offerte dès 10&nbsp;tubes.</div>';
  s += '<div class="ship2"><div><svg viewBox="0 0 24 24" fill="none" stroke="#1e2a5e" stroke-width="1.75" stroke-linecap="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>Expédié sous 48 h ouvrées</div>' +
       '<div><svg viewBox="0 0 24 24" fill="none" stroke="#1e2a5e" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>Livraison offerte dès 39 € en point relais, dès 45 € à domicile</div></div>';
  return s;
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

const QR = '<section class="qr"><div class="wrap"><span class="kick">FAQ</span><h2>Les questions qu\'on nous pose.</h2>' +
  '<div class="qrtiles">' +
  '<div class="qtile"><b>Compatible avec ma machine ?</b><p>Oui, avec toutes les machines Nespresso® Original (hors Vertuo).</p></div>' +
  '<div class="qtile"><b>Comment la composter ?</b><p>Au composteur de jardin, marc compris. Rien à séparer.</p></div>' +
  '<div class="qtile"><b>Pas de composteur ?</b><p>Composteur partagé, ou ordures ménagères. Jamais dans la nature.</p></div>' +
  '<div class="qtile"><b>Et la livraison ?</b><p>Offerte dès 39 € en point relais, dès 45 € à domicile.</p></div>' +
  '</div><div class="more"><a class="lnk" href="faq.html">Toutes les questions →</a><br><span class="mc">Une question ? <a class="lnk" href="mailto:contact@cafegraal.fr">contact@cafegraal.fr</a></span></div></div></section>';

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
    body += QR.replace('<section class="qr">', '<section class="qr" style="background:var(--creme)">');
    body += pourAller([
      { href: "da-home-15.html", vis: "Visuel cafés — à venir", nom: "Nos cafés" },
      { href: "pack-decouverte.html", vis: "Visuel pack — à venir", nom: "Le pack découverte" }], "blanc");
  } else {
    if (p.type_fiche === "pack") {
      body += '<section class="contenu"><div class="wrap"><span class="kick">Ce que contient le pack</span><h2>Cinq cafés à découvrir.</h2>' +
        '<div class="prods">' + p.custom.produits_du_pack.map((s) => cafeCard(s, true)).join("") + "</div>" +
        '<p class="tubes">5 tubes · 50 capsules</p></div></section>';
    }
    if (p.type_fiche === "cafe" && (p.custom.intensite || p.custom.notes_degustation || p.custom.composition)) {
      body += '<section class="enbref"><div class="wrap"><span class="kick">En bref</span><h2>' + p.titre + ', en quelques mots.</h2>' +
        (p.custom.intensite ? '<div class="bigbeans">' + beans(p.custom.intensite) + "<b>" + p.custom.intensite + "/14</b></div>" : "") +
        (p.custom.notes_degustation ? "<p>" + p.custom.notes_degustation + "</p>" : "") +
        (p.custom.composition ? "<p>" + p.custom.composition + "</p>" : "") +
        "</div></section>";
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
    body += QR;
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
