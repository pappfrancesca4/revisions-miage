// Outils d'ingénierie des besoins — manuel IREB CPRE Foundation Level (v1.3.2, FR)
// Chapitres 5 et 6 (avec leurs diagrammes) = 80 % du test : ils sont en premier.
SUBJECTS.push({
  id: 'oib',
  name: 'Outils d\'ingénierie des besoins',
  short: 'IE',
  code: 'CPRE Foundation',
  chapters: [
// ================= CHAPITRE 5 =================
{ id:'i5a', title:'Ch. 5 · Processus d\'IE et facteurs d\'influence', sub:'Définition d\'un processus, les 9 facteurs à analyser', html:`
<p class="lead">Il n'existe <b>pas de processus d'IE unique et universel</b>. On construit un processus <b>sur mesure</b> pour chaque projet, après avoir analysé des <b>facteurs d'influence</b>.</p>
<div class="def"><b>Processus</b> : ensemble d'activités liées entre elles, réalisées dans un ordre donné pour traiter des informations ou des matériaux.</div>
<p>Un <b>processus d'IE</b> organise la façon dont les tâches d'IE sont exécutées (pratiques utilisées, produits d'activités produits). Il façonne le <b>flux d'informations</b> et la <b>communication</b> entre les participants (clients, utilisateurs, ingénieurs des exigences, développeurs, testeurs) et fournit le cadre pour <b>élucider, documenter, valider et gérer</b> les exigences.</p>
<h3>Les facteurs d'influence (à analyser AVANT de configurer)</h3>
<p>Ils jouent deux rôles : ils <b>informent</b> la configuration (ex. parties prenantes floues → processus qui explore) et ils <b>limitent</b> les configurations possibles (ex. parties prenantes dispo seulement au début → pas de processus à retour continu).</p>
<div class="tablewrap"><table class="ftab"><tr><th>Facteur</th><th>Ce qu'il faut retenir</th></tr>
<tr><td><b>Adéquation au processus global</b></td><td>Le processus d'IE doit s'intégrer au processus de développement global (mêmes produits d'activités, même terminologie). Ex. : processus linéaire qui attend une spécification complète + glossaire à la fin de la phase exigences.</td></tr>
<tr><td><b>Contexte du développement</b></td><td>4 questions : <b>relation client-fournisseur-utilisateur</b>, <b>type de développement</b>, <b>contrat</b>, <b>confiance</b>. Sans confiance → exigences plus détaillées.</td></tr>
<tr><td><b>Disponibilité et capacité des parties prenantes</b></td><td>Peu disponibles → pas de processus à interaction continue. Moins elles savent exprimer leurs besoins → plus il faut <b>explorer</b>.</td></tr>
<tr><td><b>Compréhension commune</b></td><td>Meilleure elle est → <b>plus le processus peut être léger</b>.</td></tr>
<tr><td><b>Complexité et criticité</b></td><td>Système complexe / critique (sûreté, sécurité) → spécification détaillée, modèles formels ou semi-formels, validation solide (prototypes…).</td></tr>
<tr><td><b>Contraintes</b></td><td>Imposées explicitement par le client ou un régulateur : produits d'activités obligatoires, norme à respecter.</td></tr>
<tr><td><b>Temps et budget disponibles</b></td><td>Serrés → processus <b>léger</b> ; un processus <b>itératif</b> permet de prioriser et faire le plus important.</td></tr>
<tr><td><b>Volatilité des exigences</b></td><td>Beaucoup de changements prévus → processus <b>itératif</b> et adapté au changement.</td></tr>
<tr><td><b>Expérience des ingénieurs des exigences</b></td><td>Choisir un processus qu'ils maîtrisent : mieux vaut <b>simple et bien fait</b> que sophistiqué et mal fait.</td></tr></table></div>
<h3>Les 4 types de développement (contexte)</h3>
<ol><li>Un fournisseur spécifie et développe un système pour <b>un client spécifique</b> qui l'utilisera.</li>
<li>Une organisation développe un système pour le <b>vendre comme produit/service</b> à de nombreux clients d'un segment de marché.</li>
<li>Un fournisseur <b>configure</b> un système pour un client à partir de <b>composants prêts à l'emploi</b>.</li>
<li>Un fournisseur <b>améliore et fait évoluer</b> un produit existant.</li></ol>
<div class="key">Contrat : soit <b>prix fixe</b> (fonctionnalités, délais et coûts fixes), soit simple <b>cadre financier</b> avec des fonctionnalités définies de manière itérative.</div>
` },
{ id:'i5b', title:'Ch. 5 · Les 3 facettes du processus', sub:'Linéaire/itératif, prescriptif/exploratoire, client/marché', html:`
<p class="lead">On ne crée pas un processus à partir de zéro : on le <b>configure</b> en choisissant une instance pour chacune des <b>3 facettes</b>. Chaque facette a <b>2 instances</b> et des <b>critères de choix</b>.</p>
<div class="fig">${FIGS.f51}</div>
<p>Les 3 facettes forment un <b>espace à 3 dimensions</b>. Les critères sont <b>heuristiques</b> : il n'est pas nécessaire que tous soient remplis pour choisir une instance.</p>
<h3>1. Facette temporelle (Durée) : linéaire ou itérative</h3>
<div class="def"><b>Linéaire</b> : exigences spécifiées <b>à l'avance, dans une seule phase</b> → spécification complète, peu de changements ensuite. Souvent un processus <b>lourd</b>.<br>
<b>Itérative</b> : exigences spécifiées <b>de façon incrémentale</b> (objectifs généraux + exigences initiales, puis ajouts/modifs à chaque itération), mêlées à la conception et l'implémentation. Boucles de rétroaction courtes → processus <b>léger</b>.</div>
<div class="tablewrap"><table class="ftab"><tr><th>Choisir LINÉAIRE si…</th><th>Choisir ITÉRATIF si…</th></tr>
<tr><td>Développement planifié et essentiellement linéaire</td><td>Développement itératif et agile</td></tr>
<tr><td>Parties prenantes disponibles, qui connaissent leurs exigences et peuvent les spécifier dès le départ</td><td>Beaucoup d'exigences inconnues au départ, elles émergeront</td></tr>
<tr><td>Spécification complète nécessaire comme base contractuelle (externalisation, appel d'offres)</td><td>Parties prenantes disponibles pour des boucles de rétroaction courtes</td></tr>
<tr><td>Le régulateur exige une spécification complète et formellement publiée tôt</td><td>Durée du projet > 1 ou 2 itérations ; besoin de modifier facilement les exigences</td></tr></table></div>
<h3>2. Facette de l'objectif : prescriptif ou exploratoire</h3>
<div class="def"><b>Prescriptif</b> : la spécification est un <b>contrat</b> : toutes les exigences sont obligatoires. On peut l'implémenter avec peu d'interaction parties prenantes / développeurs.<br>
<b>Exploratoire</b> : seuls les <b>objectifs</b> sont connus a priori ; les exigences concrètes sont à <b>explorer</b>.</div>
<div class="tablewrap"><table class="ftab"><tr><th>Choisir PRESCRIPTIF si…</th><th>Choisir EXPLORATOIRE si…</th></tr>
<tr><td>Le client exige un <b>contrat fixe</b> (fonctionnalités, périmètre, prix, délai fixes)</td><td>Les parties prenantes n'ont qu'une <b>vague idée</b> de leurs exigences</td></tr>
<tr><td><b>Fonctionnalité et périmètre</b> priment sur coût et délais</td><td><b>Délais et coût</b> priment sur fonctionnalité et périmètre</td></tr>
<tr><td>Le développement peut être mis en appel d'offres ou sous-traité</td><td>Parties prenantes très impliquées, retour continu ; contrat-cadre (objectifs, ressources, prix par période ou itérations)</td></tr>
<tr><td></td><td>On ne sait pas à l'avance quelles exigences seront implémentées ni dans quel ordre</td></tr></table></div>
<h3>3. Facette cible : spécifique au client ou orientée marché</h3>
<div class="def"><b>Spécifique au client</b> : système commandé par un client et développé par un fournisseur <b>pour ce client</b> (ils peuvent être dans la même organisation). Le processus reflète la relation client-fournisseur.<br>
<b>Orienté marché</b> : système développé comme <b>produit ou service pour un marché</b> (segments d'utilisateurs). L'organisation qui développe <b>dirige aussi le processus d'IE</b>.</div>
<div class="tablewrap"><table class="ftab"><tr><th>Choisir SPÉCIFIQUE AU CLIENT si…</th><th>Choisir ORIENTÉ MARCHÉ si…</th></tr>
<tr><td>Système utilisé surtout par l'organisation qui le commande et le paie</td><td>On veut le vendre comme produit/service sur un segment de marché</td></tr>
<tr><td>Parties prenantes importantes surtout chez le client</td><td>Utilisateurs potentiels <b>pas identifiables individuellement</b></td></tr>
<tr><td>On peut identifier des <b>personnes</b> pour chaque rôle</td><td>Les ingénieurs conçoivent les exigences pour les besoins <b>supposés</b> des utilisateurs ciblés</td></tr>
<tr><td>Le client veut une spécification qui serve de <b>contrat</b></td><td>Parties prenantes principales : <b>Product Owners, marketing, designers numériques, architectes</b></td></tr></table></div>
<h3>Conseils et mises en garde</h3>
<ul><li>Linéaire = ne fonctionne que si un <b>processus sophistiqué de changement</b> des exigences est en place.</li>
<li>Linéaire = <b>longues boucles de rétroaction</b> (des mois, voire des années) → il faut <b>valider intensivement</b> les exigences.</li>
<li>Orienté marché : le <b>retour des utilisateurs</b> est le seul moyen de valider que le produit répond au segment ciblé.</li>
<li>Agile : processus <b>itératif et exploratoire</b> ; itérations de durée fixe (<b>2 à 6 semaines</b>) ; le <b>Product Owner</b> est central.</li></ul>
<div class="key"><b>Les facettes ne sont pas indépendantes</b> :<br>• <b>linéaire + prescriptif</b> vont souvent ensemble ;<br>• <b>exploratoire ⇄ itératif</b> (l'un va généralement avec l'autre) ;<br>• <b>orienté marché</b> ne se combine <b>pas bien</b> avec linéaire et prescriptif.</div>
<h3>Autres considérations</h3>
<ul><li>Meilleure compréhension commune + faible criticité → processus <b>plus simple et léger</b>.</li>
<li>Temps/budget limités → <b>itératif et exploratoire</b>, centré sur les exigences essentielles au succès.</li>
<li>Moins d'expérience des ingénieurs → processus <b>plus simple</b>.</li></ul>
` },
{ id:'i5c', title:'Ch. 5 · Configurer un processus d\'IE', sub:'Participatif, contractuel, axé produit, les 5 étapes', html:`
<p class="lead">3 combinaisons de facettes reviennent très souvent en pratique. Il faut savoir les <b>reconnaître dans un cas</b> (c'est le cœur des questions d'examen).</p>
<div class="fig">${FIGS.f52}</div>
<div class="tablewrap"><table class="ftab"><tr><th></th><th>Participatif</th><th>Contractuel</th><th>Axé produit</th></tr>
<tr><td><b>Facettes</b></td><td>Itératif, exploratoire, spécifique au client</td><td>Généralement linéaire, prescriptif, spécifique au client</td><td>Itératif, exploratoire, orienté marché</td></tr>
<tr><td><b>Cas d'application</b></td><td>Fournisseur et client collaborent étroitement ; parties prenantes très impliquées (contexte agile)</td><td>La spécification est la <b>base contractuelle</b> pour des développeurs non impliqués, peu d'interaction après la phase exigences (appel d'offres, externalisation, cascade)</td><td>Une organisation développe un logiciel pour le <b>vendre ou le distribuer</b> comme produit/service</td></tr>
<tr><td><b>Produits d'activités</b></td><td>Product backlog (user stories, descriptions de tâches), vision, prototypes</td><td>Spécification classique des exigences système : exigences textuelles + modèles</td><td>Product backlog, vision, prototypes, <b>retour d'information utilisateur</b></td></tr>
<tr><td><b>Flux d'information</b></td><td>Interaction <b>continue</b> parties prenantes / PO / ingénieurs / développeurs</td><td>Surtout <b>des parties prenantes vers les ingénieurs</b> des exigences</td><td>PO, marketing, ingénieurs, designers, développeurs + retour clients/utilisateurs</td></tr>
<tr><td><b>Exemple du cours</b></td><td>Assurance : l'unité commerciale veut un produit « attaque de pirates » ; idée floue ; IT agile ; prototype MMP</td><td>Constructeur auto : un seul ordinateur central remplace les ECU ; spécification puis appel d'offres</td><td>Entreprise de médias : refonte de l'appli d'actualités pour abonnés ; retours utilisateurs ; versions toutes les 3 semaines</td></tr></table></div>
<div class="trap">Dans l'exemple automobile, l'implémentation est <b>itérative</b> mais le processus d'IE reste <b>contractuel</b> : le caractère itératif de l'implémentation <b>n'a pas d'incidence</b> sur le processus d'IE.</div>
<div class="trap">Dans l'exemple des médias, il existe une relation client-fournisseur (direction / service IT interne), mais l'accent est mis sur un <b>produit pour un marché</b> → <b>axé produit</b>.</div>
<h3>Autres processus</h3>
<p>Parfois aucune des 3 configurations ne convient (ex. contraintes réglementaires imposant la norme <b>ISO/IEC/IEEE 29148</b>) : le processus est créé de toutes pièces par des experts, ou une configuration existante est adaptée.</p>
<h3>Configurer un processus d'IE en 5 étapes</h3>
<ol><li><b>Analyser les facteurs d'influence</b> (section 5.1).</li>
<li><b>Évaluer les critères des facettes</b>, par exemple sur une échelle à 5 points : <b>--, -, 0, +, ++</b>.</li>
<li><b>Configurer</b> : si le résultat correspond clairement à une configuration typique, la choisir ; sinon adapter, avec l'objectif de <b>réduire le risque de développer le mauvais système</b>. Ex. : cadre <b>contractuel</b> + un <b>sous-projet participatif</b> avec prototypes pour un sous-système flou.</li>
<li><b>Déterminer les produits d'activités</b>, alignés sur ceux du processus global.</li>
<li><b>Sélectionner les pratiques appropriées</b> (chapitres 2, 4 et 6).</li></ol>
<div class="key">Astuce : <b>A</b>nalyser, <b>É</b>valuer, <b>C</b>onfigurer, <b>P</b>roduits, <b>P</b>ratiques.</div>
` },
// ================= CHAPITRE 6 =================
{ id:'i6a', title:'Ch. 6 · Gestion des exigences et cycle de vie', sub:'Définition, pourquoi gérer, diagramme du cycle de vie', html:`
<p class="lead">Les exigences sont <b>vivantes</b> : créées, utilisées, modifiées, supprimées. La <b>gestion des exigences</b> s'en occupe tout au long de leur vie.</p>
<div class="def"><b>ISO/IEC/IEEE 29148</b> : activités qui <b>identifient, documentent, maintiennent, communiquent, tracent et suivent</b> les exigences tout au long du cycle de vie d'un système, produit ou service.<br>
<b>Glossaire CPRE</b> : processus de gestion des exigences existantes et des produits d'activités liés, y compris le <b>stockage, la modification et la traçabilité</b>. Elle fait partie intégrante de l'IE.</div>
<h3>3 niveaux de gestion</h3>
<ul><li>Les <b>exigences individuelles</b></li><li>Les <b>produits d'activités</b> qui les contiennent (niveau le plus courant en pratique)</li><li>Le <b>système</b> lié à ces produits d'activités</li></ul>
<p>Bases pour gérer : <b>identification unique</b>, normalisation appropriée, <b>éviter la redondance</b>, <b>dépôt central</b>, <b>accès géré</b>.</p>
<h3>Pourquoi gérer ?</h3>
<p>Pour que toutes les parties aient accès aux <b>bonnes versions</b>. Sinon : exigences oubliées, dépassées, mauvaises versions, relations négligées. La valeur de la gestion = <b>efficacité et efficience</b> du développement et de l'utilisation du système.</p>
<p>Gestion <b>plus approfondie</b> quand : plus d'exigences, de parties prenantes, de développeurs ; durée de vie plus longue ; plus de modifications ; exigences de qualité plus élevées ; processus plus complexe ; normes plus strictes ; besoin d'une <b>piste d'audit</b>.</p>
<div class="trap">Erreur fréquente : négliger la gestion au début (petite équipe, peu d'exigences), puis perdre la vue d'ensemble. Mieux vaut <b>investir dès le début</b>.</div>
<h3>Gestion du cycle de vie (6.2)</h3>
<p>Une exigence passe par un nombre limité d'<b>états</b>, avec des <b>transitions</b> prédéfinies :</p>
<div class="fig">${FIGS.f61}</div>
<ul><li>Flux normal : <b>Élucidé → Documenté → Validé → En cours de construction → Implémenté</b> (en production).</li>
<li>Retours possibles vers <b>Élucidé</b> pendant le développement.</li>
<li>En production : <b>Implémenté → Sous changement → Élucidé</b> (le changement repart au début), ou <b>Implémenté → Archivé → Supprimé</b> → fin.</li>
<li>Ex. de déclencheur : passer de « En cours de construction » à « Implémenté » peut être déclenché par une <b>décision de mise en production du Product Owner</b>.</li></ul>
<p>Complications : les produits d'activités et les exigences ont des cycles de vie <b>différents</b> (« implémenté » n'a pas de sens pour une étude de définition) ; chaque <b>rôle</b> s'intéresse à des états différents (l'ingénieur des exigences jusqu'à « validé », le chef de projet à partir de « documenté »).</p>
<h3>La gestion du cycle de vie implique</h3>
<ol><li>Définir des <b>modèles de cycle de vie</b> : <b>états</b>, <b>transitions autorisées</b>, <b>événements déclencheurs</b>.</li>
<li>Veiller à ce que <b>seules les transitions autorisées</b> se produisent.</li>
<li><b>Enregistrer</b> les états réels et les transitions effectives.</li>
<li><b>Rendre compte</b> de ces états et transitions (tableaux de bord, rapports).</li></ol>
<p>L'état est souvent stocké dans un <b>attribut</b> (avec dates de début/fin). En agile, il se déduit de la position dans le <b>backlog</b> ou sur le <b>tableau des tâches</b>, et de la <b>Definition of Ready / Definition of Done</b>.</p>
<div class="key">Niveau de détail adapté : « en développement », « en production », « archivé » peuvent suffire ; projets critiques → modèle détaillé + piste d'audit.</div>
` },
{ id:'i6b', title:'Ch. 6 · Versions, configurations et baselines', sub:'Numéro version.incrément, 2 dimensions, 5 propriétés', html:`
<p class="lead">Chaque modification crée une <b>nouvelle version</b>. Un ensemble cohérent de versions choisies forme une <b>configuration</b>. Une configuration stable et validée qui marque une étape = une <b>baseline</b>.</p>
<h3>Contrôle des versions (6.3) : 2 raisons</h3>
<ol><li>Les changements peuvent mal tourner → pouvoir <b>revenir à une version antérieure</b>.</li><li>Connaître <b>l'histoire</b> du produit d'activités (comprendre son évolution).</li></ol>
<h3>3 mesures à mettre en place</h3>
<ol><li>Une <b>identification de chaque version</b> (numéro de version, souvent + date).</li><li>Une <b>description claire de chaque changement</b>, liée au numéro de version.</li><li>Une <b>politique stricte de stockage</b> des versions (garder les anciennes, politique d'archivage et de nettoyage).</li></ol>
<h3>Numéro de version = Version.Incrément</h3>
<ul><li><b>Version</b> : commence à <b>0</b> tant que le produit est en développement ; passe à <b>1</b> à l'approbation / publication ; augmente seulement pour les <b>mises à jour majeures</b>.</li>
<li><b>Incrément</b> : commence généralement à <b>1</b>, +1 à chaque changement visible (contenu ou texte). Un sous-incrément peut servir pour les fautes de frappe. L'incrément <b>9</b> désigne parfois la version finale juste avant approbation.</li></ul>
<div class="trap">Un simple <b>changement d'état</b> (ex. « validé » → « en cours de construction » → « implémenté ») <b>ne change pas</b> le numéro de version s'il n'y a pas de changement de contenu ou de texte.</div>
<p>Astuce pratique : numéroter au niveau du <b>produit d'activités</b> et laisser les exigences hériter de son numéro.</p>
<h3>Configuration (6.4)</h3>
<div class="def"><b>Configuration</b> : ensemble cohérent de produits d'activités logiquement liés contenant des exigences, sélectionné dans un but précis (savoir quelles exigences sont/étaient valables dans une situation).</div>
<h3>5 propriétés d'une configuration correcte</h3>
<ul><li><b>Connexion logique</b> : regroupées pour un objectif.</li><li><b>Cohérence</b> : pas de conflit interne, intégrable dans un système.</li><li><b>Caractère unique</b> : configuration et exigences identifiées de façon unique.</li><li><b>Inchangeabilité</b> : chaque exigence y a une version qui ne changera jamais dans cette configuration (donc une configuration n'a qu'<b>une seule version</b>, ex. 1.0).</li><li><b>Base de réinitialisation</b> : permet de revenir à une configuration précédente.</li></ul>
<div class="key">Astuce : « <b>L</b>es <b>C</b>onfigs <b>U</b>niques <b>I</b>nchangées <b>R</b>assurent » (Logique, Cohérence, Unique, Inchangeable, Réinitialisation).</div>
<h3>2 dimensions d'une configuration</h3>
<ul><li><b>Dimension du produit</b> : <b>quelles exigences</b> sont incluses (ex. version française vs britannique).</li><li><b>Dimension de la version</b> : chaque exigence y est présente dans <b>exactement une version</b>. Changer une seule version = <b>nouvelle configuration</b>.</li></ul>
<div class="fig">${FIGS.f62}</div>
<h3>Baseline</h3>
<div class="def"><b>Baseline</b> : configuration <b>stable, validée et contrôlée</b> qui marque une <b>étape</b> ou un point d'arrêt du projet (ex. fin de la conception avant le codage, mise en service d'une version). En agile, le <b>backlog du sprint</b> sert de référence au début de l'itération suivante.</div>
<p>Utilité : point de départ stable pour la phase suivante, souvent <b>gelée</b> ; on peut y revenir si quelque chose tourne mal.</p>
<div class="ex">Exemple du cours : « Le bureau de <b>Barcelone</b> a un problème de calcul : quelle version des exigences de calcul utilisent-ils ? » → sans gestion des configurations, impossible de répondre.</div>
` },
{ id:'i6c', title:'Ch. 6 · Attributs et vues', sub:'Les 8 attributs ISO 29148, vues sélectives, projectives, agrégées', html:`
<p class="lead">Pour gérer les exigences, on stocke des <b>métadonnées</b> (données sur les données) appelées <b>attributs</b>. Pour présenter ces données utilement, on crée des <b>vues</b>.</p>
<p>Questions typiques : « Quelles exigences pour la prochaine version ? », « Combien d'exigences ont une priorité élevée ? ». Un <b>schéma d'attributs</b> est défini au <b>début du projet</b>, selon les besoins d'information des parties prenantes.</p>
<h3>Attributs suggérés par ISO/IEC/IEEE 29148</h3>
<div class="tablewrap"><table class="ftab"><tr><th>Attribut</th><th>Signification</th></tr>
<tr><td><b>Identification</b></td><td>Identifiant <b>unique et immuable</b> (numéro, nom, mnémonique)</td></tr>
<tr><td><b>Priorité pour les parties prenantes</b></td><td>Importance convenue du point de vue des parties prenantes</td></tr>
<tr><td><b>Dépendance</b></td><td>Lien avec d'autres exigences (une exigence peu prioritaire peut devoir passer avant si une prioritaire en dépend)</td></tr>
<tr><td><b>Risque</b></td><td>Possibilité que l'implémentation cause des problèmes (dommages, coûts, retards, procès) : estimation consensuelle</td></tr>
<tr><td><b>Source</b></td><td>D'où vient l'exigence (utile pour validation, conflits, modification, suppression)</td></tr>
<tr><td><b>Justification</b></td><td>Pourquoi elle est nécessaire, quels objectifs elle sert</td></tr>
<tr><td><b>Difficulté</b></td><td>Estimation de l'effort d'implémentation (planification)</td></tr>
<tr><td><b>Type</b></td><td>Fonctionnelle, qualité ou contrainte</td></tr></table></div>
<div class="key">Astuce : « <b>I</b>l <b>P</b>leut <b>D</b>es <b>R</b>isques, <b>S</b>ans <b>J</b>amais <b>D</b>e <b>T</b>répit » = Identification, Priorité, Dépendance, Risque, Source, Justification, Difficulté, Type.</div>
<p>Stockage : documents, <b>tableur ou base de données</b> (lignes = exigences, colonnes = attributs), ou <b>story cards</b> en agile (rubriques = attributs).</p>
<h3>Les vues</h3>
<div class="def"><b>Vue</b> : moyen (souvent prédéfini) de <b>filtrer et trier</b> les données pour un <b>groupe cible</b> : ni plus, ni moins que ce dont il a besoin.</div>
<div class="fig">${FIGS.f63}</div>
<ul><li><b>Vue sélective</b> : une <b>sélection d'exigences</b> (des lignes) : ex. dernières versions, état validé, priorité élevée, un sous-système.</li>
<li><b>Vue projective</b> : une <b>sélection d'attributs</b> (des colonnes) : ex. seulement ID, version, nom.</li>
<li><b>Vue agrégée</b> : des <b>résumés, totaux, moyennes</b> : ex. 4 exigences pour les ventes, 5 pour la logistique.</li></ul>
<div class="trap">Sélective = on filtre les <b>LIGNES</b> (quelles exigences). Projective = on filtre les <b>COLONNES</b> (quels attributs). On combine souvent les deux.</div>
` },
{ id:'i6d', title:'Ch. 6 · Traçabilité', sub:'Amont, aval, entre exigences, implicite vs explicite, matrice', html:`
<p class="lead">La <b>traçabilité</b>, c'est pouvoir suivre le lien d'une exigence <b>vers son origine</b>, <b>vers ce qui l'utilise</b> et <b>vers les autres exigences</b>.</p>
<h3>Sans traçabilité, impossible de…</h3>
<ul><li>Prouver qu'une exigence est <b>satisfaite</b></li><li>Prouver qu'elle a été <b>implémentée</b> et par quels moyens</li><li>Démontrer la <b>conformité</b> aux lois et normes</li><li>Trouver les <b>produits d'activités manquants</b> (ex. exigences sans cas de test)</li><li>Analyser l'<b>impact d'un changement</b></li></ul>
<p>Pour les systèmes critiques, les normes de processus <b>exigent</b> souvent la traçabilité.</p>
<div class="fig">${FIGS.f64}</div>
<h3>Les 3 types</h3>
<ul><li><b>Traçabilité amont</b> (pre-RS) : <b>d'où vient</b> l'exigence ? Quelles sources (parties prenantes, documents, autres systèmes) ?</li>
<li><b>Traçabilité aval</b> (post-RS) : <b>où est-elle utilisée</b> ? Quels livrables en dépendent (code, cas de test, procédures, manuels) ?</li>
<li><b>Traçabilité entre les exigences</b> : dépendances (ex. exigence de qualité liée à une fonctionnelle), <b>raffinement</b> (epic → user stories → critères d'acceptation).</li></ul>
<h3>Implicite ou explicite</h3>
<p><b>Implicite</b> : par la structure des documents, des modèles standard ou des <b>conventions de nommage</b> (ex. <b>Req-sal-012</b> = exigence du département des ventes → traçabilité amont ; un document listant les exigences de la version du 1er juillet).</p>
<p><b>Explicite</b> (projets complexes), à partir des identifiants uniques :</p>
<ul><li>Attributs spécifiques comme <b>Source</b> (ISO 29148)</li><li>Références dans les documents</li><li><b>Matrice de traçabilité</b> (tableur ou base de données)</li><li><b>Hyperliens</b> de type wiki</li><li><b>Graphe de traçabilité</b></li></ul>
<div class="tablewrap"><table class="ftab"><tr><th>Source</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th></tr><tr><td>Entretien avec Mme Smith</td><td>X</td><td></td><td>X</td><td></td></tr><tr><td>Questionnaire de synthèse</td><td></td><td>X</td><td>X</td><td>X</td></tr><tr><td>Règlement d'entreprise v17</td><td>X</td><td></td><td></td><td>X</td></tr></table></div>
<p class="figcap">Extrait de matrice de traçabilité (type amont : sources × exigences)</p>
<p>Gros projets avec versionnage : un <b>outil</b> de gestion des exigences est indispensable.</p>
` },
{ id:'i6e', title:'Ch. 6 · Gestion du changement', sub:'Accompagnement au changement, autorité, types de changements', html:`
<p class="lead">Les changements arriveront toujours (principe agile : « bienvenue aux exigences changeantes »). Un changement est une <b>chance</b> d'avoir un meilleur système mais aussi un <b>risque</b> : il faut le <b>gérer</b>.</p>
<p>Déclencheurs : changement de contexte, nouvelles idées, concurrents, <b>nouvelle loi</b>, hausse de la demande…</p>
<h3>Accompagnement au changement (ITSM, Axelos) : 3 aspects</h3>
<ol><li>S'assurer que tous les <b>risques</b> ont été correctement évalués</li><li><b>Autoriser</b> les modifications</li><li><b>Gérer la mise en œuvre</b> du changement</li></ol>
<p>L'organisation désigne une <b>autorité</b> qui décide des changements et définit un <b>processus</b> :</p>
<div class="fig">${FIGS.f65}</div>
<ul><li>On commence par <b>analyser l'impact</b> (efforts, risques) : c'est là que la <b>traçabilité</b> est indispensable.</li><li>Puis <b>planifier la mise en œuvre</b>, puis décision : <b>autorisé ?</b></li><li>Oui → mettre en œuvre → revue → faut-il adapter le plan ?</li><li>Non → faut-il adapter le plan ? Si oui, on replanifie ; sinon fin.</li></ul>
<h3>Qui décide ? Ça dépend du moment et de l'approche</h3>
<div class="tablewrap"><table class="ftab"><tr><th>Moment</th><th>Règle</th></tr>
<tr><td>Exigence à l'état de <b>projet</b> (brouillon)</td><td>L'<b>auteur</b> la modifie librement, pas de processus strict</td></tr>
<tr><td>Exigence <b>publiée</b>, approche <b>linéaire</b></td><td>Analyse d'impact ; décision par la direction de projet, un comité de pilotage ou un <b>comité de contrôle des changements</b> (CCB)</td></tr>
<tr><td>Exigence publiée, approche <b>itérative</b></td><td>Le <b>Product Owner</b> décide et ajoute le changement au <b>product backlog</b> comme nouvel élément</td></tr>
<tr><td>Exigence <b>implémentée en production</b></td><td>Processus <b>encore plus strict</b> (impact sur utilisateurs et processus opérationnels) ; souvent un <b>comité consultatif des changements</b> (CAB) ; en DevOps, un responsable de mise en production</td></tr></table></div>
<h3>3 types de changements (en production)</h3>
<ul><li><b>Standard</b> : faible risque, bien compris, <b>pré-autorisé</b> (ex. changement du taux de TVA).</li><li><b>Normal</b> : sur <b>demande de changement formelle</b>, programmé, évalué, autorisé (ex. nouvel algorithme de calcul des prix).</li><li><b>Urgence</b> : dès que possible (ex. résoudre un incident) ; implique rarement une modification des exigences.</li></ul>
` },
{ id:'i6f', title:'Ch. 6 · Priorisation', sub:'Les 6 étapes, techniques ad hoc et analytiques, MoSCoW, Kano', html:`
<p class="lead">Les ressources sont limitées : toutes les exigences ne peuvent pas être implémentées (en même temps). La <b>priorité</b> = niveau d'importance attribué <b>selon certains critères</b>.</p>
<h3>Les 6 étapes</h3>
<ol><li><b>Définir les objectifs et contraintes</b> de la priorisation (ex. valeur métier pour la prochaine version ; story points et dépendances pour la prochaine itération).</li>
<li><b>Définir les critères d'évaluation</b> : valeur métier, urgence, effort, risques, dépendances, caractère juridiquement contraignant, préférence des parties prenantes… (un ou plusieurs).</li>
<li><b>Définir les parties prenantes à impliquer</b> (ex. représentants métier + futurs clients ; l'équipe Scrum pour le backlog).</li>
<li><b>Définir les exigences à prioriser</b> : seulement celles pour lesquelles on <b>a le choix</b>, à un <b>niveau d'abstraction comparable</b>.</li>
<li><b>Choisir la technique</b> : le plus important est que les parties prenantes soient <b>d'accord sur la technique</b>, sinon elles n'accepteront pas le résultat.</li>
<li><b>Établir les priorités</b> : appliquer les critères puis la technique ; priorités divergentes = <b>conflit</b> à résoudre (section 4.3).</li></ol>
<h3>2 catégories de techniques</h3>
<div class="tablewrap"><table class="ftab"><tr><th>Ad hoc</th><th>Analytiques</th></tr>
<tr><td>Des <b>experts</b> attribuent les priorités selon leur expérience (en principe <b>un seul critère</b> : leur perception subjective)</td><td>Processus <b>systématique</b> : pondération de <b>plusieurs critères</b> (avantages, coûts, risques, temps…) → priorités calculées</td></tr>
<tr><td>Rapide, peu coûteux, facile</td><td>Plus d'efforts et de temps, mais <b>transparent</b> → meilleure acceptation</td></tr>
<tr><td>Ex. : classement <b>Top-10</b>, <b>MoSCoW</b>, analyse de <b>Kano</b></td><td>Attention : se mettre d'accord sur les <b>pondérations avant</b> (sinon manipulation) ; les critères sont des <b>estimations</b> (échelle ordinale faible/moyen/élevé)</td></tr></table></div>
<div class="def"><b>MoSCoW</b> : <b>M</b>ust have (indispensable), <b>S</b>hould have (devrait), <b>C</b>ould have (pourrait), <b>W</b>on't have this time (pas cette fois).<br><b>Kano</b> : facteurs d'<b>insatisfaction</b> (de base) = indispensables ; facteurs de <b>performance</b> = souhaitables ; facteurs d'<b>enthousiasme</b> = souhaitables ou non.</div>
<div class="trap"><b>Pseudo-précision</b> : des priorités calculées de 22,76 / 23,12 / 20,29 ne veulent pas dire grand-chose ; mieux vaut conclure qu'elles sont d'importance égale. L'effort de priorisation doit être justifié par sa valeur (<b>principe 1 : orientation vers la valeur</b>).</div>
` },
// ================= RESTE DU COURS =================
{ id:'i1', title:'Ch. 1 · Introduction à l\'IE', sub:'Exigence, types, IE, partie prenante, système, tâches', html:`
<div class="def"><b>Exigence</b> (3 sens) : 1. un <b>besoin</b> perçu par une partie prenante ; 2. une <b>capacité ou propriété</b> qu'un système doit avoir ; 3. une <b>représentation documentée</b> d'un besoin, d'une capacité ou d'une propriété.</div>
<p>Un ensemble d'exigences représentées de façon systématique = <b>spécification des exigences</b>.</p>
<h3>3 types d'exigences</h3>
<ul><li><b>Fonctionnelles</b> : un résultat ou un comportement fourni par une fonction (y compris données et interactions).</li><li><b>De qualité</b> : préoccupations de qualité non couvertes par les fonctionnelles (performance, disponibilité, sécurité, fiabilité).</li><li><b>Contraintes</b> : limitent l'espace de solution au-delà du nécessaire.</li></ul>
<div class="trap">La règle « QUOI = fonctionnelle / COMMENT = qualité » <b>induit souvent en erreur</b>. Ex. : un formulaire très détaillé (32 caractères, police 12 pts…) reste <b>fonctionnel</b> ; le <b>volume de données</b> ou la <b>vitesse de traitement</b> sont des exigences de <b>qualité</b>.</div>
<div class="def"><b>Ingénierie des exigences (IE)</b> : approche <b>systématique et disciplinée</b> de la spécification et de la gestion des exigences, pour comprendre les désirs et besoins des parties prenantes et <b>minimiser le risque</b> de livrer un système qui n'y répond pas.<br><b>Partie prenante</b> : personne ou organisation qui <b>influence</b> les exigences d'un système ou qui est <b>impactée</b> par ce système.</div>
<h3>Pourquoi l'IE ? Elle…</h3>
<ul><li>réduit le risque d'échec et de modifications coûteuses (corriger tôt coûte beaucoup moins cher) ;</li><li>aide à maîtriser la complexité ;</li><li>fournit une base pour estimer effort et coût ;</li><li>est un prérequis pour bien tester.</li></ul>
<p>Symptômes d'une IE inadéquate : précipitation (pression du calendrier), problèmes de communication, croire que les exigences sont évidentes, personnes non formées.</p>
<h3>Où et comment ?</h3>
<p>Systèmes <b>cyber-physiques</b> (logiciel + physique) ; <b>socio-techniques</b> (logiciel, matériel, personnes, organisation). Formes d'exigences : <b>système</b>, <b>parties prenantes</b>, <b>utilisateurs</b> (sous-ensemble), <b>domaine</b>, <b>métier</b>.</p>
<p>Les 4 tâches principales : <b>élucidation</b> (ch. 4), <b>documentation</b> (ch. 3), <b>validation</b> (4.4), <b>gestion</b> (ch. 6), aidées par les <b>outils</b> (ch. 7).</p>
<p>Un <b>ingénieur des exigences</b> élucide, documente, valide et/ou gère les exigences, connaît bien l'IE, et fait le pont entre problème et solutions (analyste métier, Product Owner…). Soft skills : écouter, modérer, négocier, empathie.</p>
` },
{ id:'i2', title:'Ch. 2 · Les 9 principes de l\'IE', sub:'Valeur, parties prenantes, compréhension, contexte…', html:`
<ol><li><b>Orientation vers la valeur</b> : les exigences sont un moyen, pas une fin. Valeur = <b>bénéfice − coût</b>. Effort d'IE <b>inversement proportionnel au risque</b> qu'on est prêt à prendre.</li>
<li><b>Parties prenantes</b> : satisfaire leurs désirs et besoins. Classées <b>critiques / importantes / mineures</b>. <b>Personas</b> si trop nombreuses ou inconnues.</li>
<li><b>Compréhension partagée</b> : <b>explicite</b> (exigences documentées et acceptées) ou <b>implicite</b> (connaissances partagées, typique de l'agile). Facilitateurs : connaissance du domaine, collaboration passée, confiance… Obstacles : distance, méfiance, externalisation, grandes équipes, rotation…</li>
<li><b>Contexte</b> : un système ne se comprend pas isolément. <b>Limite du système</b> (système / contexte), <b>limite du contexte</b> (pertinent / non pertinent), <b>périmètre</b> (ce qu'on peut façonner). Exigences et <b>hypothèses de domaine</b>.</li>
<li><b>Problème – exigence – solution</b> : un triple entrelacement inévitable (d'où l'échec de la cascade), mais on essaie de séparer les préoccupations.</li>
<li><b>Validation</b> : les exigences non validées sont inutiles. Valider = confirmer que ça correspond aux besoins des parties prenantes.</li>
<li><b>Évolution</b> : modifier les exigences est le cas <b>normal</b>, pas un accident.</li>
<li><b>Innovation</b> : il ne suffit pas d'en faire plus ; viser aussi les facteurs d'enthousiasme.</li>
<li><b>Travail systématique et discipliné</b> : on ne peut pas s'en passer en IE.</li></ol>
<div class="key">Astuce : « <b>V</b>ive <b>P</b>apa, <b>C</b>'est <b>C</b>ool, <b>P</b>apa <b>V</b>a <b>É</b>coute <b>I</b>nnover <b>S</b>érieusement » (Valeur, Parties prenantes, Compréhension, Contexte, Problème, Validation, Évolution, Innovation, Systématique).</div>
<div class="trap">Erreur de traduction du manuel : il écrit « l'IE n'est donc qu'un coût ». Le sens est l'inverse : les effets économiques de l'IE sont surtout <b>indirects</b>, donc l'IE <b>n'est pas seulement un coût</b>.</div>
` },
{ id:'i3a', title:'Ch. 3 · Produits d\'activités, texte et gabarits', sub:'Durée de vie, niveaux, pièges, EARS, user story', html:`
<div class="def"><b>Produit d'activités</b> (synonyme : artefact) : résultat intermédiaire ou final <b>enregistré</b>, généré dans un processus de travail.</div>
<p>Caractéristiques : objectif, taille, représentation, <b>durée de vie</b>, stockage.</p>
<ul><li><b>Temporaires</b> : jetés après usage (esquisse en atelier), aucune métadonnée.</li><li><b>Évolutifs</b> : se construisent en itérations ; métadonnées minimum : <b>propriétaire, statut, historique</b>.</li><li><b>Durables</b> : publiés ou en baseline ; métadonnées complètes et processus de modification élaboré.</li></ul>
<p>Niveaux d'<b>abstraction</b> (métier → système → composants) : ne pas les <b>mélanger</b>. Niveau de <b>détail</b> selon : difficulté du problème, compréhension commune, liberté laissée aux développeurs, retours rapides, coût/valeur, normes.</p>
<p>Aspects : <b>fonctionnels</b> (structure et données, fonction et flux, état et comportement), <b>qualité</b>, <b>contraintes</b> (techniques, juridiques, organisationnelles, culturelles, environnementales, physiques), <b>interfaces</b>.</p>
<h3>Langage naturel : pièges</h3>
<p>Phrases courtes, terminologie cohérente, éviter le vague. Pièges : descriptions incomplètes, <b>noms non spécifiques</b> (« les données »), conditions/comparaisons incomplètes, <b>voix passive</b>, <b>quantificateurs universels</b> (tous, jamais), <b>nominalisations</b>.</p>
<h3>Gabarits de phrases</h3>
<div class="def"><b>ISO 29148</b> : [&lt;Condition&gt;] &lt;Sujet&gt; &lt;Action&gt; &lt;Objets&gt; [&lt;Restriction&gt;].<br>Verbes : <b>doit</b> = obligatoire ; <b>devrait</b> = fortement souhaité ; <b>peut</b> = suggestion ; « devra » ou présent simple = déclaration factuelle, pas une exigence.</div>
<p><b>EARS</b> : omniprésente (« Le système doit… »), <b>QUAND</b> (événement), <b>SI… ALORS</b> (comportement indésirable), <b>PENDANT QUE</b> (état), <b>LORSQUE</b> (caractéristique optionnelle).</p>
<p><b>User story</b> (Cohn) : « En tant que &lt;rôle&gt;, je veux &lt;exigence&gt; afin de &lt;bénéfice&gt; », avec des <b>critères d'acceptation</b>.</p>
<p>Gabarits de <b>formulaires</b> (cas d'utilisation, exigences de qualité mesurables) et de <b>documents</b> (spécification structurée).</p>
` },
{ id:'i3b', title:'Ch. 3 · Modèles et diagrammes UML', sub:'Contexte (DFD, cas d\'utilisation), classes, activité, états, séquence', html:`
<p class="lead">Un <b>modèle</b> = représentation abstraite d'une partie de la réalité (existante ou à créer). Sa représentation graphique = un <b>diagramme</b>.</p>
<p><b>Syntaxe</b> = les symboles et leurs règles de combinaison ; <b>sémantique</b> = leur signification. Modèle <b>descriptif</b> (réalité actuelle) vs <b>prescriptif</b> (réalité future souhaitée). 3 propriétés : un <b>but</b>, une <b>représentation</b> de la réalité, une <b>réduction</b> (par agrégation ou sélection).</p>
<div class="tablewrap"><table class="ftab"><tr><th>Avantages des modèles</th><th>Limites</th></tr>
<tr><td>Plus faciles à comprendre et retenir</td><td>Cohérence difficile entre plusieurs modèles</td></tr>
<tr><td>Un seul aspect → moins de charge cognitive</td><td>Il faut intégrer les infos de plusieurs modèles</td></tr>
<tr><td>Syntaxe restreinte → moins d'ambiguïtés</td><td>Surtout pour les exigences <b>fonctionnelles</b> (pas qualité/contraintes)</td></tr>
<tr><td>Analyse automatisée possible</td><td>Tout ne peut pas être exprimé → <b>toujours accompagner de langage naturel</b></td></tr></table></div>
<p>3 perspectives : <b>structure et données</b>, <b>fonction et flux</b>, <b>état et comportement</b>.</p>
<h3>Modèle de contexte (DFD)</h3>
<div class="fig">${FIGS.f35}</div>
<p>Terminateur qui fournit des infos = <b>source</b> ; qui reçoit = <b>puits</b> (un même terminateur peut être les deux). Pas de détail sur le « comment » (mail, formulaire).</p>
<h3>Diagramme de cas d'utilisation</h3>
<div class="fig">${FIGS.f36}</div>
<p>Nom = <b>verbe + nom</b>. L'association indique seulement que l'acteur reçoit le bénéfice : <b>pas de direction ni de flux</b> (contrairement au DFD). Chaque cas a aussi une <b>spécification textuelle</b> (préconditions, déclencheur, postconditions…).</p>
<h3>Diagramme de classes</h3>
<div class="fig">${FIGS.f38}</div>
<p>Classe, attribut (avec type), association, <b>multiplicités</b> : 0..1, 0..*, 1..*, 7, 1. Rôle. Ce qui décrit un <b>comportement</b> (« si le stock est insuffisant, envoyer un travail d'impression ») <b>ne peut pas</b> être modélisé dans un diagramme de classes.</p>
<h3>Diagramme d'activité</h3>
<div class="fig">${FIGS.f311}</div>
<p>Nœud de départ, actions, flux de contrôle, nœud final ; <b>décision</b> (avec gardes) et <b>fusion</b> ; <b>bifurcation</b> (1 flux → plusieurs flux simultanés) et <b>jonction</b> (plusieurs flux simultanés → 1). Flux de base, alternatif, <b>exceptionnel</b>.</p>
<h3>Diagramme d'états</h3>
<div class="fig">${FIGS.f313}</div>
<p>Transition = <b>événement [condition] / activité</b>. Une transition peut ramener au <b>même état</b> (Choisi, sélection incomplète). Le diagramme de classes donne les valeurs possibles du statut, mais <b>pas l'ordre</b> des changements : c'est le rôle du diagramme d'états.</p>
<h3>Diagramme de séquence</h3>
<div class="fig">${FIGS.f317}</div>
<p>Hors examen CPRE Fondation (avec SysML, stories de domaine et modèles d'objectifs ET/OU), mais utile à connaître.</p>
` },
{ id:'i3c', title:'Ch. 3 · Glossaire, documents, prototypes, qualité', sub:'Règles du glossaire, prototypes, critères de qualité', html:`
<h3>Glossaire</h3>
<p>Définit tous les termes pertinents, abréviations, acronymes ; indique les <b>synonymes</b> ; évite ou marque les <b>homonymes</b>. Géré <b>de façon centralisée</b> (une personne ou petit groupe), parties prenantes impliquées, utilisation <b>obligatoire</b>, accès en lecture pour tous.</p>
<h3>Documents</h3>
<p>Spécification des exigences des parties prenantes, des utilisateurs, du système, métier ; document de vision ; product backlog ; sprint backlog ; story map. Structure selon : processus, type de projet, contrat, taille.</p>
<h3>Prototypes</h3>
<ul><li><b>Exploratoires</b> : compréhension commune, clarifier/valider ; utilisés en IE.</li><li><b>Expérimentaux</b> (breadboards) : faisabilité technique ; <b>pas utilisés en IE</b>.</li><li><b>Évolutifs</b> : systèmes pilotes qui deviennent le système (agile).</li></ul>
<p>Fidélité : <b>wireframes</b> (basse, papier), <b>maquettes</b> (moyenne, écrans et clics sans fonctionnalité), <b>prototypes natifs</b> (haute).</p>
<h3>Critères de qualité</h3>
<p><b>Exigence individuelle</b> : adéquate, nécessaire, sans ambiguïté, complète, compréhensible, <b>vérifiable</b>. <b>Produit d'activités</b> : cohérent, non redondant, complet, modifiable, <b>traçable</b>, conforme.</p>
` },
{ id:'i4a', title:'Ch. 4 · Sources et élucidation', sub:'Parties prenantes, documents, systèmes ; Kano ; techniques', html:`
<p>3 sources : <b>parties prenantes</b>, <b>documents</b>, <b>autres systèmes</b>.</p>
<h3>Modèle de Kano</h3>
<ul><li><b>Basiques</b> (insatisfaction, implicites) : absents → très mécontent ; présents → normal.</li><li><b>Performance</b> (conscientes) : plus il y en a, plus on est satisfait.</li><li><b>Enthousiasme</b> (inconscientes) : surprise positive ; avec le temps, ils deviennent performance puis basiques.</li></ul>
<h3>Techniques de collecte</h3>
<ul><li><b>Interview</b> : interviews, questionnaires.</li><li><b>Collaboration</b> : ateliers, IE basée sur le crowd.</li><li><b>Observation</b> : observation sur le terrain, apprentissage.</li><li><b>Basées sur les artefacts</b> : archéologie du système, analyse de documents, analyse du retour d'information, réutilisation des exigences.</li></ul>
<h3>Conception et génération d'idées</h3>
<p>Créativité (brainstorming, analogie) et conception (prototypage, scénarios et storyboards, empathie).</p>
` },
{ id:'i4b', title:'Ch. 4 · Conflits et validation', sub:'Types de conflits, techniques de résolution, validation', html:`
<h3>Résoudre un conflit</h3>
<p>Étapes : <b>identifier</b>, <b>analyser</b>, <b>résoudre</b>, <b>documenter</b> la résolution.</p>
<p>Types : conflit de <b>sujet</b>, de <b>données</b>, d'<b>intérêts</b>, de <b>valeurs</b>, <b>relationnel</b>, <b>structurel</b>.</p>
<p>Techniques : <b>accord</b>, <b>compromis</b>, <b>vote</b>, <b>le chef a toujours raison</b> (passer outre), <b>définition de variantes</b> ; techniques auxiliaires : considérer tous les faits (CAF), points forts/points faibles (PMI), variantes de la <b>matrice de décision</b>.</p>
<h3>Validation</h3>
<p>Aspects : impliquer les bonnes parties prenantes, <b>séparer</b> l'identification et la correction des défauts, <b>répéter</b> la validation.</p>
<p>Techniques : <b>revues</b> (informelles ; formelles : relectures techniques, inspections), <b>exploratoires</b> (prototypage, tests alpha et bêta), <b>développement d'échantillons</b>.</p>
` },
{ id:'i7', title:'Ch. 7 · Les outils', sub:'Ce que font les outils, comment les introduire', html:`
<p>Les outils aident à : <b>gérer</b> les exigences (attributs, priorisation, cycle de vie, versions, configurations, changements, traçabilité), gérer le <b>processus</b> d'IE, <b>documenter</b> les connaissances, <b>modéliser</b>, <b>collaborer</b>.</p>
<h3>Introduire un outil</h3>
<ul><li>Prendre en compte <b>tous les coûts du cycle de vie</b>, pas seulement la licence.</li><li>Considérer les <b>ressources</b> nécessaires.</li><li>Réduire les risques par des <b>projets pilotes</b> (projet non critique, en parallèle d'un projet existant, projet fictif, import d'un projet terminé).</li><li>Évaluer selon des <b>critères définis</b> (perspectives projet, processus, utilisateur, produit, fournisseur, économique, architecture).</li><li><b>Former</b> les employés.</li></ul>
` }
  ],
});
(function(){
  var S = SUBJECTS[SUBJECTS.length - 1];
  S.parts = [
    { id:'c56', label:'Chapitres 5 et 6 · 80 % du test', chapters:['i5a','i5b','i5c','i6a','i6b','i6c','i6d','i6e','i6f'], blanc:'Examen blanc' },
    { id:'reste', label:'Le reste du cours', chapters:['i1','i2','i3a','i3b','i3c','i4a','i4b','i7'], blanc:'Examen blanc' },
  ];
  S.focus = S.parts[0];
})();
