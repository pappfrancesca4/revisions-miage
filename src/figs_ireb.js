// Diagrammes redessinés (SVG / HTML) pour Outils d'ingénierie des besoins (CPRE Foundation Level)
var FIGS = window.FIGS || (window.FIGS = {});
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function W(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' +
      '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="dot"/></marker>' +
      '<marker id="ao" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0L10,5L0,10" class="ln"/></marker></defs>' + body + '</svg>';
  }
  // texte multi-lignes centré ; o = {a:'start'|'middle'|'end', s:taille, b:gras, i:italique, c:classe}
  function T(x, y, s, o) {
    o = o || {}; var lines = String(s).split('\n'), sz = o.s || 12, lh = sz * 1.2, y0 = y - (lines.length - 1) * lh / 2;
    return '<text x="' + x + '" y="' + y0 + '" text-anchor="' + (o.a || 'middle') + '" dominant-baseline="middle" font-size="' + sz + '"' + (o.b ? ' font-weight="700"' : '') + (o.i ? ' font-style="italic"' : '') + (o.c ? ' class="' + o.c + '"' : '') + '>' +
      lines.map(function (l, k) { return '<tspan x="' + x + '" dy="' + (k ? lh : 0) + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
  }
  function B(x, y, w, h, s, o) { o = o || {}; return '<rect class="' + (o.c || 'bx') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r === undefined ? 8 : o.r) + '"/>' + (s ? T(x + w / 2, y + h / 2, s, o) : ''); }
  function A(pts, o) { o = o || {}; return '<polyline class="ln' + (o.d ? ' dash' : '') + (o.dot ? ' dotted' : '') + '" points="' + pts + '"' + (o.both ? ' marker-start="url(#ah)"' : '') + (o.none ? '' : ' marker-end="url(#' + (o.open ? 'ao' : 'ah') + ')"') + '/>'; }
  function D(cx, cy, rx, ry, s, o) { return '<polygon class="bx" points="' + (cx - rx) + ',' + cy + ' ' + cx + ',' + (cy - ry) + ' ' + (cx + rx) + ',' + cy + ' ' + cx + ',' + (cy + ry) + '"/>' + (s ? T(cx, cy, s, o || { s: 10 }) : ''); }
  function start(x, y) { return '<circle class="dot" cx="' + x + '" cy="' + y + '" r="7"/>'; }
  function end(x, y) { return '<circle class="bx" cx="' + x + '" cy="' + y + '" r="9"/><circle class="dot" cx="' + x + '" cy="' + y + '" r="5"/>'; }
  function actor(x, y, s) { return '<circle class="bx" cx="' + x + '" cy="' + (y - 22) + '" r="7"/>' + A(x + ',' + (y - 15) + ' ' + x + ',' + (y + 4), { none: 1 }) + A((x - 12) + ',' + (y - 8) + ' ' + (x + 12) + ',' + (y - 8), { none: 1 }) + A((x - 10) + ',' + (y + 18) + ' ' + x + ',' + (y + 4) + ' ' + (x + 10) + ',' + (y + 18), { none: 1 }) + T(x, y + 32, s, { s: 11 }); }
  function cap(s) { return '<p class="figcap">' + esc(s) + '</p>'; }

  // ---------- Chapitre 5 ----------
  FIGS.f51 = W(560, 380,
    A('70,190 490,190', { d: 1, both: 1 }) + A('280,350 280,34', { both: 1 }) + A('150,320 412,58', { dot: 1, both: 1 }) +
    T(62, 190, 'Linéaire', { a: 'end', b: 1 }) + T(498, 190, 'Itérative', { a: 'start', b: 1 }) + T(440, 178, 'Durée', { i: 1 }) +
    T(280, 22, 'Orientée marché', { b: 1 }) + T(280, 364, 'Spécifique au client', { b: 1 }) + T(268, 110, 'Cible', { a: 'end', i: 1 }) +
    T(140, 334, 'Prescriptif', { b: 1 }) + T(440, 48, 'Exploratoire', { b: 1 }) + T(350, 136, 'Objectif', { a: 'start', i: 1 }) +
    T(120, 212, 'Planification, IE en amont,\nprocessus lourd', { s: 10, c: 'mu' }) + T(430, 212, 'Agile, IE itérative,\nprocessus léger', { s: 10, c: 'mu' }) +
    T(200, 66, 'Vendu comme produit\nou service sur un marché', { s: 10, c: 'mu' }) + T(380, 330, 'Développé pour un client\n(externe ou interne)', { s: 10, c: 'mu' }) +
    T(480, 92, 'Exigences pas connues\nd\'emblée : à explorer', { s: 10, c: 'mu' }) + T(80, 290, 'Les exigences\nservent de contrat', { s: 10, c: 'mu' })
  ) + cap('Figure 5.1 · Les 3 facettes du processus d\'IE (2 instances chacune)');

  FIGS.f52 = W(560, 380,
    '<ellipse class="sh" cx="150" cy="275" rx="125" ry="70"/><ellipse class="sh2" cx="410" cy="275" rx="135" ry="70"/><ellipse class="sh3" cx="415" cy="95" rx="135" ry="70"/>' +
    A('70,190 490,190', { d: 1, both: 1 }) + A('280,350 280,34', { both: 1 }) + A('150,320 412,58', { dot: 1, both: 1 }) +
    T(62, 190, 'Linéaire', { a: 'end' }) + T(498, 190, 'Itérative', { a: 'start' }) + T(280, 22, 'Orientée marché') + T(280, 364, 'Spécifique au client') + T(140, 334, 'Prescriptif') + T(440, 48, 'Exploratoire') +
    T(130, 262, 'Processus\nCONTRACTUEL', { b: 1, s: 13 }) + T(130, 296, 'linéaire · prescriptif\nspécifique client', { s: 10 }) +
    T(430, 262, 'Processus\nPARTICIPATIF', { b: 1, s: 13 }) + T(430, 296, 'itératif · exploratoire\nspécifique client', { s: 10 }) +
    T(445, 92, 'Processus\nAXÉ PRODUIT', { b: 1, s: 13 }) + T(445, 126, 'itératif · exploratoire\norienté marché', { s: 10 })
  ) + cap('Figure 5.2 · Les 3 configurations typiques dans l\'espace des 3 facettes');

  // ---------- Chapitre 6 ----------
  FIGS.f61 = W(600, 290,
    B(14, 8, 572, 128, '', { c: 'sh', r: 6 }) + T(576, 22, 'En cours de développement', { a: 'end', s: 11, i: 1 }) +
    B(14, 158, 286, 120, '', { c: 'sh', r: 6 }) + T(24, 266, 'En production', { a: 'start', s: 11, i: 1 }) +
    start(95, 22) + A('95,29 95,44') +
    B(40, 45, 110, 44, 'Élucidé') + B(175, 45, 110, 44, 'Documenté') + B(310, 45, 110, 44, 'Validé') + B(445, 45, 125, 44, 'En cours de\nconstruction', { s: 11 }) +
    A('150,67 174,67') + A('285,67 309,67') + A('420,67 444,67') +
    A('230,89 230,101 102,101 102,90') + A('365,89 365,110 92,110 92,90') + A('480,89 480,120 82,120 82,90') +
    A('530,89 530,145 225,145 225,187') +
    B(40, 190, 110, 44, 'Sous\nchangement', { s: 11 }) + B(170, 190, 110, 44, 'Implémenté') + B(320, 190, 100, 44, 'Archivé') + B(450, 190, 100, 44, 'Supprimé') + end(574, 212) +
    A('170,212 151,212') + A('40,212 28,212 28,67 39,67') + A('280,212 319,212') + A('370,234 370,252 95,252 95,235') + A('420,212 449,212') + A('550,212 563,212')
  ) + cap('Figure 6.1 · Cycle de vie simplifié d\'une exigence (diagramme d\'état)');

  FIGS.f62 = '<div class="tablewrap"><table class="ftab"><thead><tr><th>Exigence</th><th>Configuration 1 :<br>Production</th><th>Configuration 2 :<br>Test système</th></tr></thead><tbody>' +
    [['R1', 'v2.0', 'v2.0'], ['R2', 'v1.0', 'v1.0'], ['R3', 'v1.2', '—'], ['R4', '—', 'v0.2'], ['R5', 'v2.0', '—'], ['R6', '—', 'v0.1'], ['R7', 'v1.0', 'v1.1'], ['R8', '—', 'v0.2'], ['R9', 'v1.0', 'v1.2']]
      .map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td' + (r[1] === '—' ? ' class="no"' : '') + '>' + r[1] + '</td><td' + (r[2] === '—' ? ' class="no"' : (r[1] !== r[2] ? ' class="hi"' : '')) + '>' + r[2] + '</td></tr>'; }).join('') +
    '</tbody></table></div>' + cap('Figure 6.2 · Deux configurations du même système : chaque exigence y figure dans UNE seule version (ou pas du tout). En surligné : ce qui diffère en test.');

  FIGS.f63 = '<div class="tablewrap"><table class="ftab views"><thead><tr><th class="pj">ID</th><th class="pj">Version</th><th class="pj">Nom</th><th class="pj">Type</th><th>Source</th><th>Difficulté</th></tr></thead><tbody>' +
    [[1, '2.0', 'Calculer', 'Fonctionnel', 'Vente', 3], [2, '1.0', 'Réponse', 'Qualité', 'Vente', 2], [3, '1.2', 'TVA', 'Contrainte', 'Vente', 1], [4, '0.2', 'TVA étrangère', 'Contrainte', 'Vente', 4],
     [5, '2.0', 'Date de livraison', 'Fonctionnel', 'Logistique', 2], [6, '0.1', 'Suivi et traçabilité', 'Fonctionnel', 'Logistique', 5], [7, '1.1', 'Courrier', 'Fonctionnel', 'Logistique', 1], [8, '0.2', 'Routage', 'Fonctionnel', 'Logistique', 4], [9, '1.2', 'Accessibilité', 'Qualité', 'Logistique', 3]]
      .map(function (r) { return '<tr' + (r[4] === 'Vente' ? ' class="sel"' : '') + '>' + r.map(function (c, k) { return '<td' + (k < 4 ? ' class="pj"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
    '<tr class="agg"><td colspan="6">Vue agrégée : Fonctionnel 5 · Qualité 2 · Contrainte 2</td></tr></tbody></table></div>' +
    '<p class="figleg"><span class="lg sel"></span> Vue <b>sélective</b> : seulement les lignes « Vente » &nbsp; <span class="lg pj"></span> Vue <b>projective</b> : seulement 4 colonnes &nbsp; <span class="lg agg"></span> Vue <b>agrégée</b> : des totaux</p>' +
    cap('Figure 6.3 · Les 3 types de vues sur les mêmes exigences');

  FIGS.f64 = W(600, 270,
    B(6, 6, 186, 258, '', { c: 'sh', r: 6 }) + B(200, 6, 200, 258, '', { c: 'sh2', r: 6 }) + B(408, 6, 186, 258, '', { c: 'sh', r: 6 }) +
    T(99, 24, 'Traçabilité AMONT', { b: 1 }) + T(300, 24, 'Entre les exigences', { b: 1 }) + T(501, 24, 'Traçabilité AVAL', { b: 1 }) +
    T(99, 250, 'Où l\'a-t-on trouvée ?', { i: 1, s: 11 }) + T(300, 250, 'Quel est le lien ?', { i: 1, s: 11 }) + T(501, 250, 'Où est-elle utilisée ?', { i: 1, s: 11 }) +
    B(24, 52, 150, 36, 'Parties prenantes', { s: 11 }) + B(24, 112, 150, 36, 'Documents', { s: 11 }) + B(24, 172, 150, 36, 'Autres systèmes', { s: 11 }) +
    B(250, 52, 100, 34, 'Exigence E1', { s: 11, b: 1 }) + B(212, 130, 82, 34, 'E1.1', { s: 11 }) + B(306, 130, 82, 34, 'E1.2', { s: 11 }) + B(250, 190, 100, 34, 'Exig. qualité', { s: 11 }) +
    A('272,86 253,129') + A('328,86 347,129') + A('300,190 300,87', { d: 1 }) +
    A('250,69 175,70') + A('250,76 175,128') + A('250,82 175,186') +
    B(426, 52, 150, 36, 'Code', { s: 11 }) + B(426, 112, 150, 36, 'Cas de test', { s: 11 }) + B(426, 172, 150, 36, 'Manuels, procédures', { s: 11 }) +
    A('388,147 425,72') + A('388,147 425,130') + A('350,207 425,190')
  ) + cap('Figure 6.4 · Les 3 types de traçabilité');

  FIGS.f65 = W(600, 200,
    start(18, 70) + A('25,70 39,70') + B(40, 50, 100, 40, 'Analyser\nl\'impact', { s: 11 }) + A('140,70 164,70') + B(165, 50, 100, 40, 'Planifier la\nmise en œuvre', { s: 11 }) + A('265,70 279,70') +
    D(330, 70, 50, 26, 'Autorisé ?', { s: 11 }) + A('380,70 429,70') + T(404, 60, 'non', { s: 10 }) + D(480, 70, 50, 26, 'Adapter\nle plan ?', { s: 10 }) + A('530,70 563,70') + T(546, 60, 'non', { s: 10 }) + end(574, 70) +
    A('480,44 480,22 215,22 215,49') + T(350, 14, 'oui', { s: 10 }) + A('330,96 330,139') + T(342, 118, 'oui', { s: 10, a: 'start' }) +
    B(280, 140, 100, 40, 'Mettre en\nœuvre', { s: 11 }) + A('380,160 429,160') + B(430, 140, 100, 40, 'Revue', { s: 11 }) + A('480,140 480,97')
  ) + cap('Figure 6.5 · Processus d\'accompagnement au changement');

  // ---------- Chapitre 3.4 : diagrammes UML ----------
  FIGS.f35 = W(600, 300,
    '<circle class="bx" cx="300" cy="150" r="62"/>' + T(300, 150, 'Système de\ncommande\nde livres', { s: 12, b: 1 }) +
    B(30, 40, 120, 44, 'Client\n(utilisateur)', { r: 0, s: 11 }) + B(450, 40, 120, 44, 'Imprimeur', { r: 0, s: 11 }) + B(30, 220, 120, 44, 'Administration\nfinancière', { r: 0, s: 11 }) +
    A('150,70 244,122') + T(150, 112, 'Commande,\ndonnées client', { s: 10, a: 'start' }) +
    A('255,108 150,54') + T(160, 30, 'Statut de la commande', { s: 10, a: 'start' }) +
    A('355,122 450,72') + T(420, 118, 'Travail d\'impression', { s: 10 }) +
    A('450,54 345,105') + T(375, 50, 'Statut de livraison\ndu livre', { s: 10 }) +
    A('250,188 150,236') + T(218, 236, 'Commande', { s: 10, a: 'start' })
  ) + cap('Figure 3.5 · Diagramme de contexte en DFD : le système au centre (rond), les terminateurs autour (rectangles), des flux nommés (flèches)');

  FIGS.f36 = W(600, 280,
    B(220, 14, 240, 252, '', { r: 0 }) + T(340, 32, 'Système de commande de livres', { s: 11, b: 1 }) +
    '<ellipse class="bx" cx="340" cy="85" rx="92" ry="26"/>' + T(340, 85, 'Passer commande', { s: 11 }) +
    '<ellipse class="bx" cx="340" cy="155" rx="92" ry="26"/>' + T(340, 155, 'Vérifier l\'état\nde la commande', { s: 11 }) +
    '<ellipse class="bx" cx="340" cy="225" rx="92" ry="26"/>' + T(340, 225, 'Mettre à jour l\'état\nde la livraison', { s: 11 }) +
    actor(90, 110, 'Client (utilisateur)') + actor(90, 220, 'Imprimeur') +
    A('104,98 249,86', { none: 1 }) + A('104,104 249,152', { none: 1 }) + A('104,214 249,224', { none: 1 })
  ) + cap('Figure 3.6 · Diagramme de cas d\'utilisation : acteurs (bonshommes), cas d\'utilisation (ovales), frontière du système (rectangle), associations (traits SANS flèche)');

  FIGS.f38 = W(600, 300,
    B(14, 30, 240, 26, 'Client (utilisateur)', { r: 0, b: 1, s: 11 }) + B(14, 56, 240, 66, '', { r: 0 }) + T(22, 89, 'nom : Nom\nadresseLivraison : AdresseDeLivraison\nadresseFacturation : AdresseDeFacturation', { a: 'start', s: 10 }) +
    B(370, 30, 220, 26, 'Commande', { r: 0, b: 1, s: 11 }) + B(370, 56, 220, 66, '', { r: 0 }) + T(378, 89, 'numéro : NuméroDeCommande\nstatut : ÉtatDeLaCommande\npaiement : ÉtatDuPaiement', { a: 'start', s: 10 }) +
    A('254,76 369,76', { none: 1 }) + T(312, 66, 'soumet', { s: 11, i: 1 }) + T(262, 90, '1', { s: 11, a: 'start' }) + T(362, 90, '1..*', { s: 11, a: 'end' }) +
    B(370, 180, 220, 26, 'Livre', { r: 0, b: 1, s: 11 }) + B(370, 206, 220, 84, '', { r: 0 }) + T(378, 248, 'auteur : texte[1..*]\ntitre : texte\nsous-titre : texte[0..1]\nprix : nombre\nenStock : entier', { a: 'start', s: 10 }) +
    A('480,122 480,179', { none: 1 }) + T(490, 150, 'contient', { s: 11, i: 1, a: 'start' }) + T(470, 132, '1', { s: 11, a: 'end' }) + T(470, 170, '1', { s: 11, a: 'end' })
  ) + cap('Figure 3.8 · Diagramme de classes : 1 client soumet 1 ou plusieurs (1..*) commandes ; une commande contient exactement 1 livre');

  FIGS.f311 = W(600, 470,
    start(300, 16) + A('300,23 300,35') + B(225, 36, 150, 34, 'Valider la commande', { s: 11 }) + A('300,70 300,83') +
    D(300, 100, 17, 17) + T(318, 128, '[commande valide]', { s: 9, a: 'start' }) + T(270, 90, '[commande invalide]', { s: 9, a: 'end' }) +
    A('283,100 90,100 90,183') + A('300,117 300,134') + B(225, 135, 150, 34, 'Valider les infos client', { s: 11 }) + A('300,169 300,182') +
    D(300, 200, 17, 17) + T(270, 190, '[client invalide]', { s: 9, a: 'end' }) + A('283,200 107,200') + D(90, 200, 17, 17) + T(112, 222, 'fusion', { s: 9, a: 'start', c: 'mu' }) +
    A('90,217 90,299') + B(20, 300, 140, 46, 'Notifier le client :\ncommande annulée', { s: 10 }) + T(318, 226, '[client valide]', { s: 9, a: 'start' }) +
    A('300,217 300,243') + D(300, 260, 17, 17) + T(318, 286, '[en stock]', { s: 9, a: 'start' }) + T(400, 250, '[rupture de stock]', { s: 9 }) +
    A('317,260 495,260 495,285') + '<rect class="dot" x="395" y="286" width="200" height="5"/>' + T(590, 300, 'bifurcation', { s: 9, a: 'end', c: 'mu' }) +
    A('445,291 445,314') + A('545,291 545,314') + B(395, 315, 100, 46, 'Envoyer travail\nd\'impression', { s: 10 }) + B(497, 315, 98, 46, 'Notifier une\nre-livraison', { s: 10 }) +
    A('445,361 445,383') + A('545,361 545,383') + '<rect class="dot" x="395" y="384" width="200" height="5"/>' + T(590, 398, 'jonction', { s: 9, a: 'end', c: 'mu' }) +
    A('300,277 300,299') + B(225, 300, 150, 34, 'Préparer la commande', { s: 11 }) + A('300,334 300,349') + B(225, 350, 150, 34, 'Envoyer la commande', { s: 11 }) +
    A('300,384 300,408') + D(300, 425, 17, 17) + A('90,346 90,425 282,425') + A('495,389 495,425 318,425') + A('300,442 300,450') + end(300, 459)
  ) + cap('Figure 3.11 · Diagramme d\'activité (simplifié) : départ ●, actions (rectangles arrondis), décisions ◇ avec gardes [ ], bifurcation/jonction (barres), fin ◉');

  FIGS.f313 = W(600, 340,
    start(26, 40) + A('33,40 69,40') + B(70, 25, 100, 30, 'Nouveau', { s: 11, b: 1 }) +
    A('170,40 310,40 310,84') + T(178, 30, 'Commande reçue / valider la commande', { s: 9, a: 'start' }) + B(260, 85, 100, 30, 'Validé', { s: 11, b: 1 }) +
    A('260,100 110,100 110,149') + T(185, 88, '[commande ou client\nnon valide]', { s: 9 }) + B(60, 150, 100, 30, 'Annulé', { s: 11, b: 1 }) +
    A('300,115 300,189') + T(306, 150, '[rupture de stock]\n/ envoyer travail d\'impression', { s: 9, a: 'start' }) + B(240, 190, 120, 30, 'Pas en stock', { s: 11, b: 1 }) +
    A('360,100 480,100 480,149') + T(486, 120, '[en stock]', { s: 9, a: 'start' }) + B(430, 150, 100, 30, 'Choisi', { s: 11, b: 1 }) +
    A('360,205 470,205 470,181') + T(410, 216, 'Livre livré en stock', { s: 9 }) +
    '<path class="ln" d="M530,158 C575,130 585,185 531,172" marker-end="url(#ah)"/>' + T(590, 196, 'Commande prélevée\n[sélection incomplète]', { s: 9, a: 'end' }) +
    A('505,180 505,269') + T(500, 245, 'Commande prélevée [complètement prélevée]\n/ emballer, envoyer, facturer', { s: 9, a: 'end' }) + B(430, 270, 100, 30, 'Envoyé', { s: 11, b: 1 }) +
    A('430,285 361,285') + T(395, 312, 'Paiement reçu\n/ traiter le paiement', { s: 9 }) + B(260, 270, 100, 30, 'Payé', { s: 11, b: 1 }) +
    A('260,285 171,285') + B(70, 270, 100, 30, 'Traité', { s: 11, b: 1 }) +
    A('120,270 120,238') + T(126, 254, '/ demande d\'évaluation', { s: 9, a: 'start' }) + end(120, 228) + A('110,180 116,217') + T(40, 205, '/ envoyer\nl\'annulation', { s: 9 })
  ) + cap('Figure 3.13 · Diagramme d\'états de la commande : état initial ●, états (rectangles), transitions « événement [condition] / activité », état final ◉');

  FIGS.f317 = W(600, 330,
    actor(70, 40, ':Client') + B(235, 12, 130, 36, ':Système de\ncommande', { r: 0, s: 11 }) + B(450, 12, 110, 36, ':Imprimeur', { r: 0, s: 11 }) +
    A('70,82 70,320', { d: 1, none: 1 }) + A('300,48 300,320', { d: 1, none: 1 }) + A('505,48 505,320', { d: 1, none: 1 }) +
    B(64, 86, 12, 210, '', { r: 0 }) + B(294, 86, 12, 210, '', { r: 0 }) + B(499, 140, 12, 70, '', { r: 0 }) +
    A('76,95 293,95') + T(185, 86, 'orderBook(commande, client)', { s: 10 }) +
    A('293,120 77,120', { open: 1 }) + T(185, 111, 'sendOrderStatus(annulé)', { s: 10 }) +
    A('306,145 498,145') + T(402, 136, 'printJob(livre)', { s: 10 }) +
    A('293,172 77,172', { open: 1 }) + T(185, 163, 'sendOrderStatus(pas en stock)', { s: 10 }) +
    A('498,205 307,205', { d: 1, open: 1 }) + T(402, 196, 'printJobResult(livre)', { s: 10 }) +
    A('293,240 77,240', { open: 1 }) + T(185, 231, 'sendOrder(commande)', { s: 10 }) +
    A('293,275 77,275', { open: 1 }) + T(185, 266, 'sendOrderStatus(traité)', { s: 10 })
  ) + cap('Figure 3.17 · Diagramme de séquence : lignes de vie (pointillés), barres d\'activation, message synchrone (flèche pleine), asynchrone (flèche ouverte), réponse (pointillés)');

  // ---------- Chapitre 3 : notations UML et exemples « cantine » ----------
  function xnode(x, y) { return '<circle class="bx" cx="' + x + '" cy="' + y + '" r="9"/>' + A((x - 6) + ',' + (y - 6) + ' ' + (x + 6) + ',' + (y + 6), { none: 1 }) + A((x - 6) + ',' + (y + 6) + ' ' + (x + 6) + ',' + (y - 6), { none: 1 }); }
  function bar(x, y, w) { return '<rect class="dot" x="' + x + '" y="' + y + '" width="' + w + '" height="5"/>'; }
  function ell(cx, cy, s, rx) { return '<ellipse class="bx" cx="' + cx + '" cy="' + cy + '" rx="' + (rx || 95) + '" ry="22"/>' + T(cx, cy, s, { s: 11 }); }
  function L(x, y, s) { return T(x, y, s, { a: 'start', s: 12, b: 1 }); }

  FIGS.fn_act = W(600, 330,
    start(40, 25) + L(80, 25, 'Nœud de départ') +
    end(40, 70) + L(80, 70, 'Nœud final') +
    xnode(40, 115) + L(80, 115, 'Terminaison de flux') +
    B(10, 148, 60, 30, '') + L(80, 163, 'Action') +
    A('10,215 68,215') + L(80, 215, 'Flux de contrôle') +
    A('340,8 340,26') + D(340, 42, 15, 15) + A('325,42 300,42 300,70') + A('355,42 380,42 380,70') + T(296, 82, '[garde]', { s: 9, a: 'end' }) + T(384, 82, '[garde]', { s: 9, a: 'start' }) + L(410, 42, 'Nœud de décision') +
    A('300,105 300,125 324,125') + A('380,105 380,125 356,125') + D(340, 125, 15, 15) + A('340,140 340,160') + L(410, 125, 'Nœud de fusion') +
    A('340,178 340,195') + bar(300, 196, 80) + A('310,201 310,222') + A('340,201 340,222') + A('370,201 370,222') + L(410, 205, 'Bifurcation') +
    A('310,250 310,272') + A('340,250 340,272') + A('370,250 370,272') + bar(300, 273, 80) + A('340,278 340,300') + L(410, 275, 'Jonction')
  ) + cap('Notation du diagramme d\'activité (manuel, fig. 3.9 et 3.10)');

  FIGS.fn_st = W(600, 230,
    start(40, 25) + L(110, 25, 'État initial') +
    end(40, 70) + L(110, 70, 'État final') +
    B(10, 100, 80, 32, 'Nom', { s: 11 }) + L(110, 116, 'État') +
    A('10,190 330,190') + T(20, 175, 'événement', { s: 11, a: 'start', i: 1 }) + T(150, 175, '[condition]', { s: 11, i: 1 }) + T(255, 175, '/ activité', { s: 11, i: 1 }) + L(350, 190, 'Transition')
  ) + cap('Notation du diagramme d\'états (manuel, fig. 3.12) : une transition = événement déclencheur [condition de garde] / activité');

  FIGS.fn_cls = W(600, 270,
    B(20, 14, 170, 28, 'Commande', { r: 0, b: 1, s: 12 }) + B(20, 42, 170, 46, '', { r: 0 }) + T(30, 65, 'numéro : entier\nstatut : ÉtatCommande', { a: 'start', s: 11 }) +
    A('192,28 250,28', { none: 1, d: 1 }) + T(258, 28, 'Classe', { a: 'start', s: 12, b: 1, c: 'mu' }) +
    A('192,65 250,65', { none: 1, d: 1 }) + T(258, 65, 'Attribut : type', { a: 'start', s: 12, b: 1, c: 'mu' }) +
    B(20, 160, 120, 32, 'Client', { r: 0, b: 1, s: 12 }) + B(420, 160, 140, 32, 'Commande', { r: 0, b: 1, s: 12 }) +
    A('140,176 420,176', { none: 1 }) + T(280, 166, 'passe', { s: 12, i: 1 }) + T(150, 166, '1', { s: 12, a: 'start' }) + T(410, 166, '0..*', { s: 12, a: 'end' }) + T(150, 190, 'acheteur', { s: 11, a: 'start', i: 1 }) +
    A('280,152 280,128', { none: 1, d: 1 }) + T(280, 118, 'Nom de l\'association', { s: 12, b: 1, c: 'mu' }) +
    A('400,160 440,128', { none: 1, d: 1 }) + T(450, 118, 'Multiplicité', { s: 12, b: 1, c: 'mu' }) +
    A('175,196 200,230', { none: 1, d: 1 }) + T(205, 240, 'Rôle', { s: 12, b: 1, c: 'mu', a: 'start' })
  ) + cap('Notation du diagramme de classes (manuel, fig. 3.7)');

  FIGS.fn_seq = W(600, 300,
    B(40, 14, 120, 32, ':Rôle', { r: 0, s: 12 }) + A('100,46 100,250', { d: 1, none: 1 }) + B(94, 90, 12, 110, '', { r: 0 }) +
    A('92,242 108,258', { none: 1 }) + A('92,258 108,242', { none: 1 }) +
    T(170, 30, 'Acteur ou objet', { a: 'start', s: 12, b: 1 }) + T(115, 70, 'Ligne de vie', { a: 'start', s: 12, b: 1 }) + T(115, 145, 'Activation', { a: 'start', s: 12, b: 1 }) + T(115, 250, 'Fin', { a: 'start', s: 12, b: 1 }) +
    A('310,50 400,50', { open: 1 }) + T(410, 50, 'Message asynchrone', { a: 'start', s: 12, b: 1 }) +
    A('310,110 400,110') + T(410, 110, 'Message synchrone', { a: 'start', s: 12, b: 1 }) +
    A('400,170 311,170', { d: 1, open: 1 }) + T(410, 170, 'Message de réponse', { a: 'start', s: 12, b: 1 }) +
    '<circle class="dot" cx="310" cy="230" r="6"/>' + A('316,230 400,230') + T(410, 230, 'Message de l\'extérieur', { a: 'start', s: 12, b: 1 })
  ) + cap('Notation du diagramme de séquence (manuel, fig. 3.14 à 3.16)');

  FIGS.fx_dfd = W(600, 290,
    '<circle class="bx" cx="300" cy="145" r="62"/>' + T(300, 145, 'Appli de\nla cantine', { s: 12, b: 1 }) +
    B(14, 120, 120, 50, 'Étudiant', { r: 0, s: 12 }) + B(450, 18, 136, 44, 'Banque', { r: 0, s: 12 }) + B(450, 226, 136, 44, 'Cuisine', { r: 0, s: 12 }) +
    A('134,132 240,132') + T(187, 120, 'Réservation', { s: 10 }) +
    A('240,160 135,160') + T(187, 174, 'Ticket', { s: 10 }) +
    A('342,100 449,40') + T(400, 56, 'Demande de paiement', { s: 10, a: 'end' }) +
    A('449,56 356,116') + T(436, 100, 'Confirmation', { s: 10, a: 'start' }) +
    A('350,184 449,246') + T(372, 238, 'Repas à préparer', { s: 10, a: 'end' })
  ) + cap('Exemple : diagramme de contexte (DFD) de l\'appli de la cantine');

  FIGS.fx_uc = W(600, 300,
    B(200, 12, 250, 278, '', { r: 0 }) + T(325, 30, 'Appli de la cantine', { s: 11, b: 1 }) +
    ell(325, 75, 'Consulter le menu') + ell(325, 135, 'Réserver un repas') + ell(325, 195, 'Payer en ligne') + ell(325, 255, 'Préparer les repas') +
    actor(90, 130, 'Étudiant') + actor(540, 120, 'Banque') + actor(540, 240, 'Cuisinier') +
    A('104,118 232,78', { none: 1 }) + A('104,124 230,135', { none: 1 }) + A('104,130 234,190', { none: 1 }) +
    A('526,114 418,192', { none: 1 }) + A('526,234 418,255', { none: 1 })
  ) + cap('Exemple : diagramme de cas d\'utilisation de l\'appli de la cantine');

  FIGS.fx_cls = W(600, 260,
    B(20, 20, 170, 26, 'Étudiant', { r: 0, b: 1, s: 11 }) + B(20, 46, 170, 44, '', { r: 0 }) + T(28, 68, 'nom : texte\nnuméroCarte : entier', { a: 'start', s: 10 }) +
    B(380, 20, 200, 26, 'Réservation', { r: 0, b: 1, s: 11 }) + B(380, 46, 200, 44, '', { r: 0 }) + T(388, 68, 'date : Date\nstatut : ÉtatRéservation', { a: 'start', s: 10 }) +
    B(380, 170, 200, 26, 'Plat', { r: 0, b: 1, s: 11 }) + B(380, 196, 200, 44, '', { r: 0 }) + T(388, 218, 'nom : texte\nprix : nombre', { a: 'start', s: 10 }) +
    A('190,60 380,60', { none: 1 }) + T(285, 50, 'passe', { s: 11, i: 1 }) + T(198, 74, '1', { s: 11, a: 'start' }) + T(372, 74, '0..*', { s: 11, a: 'end' }) +
    A('480,90 480,170', { none: 1 }) + T(490, 130, 'contient', { s: 11, i: 1, a: 'start' }) + T(470, 102, '*', { s: 11, a: 'end' }) + T(470, 160, '1..3', { s: 11, a: 'end' })
  ) + cap('Exemple : diagramme de classes de l\'appli de la cantine');

  FIGS.fx_act = W(600, 380,
    start(300, 14) + A('300,21 300,31') + B(220, 32, 160, 32, 'Choisir un repas', { s: 11 }) + A('300,64 300,83') +
    B(220, 84, 160, 32, 'Vérifier le solde', { s: 11 }) + A('300,116 300,133') + D(300, 150, 16, 16) +
    A('284,150 110,150 110,189') + T(276, 138, '[solde insuffisant]', { s: 9, a: 'end' }) + B(30, 190, 160, 32, 'Proposer une recharge', { s: 11 }) + A('110,222 110,247') + end(110, 257) +
    A('300,166 300,189') + T(308, 178, '[solde suffisant]', { s: 9, a: 'start' }) + B(220, 190, 160, 32, 'Débiter le compte', { s: 11 }) + A('300,222 300,244') +
    bar(200, 245, 260) + A('255,250 255,270') + A('405,250 405,270') +
    B(185, 271, 140, 34, 'Envoyer le ticket', { s: 10 }) + B(335, 271, 140, 34, 'Prévenir la cuisine', { s: 10 }) +
    A('255,305 255,324') + A('405,305 405,324') + bar(200, 325, 260) + A('330,330 330,350') + end(330, 360)
  ) + cap('Exemple : diagramme d\'activité « réserver un repas »');

  FIGS.fx_st = W(600, 270,
    start(30, 60) + A('37,60 69,60') + B(70, 45, 110, 30, 'Créée', { s: 11, b: 1 }) +
    A('180,60 299,60') + T(240, 48, 'paiement reçu', { s: 10 }) + B(300, 45, 110, 30, 'Payée', { s: 11, b: 1 }) +
    A('410,60 479,60') + T(445, 40, 'repas servi', { s: 10 }) + B(480, 45, 100, 30, 'Servie', { s: 11, b: 1 }) + A('530,75 530,118') + end(530, 128) +
    A('125,75 125,195 179,195') + T(132, 135, 'annulation\n[avant 10 h]', { s: 10, a: 'start' }) + B(180, 180, 110, 30, 'Annulée', { s: 11, b: 1 }) +
    A('355,75 355,195 291,195') + T(362, 135, 'annulation [avant 10 h]\n/ rembourser', { s: 10, a: 'start' }) +
    A('235,210 235,238') + end(235, 248)
  ) + cap('Exemple : diagramme d\'états d\'une réservation');

  FIGS.fx_seq = W(600, 300,
    actor(70, 40, ':Étudiant') + B(235, 12, 130, 36, ':Appli cantine', { r: 0, s: 11 }) + B(450, 12, 110, 36, ':Banque', { r: 0, s: 11 }) +
    A('70,82 70,290', { d: 1, none: 1 }) + A('300,48 300,290', { d: 1, none: 1 }) + A('505,48 505,290', { d: 1, none: 1 }) +
    B(64, 90, 12, 150, '', { r: 0 }) + B(294, 90, 12, 170, '', { r: 0 }) + B(499, 125, 12, 55, '', { r: 0 }) +
    A('76,100 293,100') + T(185, 90, 'réserver(repas)', { s: 10 }) +
    A('306,135 498,135') + T(402, 126, 'payer(montant)', { s: 10 }) +
    A('498,172 307,172', { d: 1, open: 1 }) + T(402, 163, 'paiement accepté', { s: 10 }) +
    A('293,210 77,210', { d: 1, open: 1 }) + T(185, 201, 'ticket', { s: 10 }) +
    A('306,250 570,250', { open: 1 }) + '<circle class="dot" cx="576" cy="250" r="5"/>' + T(440, 241, 'prévenir la cuisine', { s: 10 })
  ) + cap('Exemple : diagramme de séquence « réserver et payer un repas »');

  FIGS.fe_uc = W(600, 280,
    B(180, 12, 290, 256, '', { r: 0 }) + T(325, 30, 'Appli de la cantine', { s: 11, b: 1 }) +
    ell(300, 85, 'Réserver un repas', 90) + ell(300, 165, 'Menu', 60) + actor(410, 210, 'Cuisinier') +
    actor(80, 130, 'Étudiant') + A('94,118 210,88') + A('94,128 240,162', { none: 1 }) + A('398,200 345,180', { none: 1 }) +
    T(150, 92, '①', { s: 13, b: 1 }) + T(300, 200, '②', { s: 13, b: 1 }) + T(445, 175, '③', { s: 13, b: 1 })
  ) + cap('Diagramme à corriger : trouve les erreurs ①, ② et ③');

  FIGS.fe_cls = W(600, 125,
    B(20, 20, 200, 26, 'Livre', { r: 0, b: 1, s: 11 }) + B(20, 46, 200, 64, '', { r: 0 }) + T(28, 78, 'titre : texte\nprix : nombre\nsi stock vide : appeler imprimeur', { a: 'start', s: 10 }) +
    B(380, 20, 200, 26, 'Commande', { r: 0, b: 1, s: 11 }) + B(380, 46, 200, 44, '', { r: 0 }) + T(388, 68, 'numéro : entier\nstatut : ÉtatCommande', { a: 'start', s: 10 }) +
    A('220,60 380,60', { none: 1 }) + T(300, 50, 'contient', { s: 11, i: 1 }) +
    T(232, 98, '①', { s: 13, b: 1 }) + T(300, 80, '②', { s: 13, b: 1 })
  ) + cap('Diagramme à corriger : trouve les erreurs ① et ②');

})();
