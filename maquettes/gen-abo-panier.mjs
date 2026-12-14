import fs from "fs";
const DEFS = '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="bgf"><stop offset="50%" stop-color="#33222a"/><stop offset="50%" stop-color="#ecdfd6"/></linearGradient></defs></svg>';

const IC_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>';
const IC_BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 13H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
const HEADER = '<div class="promo">Livraison offerte dès <b>39&nbsp;€</b> en point relais · dès <b>45&nbsp;€</b> à domicile · −5&nbsp;% avec l\'abonnement</div>' +
'<header><div class="logo"><a href="da-home-15.html">Cafegraal<i>.</i></a></div>' +
'<nav><a href="da-home-15.html">Nos cafés</a><a href="pack-decouverte.html">Pack découverte</a><a href="abonnement.html">Abonnement</a><a href="hotels-et-pros.html">Hôtels &amp; pros</a></nav>' +
'<div class="hdr-r"><span class="hdic" role="button" tabindex="0" aria-label="Mon compte">' + IC_USER + '</span>' +
'<a class="hdic" href="panier.html" data-cgopen aria-label="Panier">' + IC_BAG + '<span class="cg-cart-count" style="display:none">0</span></a>' +
'<button class="menubtn" aria-expanded="false" aria-controls="mmenu">MENU</button></div></header>' +
'<div class="mmenu" id="mmenu"><a href="da-home-15.html">Nos cafés</a><a href="pack-decouverte.html">Pack découverte</a><a href="abonnement.html">Abonnement</a><a href="hotels-et-pros.html">Hôtels &amp; pros</a><span>Compte</span></div>';

const FOOTER = '<div class="nws"><div class="in"><h2>−10&nbsp;% sur votre première commande.</h2>' +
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

const MENUJS = `var mb=document.querySelector('.menubtn'),mm=document.getElementById('mmenu');
if(mb){mb.addEventListener('click',function(){var o=mm.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');});}`;

/* ============ PAGE ABONNEMENT ============ */
const ABO_CSS = `
.abo-hero{background:var(--creme);text-align:center;padding:64px 20px 40px}
.abo-hero h1{font-size:clamp(30px,4.4vw,48px);color:var(--vert)}
.abo-hero p{font-size:18px;color:var(--mut);margin-top:10px}
.abo-main{background:var(--creme);padding:0 20px 80px}
.abo-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:28px;max-width:1120px;margin:0 auto;align-items:start}
.aboline{display:grid;grid-template-columns:76px 1fr auto;gap:14px;align-items:center;background:#fff;border-radius:18px;padding:16px;box-shadow:0 2px 10px rgba(26,17,22,.06);margin-bottom:12px}
.aboline .av{width:76px;height:76px;background:var(--creme);border:2px dashed var(--line);border-radius:12px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:11px;text-align:center;padding:4px}
.aboline .nm b{display:block;font-size:17px;color:var(--ink)}
.aboline .nm .bdg{display:inline-block;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--ink);font-weight:800;font-size:10px;letter-spacing:.06em;text-transform:uppercase;border-radius:99px;padding:3px 10px;margin-left:6px;vertical-align:middle}
.aboline .intens{display:flex;align-items:center;gap:6px;margin-top:4px;font-size:13px;color:var(--mut);font-weight:600}
.aboline .intens svg{width:14px;height:14px}
.abosel{display:flex;align-items:center;gap:8px}
.abosel button{width:40px;min-height:44px;border:1.5px solid var(--line);background:#fff;border-radius:10px;font-size:20px;cursor:pointer;color:var(--ink)}
.abosel span{min-width:64px;text-align:center;font-weight:700;font-size:15px}
.counter{display:flex;align-items:center;gap:14px;margin:22px 0}
.counter b{font-size:18px;color:var(--vert);white-space:nowrap}
.counter .track{flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden}
.counter .fill{height:100%;width:0;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);border-radius:99px;transition:width .25s ease}
.counter-msg{font-size:15px;color:var(--mut);font-weight:600;margin-bottom:16px}
.abocard{background:#fff;border-radius:20px;padding:26px;box-shadow:0 8px 30px rgba(26,17,22,.12);position:sticky;top:96px;display:flex;flex-direction:column;gap:12px}
.abocard .pill5{align-self:flex-start;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);color:var(--vert);font-weight:900;font-size:clamp(30px,4vw,40px);border-radius:14px;padding:6px 18px;line-height:1}
.abocard b{font-size:18px}
.abocard .sub{font-size:15px;color:var(--mut);font-weight:600}
.abocard select{border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;font-family:inherit;font-size:15px;min-height:48px;background:#fff;color:var(--ink)}
.abocard .total{display:flex;justify-content:space-between;font-size:17px;font-weight:800;border-top:1px solid var(--line);padding-top:14px}
.abocard .btn:disabled{opacity:.45;cursor:not-allowed}
.abo-avt{background:var(--blanc)}
.abo-avt .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:26px}
.abo-avt h2{font-size:clamp(24px,3vw,32px);color:var(--vert);text-align:center}
.abo-av{background:#fff;border-radius:18px;padding:26px 22px;box-shadow:0 2px 10px rgba(26,17,22,.06);font-size:16px}
.abo-av b{display:block;font-size:17px;color:var(--vert);margin:12px 0 6px}
.abo-av .ic{width:44px;height:44px;border-radius:50%;background:linear-gradient(90deg,#f2b8c6,#f5d9c9);display:flex;align-items:center;justify-content:center}
.abo-av .ic svg{width:22px;height:22px}
.abo-faq{background:var(--creme)}
.abo-faq .wrap{max-width:820px}
.abo-faq h2{font-size:clamp(24px,3vw,32px);color:var(--vert);margin-bottom:18px}
@media(max-width:900px){.abo-grid{grid-template-columns:1fr}.abocard{position:static}.abo-avt .grid{grid-template-columns:1fr}.aboline{grid-template-columns:64px 1fr}.aboline .av{width:64px;height:64px}.abosel{grid-column:1/-1}}
`;

const cafelist = ["louxor", "roma", "amazone", "pompei", "atlantide"];
const ABO_JS = MENUJS + `
var Q={louxor:0,roma:0,amazone:0,pompei:0,atlantide:0};
function bns(v){var f=Math.floor(v/2),h=v%2===1,s='';for(var i=0;i<7;i++){var fl='#ecdfd6',st='#cbb3a6';if(i<f){fl='#33222a';st='#fbf4f1';}if(i===f&&h){fl='url(#bgf)';}s+='<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="6.5" ry="7.5" fill="'+fl+'"/><path d="M8 1.5 Q6.2 8 8 14.5" stroke="'+st+'" stroke-width="1" fill="none"/></svg>';}return s;}
function tubes(){return Object.keys(Q).reduce(function(a,k){return a+Q[k];},0);}
function upd(){
  var t=tubes(),btn=document.getElementById('abobtn'),msg=document.getElementById('abomsg');
  document.getElementById('abocount').textContent=t+' / 10 tubes';
  document.getElementById('abofill').style.width=Math.min(100,t*10)+'%';
  var total=Math.round(t*3.99*0.95*100)/100;
  document.getElementById('abototal').textContent=total.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
  if(t<10){btn.disabled=true;msg.textContent='Il vous manque '+(10-t)+' tube'+((10-t)>1?'s':'')+' pour démarrer.';}
  else{btn.disabled=false;msg.textContent='Votre abonnement est prêt.';}
}
document.querySelectorAll('.abosel button').forEach(function(b){b.addEventListener('click',function(){
  var k=b.getAttribute('data-k'),d=parseInt(b.getAttribute('data-d'),10);
  Q[k]=Math.min(10,Math.max(0,Q[k]+d));
  document.getElementById('q-'+k).textContent=Q[k]+' tube'+(Q[k]>1?'s':'');
  upd();});});
document.getElementById('abobtn').addEventListener('click',function(){
  Object.keys(Q).forEach(function(k){if(Q[k]>0){CGCart.add(k,Q[k],'abonnement');}});
  CGCart.openMini();});
upd();
`;

const aboRows = cafelist.map((s) => {
  return '<div class="aboline"><div class="av">Visuel — à venir</div>' +
    '<div class="nm"><span data-nm="' + s + '"></span><span class="intens" data-beans="' + s + '"></span></div>' +
    '<div class="abosel"><button type="button" data-k="' + s + '" data-d="-1" aria-label="Retirer un tube">−</button><span id="q-' + s + '">0 tube</span><button type="button" data-k="' + s + '" data-d="1" aria-label="Ajouter un tube">+</button></div></div>';
}).join("");

const aboInit = `Object.keys(PRODUITS).forEach(function(k){var p=PRODUITS[k];var nm=document.querySelector('[data-nm="'+k+'"]');if(nm){nm.innerHTML='<b>'+p.titre+'</b>'+(p.custom.macaron?'<span class="bdg">'+p.custom.macaron+'</span>':'');}var bn=document.querySelector('[data-beans="'+k+'"]');if(bn){bn.innerHTML=bns(p.custom.intensite)+'<span>'+p.custom.intensite+'/14</span>';}});`;

const ABO = '<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>Composez votre abonnement — Cafegraal</title>\n' +
'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">\n' +
'<link rel="stylesheet" href="fiche.css">\n<style>' + ABO_CSS + '</style>\n</head>\n<body>\n' + DEFS + HEADER +
'<section class="abo-hero"><h1>Composez votre abonnement.</h1><p>Vos capsules compostables, livrées sans y penser.</p></section>' +
'<section class="abo-main"><div class="abo-grid"><div>' + aboRows +
'<div class="counter"><b id="abocount">0 / 10 tubes</b><div class="track"><div class="fill" id="abofill"></div></div></div>' +
'<p class="counter-msg" id="abomsg">Il vous manque 10 tubes pour démarrer.</p></div>' +
'<div class="abocard"><span class="pill5">−5&nbsp;%</span><b>Dès 10 tubes par livraison, soit 100 capsules</b>' +
'<span class="sub">Livraison offerte, en point relais comme à domicile</span>' +
'<span class="sub">Soit 0,38&nbsp;€ la capsule</span>' +
'<select aria-label="Fréquence de livraison"><option>Toutes les 2 semaines</option><option selected>Toutes les 4 semaines</option><option>Toutes les 6 semaines</option></select>' +
'<div class="total"><span>Total par livraison</span><span id="abototal">0,00 €</span></div>' +
'<span class="sub">Sans engagement : modifiez, mettez en pause ou arrêtez à tout moment.</span>' +
'<button type="button" class="btn" id="abobtn" disabled>Lancer mon abonnement</button></div>' +
'</div></section>' +
'<section class="abo-avt"><div class="wrap"><h2>Pourquoi s\'abonner ?</h2><div class="grid">' +
'<div class="abo-av"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#33222a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h12v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z"/><path d="M16 9h2a3 3 0 0 1 0 6h-2"/></svg></span><b>Vous choisissez</b>Vos cafés préférés, en mélange libre, quand vous voulez.</div>' +
'<div class="abo-av"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#33222a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg></span><b>Nous livrons</b>À votre rythme, en point relais ou à domicile.</div>' +
'<div class="abo-av"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#33222a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="10" width="12" height="8" rx="4"/></svg></span><b>Vous gardez la main</b>Modifiez, mettez en pause ou arrêtez à tout moment.</div>' +
'</div></div></section>' +
'<section class="abo-faq"><div class="wrap"><h2>Les questions de l\'abonnement.</h2>' +
'<details class="acc"><summary>Comment fonctionne l\'abonnement ?</summary><div class="ans"><p>L\'abonnement démarre à 10 tubes (100 capsules) par livraison. Vous choisissez vos cafés, en mélange libre, et votre rythme. Vous bénéficiez de 5 % de remise et de la livraison offerte, en point relais comme à domicile.</p></div></details>' +
'<details class="acc"><summary>Puis-je modifier, mettre en pause ou arrêter mon abonnement ?</summary><div class="ans"><p>Oui, à tout moment, sans engagement.</p></div></details>' +
'</div></section>' +
FOOTER +
'\n<script src="produits-data.js"></scr' + 'ipt>\n<script src="panier.js"></scr' + 'ipt>\n<script>' + ABO_JS + aboInit + '</scr' + 'ipt>\n</body>\n</html>\n';

fs.writeFileSync("abonnement.html", ABO);
console.log("généré : abonnement.html", ABO.length);

/* ============ PAGE PANIER ============ */
const PAN_CSS = `
.panier{background:var(--creme);padding:64px 20px 80px}
.panier .wrap{max-width:820px;margin:0 auto}
.panier h1{font-size:clamp(30px,4vw,44px);color:var(--vert);margin-bottom:24px}
.panier .barbox{background:#fff;border-radius:18px;padding:22px;box-shadow:0 2px 10px rgba(26,17,22,.06);margin-bottom:22px}
.panier .lines{background:#fff;border-radius:18px;padding:14px 22px;box-shadow:0 2px 10px rgba(26,17,22,.06)}
.panier .empty{color:var(--mut);font-size:16px;padding:14px 0}
.panier .tot{display:flex;justify-content:space-between;font-size:20px;font-weight:900;color:var(--vert);padding:16px 4px 0}
.panier .suggbox{margin-top:22px}
.panier .suggbox b{display:block;font-size:17px;margin-bottom:10px}
.panier .actions{margin-top:24px;display:flex;gap:14px;flex-wrap:wrap}
.panier .note{font-size:14px;color:var(--mut);margin-top:16px}
`;

const PAN_JS = MENUJS + `
window.cgRenderPanier=function(){
  var l=CGCart.lines(),t=CGCart.totals();
  var box=document.getElementById('panlines');
  if(!l.length){box.innerHTML='<p class="empty">Votre panier est vide.</p>';}
  else{box.innerHTML=l.map(function(x){return CGCart.lineHTML(x);}).join('');}
  document.getElementById('pantotal').textContent=CGCart.fmt(t.total);
  document.getElementById('pancmd').textContent='Commander • '+CGCart.fmt(t.total);
  var barEl=document.getElementById('panbar');
  var s=CGCart.shipState(t.total,t.abo);
  barEl.innerHTML='<div class="cgbar-msg">'+s.msg+'</div>'+
    '<div class="cgbar-track" role="progressbar" aria-valuenow="'+s.pct+'" aria-valuemin="0" aria-valuemax="100" aria-label="Progression vers la livraison offerte"><div class="cgbar-fill" style="width:'+s.pct+'%"></div></div>';
  var sg=CGCart.suggestions(),sb=document.getElementById('pansugg');
  sb.innerHTML=sg.length?'<b>Complétez votre commande</b>'+sg.map(function(k){var p=PRODUITS[k];
    return '<div class="cgsugg-item"><span>'+p.titre+'</span><button type="button" class="cgsugg-add" onclick="CGCart.add(&quot;'+k+'&quot;,1);CGCart.refresh()">Ajouter — '+CGCart.fmt(p.prix)+'</button></div>';}).join(''):'';
};
document.addEventListener('DOMContentLoaded',function(){window.cgRenderPanier();});
`;

const PAN = '<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>Panier — Cafegraal</title>\n' +
'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">\n' +
'<link rel="stylesheet" href="fiche.css">\n<style>' + PAN_CSS + '</style>\n</head>\n<body>\n' + HEADER +
'<section class="panier"><div class="wrap"><h1>Votre panier.</h1>' +
'<div class="barbox" id="panbar"></div>' +
'<div class="lines" id="panlines"></div>' +
'<div class="tot"><span>Sous-total</span><span id="pantotal">0,00 €</span></div>' +
'<div class="suggbox" id="pansugg"></div>' +
'<div class="actions"><span class="btn" id="pancmd" role="button" tabindex="0">Commander • 0,00 €</span><a class="lnk" href="da-home-15.html">Continuer mes achats</a></div>' +
'<p class="note">Panier de démonstration : les articles sont conservés dans votre navigateur uniquement. La réduction abonnement (−5 %) est appliquée sur les lignes d\'abonnement.</p>' +
'</div></section>' +
FOOTER +
'\n<script src="produits-data.js"></scr' + 'ipt>\n<script src="panier.js"></scr' + 'ipt>\n<script>' + PAN_JS + '</scr' + 'ipt>\n</body>\n</html>\n';

fs.writeFileSync("panier.html", PAN);
console.log("généré : panier.html", PAN.length);
