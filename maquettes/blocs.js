/* BLOCS PARTAGÉS CAFEGRAAL — source unique des sections réutilisées.
   Utilisé par l'accueil (da-home-15.html, injection à l'identique via
   les marqueurs data-cgbloc) et par le générateur de fiches
   (generer-fiches.mjs, qui inline le même HTML à la génération).
   Aucune copie : modifier un bloc ici le modifie partout. */
const CG_BLOCS = {

  /* ILS NOUS FONT CONFIANCE — variant "home" (5 slots fixes) / "fiche" (bande défilante, 6 slots, aperçu) */
  confiance: function (variant) {
    if (variant === "home") {
      return '<section class="confiance"><div class="wrap">\n' +
        '<span class="kick">Ils nous font confiance</span>\n' +
        '<p class="cf-sub">Des milliers de personnes à travers le monde ont déjà goûté nos cafés à l\'hôtel. Pourquoi pas vous&nbsp;?</p>\n' +
        '<div class="logos" data-logoslots>\n' +
        '<div class="logoslot"></div><div class="logoslot"></div><div class="logoslot"></div><div class="logoslot"></div><div class="logoslot"></div>\n' +
        '</div>\n' +
        '<div class="conf-more"><a class="lnk">Découvrir l\'offre Hôtels &amp; pros →</a></div>\n' +
        '</div></section>';
    }
    const slots = '<div class="logoslot"></div>'.repeat(6);
    return '<section class="confiance" data-apercu><div class="wrap">\n' +
      '<span class="kick">Ils nous font confiance</span>\n' +
      '<p class="cf-sub">Des milliers de personnes à travers le monde ont déjà goûté nos cafés à l\'hôtel. Pourquoi pas vous&nbsp;?</p>\n' +
      '<div class="logomarq" aria-hidden="true"><div class="logotrack">' + slots + slots + '</div></div>\n' +
      '<div class="conf-more"><a class="lnk">Découvrir l\'offre Hôtels &amp; pros →</a></div>\n' +
      '</div></section>';
  },

  /* COMMENT ÇA MARCHE — variant "home" (texte de l'accueil, inchangé) / "fiche" (cadres photo 4:3 + rond numéroté) */
  ccm: function (variant) {
    const arrow = '<div class="starrow"><svg width="40" height="20" viewBox="0 0 40 20" fill="none"><path d="M2 10h34M28 3l8 7-8 7" stroke="#1e2a5e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>';
    const steps = [
      ["1", "Préparez votre café", "Insérez la capsule dans votre machine, comme d'habitude.", "Photo — capsule dans la machine", ""],
      ["2", "Déjetez la capsule au compost", "Elle part directement dans votre composteur, marc de café inclus.", "Photo — la tasse servie", ""],
      ["3", "Elle se composte", "La capsule se décompose avec vos déchets organiques, chez vous.", "Photo — la capsule au composteur", '<br><a>Pas de composteur&nbsp;? Pas de panique, on vous explique quoi faire.</a>']
    ];
    if (variant === "home") {
      return '<section class="steps"><div class="wrap">\n' +
        '<span class="kick">Comment ça marche</span>\n' +
        '<h2>Composter une capsule, c\'est simple.</h2>\n' +
        '<p class="sub2">Trois gestes, et votre café termine sa vie dans le bon bac.</p>\n' +
        '<div class="grid">\n' +
        '<div class="st"><div class="ic">1</div><b>Préparez votre café</b><span>Insérez la capsule dans votre machine, comme d\'habitude.</span></div>\n' +
        arrow + '\n' +
        '<div class="st"><div class="ic">2</div><b>Déjetez la capsule au compost</b><span>Elle part directement dans votre composteur, marc de café inclus.</span></div>\n' +
        arrow + '\n' +
        '<div class="st"><div class="ic">3</div><b>Elle se composte</b><span>La capsule se décompose avec vos déchets organiques, chez vous.</span><br><a>Pas de composteur&nbsp;? Pas de panique, on vous explique quoi faire.</a></div>\n' +
        '</div>\n' +
        '<div class="video">Vidéo à venir</div>\n' +
        '</div></section>';
    }
    const cards = steps.map(function (s) {
      return '<div class="st"><div class="stph">' + s[3] + '<div class="ic">' + s[0] + '</div></div><b>' + s[1] + '</b><span>' + s[2] + '</span>' + s[4] + '</div>';
    });
    return '<section class="steps steps-fiche"><div class="wrap">\n' +
      '<span class="kick">Comment ça marche</span>\n' +
      '<h2>Vous gardez votre machine. Vous changez de capsule.</h2>\n' +
      '<div class="grid">\n' + cards[0] + '\n' + arrow + '\n' + cards[1] + '\n' + arrow + '\n' + cards[2] + '\n</div>\n' +
      '</div></section>';
  },

  /* ET LA CAPSULE, ELLE FINIT OÙ ? — variant "home" (avec bouton) / "fiche" (sans bouton, sans calculateur) */
  fin: function (variant) {
    const table =
      '<div class="compvis">Visuel capsules — à venir</div>\n' +
      '<div class="vs2">\n' +
      '<div class="v2h"></div>\n' +
      '<div class="v2h cg">Compostable<span class="v2sub" tabindex="0">OK Compost HOME · TÜV Austria<span class="v2pop" role="note">Certification de compostabilité à domicile délivrée par TÜV Austria.</span></span></div>\n' +
      '<div class="v2h alu">Capsule aluminium</div>\n' +
      '<div class="v2l">Se composte à la maison</div>\n' +
      '<div class="v2c cg"><span class="ok">✓</span> Oui, dans votre composteur</div>\n' +
      '<div class="v2c alu"><span class="ko">✕</span> Jamais</div>\n' +
      '<div class="v2l">Après la tasse</div>\n' +
      '<div class="v2c cg"><span class="ok">✓</span> Elle part au compost avec le marc</div>\n' +
      '<div class="v2c alu">Elle doit être triée et transportée</div>\n' +
      '<div class="v2l">Dépend du centre de tri&nbsp;?</div>\n' +
      '<div class="v2c cg last"><span class="ok">✓</span> Non</div>\n' +
      '<div class="v2c alu last"><span class="ko">✕</span> Oui</div>\n' +
      '</div>';
    return '<section class="comp"><div class="wrap">\n' +
      '<span class="kick">Après la tasse</span>\n' +
      '<h2>Et la capsule, elle finit où&nbsp;?</h2>\n' + table + '\n' +
      '<div class="vscta">\n' +
      '<p class="byeline">Votre prochaine capsule peut finir <span class="yj">au composteur</span>.</p>\n' +
      (variant === "home" ? '<span class="btn">Changer de capsule</span>\n' : '') +
      '</div>\n' +
      '</div></section>';
  },

  /* NOTRE HISTOIRE — visible en mode aperçu uniquement (carte identique à celle prévue sur l'accueil) */
  histoire: function () {
    return '<section class="histoire" data-apercu><div class="wrap">\n' +
      '<div class="card">\n' +
      '<div class="txt">\n' +
      '<span class="kick">Notre histoire</span>\n' +
      '<h2>Pourquoi on a décidé de s\'engager&nbsp;?</h2>\n' +
      '<div class="nums">\n' +
      '<div class="numslot"></div><div class="numslot"></div><div class="numslot"></div>\n' +
      '</div>\n' +
      '<span class="btn">Découvrir notre histoire</span>\n' +
      '</div>\n' +
      '<div class="ph">Photo des fondateurs — à venir</div>\n' +
      '</div>\n' +
      '</div></section>';
  },

  /* AVIS — mode aperçu : trois cartes vides pointillées */
  avisApercu: function () {
    return '<section class="avis" id="avis" data-apercu><div class="wrap">\n' +
      '<span class="kick">Les avis</span>\n' +
      '<h2>Ils ont changé de capsule. Voici ce qu\'ils en disent.</h2>\n' +
      '<div class="notebig"><span class="st">★★★★★</span><span>9,9/10 · 24 avis vérifiés</span></div>\n' +
      '<div class="avisgrid">\n' +
      '<div class="avislot">Avis à venir</div><div class="avislot">Avis à venir</div><div class="avislot">Avis à venir</div>\n' +
      '</div>\n' +
      '</div></section>';
  },

  /* ABONNEMENT VERSION COMPACTE — fiches uniquement */
  aboCompact: function () {
    const av = function (svg, b, t) {
      return '<div class="av"><span class="avic">' + svg + '</span><div><b>' + b + '</b><br>' + t + '</div></div>';
    };
    return '<section class="aboc"><div class="wrap"><div class="abocgrid">\n' +
      '<div>\n' +
      '<span class="kick">L\'abonnement</span>\n' +
      '<h2>Vos capsules compostables, livrées sans y penser.</h2>\n' +
      '<div class="avt">\n' +
      av('<svg viewBox="0 0 24 24" fill="none" stroke="#1e2a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>', 'À votre rythme', 'Choisissez la fréquence de vos livraisons.') + '\n' +
      av('<svg viewBox="0 0 24 24" fill="none" stroke="#1e2a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>', 'Directement chez vous', 'En point relais ou à domicile.') + '\n' +
      av('<svg viewBox="0 0 24 24" fill="none" stroke="#1e2a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="10" width="12" height="8" rx="4"/></svg>', 'En pause quand vous voulez', 'Modifiez ou arrêtez en un clic, sans engagement.') + '\n' +
      '</div>\n' +
      '</div>\n' +
      '<div class="abocard2">\n' +
      '<span class="pill5">−5&nbsp;%</span>\n' +
      '<b>Dès 10 tubes par livraison, soit 100 capsules</b>\n' +
      '<span class="ab-line">Livraison offerte · Sans engagement · Soit 0,38&nbsp;€ la capsule</span>\n' +
      '<a class="btn" href="abonnement.html">Composer mon abonnement</a>\n' +
      '</div>\n' +
      '</div></div></section>';
  }
};
if (typeof module !== "undefined") { module.exports = CG_BLOCS; }
if (typeof document !== "undefined") {
  document.querySelectorAll("[data-cgbloc]").forEach(function (el) {
    const k = el.getAttribute("data-cgbloc");
    if (k === "confiance-home") el.outerHTML = CG_BLOCS.confiance("home");
    if (k === "ccm-home") el.outerHTML = CG_BLOCS.ccm("home");
    if (k === "fin-home") el.outerHTML = CG_BLOCS.fin("home");
  });
}
