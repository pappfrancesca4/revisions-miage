// Communication : réorganisation en chapitres pour l'examen du 11/12 (fiche de révision + CM 1 à 4 + TD)
(function () {
  const C = SUBJECTS.find(s => s.id === 'comm');
  C.name = 'Communication 4 Business';
  const add = [
{ id:'e1', title:'1 · L\'entreprise et sa communication', sub:'5 éléments, 3 organisations, interne/externe, chiffres clés', html:`
<p class="lead">Programme de l'examen : <b>3 thématiques</b> : 1. la comm dans l'entreprise, 2. networking, 3. prise de parole en public. Évaluation le <b>11/12</b> : une <b>épreuve écrite</b> et une <b>épreuve orale</b> de prise de parole.</p>
<p>Notation de la matière : /55 coef. 2,5 (= 137,5) + /15 coef. 1,5 (= 22,5) + 80 = 240, ramené sur 12 ; devoirs et QCM « surprise » en TD ; devoir sur table au dernier cours ; participation.</p>
<h3>Les 5 éléments de base d'une organisation</h3>
<div class="tablewrap"><table class="laws"><tr><th>Élément</th><th>Qui ?</th></tr>
<tr><td><b>Sommet stratégique</b></td><td>le chef</td></tr>
<tr><td><b>Ligne hiérarchique</b></td><td>les managers, responsables</td></tr>
<tr><td><b>Technostructure</b></td><td>les appareils de production (méthodes, organisation)</td></tr>
<tr><td><b>Support logistique</b></td><td>RH, sécurité, <b>communication</b></td></tr>
<tr><td><b>Centre opérationnel</b></td><td>la main-d'œuvre (« petites mains »)</td></tr></table></div>
<h3>Les 3 organisations les plus répandues</h3>
<ul><li><b>Fonctionnelle</b> : divisée par <b>fonction / métier</b> ; ceux qui ont la même fonction sont dans le même groupe.</li>
<li><b>Divisionnelle</b> : divisée par <b>secteur d'activité</b> (continent, type de produit…), eux-mêmes organisés de façon fonctionnelle.</li>
<li><b>Matricielle</b> : divisée <b>par projet</b> (ex. un hôpital) ; chaque projet réunit études, production, ventes, finances, RH…</li></ul>
<h3>Qui s'occupe de la comm, qui la pilote ?</h3>
<ul><li><b>En interne</b> (1 ou 2 employés, un service comm) : plus cher, mais plus précis (besoin et demande forts).</li>
<li><b>En externe</b> : prestataires, agence de communication, freelance (gain financier, créations à son image).</li>
<li><b>Le pilotage</b> : soit le <b>chef d'entreprise</b> (souvent), soit un(e) <b>directeur(trice) de la communication</b>.</li></ul>
<h3>Chiffres clés</h3>
<div class="tablewrap"><table class="laws">
<tr><td><b>700 000</b></td><td>emplois dans la communication</td></tr>
<tr><td><b>46 Md€</b></td><td>investis par les entreprises = <b>2,1 % du PIB</b> français</td></tr>
<tr><td><b>36 Md€</b></td><td>rapportés par la pub en France (CM)</td></tr>
<tr><td><b>70 %</b></td><td>des investissements concentrés sur la comm et la pub (CM)</td></tr>
<tr><td><b>69 %</b></td><td>des directeurs de la comm sont des <b>femmes</b></td></tr>
<tr><td><b>65 %</b></td><td>sont membres du <b>conseil d'administration</b> (comité exécutif)</td></tr>
<tr><td><b>81 %</b></td><td>rapportent directement au <b>chef</b> (bras droit)</td></tr></table></div>
<p>Deux grands types de messages : la comm <b>liée au produit</b> et la comm <b>d'image</b> (ex. Amazon qui veut remonter son image).</p>
` },
{ id:'e2', title:'1 · Les 8 domaines de la communication', sub:'Interne, externe, institutionnelle, marque, marketing…', html:`
<div class="tablewrap"><table class="laws"><tr><th>Domaine</th><th>Cible</th><th>Rôle</th></tr>
<tr><td><b>Interne</b></td><td>salariés, stagiaires, collaborateurs, prestataires</td><td>infos générales, événements, manuels, <b>formations</b> (qui créent des rencontres entre services)</td></tr>
<tr><td><b>Externe</b></td><td>médias, clients, partenaires, institutionnels</td><td>toute comm tournée vers l'extérieur</td></tr>
<tr><td><b>Institutionnelle</b> (<b>corporate</b>)</td><td>citoyens</td><td>promouvoir l'entreprise et ses <b>valeurs</b> (écologie…)</td></tr>
<tr><td><b>De marque</b></td><td>image</td><td><b>notoriété</b>, spécificités, <b>capital de marque</b></td></tr>
<tr><td><b>Marketing</b></td><td>produit</td><td>promouvoir un produit/service, <b>créer le besoin d'achat</b>, utilité</td></tr>
<tr><td><b>Événementielle</b></td><td>image</td><td>prestige, <b>capital sympathie</b>, confiance du public</td></tr>
<tr><td><b>Financière</b></td><td>actionnaires</td><td>valoriser les actionnaires, impact sur les partenaires, guider la stratégie</td></tr>
<tr><td><b>Recrutement</b></td><td>diplômés, alumni</td><td>CDD, CDI, apprentissage ; <b>viviers</b> (bases de candidats)</td></tr></table></div>
<div class="key">Astuce : « <b>I</b>l <b>E</b>st <b>I</b>mpossible de <b>M</b>anger <b>M</b>es <b>É</b>normes <b>F</b>raises <b>R</b>ouges » : Interne, Externe, Institutionnelle, Marque, Marketing, Événementielle, Financière, Recrutement.</div>
` },
{ id:'e3', title:'1 · Les outils : média et hors média', sub:'Affichage, presse, street marketing, mécénat/sponsoring', html:`
<div class="def"><b>Média</b> = tout ce qui relève de l'<b>achat d'espace publicitaire</b>. <b>Hors média</b> = tout le reste.</div>
<p><b>Tendance inversée</b> : en <b>1960</b>, le média pesait <b>63 %</b> (plus de média que de hors média jusqu'en 1990) ; en <b>2024</b>, il ne pèse plus que <b>23,5 %</b> (hors média = 76,5 %). <b>38,1 %</b> du hors média est du média digital.</p>
<div class="tablewrap"><table class="laws"><tr><th>Outils média</th><th>Outils hors média</th></tr>
<tr><td>• <b>Affichage</b> : abribus, sanisettes, panneaux « sucettes », caddies, 4x3 = <b>OOH</b> (out of home)<br>• Écrans dans le métro = <b>DOOH</b> (digital out of home)<br>• <b>Presse</b> : magazines, <b>PQN</b> (nationale : L'Équipe, L'Humanité), <b>PQR</b> (régionale : Nice-Matin)<br>• Cinéma (on rallume la lumière pour ne pas imposer la pub), télé, radio (RTL), web radio<br>• Internet : sites marchands, achat d'espace, parrainages ; podcasts</td>
<td>• <b>Street marketing</b> : triporteur, segway, ballon, animation de rue, flashmob, <b>ISA</b> (imprimé sans adresse)<br>• <b>Événementiel</b> : soirées, lancements, salons, foires<br>• <b>Mécénat / sponsoring</b><br>• <b>Relations publiques</b> : relations presse, journal interne<br>• <b>Promotion des ventes</b> : jeux-concours, réductions, échantillonnage<br>• <b>Goodies</b> (petits cadeaux, invitations VIP), <b>papiers d'entreprise</b> (cartes de visite, papier à en-tête)</td></tr></table></div>
<h3>Mécénat ou sponsoring ?</h3>
<div class="tablewrap"><table class="laws"><tr><th></th><th>Mécénat</th><th>Sponsoring</th></tr>
<tr><td>Contrepartie</td><td><b>fiscale</b> (pas de pub)</td><td><b>publicitaire</b></td></tr>
<tr><td>Cadre</td><td><b>convention</b></td><td><b>contrat et facturation</b> (coût dans les charges)</td></tr>
<tr><td>But</td><td>renforcer l'<b>image</b> de la marque</td><td><b>associer</b> la marque, de façon positive, à une activité</td></tr></table></div>
<p>Avantage fiscal du mécénat : déduction de <b>60 % du montant de l'IS</b>, dans la limite de <b>0,05 % du CA</b>.</p>
<p><b>4 formes</b> : argent (financier), technologie, <b>en nature</b> (objets), <b>en compétences</b> (services).</p>
` },
{ id:'e4', title:'1 · La communication interne', sub:'Canaux descendants, interactifs, informationnels', html:`
<p>La comm interne s'adresse aux salariés : infos générales, événements de l'entreprise, manuels et documentations, formations.</p>
<div class="tablewrap"><table class="laws"><tr><th>Descendants / digitaux</th><th>Interactifs</th><th>Informationnels</th></tr>
<tr><td>Intranet<br>Podcast interne (chiffres, changements)<br>Visio<br>Blog, journal interne, lettre d'information<br>Signature mail</td>
<td>Boîte à idées<br>Messagerie instantanée<br>Réseau social d'entreprise<br>Événement interne</td>
<td>Affichage<br>Sondage<br>Plateforme collaborative<br>Téléphonie</td></tr></table></div>
<div class="key"><b>Descendant</b> = l'info descend de la direction vers les salariés (ils lisent). <b>Interactif</b> = les salariés répondent, échangent. <b>Informationnel</b> = on met l'info à disposition ou on la recueille.</div>
` },
{ id:'e5', title:'1 · La communication de crise', sub:'Échelle de gravité, avant/pendant, 2 règles, 4 stratégies', html:`
<div class="def"><b>Crise</b> : phase grave dans l'évolution des choses, des événements, des idées ; perturbation, rupture d'équilibre, phase critique (ex. un <b>bad buzz</b>). <b>¾</b> des responsables de comm y ont été confrontés ces dernières années.</div>
<h3>L'échelle de gravité</h3>
<ol><li><b>Incident</b> : interne à l'organisation.</li><li><b>Accident</b> : implique des conséquences externes.</li><li><b>Crise</b> : conséquences plus importantes ; relations avec les parties prenantes et réputation touchées.</li><li><b>Catastrophe</b> : grand nombre de victimes, intervention des pouvoirs publics et des secours.</li></ol>
<div class="tablewrap"><table class="laws"><tr><th>Avant la crise</th><th>Pendant la crise</th></tr>
<tr><td>• Veille des réseaux sociaux<br>• Prévention, comm préventive, élaboration de scénarios<br>• Un <b>porte-parole prédéfini (un seul)</b><br>• Dispositifs d'information</td>
<td>• Dirigeants aux avant-postes<br>• Ne pas risquer le silence<br>• Rassurer l'opinion, maîtriser l'information<br>• Riposte rapide<br>• Renforcer la comm interne</td></tr></table></div>
<h3>2 règles de base</h3>
<ol><li>Une bonne comm de crise ne garantit pas que tout se passera bien ; une <b>mauvaise garantit que tout se passera mal</b>.</li><li>Si l'entreprise ne s'exprime pas, <b>d'autres le feront à sa place</b>.</li></ol>
<h3>4 stratégies possibles</h3>
<ul><li><b>Nier</b> : garder le silence, ne plus alimenter la crise, minimiser ses effets (principe du chaînon manquant).</li><li><b>Détourner l'attention</b> / reporter la responsabilité (contre-attaquer).</li><li><b>Reconnaître les faits</b> : l'une des plus efficaces auprès du public.</li><li><b>Centrer la comm sur les solutions</b> : faire de la crise une opportunité.</li></ul>
<h3>Ordre des sujets à aborder</h3>
<p><b>1.</b> Les victimes → <b>2.</b> Les dommages matériels → <b>3.</b> Les pertes financières → <b>4.</b> Une attitude responsable (cellule de crise).</p>
` },
{ id:'e6', title:'1 · Le logo et l\'identité visuelle', sub:'4 éléments, FEU + DPI, impact visuel, durée de vie', html:`
<p>Le logo (identité visuelle) est un des <b>capitaux immatériels centraux</b> d'une organisation, du secteur marchand comme non marchand.</p>
<p><b>4 éléments</b> : le <b>nom</b> (qui peut être retiré par la suite), le <b>symbole</b>, le <b>système de couleurs</b>, le <b>code graphique</b>.</p>
<div class="key"><b>6 qualités</b> : <b>FEU</b> = Fédérateur, Évocateur, Unique + <b>DPI</b> = Déclinable, Projectif (se projeter dans l'avenir), Intemporel.</div>
<h3>Comm visuelle</h3>
<ul><li>L'attention humaine dure <b>~8 secondes</b> ; <b>65 %</b> de la population a une mémoire visuelle ; seulement <b>20 %</b> des textes du web sont lus.</li>
<li><b>Impact visuel</b>, dans l'ordre : <b>1. la couleur</b> → 2. la forme / le symbole → 3. on lit le texte.</li>
<li>Les couleurs ont des significations (connotations positives ou négatives), qui peuvent <b>différer d'un pays à l'autre</b>.</li>
<li>Un logo vit <b>5 à 7 ans</b> : il évolue avec la marque (nom, produits) et l'époque.</li>
<li>La <b>charte graphique</b> définit couleurs, police, fond, positions, contours…</li>
<li>Il existe aussi une <b>identité sonore</b> (Netflix, SNCF : le son à la fin d'une pub).</li>
<li>À la conception, penser à la façon dont le logo pourrait être <b>détourné</b>, pour éviter une crise. Exemple de flop : le TGV « en escargot ».</li></ul>
<p><b>Protection de la marque</b> : <b>INPI</b> en France (Institut national de la propriété industrielle), <b>OMPI</b> dans le monde. <b>23,8 millions</b> de marques déposées.</p>
` },
{ id:'e7', title:'2 · Networking : niveaux, recommandation, appel réseau', sub:'Niveaux de réseau, 10 étapes, rituel, read-back', html:`
<p class="lead">Objectif du cours : <b>trouver un emploi</b>. <b>70 %</b> des offres d'emploi passent par les réseaux ; <b>2 emplois de cadres sur 3</b> sont obtenus par cooptation ; on « rencontre » environ <b>5 000 personnes</b> dans une vie.</p>
<p>Réseauter : entre amis, en réunion, via les associations, dans la famille. Ce n'est <b>ni prendre la place d'un autre, ni du piston</b>. Réseau et réseaux : devenir <b>visible</b> (notoriété) et <b>lisible</b> (réputation).</p>
<h3>Les niveaux de réseau</h3>
<div class="tablewrap"><table class="laws">
<tr><td><b>Niveau 1</b></td><td>proches, collègues, collaborateurs, étudiants, amis de toujours, amis récents</td></tr>
<tr><td><b>Niveau 2</b></td><td>anciens de…, voisins, liens régionaux, clients, partenaires, financiers, associés, conseils, réseaux formels</td></tr>
<tr><td><b>Cercle élargi</b></td><td>actionnaires, journalistes, syndicalistes, intellectuels, prospects, politiques, professeurs, patrons précédents, institutionnels, concurrents, liens étrangers</td></tr></table></div>
<h3>Le fichier de contacts</h3>
<p>Colonnes : civilité, nom, prénom, téléphone, mail, société, fonction, adresse, ville, code postal, connu via, date de rdv, besoins, actions, commentaires. Sur Excel, on <b>trie et filtre</b> (ex. qui on n'a pas contacté depuis longtemps). Le fichier reste <b>privé</b>. (À faire : 10 contacts pour le TD.)</p>
<h3>Atouts et fléaux</h3>
<p>Atouts : carte de visite, agenda pro-réseau, <b>Two + Two + One</b>, cartes de vœux, bande-annonce. Fléaux : le <b>parasite</b>, le <b>réseau kleenex</b> (on utilise puis on jette), les <b>toxiques</b> (sollicitent sans cesse, ne renvoient jamais la balle : à éliminer).</p>
<div class="def"><b>Two + Two + One</b> : ne jamais déjeuner seul. Par semaine : <b>2</b> déjeuners avec des externes, <b>2</b> avec des collègues peu connus, <b>1</b> avec des amis ou collègues proches. Préparer le rendez-vous.<br><b>Bande-annonce</b> : prénom, nom, société → accroche → métier → clients → contexte → bénéfice → preuve → histoire → ce que j'aime. Règles : <b>clarté et concision</b>.</div>
<h3>La recommandation</h3>
<p>Une recommandation doit <b>engager une action</b>. Elle peut venir d'un job d'été, d'un stage ou d'un contrat (<b>lettre de recommandation</b>, qui joue sur le CV), ou passer par un <b>appel réseau</b>, qui sert à se renseigner sur un secteur (pas à demander un job).</p>
<h3>Les 10 étapes d'un appel réseau (à préparer avant)</h3>
<ol><li>Bonjour, se présenter</li><li>Rappel de la recommandation (qui m'a donné le contact)</li><li>Validation du temps (« avez-vous quelques minutes ? »)</li><li>Rappel succinct de la démarche</li><li>Proposition de plan</li><li>PP2M (en option)</li><li>Demande précise</li><li>Échange, écoute, dialogue</li><li>Obtention / validation des recommandations</li><li>Remerciements</li></ol>
<div class="key"><b>Rituel d'ouverture</b> : 1. saluer · 2. demander (« Ça va ? ») · 3. répondre · 4. rebondir (« Et toi ? »).</div>
<div class="def"><b>Principe du read-back</b> (un émetteur, un récepteur) : <b>transmettre → recevoir → noter par écrit → répéter → confirmer ou corriger</b>. Attention aux facteurs environnementaux parasites et au contexte d'expérience et d'opinions de chacun.</div>
<h3>Quelles questions poser selon sa situation ?</h3>
<div class="tablewrap"><table class="laws"><tr><th></th><th>Même secteur</th><th>Nouveau secteur</th></tr>
<tr><th>Même métier</th><td>Détection d'opportunités</td><td>Info secteur, validation du ciblage, détection d'opportunités</td></tr>
<tr><th>Nouveau métier</th><td>Info métier, validation du projet, détection d'opportunités</td><td>Info métier, info secteur, validation du projet, détection d'opportunités</td></tr></table></div>
<p><b>Exemple de TD (standard)</b> : demander la personne, apprendre qu'elle est absente jusqu'à lundi, laisser un message en demandant qu'elle rappelle dès son retour, puis donner son <b>nom et son numéro</b>.</p>
` },
{ id:'e8', title:'3 · Prise de parole : se préparer, trac, émotions, drivers', sub:'6 questions, pyramide de la performance, trac, drivers de Kahler', html:`
<p class="lead">« La réussite n'est pas le fruit du hasard. » Évaluation le <b>11/12</b> : une épreuve <b>écrite</b> et une épreuve <b>orale</b> de prise de parole en public.</p>
<p><b>Pitch</b> = convaincre en peu de temps · <b>Speech</b> = le discours.</p>
<h3>Se préparer : 6 questions</h3>
<div class="tablewrap"><table class="laws">
<tr><td><b>À qui ?</b></td><td>adapter son discours à son public</td></tr>
<tr><td><b>Pourquoi ?</b></td><td>l'objectif du discours (on travaille les tournures de phrases)</td></tr>
<tr><td><b>Comment ?</b></td><td>dans quelle philosophie, quel positionnement</td></tr>
<tr><td><b>Mode ?</b></td><td>directif ou informatif</td></tr>
<tr><td><b>Combien de temps ?</b></td><td>le timing du discours</td></tr>
<tr><td><b>Où ?</b></td><td>prévoir les outils à disposition, maîtriser le lieu</td></tr></table></div>
<div class="tablewrap"><table class="laws"><tr><th>Pyramide de la performance</th><th>S'entraîner</th><th>Facteurs d'influence du trac</th></tr>
<tr><td>Mentale<br>Tactique<br>Technique<br>Physique</td><td>Lire à haute voix<br>Exercices de diction<br>Exercices de décontraction</td><td>Niveau d'habileté sur la tâche<br>La personnalité<br>Anxiété et confiance en soi<br>Complexité de la tâche</td></tr></table></div>
<p>Avoir confiance en son image, avoir le <b>sourire</b>, positiver, être préparé. Expression corporelle : ne pas se couper de son public ; expression vocale : la gorge (larynx) donne une voix grave.</p>
<h3>TD : se présenter à l'oral (5 règles)</h3>
<ol><li>Préparer ce qu'on dit</li><li>Libérer cage thoracique et abdomen</li><li>Respirer, articuler, <b>FORT</b></li><li>Le <b>prénom en premier</b></li><li>Aider à mémoriser son nom</li></ol>
<h3>Émotions vues en cours</h3>
<p>La honte, le dégoût, la joie, la peur, la tristesse, l'ennui, la colère, l'anxiété, l'envie.</p>
<h3>Les drivers (Taibi Kahler) : ce qui est ancré en nous</h3>
<div class="tablewrap"><table class="laws"><tr><th>Driver</th><th>Sa force</th><th>Son coût</th><th>Contre-message positif</th></tr>
<tr><td><b>Sois parfait</b></td><td>ne laisse rien au hasard</td><td>se noie dans les détails</td><td>C'est OK de faire des erreurs</td></tr>
<tr><td><b>Fais plaisir</b></td><td>serviable</td><td>néglige ses besoins</td><td>C'est OK de dire non, de prendre soin de soi</td></tr>
<tr><td><b>Sois fort</b></td><td>discipliné et rigoureux</td><td>ne s'accorde pas le droit à l'erreur</td><td>C'est OK de demander de l'aide</td></tr>
<tr><td><b>Fais des efforts</b></td><td>pionnier, teste de nouvelles choses</td><td>pense que réussir, c'est compliqué</td><td>S'autoriser à être simple et à réussir</td></tr>
<tr><td><b>Dépêche-toi</b></td><td>efficace dans l'urgence</td><td>travaille dans la précipitation</td><td>Apprendre à prendre son temps</td></tr></table></div>
` },
  ];
  // retirer l'ancien chapitre récapitulatif c8 et insérer les nouveaux
  C.chapters = C.chapters.filter(c => c.id !== 'c8');
  const byId = {}; C.chapters.concat(add).forEach(c => { byId[c.id] = c; });
  byId.c1.title = '1 · Les relations presse (TD1)'; byId.c2.title = '1 · Le plan de communication (TD2)'; byId.c3.title = '1 · Le plan média';
  byId.c5.title = '1 · La marque (CM3)'; byId.c6.title = '1 · Que sera demain ? (pub, VUCA, émotion)';
  byId.c4.title = '2 · Networking : le réseau et ses règles'; byId.c7.title = '3 · Prise de parole : registres, débit, discours en 5 temps';
  const order = ['e1','e2','e3','e4','e5','c1','c2','c3','c5','e6','c6','c4','e7','c7','e8'];
  C.chapters = order.map(id => byId[id]);
  const P1 = ['e1','e2','e3','e4','e5','c1','c2','c3','c5','e6','c6'];
  C.parts = [
    { id:'tout', label:'Tout le programme (examen du 11/12)', chapters:order.slice(), blanc:'Examen blanc', nolist:true },
    { id:'p1', label:'Partie 1 · La communication dans l\'entreprise', chapters:P1, blanc:'Examen blanc' },
    { id:'p2', label:'Partie 2 · Networking', chapters:['c4','e7'], blanc:'Examen blanc' },
    { id:'p3', label:'Partie 3 · La prise de parole en public', chapters:['c7','e8'], blanc:'Examen blanc' },
  ];
  C.focus = C.parts[0];
})();
