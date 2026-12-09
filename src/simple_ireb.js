// Explications très simples — Outils d'ingénierie des besoins
SIMPLE.i5a = `
<p class="lead">Avant de construire une maison, tu ne fais pas pareil pour une cabane de jardin et pour un hôpital. En IE c'est pareil : <b>on adapte la façon de travailler</b> (le processus) au projet.</p>
<p><b>IE</b> = ingénierie des exigences = l'art de comprendre <b>ce que les gens veulent</b> du futur logiciel, de l'écrire et de le suivre.</p>
<p>Avant de choisir comment travailler, on regarde la <b>situation</b>. Ce sont les <b>facteurs d'influence</b>. Pose-toi ces questions :</p>
<ul><li><b>Comment travaille le reste du projet ?</b> En cascade ou en agile ? L'IE doit suivre le même rythme. (adéquation au processus global)</li>
<li><b>Qui commande, qui paie, qui utilise ? Y a-t-il un contrat ? Se fait-on confiance ?</b> (contexte du développement). Pas confiance → on écrit tout en détail.</li>
<li><b>Les clients sont-ils disponibles et savent-ils ce qu'ils veulent ?</b> S'ils ne savent pas → il faudra <b>explorer</b> avec eux.</li>
<li><b>Se comprend-on déjà bien ?</b> Oui → processus <b>léger</b>.</li>
<li><b>Est-ce compliqué ou dangereux ?</b> (avion, hôpital) → spécification <b>détaillée</b> et beaucoup de vérifications.</li>
<li><b>Y a-t-il des obligations imposées ?</b> (une norme, un régulateur) = contraintes.</li>
<li><b>A-t-on peu de temps ou d'argent ?</b> → processus <b>léger et itératif</b> : on fait d'abord le plus important.</li>
<li><b>Les besoins vont-ils beaucoup changer ?</b> → <b>itératif</b>.</li>
<li><b>L'équipe est-elle expérimentée ?</b> Sinon, rester <b>simple</b>.</li></ul>
<div class="key">À retenir : il n'y a <b>pas de processus parfait universel</b>. On <b>analyse d'abord</b> la situation, puis on <b>configure</b>.</div>`;

SIMPLE.i5b = `
<p class="lead">Imagine une table de mixage avec <b>3 boutons</b>. Chaque bouton a <b>2 positions</b>. Régler les 3 boutons = choisir ton processus.</p>
<div class="fig">${FIGS.f51}</div>
<p><b>Bouton 1 · le temps (Durée)</b></p>
<ul><li><b>Linéaire</b> : on écrit <b>toutes</b> les exigences <b>au début</b>, une fois pour toutes. Comme une liste de courses complète avant d'aller au magasin. Lourd.</li>
<li><b>Itératif</b> : on écrit un peu, on construit un peu, on recommence. Comme cuisiner en goûtant au fur et à mesure. Léger.</li></ul>
<p><b>Bouton 2 · l'objectif</b></p>
<ul><li><b>Prescriptif</b> : le document d'exigences est un <b>contrat</b>. Tout ce qui est écrit doit être fait. « Je veux exactement ça ».</li>
<li><b>Exploratoire</b> : on connaît seulement le <b>but</b>, on <b>découvre</b> les exigences en chemin. « Je veux un truc pour gagner du temps, on verra quoi ».</li></ul>
<p><b>Bouton 3 · la cible</b></p>
<ul><li><b>Spécifique au client</b> : on fait le logiciel <b>pour un client précis</b> qu'on connaît (sur mesure, comme un costume chez le tailleur).</li>
<li><b>Orienté marché</b> : on fait un <b>produit à vendre à plein de gens</b> qu'on ne connaît pas personnellement (comme un vêtement en magasin, une appli sur l'App Store).</li></ul>
<div class="key"><b>Les boutons s'influencent</b> : linéaire va avec prescriptif ; exploratoire va avec itératif ; un produit pour le marché ne va pas bien avec linéaire + prescriptif.</div>
<div class="trap">Piège classique : « Les délais et le coût sont plus importants que les fonctionnalités » → <b>exploratoire</b>. « Les fonctionnalités sont plus importantes que coût et délais » → <b>prescriptif</b>.</div>
<p>Agile = itératif + exploratoire, avec des itérations de <b>2 à 6 semaines</b> et un <b>Product Owner</b> au centre.</p>`;

SIMPLE.i5c = `
<p class="lead">Il existe 3 réglages « tout faits » qu'on rencontre tout le temps. À l'examen, on te décrit une situation et tu dois dire lequel choisir.</p>
<div class="fig">${FIGS.f52}</div>
<p><b>1. Participatif</b> = itératif + exploratoire + pour un client.<br>Le client et l'équipe travaillent <b>main dans la main</b>, en agile. Le client a une idée floue.<br><i>Exemple : une assurance veut un nouveau produit contre les cyberattaques, sans savoir exactement comment.</i></p>
<p><b>2. Contractuel</b> = linéaire + prescriptif + pour un client.<br>On écrit un <b>gros cahier des charges</b>, puis on le donne à <b>quelqu'un d'autre</b> (appel d'offres, sous-traitance) qui le réalise.<br><i>Exemple : un constructeur auto fait écrire la spécification d'un ordinateur central pour ses voitures, puis lance un appel d'offres.</i></p>
<p><b>3. Axé produit</b> = itératif + exploratoire + pour le marché.<br>On fait un <b>produit à vendre</b>, on écoute les <b>retours des utilisateurs</b>, le Product Owner et le marketing décident.<br><i>Exemple : un journal refait son appli d'actualités pour ses abonnés.</i></p>
<div class="key">Truc : « Il y a un <b>contrat / appel d'offres</b> » → contractuel. « Client précis + <b>agile</b> + idée floue » → participatif. « On <b>vend</b> à des utilisateurs qu'on ne connaît pas » → axé produit.</div>
<p><b>Les 5 étapes pour configurer</b> : 1. Analyser les facteurs, 2. Évaluer les critères (--, -, 0, +, ++), 3. Configurer, 4. Choisir les produits d'activités, 5. Choisir les pratiques.</p>`;

SIMPLE.i6a = `
<p class="lead">Une exigence, c'est comme un <b>colis</b> : on veut savoir à tout moment <b>où il en est</b>. La gestion des exigences, c'est le suivi de colis des exigences.</p>
<p><b>Gérer les exigences</b> = les ranger, les identifier, les retrouver, les modifier proprement, savoir d'où elles viennent, pendant <b>toute leur vie</b>.</p>
<p>Si on ne gère pas : quelqu'un travaille sur une <b>vieille version</b>, une exigence est <b>oubliée</b>… Plus le projet est gros, long, réglementé, plus il faut gérer sérieusement.</p>
<p><b>Le cycle de vie</b> : une exigence passe par des <b>états</b> (comme un colis : préparé, expédié, livré).</p>
<div class="fig">${FIGS.f61}</div>
<ul><li>Elle naît : on la trouve (<b>élucidée</b>), on l'écrit (<b>documentée</b>), on vérifie qu'elle est bonne (<b>validée</b>), on la code (<b>en cours de construction</b>).</li>
<li>Elle travaille : elle est dans le logiciel (<b>implémentée</b>).</li>
<li>Si on veut la changer : <b>sous changement</b>, puis elle repart au début (<b>élucidée</b>).</li>
<li>Elle prend sa retraite : <b>archivée</b>, puis <b>supprimée</b>.</li></ul>
<div class="key">Gérer le cycle de vie = 1. définir les états et les passages autorisés, 2. empêcher les passages interdits, 3. noter les états réels, 4. en rendre compte.</div>`;

SIMPLE.i6b = `
<p class="lead">Comme un document Word : <b>v0.1, v0.2… v1.0</b>. Chaque modification = <b>nouvelle version</b>.</p>
<p><b>Pourquoi garder les versions ?</b> 1. Pour <b>revenir en arrière</b> si un changement était une erreur. 2. Pour connaître <b>l'histoire</b>.</p>
<p><b>Pour bien faire</b> : un numéro pour chaque version, une description de ce qui a changé, et on stocke les anciennes versions.</p>
<p><b>Le numéro</b> : premier chiffre = <b>version</b> (0 tant que c'est un brouillon, 1 quand c'est approuvé, puis +1 pour un gros changement) ; deuxième chiffre = <b>incrément</b> (+1 à chaque petit changement).</p>
<div class="trap">Si seul l'<b>état</b> change (validé → implémenté) sans toucher au texte, le numéro <b>ne change pas</b>.</div>
<p><b>Configuration</b> = une <b>photo</b> d'un ensemble d'exigences, chacune dans <b>une version précise</b>. Exemple : « ce qui tourne en production à Barcelone ». Si on change ne serait-ce qu'une version, c'est une <b>autre</b> photo.</p>
<div class="fig">${FIGS.f62}</div>
<p>2 dimensions : <b>quelles</b> exigences (produit) et <b>quelle version</b> de chacune (version).</p>
<p><b>Baseline</b> = une photo <b>officielle</b>, validée et gelée, qui marque une <b>étape</b> (ex. avant de commencer à coder). Si tout part en vrille, on repart de là. En agile : le sprint backlog.</p>`;

SIMPLE.i6c = `
<p class="lead">Imagine un <b>tableau Excel</b> : chaque <b>ligne</b> est une exigence, chaque <b>colonne</b> est une info sur elle. Ces colonnes, ce sont les <b>attributs</b>.</p>
<p>Les 8 attributs conseillés par la norme ISO 29148 : <b>identifiant</b> unique, <b>priorité</b>, <b>dépendance</b>, <b>risque</b>, <b>source</b> (d'où elle vient), <b>justification</b> (pourquoi), <b>difficulté</b> (effort), <b>type</b> (fonctionnelle / qualité / contrainte).</p>
<p>Personne ne veut lire le tableau en entier. On fait des <b>vues</b> = le tableau filtré pour un public précis.</p>
<div class="fig">${FIGS.f63}</div>
<ul><li><b>Sélective</b> : je garde <b>certaines lignes</b> (ex. seulement les exigences du service Vente).</li>
<li><b>Projective</b> : je garde <b>certaines colonnes</b> (ex. seulement ID, version, nom, type). Comme un projecteur qui n'éclaire qu'une partie.</li>
<li><b>Agrégée</b> : je fais des <b>totaux</b> (ex. 5 fonctionnelles, 2 qualité, 2 contraintes).</li></ul>`;

SIMPLE.i6d = `
<p class="lead">La traçabilité, c'est comme la <b>traçabilité de la viande</b> au supermarché : on sait de quelle ferme elle vient et dans quel magasin elle est vendue.</p>
<div class="fig">${FIGS.f64}</div>
<ul><li><b>Amont</b> = <b>d'où vient</b> l'exigence ? (qui l'a demandée, quel document, quel système)</li>
<li><b>Aval</b> = <b>où va</b> l'exigence ? (quel code, quels tests, quels manuels)</li>
<li><b>Entre exigences</b> = quels <b>liens</b> entre elles ? (une grosse exigence découpée en petites, une exigence qui dépend d'une autre)</li></ul>
<p><b>À quoi ça sert ?</b> Prouver qu'une exigence est bien faite, prouver qu'on respecte la loi, trouver ce qui manque (des exigences sans test), et surtout <b>mesurer l'impact d'un changement</b>.</p>
<p><b>Implicite</b> = on le devine grâce aux noms ou à la structure (Req-<b>sal</b>-012 → vient des ventes). <b>Explicite</b> = on l'écrit vraiment : attribut Source, références, <b>matrice de traçabilité</b>, liens, graphe.</p>`;

SIMPLE.i6e = `
<p class="lead">Changer une exigence, c'est comme <b>changer le plan d'une maison en construction</b> : possible, mais il faut vérifier ce que ça casse et qui a le droit de décider.</p>
<div class="fig">${FIGS.f65}</div>
<p>Le chemin : <b>1. analyser l'impact</b> (grâce à la traçabilité), <b>2. planifier</b>, <b>3. décider</b> (autorisé ?), <b>4. mettre en œuvre</b>, <b>5. faire une revue</b>, et ajuster le plan si besoin.</p>
<p><b>Qui décide ?</b></p>
<ul><li>Brouillon : <b>l'auteur</b>, librement.</li><li>Publiée, projet en cascade : un <b>comité</b> (comité de contrôle des changements).</li><li>Publiée, projet agile : le <b>Product Owner</b>, qui l'ajoute au backlog.</li><li>Déjà en production : processus <b>encore plus strict</b>.</li></ul>
<p><b>3 types de changements en production</b> : <b>standard</b> (petit, connu, déjà autorisé, ex. taux de TVA), <b>normal</b> (demande formelle, évalué, ex. nouveau calcul de prix), <b>urgence</b> (tout de suite, ex. panne).</p>`;

SIMPLE.i6f = `
<p class="lead">Tu ne peux pas tout faire : comme avec un petit budget de courses, il faut <b>choisir ce qui passe en premier</b>.</p>
<p><b>Les 6 étapes</b> : 1. pourquoi on priorise (objectifs, contraintes), 2. selon quels critères, 3. avec qui, 4. quelles exigences (seulement celles où on a le choix), 5. quelle technique (tout le monde doit être d'accord dessus), 6. on priorise.</p>
<p><b>Ad hoc</b> = un expert décide « au feeling » (rapide). Ex. : Top-10, <b>MoSCoW</b> (Must, Should, Could, Won't).<br><b>Analytique</b> = on calcule avec plusieurs critères pondérés (plus long, mais plus clair et mieux accepté).</p>
<div class="trap">Ne pas tomber dans la <b>fausse précision</b> : 22,76 contre 23,12, c'est pareil !</div>`;

SIMPLE.i1 = `
<p class="lead">Une <b>exigence</b>, c'est ce que le futur système doit faire ou être. L'<b>ingénierie des exigences</b>, c'est le travail pour les trouver, les écrire, les vérifier et les gérer.</p>
<p>3 sortes : <b>fonctionnelle</b> (ce que fait le système : « calculer la facture »), <b>qualité</b> (à quel point il le fait bien : rapide, sûr, disponible), <b>contrainte</b> (une limite imposée : « doit tourner sur Linux », « respecter le RGPD »).</p>
<p><b>Partie prenante</b> = toute personne ou organisation qui influence le système ou qui est touchée par lui.</p>
<p>Pourquoi c'est utile : corriger une erreur au début coûte beaucoup moins cher qu'à la fin.</p>`;

SIMPLE.i2 = `
<p class="lead">9 règles de bon sens pour bien faire l'IE.</p>
<ol><li><b>Valeur</b> : on écrit des exigences seulement si ça rapporte plus que ça ne coûte.</li><li><b>Parties prenantes</b> : on travaille pour satisfaire les gens concernés.</li><li><b>Compréhension partagée</b> : tout le monde doit comprendre la même chose.</li><li><b>Contexte</b> : un système vit dans un environnement, il faut le regarder.</li><li><b>Problème, exigence, solution</b> sont mélangés, mais on essaie de les séparer dans sa tête.</li><li><b>Validation</b> : une exigence non vérifiée ne sert à rien.</li><li><b>Évolution</b> : les exigences changent, c'est normal.</li><li><b>Innovation</b> : ne pas juste noter ce qu'on dit, proposer mieux.</li><li><b>Travail systématique</b> : être rigoureux.</li></ol>`;

SIMPLE.i3a = `
<p class="lead">Un <b>produit d'activités</b>, c'est tout ce qu'on produit en travaillant : une user story, un schéma, un document.</p>
<p>Durée de vie : <b>temporaire</b> (un brouillon jeté), <b>évolutif</b> (qui grandit), <b>durable</b> (officiel, publié).</p>
<p>Pour bien écrire : phrases courtes, mots précis, pas de « tous / jamais », pas de voix passive.</p>
<p><b>User story</b> : « En tant que <i>client</i>, je veux <i>suivre ma commande</i> afin de <i>savoir quand elle arrive</i> ».</p>
<p><b>doit</b> = obligatoire · <b>devrait</b> = très souhaité · <b>peut</b> = suggestion.</p>`;

SIMPLE.i3b = `
<p class="lead">Un dessin vaut mieux qu'un long texte. Les <b>diagrammes</b> montrent les exigences en image.</p>
<ul><li><b>Contexte (DFD)</b> : le système au milieu, ceux qui lui parlent autour, des flèches pour ce qui circule.</li><li><b>Cas d'utilisation</b> : des bonshommes (acteurs) reliés à des ovales (ce que le système leur permet de faire).</li><li><b>Classes</b> : les « choses » à mémoriser (Client, Commande, Livre) et leurs liens, avec des nombres (1, 1..*).</li><li><b>Activité</b> : un organigramme des étapes, avec des losanges pour les choix.</li><li><b>États</b> : les étapes de vie d'un objet (Nouveau, Validé, Envoyé, Payé…).</li></ul>
<div class="fig">${FIGS.f313}</div>
<p>Un diagramme ne dit pas tout : on l'accompagne toujours de <b>texte</b>.</p>`;

SIMPLE.i3c = `
<p><b>Glossaire</b> = le dictionnaire du projet, pour que tout le monde utilise les mêmes mots.</p>
<p><b>Prototype</b> = une version d'essai pour montrer et vérifier : <b>wireframe</b> (dessin), <b>maquette</b> (écrans cliquables sans vraie fonction), <b>prototype natif</b> (qui marche vraiment en partie).</p>
<p>Une bonne exigence est : <b>adéquate</b>, <b>nécessaire</b>, <b>sans ambiguïté</b>, <b>complète</b>, <b>compréhensible</b>, <b>vérifiable</b>.</p>`;

SIMPLE.i4a = `
<p>Où trouver les exigences ? Auprès des <b>gens</b>, dans les <b>documents</b>, dans les <b>autres systèmes</b>.</p>
<p><b>Kano</b> : les <b>basiques</b> (s'ils manquent on est furieux, ex. les freins d'une voiture), la <b>performance</b> (plus il y en a, mieux c'est, ex. l'autonomie), l'<b>enthousiasme</b> (la bonne surprise qu'on n'attendait pas).</p>
<p>Comment les trouver : <b>interviews</b>, <b>ateliers</b>, <b>observation</b>, <b>analyse de documents</b>, <b>brainstorming</b>, <b>prototypes</b>…</p>`;

SIMPLE.i4b = `
<p><b>Conflit</b> : deux personnes veulent des choses incompatibles. Solutions : se mettre <b>d'accord</b>, faire un <b>compromis</b>, <b>voter</b>, laisser <b>le chef</b> décider, ou faire <b>deux variantes</b>.</p>
<p><b>Valider</b> = vérifier que les exigences correspondent vraiment aux besoins : relectures, inspections, prototypes, tests alpha/bêta.</p>`;

SIMPLE.i7 = `
<p>Les <b>outils</b> d'IE aident à stocker, suivre, tracer, modéliser et partager les exigences.</p>
<p>Avant d'en acheter un : penser à <b>tous les coûts</b> (pas seulement la licence), tester sur un <b>projet pilote</b>, l'évaluer avec des <b>critères</b>, et <b>former</b> les gens.</p>`;
