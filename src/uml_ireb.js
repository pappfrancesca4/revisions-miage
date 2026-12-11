// ===== OIB · Chapitre 3 : fiches détaillées sur les modèles et diagrammes UML + exercices interactifs =====
(function(){
const G = k => '<div class="fig">' + FIGS[k] + '</div>';
const S = SUBJECTS.find(s => s.id === 'oib');

// ---------- 1. Les fiches (chapitres) ----------
const CH = [
{ id:'u0', title:'Ch. 3 · Les modèles : les bases', sub:'Modèle, syntaxe, sémantique, avantages, limites, 3 perspectives', html:`
<p class="lead">Un texte de 50 exigences, on s'y perd vite. Un <b>modèle</b> permet de voir d'un coup d'œil ce que le système doit faire, <b>à condition de connaître le langage</b> du dessin.</p>
<div class="def"><b>Modèle</b> : représentation <b>abstraite</b> d'une partie de la réalité, existante ou à créer. La partie de la réalité qu'on modélise s'appelle l'<b>original</b>.<br><b>Diagramme</b> : la représentation <b>graphique</b> (le dessin) d'un modèle.</div>
<h3>1. Syntaxe et sémantique</h3>
<p>Un langage de modélisation, c'est comme une langue :</p>
<ul><li><b>Syntaxe</b> = la « grammaire » : quels <b>symboles</b> existent (rectangle, ovale, flèche…) et comment on a le droit de les <b>combiner</b>.</li><li><b>Sémantique</b> = le <b>sens</b> de chaque symbole et de leurs combinaisons. Si on se trompe de sens, on interprète mal le modèle.</li></ul>
<p>Un langage <b>normalisé</b> au niveau international est appelé <b>langage de modélisation formel</b> : par exemple <b>UML</b>. Si on utilise un langage <b>non normalisé</b>, il faut expliquer ses symboles au lecteur, par exemple avec une <b>légende</b>.</p>
<h3>2. Les 3 propriétés d'un modèle</h3>
<ol><li>Il a un <b>but</b> précis (un plan électrique ne sert pas à placer les meubles).</li><li>Il <b>représente</b> la réalité.</li><li>Il <b>réduit</b> l'information pour ne garder que l'essentiel :<ul><li>par <b>agrégation</b> (ou compression) : on condense, on enlève les détails ;</li><li>par <b>sélection</b> : on ne garde qu'une partie du sujet.</li></ul>Attention : si on réduit <b>trop</b>, l'image devient floue ou fausse.</li></ol>
<h3>3. Descriptif ou prescriptif ?</h3>
<div class="tablewrap"><table><tr><th>Modèle descriptif</th><th>Modèle prescriptif</th></tr><tr><td>Montre la réalité <b>actuelle</b> (ce qui existe déjà). Résultat de l'analyse de la situation actuelle.</td><td>Montre la réalité <b>future</b> attendue ou exigée (ce qu'on veut construire) : exigences nouvelles, modifiées ou supprimées.</td></tr><tr><td><i>Ex. : le circuit actuel des tickets papier à la cantine.</i></td><td><i>Ex. : le futur circuit avec réservation dans l'appli.</i></td></tr></table></div>
<h3>4. Avantages et limites (par rapport au texte)</h3>
<div class="tablewrap"><table><tr><th>Avantages</th><th>Limites</th></tr>
<tr><td>Plus facile à <b>comprendre et retenir</b> (une image vaut mille mots)</td><td>Difficile de garder plusieurs modèles <b>cohérents</b> entre eux</td></tr>
<tr><td>Un seul aspect à la fois → moins de <b>charge cognitive</b></td><td>Il faut <b>intégrer</b> les infos de plusieurs modèles pour tout comprendre</td></tr>
<tr><td><b>Syntaxe restreinte</b> → moins d'ambiguïtés et d'oublis</td><td>Surtout pour les exigences <b>fonctionnelles</b> : peu adaptés à la qualité et aux contraintes</td></tr>
<tr><td>Analyse et traitement <b>automatisés</b> possibles</td><td>Tout ne peut pas être exprimé dans un modèle</td></tr></table></div>
<div class="key"><b>À retenir</b> : un modèle d'exigences doit <b>toujours être accompagné de langage naturel</b> (texte). C'est « le meilleur des deux mondes ».</div>
<h3>5. Les 3 perspectives et leurs diagrammes</h3>
<div class="tablewrap"><table><tr><th>Perspective</th><th>Question</th><th>Diagrammes du manuel</th></tr>
<tr><td><b>Structure et données</b></td><td>Quelles « choses » le système doit-il connaître ?</td><td>Classes UML (aussi : ERD, blocs SysML)</td></tr>
<tr><td><b>Fonction et flux</b></td><td>Quelles étapes, dans quel ordre, qui fait quoi ?</td><td>Activité UML, cas d'utilisation, DFD (aussi : BPMN, domain stories)</td></tr>
<tr><td><b>État et comportement</b></td><td>Dans quels états passe un objet et qu'est-ce qui le fait changer ?</td><td>États UML (statecharts)</td></tr></table></div>
<p>Avant tout, on modélise aussi le <b>contexte</b> du système (diagramme de contexte DFD ou cas d'utilisation) et éventuellement les <b>objectifs</b>.</p>
<h3>6. À quoi servent les modèles en IE ?</h3>
<ul><li><b>Spécifier</b> des exigences (surtout fonctionnelles), en partie ou complètement, à la place du texte.</li><li><b>Décomposer</b> une réalité complexe en aspects complémentaires (un modèle par aspect).</li><li><b>Paraphraser</b> des exigences textuelles pour les rendre plus claires.</li><li><b>Valider</b> des exigences textuelles : trouver des oublis, ambiguïtés, incohérences.</li></ul>
<h3>7. Qualité d'un modèle (bonus, pas à l'examen)</h3>
<ul><li><b>Syntaxique</b> : les symboles sont-ils utilisés selon les règles ?</li><li><b>Sémantique</b> : le modèle représente-t-il les faits correctement et complètement ?</li><li><b>Pragmatique</b> : le niveau de détail convient-il à l'usage prévu et au public ?</li></ul>
` },
{ id:'u1', title:'Ch. 3 · Diagramme de contexte (DFD)', sub:'Système, terminateurs, sources, puits, flux', html:`
<p class="lead">Le diagramme de contexte montre <b>avec qui</b> le système échange et <b>ce qui circule</b>, sans dire comment il fonctionne à l'intérieur (le système est une <b>boîte noire</b>).</p>
<p>Un modèle de contexte n'est <b>pas</b> une description des exigences : il sert à <b>révéler les sources</b> des exigences et à repérer les <b>interfaces</b> (avec les utilisateurs et avec les autres systèmes), qu'on détaillera plus tard.</p>
<p>Il n'existe <b>pas de langage normalisé</b> pour le contexte. On utilise souvent : le <b>DFD</b> (analyse structurée, DeMarco), le <b>diagramme de cas d'utilisation UML</b>, ou des diagrammes « boîtes et lignes » sur mesure.</p>
<h3>Les symboles</h3>
<div class="tablewrap"><table><tr><th>Symbole</th><th>Sens</th></tr>
<tr><td>Rond au centre</td><td>Le <b>système</b>, représenté comme un processus, avec un nom clair</td></tr>
<tr><td>Rectangle autour</td><td>Un <b>terminateur</b> : personne, service, organisation ou autre système</td></tr>
<tr><td>Flèche nommée</td><td>Un <b>flux</b> : ce qui est transféré (nom <b>logique</b>, ex. « Commande »)</td></tr></table></div>
<ul><li><b>Source</b> = terminateur qui <b>fournit</b> des informations ou services au système (flèche qui entre dans le système).</li><li><b>Puits</b> = terminateur qui <b>reçoit</b> des informations ou services du système (flèche qui sort).</li><li>Un même terminateur peut être <b>les deux</b> (ex. le client envoie une commande et reçoit un statut).</li><li>Un flux peut être <b>matériel</b> (un livre) ou <b>immatériel</b> (une information).</li><li>On n'indique <b>pas comment</b> l'info est transmise (mail, site, formulaire) ni le détail des données (nom, adresse…).</li></ul>
<h3>L'exemple du manuel</h3>${G('f35')}
<h3>Notre exemple : la cantine</h3>${G('fx_dfd')}
<p>L'<b>Étudiant</b> est source (Réservation) et puits (Ticket). La <b>Banque</b> est puits (Demande de paiement) et source (Confirmation). La <b>Cuisine</b> est seulement puits.</p>
<h3>Ce que le DFD de contexte apprend</h3>
<ul><li>les <b>interfaces</b> avec les personnes, services, organisations et autres systèmes ;</li><li>les objets que le système <b>reçoit</b> de l'environnement ;</li><li>les objets qu'il <b>produit et livre</b> à l'environnement ;</li><li>une <b>frontière claire</b> entre le système et son environnement.</li></ul>
<div class="key"><b>Méthode pour en dessiner un</b> : 1) le système au centre ; 2) lister qui lui donne ou lui prend quelque chose (terminateurs) ; 3) pour chaque échange, une flèche avec un nom de « chose » (pas un verbe) ; 4) vérifier le sens de chaque flèche.</div>
` },
{ id:'u2', title:'Ch. 3 · Diagramme de cas d\'utilisation', sub:'Acteurs, cas, associations, frontière du système', html:`
<p class="lead">Le diagramme de cas d'utilisation montre <b>ce que le système permet de faire</b>, du <b>point de vue des utilisateurs</b>. C'est une vue <b>fonctionnelle</b> du contexte (le DFD, lui, voit le système comme une boîte noire).</p>
<p>Proposés par <b>Jacobson (1992)</b>. Un <b>modèle de cas d'utilisation</b> = un <b>diagramme</b> + une <b>spécification textuelle</b> de chaque cas.</p>
<h3>Les symboles</h3>
<div class="tablewrap"><table><tr><th>Symbole</th><th>Sens</th></tr>
<tr><td>Bonhomme</td><td>Un <b>acteur</b> : utilisateur direct <b>ou autre système</b> qui interagit avec le système</td></tr>
<tr><td>Ovale</td><td>Un <b>cas d'utilisation</b> : une fonction offerte, nommée <b>verbe + nom</b> (« Passer commande »)</td></tr>
<tr><td>Trait (sans flèche)</td><td>Une <b>association</b> : l'acteur reçoit le <b>bénéfice</b> du cas. Elle n'indique <b>ni direction ni flux de données</b></td></tr>
<tr><td>Grand rectangle</td><td>La <b>frontière du système</b>, avec son nom : dedans les fonctions, dehors les acteurs</td></tr></table></div>
<p>L'acteur qui lance le cas d'utilisation reçoit le bénéfice qu'il apporte (ex. voir le statut de sa commande).</p>
<h3>L'exemple du manuel</h3>${G('f36')}
<h3>Notre exemple : la cantine</h3>${G('fx_uc')}
<p>La <b>Banque</b> est un acteur même si ce n'est pas une personne : c'est un <b>système</b> qui interagit avec l'appli.</p>
<h3>La spécification d'un cas d'utilisation</h3>
<p>Chaque cas a une description textuelle, souvent avec un <b>gabarit</b> (ex. Cockburn) : <b>préconditions</b>, <b>déclencheur</b>, <b>actions</b> (scénario principal, alternatifs, exceptions), <b>postconditions</b>, <b>acteurs</b>… Elle ne fait <b>pas partie</b> de la modélisation du contexte : on peut l'écrire plus tard. Si les scénarios deviennent complexes, on les dessine avec un <b>diagramme d'activité</b>.</p>
<h3>DFD ou cas d'utilisation ?</h3>
<div class="tablewrap"><table><tr><th></th><th>DFD de contexte</th><th>Cas d'utilisation</th></tr>
<tr><td>Le système</td><td>Un rond (boîte noire)</td><td>Un rectangle (frontière) avec ses fonctions dedans</td></tr>
<tr><td>Autour</td><td>Terminateurs (rectangles)</td><td>Acteurs (bonshommes)</td></tr>
<tr><td>Les liens</td><td>Flèches <b>nommées</b> avec un <b>sens</b> (données)</td><td>Traits <b>sans flèche</b> (bénéfice)</td></tr>
<tr><td>Ce qu'on voit</td><td><b>Ce qui circule</b></td><td><b>Ce que le système permet de faire</b></td></tr></table></div>
<div class="key"><b>Méthode</b> : 1) dessiner la frontière avec le nom du système ; 2) placer les acteurs dehors (personnes et systèmes) ; 3) pour chaque acteur, les fonctions dont il profite, en verbe + nom ; 4) relier par des traits sans flèche.</div>
` },
{ id:'u3', title:'Ch. 3 · Diagramme de classes', sub:'Classes, attributs, associations, multiplicités, rôles', html:`
<p class="lead">Le diagramme de classes décrit les <b>« choses » que le système doit connaître</b> (les objets métier), leurs <b>informations</b> et leurs <b>liens</b>. Perspective : <b>structure et données</b>.</p>
<p>Un <b>objet métier</b> est « quelque chose » du monde réel, <b>matériel</b> (un vélo, une pédale) ou <b>immatériel</b> (une demande de formation, un panier). Autres modèles de données : <b>ERD</b> (entités-relations, Chen) et <b>blocs SysML</b>.</p>
<p><b>UML</b> (Unified Modeling Language) a été conçu par <b>Booch, Rumbaugh et Jacobson</b> dans les années 1990 et est <b>normalisé depuis 1997</b>.</p>
<h3>Les symboles</h3>${G('fn_cls')}
<ul><li><b>Classe</b> : un ensemble d'objets qui ont la même structure, le même comportement et les mêmes relations (rectangle avec son nom en haut).</li><li><b>Attribut</b> : une propriété de la classe, avec un <b>type</b> qui limite ses valeurs (« prix : nombre »).</li><li><b>Association</b> : un lien entre deux classes, souvent avec un <b>nom</b> (« passe », « contient »).</li><li><b>Multiplicité</b> : <b>combien</b> d'objets de la classe, à cet <b>bout</b> de l'association, peuvent être liés à <b>un</b> objet de l'autre classe.</li><li><b>Rôle</b> : le rôle que joue un objet de la classe dans l'association (« acheteur »).</li></ul>
<div class="tablewrap"><table><tr><th>Multiplicité</th><th>Se lit</th></tr><tr><td>0..1</td><td>zéro ou un</td></tr><tr><td>0..*</td><td>zéro ou plusieurs</td></tr><tr><td>1..*</td><td>un ou plusieurs</td></tr><tr><td>7</td><td>exactement sept</td></tr><tr><td>1</td><td>exactement un (valeur par défaut)</td></tr></table></div>
<div class="key"><b>Comment lire une multiplicité</b> : on part d'<b>un</b> objet d'un côté et on lit le nombre écrit <b>à l'autre bout</b>. « Client 1 — soumet — 1..* Commande » : <b>un</b> client soumet <b>1 ou plusieurs</b> commandes ; <b>une</b> commande est soumise par <b>1</b> client.</div>
<h3>L'exemple du manuel</h3>${G('f38')}
<p>Un client ne devient client que s'il passe une commande → <b>1..*</b>. Une commande contient exactement <b>1</b> livre, et une commande sans livre n'est pas une commande. Les types comme « texte[1..*] » veulent dire : un ou plusieurs auteurs ; « texte[0..1] » : sous-titre facultatif.</p>
<h3>Notre exemple : la cantine</h3>${G('fx_cls')}
<p><b>Un</b> étudiant passe <b>0 ou plusieurs</b> réservations ; <b>une</b> réservation est passée par <b>1</b> étudiant ; une réservation contient <b>1 à 3</b> plats ; un plat peut être dans <b>plusieurs</b> réservations (*).</p>
<h3>Ce qu'on ne peut PAS mettre dans un diagramme de classes</h3>
<p>Un <b>comportement</b> : « si le stock est insuffisant, envoyer un travail d'impression à l'imprimeur ». C'est une fonctionnalité : on l'écrit en <b>texte</b> à côté, ou on la dessine dans un <b>diagramme d'activité</b>. Le diagramme de classes ne dit pas non plus dans quel <b>ordre</b> l'attribut statut change de valeur : c'est le rôle du <b>diagramme d'états</b>.</p>
<p>Les termes des classes sont définis dans le <b>glossaire</b> ; le diagramme de classes complète le glossaire avec la structure et les liens entre les termes.</p>
<div class="key"><b>Méthode</b> à partir d'un texte : les <b>noms importants</b> → classes ; les <b>informations</b> sur ces noms → attributs ; les <b>verbes</b> qui relient deux noms → associations ; les <b>quantités</b> (« au moins un », « au plus trois ») → multiplicités.</div>
` },
{ id:'u4', title:'Ch. 3 · Diagramme d\'activité', sub:'Actions, décisions, gardes, fusion, bifurcation, jonction', html:`
<p class="lead">Le diagramme d'activité est un <b>organigramme</b> : il montre les <b>étapes</b> d'une fonction, <b>dans quel ordre</b>, avec les <b>choix</b> et ce qui se fait <b>en parallèle</b>. Perspective : <b>fonction et flux</b>.</p>
<p>Il sert à <b>spécifier les fonctions</b> du système : les <b>actions</b> et le <b>flux de contrôle</b> entre elles. Il peut aussi montrer <b>qui est responsable</b> de quelle action. Il vient des <b>organigrammes</b> de programmes (DIN 66001, ISO 5807).</p>
<h3>Les symboles</h3>${G('fn_act')}
<div class="tablewrap"><table><tr><th>Symbole</th><th>Sens</th></tr>
<tr><td>● Nœud de départ</td><td>Le point de départ</td></tr>
<tr><td>◉ Nœud final</td><td>La fin de toute l'activité (il peut y en avoir <b>plusieurs</b>)</td></tr>
<tr><td>⊗ Terminaison de flux</td><td>Met fin à <b>un</b> flux seulement</td></tr>
<tr><td>Rectangle arrondi</td><td>Une <b>action</b> (une étape qui ne s'interrompt pas)</td></tr>
<tr><td>Flèche</td><td>Le <b>flux de contrôle</b> : on passe à l'étape suivante</td></tr>
<tr><td>◇ avec une entrée et plusieurs sorties</td><td><b>Décision</b> : chaque sortie a une <b>garde</b> entre crochets [ ] ; on prend celle qui est <b>vraie</b></td></tr>
<tr><td>◇ avec plusieurs entrées et une sortie</td><td><b>Fusion</b> : rassemble des flux qui ne sont <b>pas simultanés</b></td></tr>
<tr><td>Barre : 1 entrée, plusieurs sorties</td><td><b>Bifurcation</b> : on lance plusieurs flux <b>en même temps</b></td></tr>
<tr><td>Barre : plusieurs entrées, 1 sortie</td><td><b>Jonction</b> : on attend que <b>toutes</b> les actions parallèles soient finies</td></tr></table></div>
<div class="key"><b>Le piège classique</b> : losange = <b>un seul</b> chemin à la fois (un choix) ; barre = <b>tous</b> les chemins en même temps (parallèle). Bifurcation et jonction vont ensemble (« barres de synchronisation »).</div>
<h3>Utilité : détailler les scénarios d'un cas d'utilisation</h3>
<p>On peut dessiner dans <b>un même diagramme</b> le scénario <b>principal</b>, les scénarios <b>alternatifs</b> et les scénarios d'<b>exception</b>, tant qu'il reste lisible.</p>
<h3>L'exemple du manuel</h3>${G('f311')}
<ul><li><b>Scénario de base</b> : commande et client valides, livre en stock → préparer puis envoyer la commande.</li><li><b>Flux exceptionnel</b> : commande ou client invalide → notifier le client, commande annulée (une condition <b>défectueuse</b>).</li><li><b>Flux alternatif</b> : rupture de stock → en parallèle, envoyer un travail d'impression et notifier une re-livraison.</li></ul>
<p>Le paiement, la re-livraison et la facturation sont dans des <b>diagrammes séparés</b> (séparation des préoccupations) : changer un flux ne casse pas les autres.</p>
<h3>Notre exemple : la cantine</h3>${G('fx_act')}
<div class="key"><b>Méthode</b> à partir d'un scénario : 1) un ● au début ; 2) chaque verbe d'action devient un rectangle arrondi, dans l'ordre ; 3) chaque « si… sinon » devient un losange avec deux gardes [ ] ; 4) chaque « en même temps » devient une bifurcation puis une jonction ; 5) un ◉ à chaque fin.</div>
` },
{ id:'u5', title:'Ch. 3 · Diagramme d\'états', sub:'États, transitions, événement [condition] / activité', html:`
<p class="lead">Le diagramme d'états montre les <b>états</b> par lesquels passe un système ou un objet, et <b>ce qui le fait changer d'état</b>. Perspective : <b>état et comportement</b>.</p>
<ul><li>États d'un <b>système</b> : Marche, Attente, Arrêt.</li><li>Cycle de vie d'un <b>objet métier</b> : une Commande peut être Passée, Validée, Payée, Expédiée, Terminée.</li></ul>
<p>Technique : les <b>diagrammes d'état (statecharts) de Harel (1988)</b>, repris en UML sous le nom de <b>diagrammes de machine à états</b> (diagrammes d'états). Ils décrivent des <b>machines à états finis</b> : le système finit par atteindre un état final. Un système ne change pas d'état tout seul : il faut un <b>déclencheur</b> venant du système ou de son environnement.</p>
<h3>Les symboles</h3>${G('fn_st')}
<ul><li><b>État initial</b> (pseudo-état) ● : le point de départ.</li><li><b>État final</b> ◉ : la région est terminée.</li><li><b>État</b> (rectangle arrondi) : décrit le comportement de la machine pendant qu'elle est dans cet état.</li><li><b>Transition</b> (flèche) : passage d'un état à un autre, écrite <b>événement [condition] / activité</b> :<ul><li>l'<b>événement</b> déclenche la transition (facultatif) ;</li><li>la <b>condition</b> (garde) doit être <b>vraie</b> pour que la transition ait lieu ;</li><li>l'<b>activité</b> (facultative) est réalisée pendant la transition.</li></ul></li></ul>
<h3>Classes ou états ?</h3>
<p>Le diagramme de classes dit que l'attribut <b>statut</b> peut valoir Validé, Payé, Livré, Annulé… mais <b>pas dans quel ordre</b>. Le diagramme d'états montre <b>l'ordre</b> et les <b>transitions autorisées</b> : par exemple, une commande ne peut pas passer à Livrée sans avoir été payée.</p>
<h3>L'exemple du manuel</h3>${G('f313')}
<ul><li>On ne peut envoyer la commande qu'une fois <b>complètement prélevée</b>.</li><li>Une transition peut revenir <b>au même état</b> : tant que la sélection est incomplète, la commande reste « Choisi ».</li><li>Après « Envoyé », le seul état possible est « Payé » : ici, le paiement a lieu <b>après</b> l'envoi. On peut demander aux parties prenantes si c'est bien ce qu'elles veulent : le diagramme aide à <b>valider</b>.</li><li>Nouvelle exigence « annuler à toute étape » : une flèche vers Annulé depuis chaque état rendrait le dessin illisible → on ajoute plutôt une <b>exigence textuelle</b>.</li></ul>
<h3>Notre exemple : la cantine</h3>${G('fx_st')}
<p>La réservation passe de Créée à Payée quand l'événement « paiement reçu » arrive. On peut l'annuler <b>seulement si</b> la condition [avant 10 h] est vraie ; si elle était payée, l'activité « rembourser » est réalisée pendant la transition.</p>
<div class="key"><b>Méthode</b> : 1) lister les états de l'objet (souvent des participes : Créée, Payée…) ; 2) un ● vers le premier ; 3) pour chaque passage possible, une flèche avec ce qui le déclenche ; 4) ajouter [conditions] et / activités ; 5) un ◉ pour chaque fin.</div>
` },
{ id:'u6', title:'Ch. 3 · Séquence et autres modèles (bonus)', sub:'Lignes de vie, messages ; arbres ET/OU, SysML, BPMN', html:`
<div class="key">Le manuel indique que les modèles de la section 3.4.6 (dont le diagramme de séquence) <b>ne sont pas examinés</b> au niveau Fondation. À connaître surtout pour les reconnaître.</div>
<h3>Diagramme de séquence UML</h3>
<p>Il décrit l'<b>interaction</b> entre des partenaires de communication (systèmes, composants, objets) : la <b>suite des messages</b> d'un <b>scénario</b>. Il montre l'aspect <b>dynamique</b> : il peut servir pour la perspective fonction et flux <b>et</b> pour état et comportement.</p>${G('fn_seq')}
<ul><li><b>Ligne de vie</b> (pointillés) : le rôle d'un acteur ou d'un objet dans le scénario.</li><li><b>Activation</b> (barre) : le rôle est actif (il contrôle l'interaction ou traite un message).</li><li><b>Fin</b> (X) : fin du rôle dans l'interaction.</li><li><b>Message synchrone</b> (flèche pleine) : l'expéditeur <b>attend</b> une réponse. <b>Message asynchrone</b> (flèche ouverte) : il n'attend pas. <b>Réponse</b> : flèche en pointillés.</li><li><b>Cercle plein</b> : message venant de (ou allant vers) un objet <b>extérieur</b> au scénario.</li></ul>
${G('f317')}${G('fx_seq')}
<h3>Autres modèles cités (hors examen)</h3>
<ul><li><b>Arbre ET/OU</b> pour les objectifs : ET = tous les sous-objectifs doivent être atteints ; OU = au moins un. Approches plus élaborées : <b>GRL</b>, <b>KAOS</b>, <b>i*</b>.</li><li><b>Diagramme de définition de blocs SysML</b> : extension du diagramme de classes, utilisable pour le contexte ou la structure d'un système.</li><li><b>Domain stories</b> : raconter visuellement comment les acteurs travaillent, avec des symboles du domaine (un tableau et des post-it suffisent).</li><li><b>BPMN</b> : modèles de processus métier.</li></ul>
` },
];
// insérer à la place de i3b
const at = S.chapters.findIndex(c => c.id === 'i3b');
S.chapters.splice(at, 1, ...CH);
const P = S.parts.find(p => p.id === 'reste'); P.chapters = P.chapters.filter(c => c !== 'i3b');
S.parts.splice(1, 0, { id:'uml', label:'Chapitre 3 · Les diagrammes UML', chapters:CH.map(c => c.id), blanc:'Examen blanc' });
S.blancs = (S.blancs || []).concat([{ icon:'shuffle', label:'Diagrammes UML (ch. 3)', sub:'Compléter, classer, construire et corriger des diagrammes', opts:{ chapter:'part:uml', types:['diag','sort','fill','order'], n:15 } }]);

// ---------- 2. Les explications simples ----------
SIMPLE.u0 = `<p class="lead">Un <b>modèle</b>, c'est un dessin simplifié de la réalité, fait <b>dans un but</b>. Le <b>diagramme</b>, c'est le dessin lui-même.</p><p><b>Syntaxe</b> = les symboles et les règles pour les assembler. <b>Sémantique</b> = ce qu'ils veulent dire.</p><p>Un dessin se comprend vite, mais il ne peut pas tout dire : on ajoute <b>toujours du texte</b>.</p><p>3 façons de regarder un système : ses <b>données</b> (classes), ses <b>étapes</b> (activité), ses <b>états</b> (états).</p>`;
SIMPLE.u1 = `<p class="lead">Le système au milieu, ceux qui lui parlent autour, et des flèches pour <b>ce qui circule</b>.</p>${G('fx_dfd')}<p>Celui qui <b>donne</b> au système = <b>source</b>. Celui qui <b>reçoit</b> = <b>puits</b>. On ne dit pas <b>comment</b> (mail, site…).</p>`;
SIMPLE.u2 = `<p class="lead">Des bonshommes (<b>acteurs</b>) reliés à des ovales (<b>ce que le système leur permet de faire</b>), dans un rectangle (<b>le système</b>).</p>${G('fx_uc')}<p>Ovale = verbe + nom. Trait = <b>sans flèche</b>. Un acteur peut être un autre système (la Banque).</p>`;
SIMPLE.u3 = `<p class="lead">Les <b>« choses » à mémoriser</b> (Étudiant, Réservation, Plat), leurs infos et leurs liens, avec des <b>nombres</b> aux bouts des traits.</p>${G('fx_cls')}<p>On lit : <b>un</b> étudiant passe <b>0..*</b> (zéro ou plusieurs) réservations. Le nombre se lit <b>à l'autre bout</b>.</p>`;
SIMPLE.u4 = `<p class="lead">Un <b>organigramme</b> des étapes : rectangles arrondis = actions, losange = <b>choix</b>, barre noire = <b>en même temps</b>.</p>${G('fx_act')}<p>Les conditions des choix sont entre crochets : [solde suffisant].</p>`;
SIMPLE.u5 = `<p class="lead">Les <b>étapes de vie</b> d'un objet et ce qui le fait passer de l'une à l'autre.</p>${G('fx_st')}<p>Sur une flèche : <b>événement [condition] / activité</b>.</p>`;
SIMPLE.u6 = `<p class="lead">Le diagramme de <b>séquence</b> montre qui envoie quel <b>message</b> à qui, de haut en bas, dans le temps. <b>Hors examen</b>.</p>${G('fx_seq')}`;

// ---------- 3. Rattacher les anciennes questions « i3b » au bon chapitre ----------
QUESTIONS.forEach(q => { if (q.s !== 'oib' || q.c !== 'i3b') return;
  const t = q.q + ' ' + (q.o || []).join(' ');
  q.c = /DFD|contexte|terminateur|source|puits/i.test(t) ? 'u1' : /cas d'utilisation/i.test(t) ? 'u2' : /classe|multiplicit|1\.\.\*/i.test(t) ? 'u3' : /activité|bifurcation|jonction|garde|décision/i.test(t) ? 'u4' : /état|Envoyé|Choisi|prélevée/i.test(t) ? 'u5' : /séquence/i.test(t) ? 'u6' : 'u0';
});

// ---------- 4. Questions et exercices ----------
// u0 : bases
const u0 = [
Q('oib','u0',"Deux analystes utilisent les mêmes symboles mais ne leur donnent pas le même sens. Quel aspect du langage pose problème ?",["La sémantique","La syntaxe","La pragmatique","L'agrégation"],"Syntaxe = les symboles et leurs règles de combinaison ; sémantique = leur signification."),
Q('oib','u0',"Une équipe utilise son propre langage de dessin, non normalisé. Que doit-elle faire ?",["Expliquer la syntaxe et la sémantique au lecteur, par exemple avec une légende","Rien, un dessin se comprend toujours","Le remplacer obligatoirement par UML","Le transformer en texte"],"Un langage non normalisé doit être expliqué au lecteur."),
Q('oib','u0',"On modélise le fonctionnement actuel de la cantine avec ses tickets papier. Quel type de modèle ?",["Descriptif","Prescriptif","Pragmatique","Formel"],"Descriptif = réalité actuelle ; prescriptif = réalité future souhaitée."),
Q('oib','u0',"On dessine le futur parcours de réservation dans la nouvelle appli. Quel type de modèle ?",["Prescriptif","Descriptif","Agrégé","Sélectif"],"Il décrit la réalité attendue ou exigée."),
Q('oib','u0',"On regroupe les 12 étapes de paiement en une seule boîte « Payer » pour simplifier le modèle. Quelle façon de réduire l'information ?",["L'agrégation (compression)","La sélection","La traçabilité","La validation"],"Agrégation = on condense en enlevant les détails ; sélection = on ne garde qu'une partie du sujet."),
Q('oib','u0',"On ne dessine que la partie « paiement » du système et on laisse de côté le reste. Quelle façon de réduire l'information ?",["La sélection","L'agrégation","La compression","La paraphrase"],"On ne sélectionne que les informations pertinentes."),
Q('oib','u0',"Quel risque si on réduit TROP l'information dans un modèle ?",["Une image floue ou incorrecte de la réalité","Un modèle trop lourd","Une syntaxe invalide","Aucun risque"],"Il faut réduire sans déformer la réalité."),
Q('oib','u0',"Une exigence dit « la page doit s'afficher en moins de 2 secondes ». Comment la documenter ?",["En langage naturel, à côté des modèles","Dans un diagramme de classes","Dans un diagramme d'activité","Dans un diagramme de cas d'utilisation"],"Les modèles servent surtout pour les exigences fonctionnelles ; la qualité et les contraintes s'écrivent en texte."),
Q('oib','u0',"Une équipe a 4 diagrammes différents pour le même système et ils se contredisent. Quelle limite des modèles cela illustre-t-il ?",["Il est difficile de garder plusieurs modèles cohérents","Les modèles sont trop faciles à comprendre","La syntaxe est trop restreinte","L'analyse automatisée est impossible"],"Cela demande beaucoup de discipline et de coordination."),
Q('oib','u0',"On veut savoir quelles informations (Client, Commande, Livre) le système doit mémoriser. Quelle perspective ?",["Structure et données","Fonction et flux","État et comportement","Contexte"],"Diagramme de classes."),
Q('oib','u0',"On veut décrire les étapes pour traiter une commande, dans l'ordre, avec les choix. Quelle perspective ?",["Fonction et flux","Structure et données","État et comportement","Objectifs"],"Diagramme d'activité."),
Q('oib','u0',"On veut décrire comment une commande passe de Validée à Payée puis Expédiée. Quelle perspective ?",["État et comportement","Structure et données","Fonction et flux","Contexte"],"Diagramme d'états."),
Q('oib','u0',"On dessine un diagramme à partir d'exigences écrites pour y repérer les oublis et les contradictions. À quoi sert le modèle ici ?",["Valider des exigences textuelles","Spécifier à la place du texte","Décomposer la réalité","Remplacer le glossaire"],"4 usages : spécifier, décomposer, paraphraser, valider."),
M('oib','u0',"Quels sont des AVANTAGES des modèles par rapport au texte ?",["Plus faciles à comprendre et à retenir","Moins de charge cognitive (un seul aspect)","Moins d'ambiguïtés grâce à une syntaxe restreinte","Ils expriment très bien les exigences de qualité","Analyse automatisée possible"],[0,1,2,4],"Les exigences de qualité sont justement une limite des modèles."),
M('oib','u0',"Quelles sont les 3 propriétés d'un modèle ?",["Il a un but","Il représente la réalité","Il réduit l'information","Il est toujours normalisé"],[0,1,2],"Un modèle n'est pas forcément normalisé."),
FILL('oib','u0',"Complète la définition.","Un ⟨1⟩ est une représentation abstraite d'une partie de la réalité, existante ou à créer.\nSa représentation graphique s'appelle un ⟨2⟩.\nLa partie de la réalité modélisée s'appelle l'⟨3⟩.",[["modèle","diagramme","glossaire"],["diagramme","modèle","artefact"],["original","exemplaire","objet"]],"Modèle → diagramme → original."),
FILL('oib','u0',"Syntaxe ou sémantique ?","Les symboles et leurs règles de combinaison = la ⟨1⟩.\nLa signification des symboles = la ⟨2⟩.\nUn langage normalisé comme UML est un langage de modélisation ⟨3⟩.",[["syntaxe","sémantique"],["sémantique","syntaxe"],["formel","libre","naturel"]],"Comme la grammaire et le sens dans une langue."),
SORT('oib','u0',"Quelle perspective ?",["Structure et données","Fonction et flux","État et comportement"],[["Diagramme de classes",0],["ERD (entités-relations)",0],["Diagramme d'activité",1],["BPMN",1],["Diagramme d'états",2],["Statecharts de Harel",2]],"Classes = données ; activité = étapes ; états = cycle de vie."),
SORT('oib','u0',"Avantage ou limite des modèles ?",["Avantage","Limite"],[["Plus facile à retenir",0],["Moins d'ambiguïtés",0],["Analyse automatisée",0],["Cohérence difficile entre modèles",1],["Peu adaptés aux exigences de qualité",1],["Tout ne peut pas être exprimé",1]],"D'où : toujours accompagner les modèles de texte."),
];
// u1 : DFD
const u1 = [
Q('oib','u1',"Dans un DFD de contexte, comment est représenté le système ?",["Par un processus (un rond) au centre, avec un nom clair","Par un rectangle sur le côté","Par un bonhomme","Par un losange"],"Les terminateurs sont des rectangles autour."),
Q('oib','u1',"La Banque envoie une confirmation de paiement à l'appli de la cantine. Pour ce flux, la Banque est…",["…une source","…un puits","…un acteur UML","…une frontière"],"Source = fournit des informations au système."),
Q('oib','u1',"L'appli envoie la liste des repas à préparer à la Cuisine, qui n'envoie rien en retour. La Cuisine est…",["…un puits","…une source","…les deux","…le système"],"Puits = reçoit des informations du système."),
Q('oib','u1',"Un étudiant envoie une réservation et reçoit un ticket. Que peut-on dire ?",["Il est à la fois source et puits","Il est seulement source","Il est seulement puits","Ce n'est pas un terminateur"],"Un terminateur peut jouer les deux rôles."),
Q('oib','u1',"Quel nom convient le mieux pour une flèche de DFD de contexte ?",["Commande","Envoyer un mail avec la commande","Formulaire web n° 3","Le client clique sur Valider"],"Un nom logique de ce qui est transféré, sans dire comment."),
Q('oib','u1',"Faut-il détailler dans le DFD de contexte le nom, l'adresse et le téléphone du client ?",["Non, ces détails ne sont pas pertinents à ce niveau","Oui, toujours","Oui, sous forme de multiplicités","Seulement pour les puits"],"On reste au niveau « données client »."),
Q('oib','u1',"Un imprimeur livre physiquement des livres au système. Peut-on le montrer dans le DFD ?",["Oui, un flux peut être matériel ou immatériel","Non, seulement des informations","Non, il faut un diagramme de classes","Seulement avec une activité"],"Les flux peuvent être des objets matériels."),
Q('oib','u1',"À quoi sert principalement un modèle de contexte selon le manuel ?",["Révéler des sources d'exigences et identifier les interfaces","Décrire l'ordre des étapes","Lister les attributs des classes","Décrire les états d'un objet"],"Ce n'est pas une description graphique des exigences."),
Q('oib','u1',"Existe-t-il un langage normalisé pour les modèles de contexte ?",["Non : on utilise souvent des DFD, des cas d'utilisation UML ou des diagrammes boîtes et lignes","Oui, uniquement le DFD","Oui, uniquement UML","Oui, BPMN"],"Pas de langage normalisé pour le contexte."),
DIAG('oib','u1',"Construis le DFD de contexte : l'étudiant envoie une réservation et reçoit un ticket ; l'appli envoie une demande de paiement à la banque, qui renvoie une confirmation ; l'appli envoie à la cuisine les repas à préparer.","fx_dfd",["Étudiant","Banque","Cuisine","Réservation","Confirmation","Repas à préparer"],"Terminateurs : Étudiant, Banque, Cuisine. Flux entrants : Réservation, Confirmation. Flux sortants : Ticket, Demande de paiement, Repas à préparer.",["Cuisinier","Payer"]),
SORT('oib','u1',"Dans le DFD de la cantine, chaque flux entre ou sort du système ?",["Entre (vient d'une source)","Sort (va vers un puits)"],[["Réservation (de l'étudiant)",0],["Confirmation (de la banque)",0],["Ticket (vers l'étudiant)",1],["Demande de paiement (vers la banque)",1],["Repas à préparer (vers la cuisine)",1]],"Entrant = la source donne ; sortant = le puits reçoit."),
FILL('oib','u1',"Les éléments du DFD de contexte.","Le système est placé au ⟨1⟩.\nLes rectangles autour sont des ⟨2⟩.\nCelui qui fournit des informations est une ⟨3⟩ ; celui qui en reçoit est un ⟨4⟩.",[["centre","bord","haut"],["terminateurs","acteurs","états"],["source","puits"],["puits","source"]],"Le DFD montre une frontière claire entre le système et son environnement."),
];
// u2 : cas d'utilisation
const u2 = [
Q('oib','u2',"Quel nom convient pour un cas d'utilisation ?",["Réserver un repas","Réservation","Base de données des repas","L'étudiant"],"Verbe + nom."),
Q('oib','u2',"Le système bancaire qui valide les paiements de l'appli doit-il apparaître dans le diagramme de cas d'utilisation ?",["Oui, comme acteur : un acteur peut être un autre système","Non, seuls les humains sont des acteurs","Oui, comme cas d'utilisation","Oui, à l'intérieur de la frontière"],"Acteurs = utilisateurs directs ou autres systèmes."),
Q('oib','u2',"Un analyste ajoute une flèche sur l'association entre l'acteur et le cas d'utilisation pour montrer les données envoyées. Est-ce correct ?",["Non : l'association n'a ni direction ni flux de données, elle indique le bénéfice","Oui, c'est obligatoire","Oui, mais seulement pour les systèmes","Oui, comme dans un DFD"],"Le sens des données, c'est le DFD."),
Q('oib','u2',"Où place-t-on les acteurs par rapport à la frontière du système ?",["À l'extérieur","À l'intérieur","Sur la frontière","Indifféremment"],"Dedans : les fonctions ; dehors : les acteurs."),
Q('oib','u2',"Où écrit-on les préconditions, le déclencheur et les postconditions d'un cas d'utilisation ?",["Dans la spécification textuelle du cas d'utilisation","Sur l'association","Dans le diagramme de classes","Dans le DFD"],"Modèle de cas d'utilisation = diagramme + spécification textuelle."),
Q('oib','u2',"Le scénario du cas « Payer en ligne » devient long, avec beaucoup d'alternatives. Que recommande le manuel ?",["Le visualiser avec un diagramme d'activité","Ajouter des flèches dans le diagramme de cas","Le supprimer","En faire un DFD"],"Diagramme d'activité pour les scénarios complexes."),
Q('oib','u2',"Quelle est la grande différence entre le DFD de contexte et le diagramme de cas d'utilisation ?",["Le DFD montre ce qui circule (système = boîte noire) ; le cas d'utilisation montre les fonctions offertes aux utilisateurs","Ils sont identiques","Le cas d'utilisation montre les états","Le DFD montre les classes"],"Deux vues du contexte : flux d'information vs fonctions."),
Q('oib','u2',"Qui a proposé les cas d'utilisation ?",["Jacobson (1992)","Harel (1988)","DeMarco (1978)","Chen (1976)"],"Harel = statecharts ; DeMarco = analyse structurée (DFD) ; Chen = ERD."),
Q('oib','u2',"La spécification détaillée des cas d'utilisation fait-elle partie de la modélisation du contexte ?",["Non, elle peut être élaborée plus tard","Oui, elle est obligatoire dès le début","Oui, elle remplace le diagramme","Non, elle est interdite"],"Remarque du manuel."),
(F('fe_uc'), M('oib','u2',"Ce diagramme contient 3 erreurs. Lesquelles ?",["① L'association a une flèche, alors qu'elle n'a pas de direction","② « Menu » n'est pas un nom verbe + nom","③ Le Cuisinier (acteur) est dessiné à l'intérieur de la frontière du système","Il manque des multiplicités sur les associations","Les cas d'utilisation devraient être des rectangles"],[0,1,2],"Corrections : un trait simple, « Consulter le menu », et le Cuisinier à l'extérieur du rectangle.")),
DIAG('oib','u2',"Construis le diagramme : l'appli de la cantine permet à l'étudiant de consulter le menu, de réserver un repas et de payer en ligne ; le paiement passe par la banque ; le cuisinier prépare les repas.","fx_uc",["Appli de la cantine","Étudiant","Banque","Cuisinier","Payer en ligne"],"Le nom du système va en haut de la frontière ; les 3 acteurs dehors ; « Payer en ligne » est relié à l'étudiant et à la banque.",["Menu","Base de données"]),
SORT('oib','u2',"Dans le diagramme de la cantine, acteur ou cas d'utilisation ?",["Acteur","Cas d'utilisation"],[["Étudiant",0],["Banque (système)",0],["Cuisinier",0],["Réserver un repas",1],["Consulter le menu",1],["Payer en ligne",1]],"Acteurs dehors (bonshommes), cas dedans (ovales)."),
FILL('oib','u2',"Les éléments du diagramme de cas d'utilisation.","Bonhomme → ⟨1⟩\nOvale → ⟨2⟩\nTrait sans flèche → ⟨3⟩\nGrand rectangle → ⟨4⟩",[["acteur","terminateur","classe"],["cas d'utilisation","état","action"],["association","flux de données","transition"],["frontière du système","classe","activité"]],"L'association indique seulement que l'acteur reçoit le bénéfice du cas."),
SORT('oib','u2',"DFD de contexte ou diagramme de cas d'utilisation ?",["DFD","Cas d'utilisation"],[["Flèches nommées avec un sens",0],["Système vu comme une boîte noire",0],["Sources et puits",0],["Traits sans flèche",1],["Noms en verbe + nom",1],["Frontière avec les fonctions dedans",1]],"Deux façons de modéliser le contexte."),
];
// u3 : classes
const u3 = [
Q('oib','u3',"« Client 1 — soumet — 1..* Commande ». Combien de commandes peut soumettre UN client ?",["Une ou plusieurs","Exactement une","Zéro ou plusieurs","Zéro ou une"],"On lit le nombre à l'autre bout : 1..* du côté Commande."),
Q('oib','u3',"« Client 1 — soumet — 1..* Commande ». Par combien de clients une commande est-elle soumise ?",["Exactement un","Un ou plusieurs","Zéro ou un","Plusieurs"],"Le 1 est écrit du côté Client."),
Q('oib','u3',"Une réservation peut avoir au plus un avis, mais l'avis est facultatif. Quelle multiplicité du côté Avis ?",["0..1","1","1..*","0..*"],"Zéro ou un."),
Q('oib','u3',"Une équipe de foot a exactement 11 titulaires. Quelle multiplicité du côté Titulaire ?",["11","1..*","0..11","*"],"Une valeur fixe s'écrit telle quelle (comme « 7 » dans le manuel)."),
Q('oib','u3',"Un étudiant peut n'avoir jamais réservé, ou avoir réservé plusieurs fois. Multiplicité du côté Réservation ?",["0..*","1..*","1","0..1"],"Zéro ou plusieurs."),
Q('oib','u3',"On veut noter que le prix d'un plat est un nombre. Comment l'écrire ?",["Un attribut « prix : nombre » dans la classe Plat","Une classe Prix reliée par une flèche","Une multiplicité « nombre »","Un rôle « prix »"],"Attribut : type."),
Q('oib','u3',"« Si le solde est insuffisant, proposer une recharge » : où le documenter ?",["En texte ou dans un diagramme d'activité, pas dans le diagramme de classes","Comme attribut de la classe Étudiant","Comme multiplicité","Comme nom d'association"],"C'est un comportement : il ne peut pas être modélisé dans un diagramme de classes."),
Q('oib','u3',"Le diagramme de classes indique que « statut » peut valoir Créée, Payée, Servie, Annulée. Que ne dit-il PAS ?",["Dans quel ordre le statut change (c'est le diagramme d'états)","Quelles valeurs sont possibles","Le type de l'attribut","À quelle classe appartient l'attribut"],"L'ordre des changements d'état se voit dans un diagramme d'états."),
Q('oib','u3',"Quel lien entre le diagramme de classes et le glossaire ?",["Les termes des classes sont définis dans le glossaire, et le diagramme ajoute la structure et les liens entre ces termes","Aucun","Le diagramme remplace le glossaire","Le glossaire contient les multiplicités"],"Le modèle de données complète le glossaire."),
Q('oib','u3',"Qui a conçu UML et depuis quand est-il normalisé ?",["Booch, Rumbaugh et Jacobson ; normalisé depuis 1997","Harel ; depuis 1988","DeMarco ; depuis 1978","Chen ; depuis 1976"],"UML est un ensemble intégré de diagrammes."),
Q('oib','u3',"Dans l'exemple du manuel, l'attribut « auteur : texte[1..*] » signifie…",["…un livre a un ou plusieurs auteurs","…un auteur écrit plusieurs livres","…l'auteur est facultatif","…un seul auteur"],"Et « sous-titre : texte[0..1] » = sous-titre facultatif."),
Q('oib','u3',"Un objet métier peut-il être immatériel, comme une demande de formation ?",["Oui, il peut être matériel ou immatériel","Non, seulement des objets physiques","Seulement s'il a un prix","Seulement dans un DFD"],"Ex. du manuel : vélo, pédale, mais aussi demande de formation, panier."),
(F('fe_cls'), M('oib','u3',"Ce diagramme contient 2 erreurs. Lesquelles ?",["① « si stock vide : appeler imprimeur » est un comportement, pas un attribut","② Il manque les multiplicités aux bouts de l'association","La classe Commande devrait être un ovale","L'association devrait avoir une flèche pleine"],[0,1],"Le comportement va dans un texte ou un diagramme d'activité ; chaque bout d'association a une multiplicité.")),
DIAG('oib','u3',"Complète les multiplicités : chaque réservation est passée par exactement un étudiant ; un étudiant peut faire zéro ou plusieurs réservations ; une réservation contient entre 1 et 3 plats.","fx_cls",["1","0..*","1..3"],"Côté Étudiant : 1 ; côté Réservation : 0..* ; côté Plat : 1..3.",["0..1","1..*","3"]),
FILL('oib','u3',"Multiplicités : complète.","0..1 = ⟨1⟩\n0..* = ⟨2⟩\n1..* = ⟨3⟩\n1 = ⟨4⟩",[["zéro ou un","un ou plusieurs","exactement un"],["zéro ou plusieurs","un ou plusieurs","zéro ou un"],["un ou plusieurs","zéro ou plusieurs","exactement un"],["exactement un","zéro ou un","un ou plusieurs"]],"« 1 » est la valeur par défaut."),
FILL('oib','u3',"Transforme le texte en diagramme de classes.","« Une bibliothèque prête des livres à des adhérents. Chaque livre a un titre. »\nBibliothèque, Livre, Adhérent → des ⟨1⟩\ntitre → un ⟨2⟩ de Livre\n« prête » → une ⟨3⟩",[["classes","attributs","états"],["attribut","classe","rôle"],["association","classe","multiplicité"]],"Noms → classes ; informations → attributs ; verbes → associations ; quantités → multiplicités."),
SORT('oib','u3',"Peut-on le mettre dans un diagramme de classes ?",["Oui","Non (texte, activité ou états)"],[["Un client a un nom",0],["Une commande contient 1 livre",0],["Le prix est un nombre",0],["Si le stock est vide, imprimer le livre",1],["La commande est payée après l'envoi",1],["Annuler la commande à toute étape",1]],"Le diagramme de classes est statique : pas de comportement ni d'ordre."),
SORT('oib','u3',"Dans le texte « Un étudiant réserve au plus 3 plats ; chaque plat a un prix », que devient chaque élément ?",["Classe","Attribut","Association","Multiplicité"],[["Étudiant",0],["Plat",0],["prix",1],["réserve",2],["au plus 3",3]],"Méthode noms / informations / verbes / quantités."),
];
// u4 : activité
const u4 = [
Q('oib','u4',"Après « Débiter le compte », l'appli doit envoyer le ticket ET prévenir la cuisine en même temps. Quel symbole ?",["Une bifurcation (barre : 1 entrée, plusieurs sorties)","Un nœud de décision","Un nœud de fusion","Un nœud final"],"Barre = en parallèle ; losange = un choix."),
Q('oib','u4',"Selon que le solde est suffisant ou non, on débite ou on propose une recharge. Quel symbole ?",["Un nœud de décision avec des gardes [ ]","Une bifurcation","Une jonction","Une terminaison de flux"],"Chaque sortie a une garde ; on prend celle qui est vraie."),
Q('oib','u4',"On doit attendre que le ticket soit envoyé ET la cuisine prévenue avant de terminer. Quel symbole ?",["Une jonction","Une fusion","Une décision","Une bifurcation"],"La jonction attend toutes les actions parallèles."),
Q('oib','u4',"Deux chemins alternatifs (jamais en même temps) se rejoignent avant l'étape suivante. Quel symbole ?",["Un nœud de fusion (losange)","Une jonction (barre)","Une bifurcation","Un état final"],"Fusion = flux non simultanés ; jonction = flux simultanés."),
Q('oib','u4',"Comment écrit-on une garde ?",["Entre crochets : [solde suffisant]","Entre parenthèses : (solde suffisant)","Dans un ovale","Avec une barre oblique : / solde suffisant"],"La garde doit être vraie pour passer."),
Q('oib','u4',"Un diagramme d'activité peut-il avoir plusieurs nœuds finaux ?",["Oui","Non, un seul","Seulement s'il n'a pas de décision","Seulement en BPMN"],"Il peut y avoir plusieurs nœuds finaux."),
Q('oib','u4',"Quelle différence entre le nœud final et la terminaison de flux ?",["Le nœud final termine toute l'activité ; la terminaison de flux ne termine qu'un flux","Aucune","La terminaison termine toute l'activité","Le nœud final est un losange"],"Terminaison de flux = ⊗."),
Q('oib','u4',"Dans l'exemple du manuel, la commande ou le client est invalide et la commande est annulée. Comment s'appelle ce scénario ?",["Un flux exceptionnel","Le scénario de base","Un flux alternatif","Une bifurcation"],"Il traite une condition fonctionnelle défectueuse."),
Q('oib','u4',"Dans l'exemple du manuel, le livre est en rupture de stock et on lance une impression. Comment s'appelle ce scénario ?",["Un flux alternatif","Un flux exceptionnel","Le scénario de base","Une erreur"],"Ce n'est pas une erreur, juste un autre chemin valable."),
Q('oib','u4',"Pourquoi le manuel met-il paiement, re-livraison et facturation dans des diagrammes séparés ?",["Pour séparer les préoccupations : modifier un flux n'affecte pas les autres","Parce qu'UML l'impose","Parce qu'un diagramme ne peut avoir que 5 actions","Pour cacher des informations"],"Décomposer la fonctionnalité garde les choses simples."),
Q('oib','u4',"Peut-on mettre le scénario principal, les alternatifs et les exceptions dans un même diagramme d'activité ?",["Oui, tant qu'il reste compréhensible","Non, jamais","Seulement les exceptions","Seulement avec un diagramme d'états"],"Remarque du manuel."),
DIAG('oib','u4',"Construis le diagramme : l'étudiant choisit un repas, puis le système vérifie le solde. Si le solde est insuffisant, il propose une recharge. Sinon, il débite le compte, puis envoie le ticket et prévient la cuisine en même temps.","fx_act",["Choisir un repas","Vérifier le solde","[solde insuffisant]","[solde suffisant]","Débiter le compte","Proposer une recharge"],"Choix = losange avec deux gardes ; « en même temps » = bifurcation puis jonction.",["[repas choisi]","Imprimer le menu"]),
DIAG('oib','u4',"Retrouve le nom de chaque symbole du diagramme d'activité.","fn_act",["Nœud de départ","Nœud final","Terminaison de flux","Nœud de décision","Nœud de fusion","Bifurcation","Jonction"],"Losange : décision (1 entrée) ou fusion (1 sortie). Barre : bifurcation (1 entrée) ou jonction (1 sortie).",["État initial","Transition"]),
ORDER('oib','u4',"Remets dans l'ordre le scénario de base de l'exemple du manuel (commande d'un livre en stock).",["Valider la commande","Valider les infos client","Vérifier le stock","Préparer la commande","Envoyer la commande"],"Les validations d'abord, puis le stock, puis préparer et envoyer.",["Envoyer travail d'impression"]),
SORT('oib','u4',"Décision, fusion, bifurcation ou jonction ?",["Décision","Fusion","Bifurcation","Jonction"],[["Losange : 1 entrée, 2 sorties avec gardes",0],["Losange : 2 entrées, 1 sortie",1],["Barre : 1 entrée, 3 sorties",2],["Barre : 3 entrées, 1 sortie",3]],"Losange = choix (un seul chemin) ; barre = parallèle (tous les chemins)."),
FILL('oib','u4',"Traduis le scénario en symboles.","« Si le client est valide… sinon… » → un nœud de ⟨1⟩ avec des ⟨2⟩\n« … et en même temps … » → une ⟨3⟩, puis une ⟨4⟩ pour attendre la fin des deux",[["décision","fusion","jonction"],["gardes","multiplicités","rôles"],["bifurcation","fusion","décision"],["jonction","bifurcation","décision"]],"Bifurcation et jonction vont ensemble."),
];
// u5 : états
const u5 = [
Q('oib','u5',"Sur une transition « annulation [avant 10 h] / rembourser », que représente « [avant 10 h] » ?",["La condition (garde) qui doit être vraie","L'événement déclencheur","L'activité réalisée","Le nom de l'état"],"Événement [condition] / activité."),
Q('oib','u5',"Sur la même transition, que représente « rembourser » ?",["L'activité réalisée pendant la transition","L'événement","La condition","L'état final"],"L'activité est facultative."),
Q('oib','u5',"À 11 h, un étudiant demande l'annulation d'une réservation payée (garde [avant 10 h]). Que se passe-t-il ?",["Rien : la condition est fausse, la transition n'a pas lieu","La réservation est annulée sans remboursement","Elle est annulée et remboursée","Elle passe à Servie"],"Une transition n'a lieu que si la condition est vraie."),
Q('oib','u5',"Un système passe-t-il d'un état à un autre tout seul ?",["Non, il faut un déclencheur venant du système ou de son environnement","Oui, automatiquement","Oui, après un délai fixe","Seulement s'il n'a pas d'état final"],"Remarque du manuel."),
Q('oib','u5',"Une transition peut-elle revenir au même état ?",["Oui, ex. la commande reste « Choisi » tant que la sélection est incomplète","Non, jamais","Seulement vers l'état initial","Seulement dans un diagramme d'activité"],"Exemple du manuel."),
Q('oib','u5',"Les clients veulent pouvoir annuler à toute étape. Ajouter une flèche vers Annulé depuis chaque état rendrait le diagramme illisible. Que propose le manuel ?",["Ajouter une exigence textuelle","Supprimer l'état Annulé","Faire un diagramme de classes","Interdire l'annulation"],"Le texte garde le modèle simple."),
Q('oib','u5',"Dans l'exemple du manuel, on voit que le paiement a lieu après l'envoi. Que peut faire l'analyste ?",["Demander aux parties prenantes si c'est bien ce qu'elles veulent","Rien, le diagramme a toujours raison","Supprimer l'état Payé","Changer le diagramme de classes"],"Le diagramme d'états aide à valider les exigences."),
Q('oib','u5',"De qui viennent les statecharts (diagrammes d'état) ?",["Harel (1988)","Jacobson (1992)","Booch (1997)","DeMarco (1978)"],"Repris en UML comme diagrammes de machine à états."),
Q('oib','u5',"Lequel est un exemple d'états d'un SYSTÈME selon le manuel ?",["Marche, Attente, Arrêt","Client, Commande, Livre","Valider, Préparer, Envoyer","Source, Puits"],"Pour un objet métier : Passée, Validée, Payée, Expédiée, Terminée."),
DIAG('oib','u5',"Construis le diagramme d'états d'une réservation : créée, elle devient payée quand le paiement est reçu, puis servie quand le repas est servi. On peut l'annuler seulement avant 10 h ; si elle était payée, on la rembourse.","fx_st",["Créée","Payée","Servie","Annulée","paiement reçu","/ rembourser"],"« paiement reçu » est l'événement ; [avant 10 h] la condition ; « / rembourser » l'activité.",["Réservée","/ payer"]),
DIAG('oib','u5',"Retrouve chaque élément de la notation du diagramme d'états.","fn_st",["État initial","État final","État","événement","[condition]","/ activité"],"Une transition s'écrit : événement [condition] / activité.",["Nœud de décision","Garde"]),
ORDER('oib','u5',"Remets dans l'ordre la vie normale d'une commande (exemple du manuel, sans rupture de stock).",["Nouveau","Validé","Choisi","Envoyé","Payé","Traité"],"Le paiement a lieu après l'envoi dans cet exemple.",["Annulé"]),
SORT('oib','u5',"Dans « commande prélevée [complètement prélevée] / emballer, envoyer, facturer », classe chaque partie.",["Événement","Condition","Activité"],[["commande prélevée",0],["[complètement prélevée]",1],["emballer, envoyer, facturer",2]],"Événement [condition] / activité."),
SORT('oib','u5',"Diagramme d'états ou diagramme de classes ?",["États","Classes"],[["Ordre des changements de statut",0],["Transitions autorisées",0],["Événement qui fait changer l'objet",0],["Valeurs possibles du statut",1],["Type de l'attribut statut",1],["Lien entre Client et Commande",1]],"Classes = ce qui existe ; états = comment ça évolue."),
];
// u6 : séquence (bonus)
const u6 = [
Q('oib','u6',"Dans un diagramme de séquence, l'appli envoie « payer(montant) » à la banque et attend la réponse. Quel type de message ?",["Synchrone (flèche pleine)","Asynchrone (flèche ouverte)","Réponse (pointillés)","Message perdu"],"Synchrone = l'expéditeur attend une réponse."),
Q('oib','u6',"L'appli prévient la cuisine sans attendre de réponse. Quel type de message ?",["Asynchrone","Synchrone","Réponse","Activation"],"Asynchrone = pas d'attente."),
Q('oib','u6',"Que représente la ligne en pointillés sous chaque rôle ?",["La ligne de vie","Un message de réponse","Une association","La frontière du système"],"La barre dessus = activation ; le X = fin."),
Q('oib','u6',"Le diagramme de séquence est-il au programme de l'examen Fondation ?",["Non, il fait partie des modèles supplémentaires non examinés","Oui, c'est le plus important","Oui, avec le DFD","Seulement la notation des états"],"Section 3.4.6 du manuel."),
Q('oib','u6',"Dans un arbre ET/OU d'objectifs, que signifie une relation OU ?",["Au moins un des sous-objectifs doit être atteint","Tous les sous-objectifs doivent être atteints","Aucun sous-objectif","Exactement un sous-objectif"],"ET = tous."),
SORT('oib','u6',"Classe chaque élément du diagramme de séquence.",["Ligne de vie","Activation","Message synchrone","Message de réponse"],[["Pointillés verticaux sous un rôle",0],["Barre verticale sur la ligne de vie",1],["Flèche pleine : l'expéditeur attend",2],["Flèche en pointillés vers l'expéditeur",3]],"Notation du manuel (fig. 3.14 et 3.15)."),
DIAG('oib','u6',"Complète les messages : l'étudiant demande à réserver un repas ; l'appli demande le paiement du montant à la banque, qui répond « paiement accepté » ; l'appli renvoie le ticket à l'étudiant.","fx_seq",["réserver(repas)","payer(montant)","paiement accepté","ticket"],"Les deux premiers sont synchrones (on attend) ; les deux suivants sont des réponses (pointillés).",["annuler()"]),
];

// ---------- 5. Les leçons interactives ----------
LESSON('u0', 'Les modèles en 5 minutes', [
  INFO('Un modèle, c\'est quoi ?', `<p>Un <b>modèle</b> = un dessin <b>simplifié</b> d'une partie de la réalité, fait <b>dans un but</b>. Le dessin lui-même = le <b>diagramme</b>.</p><p><b>Syntaxe</b> = les symboles et leurs règles. <b>Sémantique</b> = leur sens.</p>`), u0[0], u0[15], u0[16],
  INFO('Descriptif ou prescriptif ?', `<ul><li><b>Descriptif</b> : ce qui existe <b>aujourd'hui</b>.</li><li><b>Prescriptif</b> : ce qu'on veut <b>demain</b>.</li></ul><p>On réduit l'info par <b>agrégation</b> (condenser) ou par <b>sélection</b> (ne garder qu'une partie).</p>`), u0[2], u0[3], u0[4], u0[5],
  INFO('Avantages, limites, perspectives', `<p>Plus clair que du texte, mais <b>pas tout</b> : les exigences de qualité et les contraintes restent en <b>texte</b>.</p><p>3 perspectives : <b>données</b> (classes), <b>étapes</b> (activité), <b>états</b> (états).</p>`), u0[7], u0[17], u0[18], u0[9], u0[10], u0[11],
]);
LESSON('u1', 'Construire un diagramme de contexte', [
  INFO('Les symboles', `${G('f35')}<ul><li>Rond au centre = le <b>système</b>.</li><li>Rectangles = <b>terminateurs</b>.</li><li>Flèches nommées = ce qui circule. <b>Source</b> = donne ; <b>puits</b> = reçoit.</li></ul>`), u1[11], u1[1], u1[2], u1[3],
  INFO('Bien nommer les flux', `<p>Un nom de <b>chose</b> (« Commande »), sans dire <b>comment</b> (mail, site) ni détailler les données. Un flux peut être matériel (un livre) ou immatériel.</p>`), u1[4], u1[5], u1[6],
  INFO('À toi de construire', `<p>Lis bien le scénario : chaque « envoie » est une flèche. Qui donne ? Qui reçoit ?</p>`), u1[9], u1[10],
]);
LESSON('u2', 'Construire un diagramme de cas d\'utilisation', [
  INFO('Les symboles', `${G('f36')}<ul><li>Bonhomme = <b>acteur</b> (personne ou système), <b>dehors</b>.</li><li>Ovale = <b>cas d'utilisation</b>, verbe + nom, <b>dedans</b>.</li><li>Trait <b>sans flèche</b> = association (bénéfice).</li><li>Rectangle = <b>frontière</b> du système.</li></ul>`), u2[12], u2[0], u2[1], u2[2], u2[3],
  INFO('DFD ou cas d\'utilisation ?', `<p>Le <b>DFD</b> montre <b>ce qui circule</b> (flèches avec un sens). Le <b>cas d'utilisation</b> montre <b>ce que le système permet de faire</b> (traits sans flèche).</p>`), u2[13], u2[6],
  INFO('Construire et corriger', `<p>Frontière avec le nom du système → acteurs dehors → fonctions en verbe + nom → traits simples.</p>`), u2[10], u2[9],
]);
LESSON('u3', 'Lire et construire un diagramme de classes', [
  INFO('Les symboles', `${G('fn_cls')}<p>Une <b>classe</b> (nom en haut, attributs dessous), des <b>associations</b> avec un nom, une <b>multiplicité</b> à chaque bout.</p>`), u3[14],
  INFO('Lire une multiplicité', `<p>On part d'<b>un</b> objet et on lit le nombre <b>à l'autre bout</b>.</p>${G('f38')}<p><b>Un</b> client soumet <b>1..*</b> commandes ; <b>une</b> commande est soumise par <b>1</b> client.</p>`), u3[0], u3[1], u3[2], u3[4],
  INFO('Du texte au diagramme', `<p>Noms → <b>classes</b> ; informations → <b>attributs</b> ; verbes → <b>associations</b> ; quantités → <b>multiplicités</b>.</p>`), u3[15], u3[17], u3[13],
  INFO('Ce qui n\'a rien à faire là', `<p>Un <b>comportement</b> (« si… alors… ») ne va pas dans un diagramme de classes : texte ou diagramme d'activité. L'<b>ordre</b> des statuts : diagramme d'états.</p>`), u3[6], u3[16], u3[12],
]);
LESSON('u4', 'Construire un diagramme d\'activité', [
  INFO('Les symboles de base', `${G('fn_act')}`), u4[12],
  INFO('Losange ou barre ?', `<ul><li><b>Losange</b> = un <b>choix</b> : un seul chemin (décision avec [gardes], puis fusion).</li><li><b>Barre</b> = <b>en même temps</b> : tous les chemins (bifurcation, puis jonction).</li></ul>`), u4[14], u4[0], u4[1], u4[2], u4[3],
  INFO('L\'exemple du manuel', `${G('f311')}<p><b>Exceptionnel</b> = infos invalides → annulation. <b>Alternatif</b> = rupture de stock → impression.</p>`), u4[13], u4[7], u4[8],
  INFO('À toi de construire', `<p>Chaque verbe → une action ; chaque « si » → un losange avec deux gardes ; chaque « en même temps » → bifurcation puis jonction.</p>`), u4[15], u4[11],
]);
LESSON('u5', 'Construire un diagramme d\'états', [
  INFO('Les symboles', `${G('fn_st')}<p>Sur une flèche : <b>événement [condition] / activité</b>. La transition n'a lieu que si la condition est <b>vraie</b>.</p>`), u5[10], u5[12], u5[0], u5[1], u5[2],
  INFO('L\'exemple du manuel', `${G('f313')}<p>Une flèche peut revenir au même état (Choisi). Le paiement a lieu après l'envoi : à faire valider par les parties prenantes.</p>`), u5[11], u5[4], u5[6], u5[5],
  INFO('Classes ou états ?', `<p>Le diagramme de <b>classes</b> donne les valeurs possibles du statut ; le diagramme d'<b>états</b> donne l'<b>ordre</b> et les passages autorisés.</p>`), u5[13], u5[9],
]);
LESSON('u6', 'Le diagramme de séquence (bonus)', [
  INFO('Les symboles', `${G('fn_seq')}<p>Hors examen, mais utile pour reconnaître les messages.</p>`), u6[5], u6[0], u6[1], u6[6],
]);
})();
SUBJECTS.find(s => s.id === 'oib').fichesPlus = [{ label:'Fiche diagrammes UML (PDF)', sub:'Chapitre 3 détaillé, à télécharger', href:'fiches/Fiche_diagrammes_UML_chapitre3.pdf' }];
