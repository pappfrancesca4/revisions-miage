// Management du numérique et Système d'information — évaluation du 10 décembre 2026
SUBJECTS.push({
  id: 'msi',
  name: 'Management du numérique et SI',
  short: 'MSI',
  code: 'Management SI',
  blancs: [
    { icon:'clock', label:'QCM blanc', sub:'20 questions, 1 seule bonne réponse, correction à la fin', opts:{ n:20, exam:true, type:'qcm' } },
    { icon:'quiz', label:'Questions ouvertes', sub:'5 questions rédigées, comme la partie 2', opts:{ n:5, type:'essay' } },
  ],
  chapters: [
{ id:'m0', title:'L\'épreuve et la méthode', sub:'Format du 10 décembre, répondre à une question ouverte', html:`
<p class="lead">Évaluation du <b>jeudi 10 décembre 2026, le matin</b>. Notée sur 40 points, ramenée sur 20.</p>
<h3>1. Partie 1 : QCM (20 points)</h3>
<ul><li><b>20 questions</b>, <b>une seule bonne réponse</b> par question.</li><li><b>Points négatifs</b> en cas de mauvaise réponse (le barème exact n'était pas dans le mail reçu).</li></ul>
<div class="trap">Avec des points négatifs, une réponse au hasard peut faire perdre des points. Si tu hésites vraiment entre plusieurs réponses, il vaut souvent mieux ne pas répondre. Vérifie le barème exact sur la copie.</div>
<h3>2. Partie 2 : questions ouvertes (20 points)</h3>
<ul><li><b>5 questions</b> de niveau intermédiaire, <b>4 points chacune</b>.</li><li>Réponses <b>rédigées et structurées</b>, avec le <b>vocabulaire du cours</b>.</li><li><b>Aucun calcul</b>.</li></ul>
<h3>3. Le programme (5 thèmes)</h3>
<ol><li>Le contrat de services en SI</li><li>L'infogérance et ses caractéristiques contractuelles</li><li>Les obligations contractuelles du client et du prestataire</li><li>Le management et le pilotage de la qualité</li><li>Les coûts du SI et le coût total de possession (TCO)</li></ol>
<h3>4. Méthode pour une question ouverte sur 4 points</h3>
<div class="def"><b>Plan en 4 temps</b> (environ 8 à 12 lignes) :<br>
<b>1. Définir</b> la notion avec les mots du cours (1 phrase).<br>
<b>2. Expliquer</b> : les éléments, caractéristiques ou étapes (2 à 4 idées).<br>
<b>3. Illustrer</b> par un exemple concret (celui du cours si possible).<br>
<b>4. Conclure</b> : l'intérêt, l'enjeu ou une limite (1 phrase).</div>
<div class="ex"><b>Question</b> : « Qu'est-ce que la clause de réversibilité et pourquoi est-elle importante ? »<br>
<b>Définir</b> : clause d'un contrat d'infogérance qui permet au client de reprendre la gestion de son SI et sa maintenance (en interne ou chez un autre prestataire).<br>
<b>Expliquer</b> : elle évite d'être lié définitivement au prestataire ; elle est souvent assortie d'un dédommagement pour le prestataire.<br>
<b>Illustrer</b> : une entreprise qui a externalisé l'hébergement de ses données veut les rapatrier.<br>
<b>Conclure</b> : elle protège l'indépendance du client, car l'infogérance est un contrat stratégique.</div>
<div class="key">Les mots qui rapportent des points : <b>prestataire, client, contrat de services, ANS / SLA, infogérance, externalisation, obligation de moyens / de résultat, réversibilité, confidentialité, RGPD, PAQ, maître d'ouvrage / maître d'œuvre, non-qualité, PDCA, capex / opex, coûts cachés, TCO</b>.</div>
`},
{ id:'m1', title:'Le contrat de services en SI', sub:'Définition, ANS, nature, objectifs, catalogue de services', html:`
<div class="def"><b>Définition</b> : un contrat de services (ou <b>prestation de services</b>, ou <b>louage d'ouvrage</b> au sens du Code civil) est un <b>contrat d'entreprise</b> qui met en place un accord entre un <b>prestataire</b> et un <b>client</b>.</div>
<ul>
<li>La prestation peut être <b>matérielle</b> ou <b>intellectuelle</b>.</li>
<li>Il peut être complété par des <b>accords sur les niveaux de service (ANS)</b>, notamment quand le contrat est signé <b>en interne</b> : ils définissent les engagements que prend la <b>DSI</b> envers les autres directions de l'entreprise. (En anglais : SLA, Service Level Agreement.)</li>
</ul>
<h3>1. Ce que formalise le contrat</h3>
<ul><li>Le <b>service</b> lui-même.</li><li>Le <b>prix</b> (coût final, abonnement mensuel…).</li><li>Les <b>obligations</b> et les <b>garanties</b>.</li></ul>
<p>La nature du service est très variée : <b>formation, audit, gestion du SI</b>…</p>
<h3>2. Les objectifs du contrat</h3>
<ul><li><b>Sécuriser les relations juridiques</b>.</li><li><b>Limiter les litiges</b>.</li><li><b>Mettre en place un cadre</b> : objectifs, responsabilités, qualité attendue, propriété intellectuelle du contenu fourni.</li></ul>
<h3>3. Le catalogue de services</h3>
<p>Les entreprises proposent en général un <b>catalogue de services</b>, qui permet :</p>
<ul><li>de <b>multiplier et diversifier</b> les offres ;</li><li>de <b>négocier plus facilement</b> les demandes ;</li><li>de donner une <b>vision des objectifs et des priorités</b>, notamment quand il est déployé en interne.</li></ul>
`},
{ id:'m2', title:'L\'infogérance', sub:'Définition, contrat stratégique, types d\'infogérance partielle', html:`
<div class="def"><b>Définition</b> : l'infogérance consiste en l'<b>externalisation d'une partie ou de la totalité du système d'information</b> (gestion, exploitation, sécurisation, optimisation) à l'aide d'un <b>contrat de services</b>.</div>
<p>Le prestataire gère, <b>à distance ou non</b>, le SI, le parc informatique, les logiciels, les serveurs, et utilise souvent un <b>support</b> (helpdesk, hotline) pour accompagner les usagers.</p>
<p>L'infogérance est <b>l'un des services les plus externalisés</b> : tout ou partie de la gestion du SI (ex. : maintenance du parc, hébergement des données).</p>
<h3>1. Un contrat stratégique</h3>
<ul>
<li>Il est réalisé <b>de façon autonome par le prestataire</b>, qui est donc <b>responsable de son exécution</b> et de tout ce qui s'y attache (livrables intermédiaires, SAV).</li>
<li>Il contient des <b>clauses supplémentaires ou dérogatoires</b> aux autres contrats de services (gestion du support, gestion des évolutions).</li>
<li>Les <b>indicateurs clés de performance</b> sont plus poussés et les <b>SLA</b> sont <b>systématiquement développés</b>, à cause des enjeux stratégiques et de la sensibilité des données.</li>
<li><b>Service récurrent</b> : le prestataire est payé pour une tâche ou un ensemble d'activités, pour un <b>montant fixe quel que soit le temps passé</b>.</li>
</ul>
<h3>2. L'infogérance partielle : 4 types</h3>
<p>Type de contrat <b>plébiscité et en progression continue</b>.</p>
<div class="def"><b>1. La tierce maintenance applicative (TMA)</b> : 1ᵉʳ type d'infogérance ; développement, exploitation et maintenance des applications (ou d'une partie) de l'entreprise.</div>
<div class="def"><b>2. Les fournisseurs de services d'applications (ASP)</b> : le prestataire <b>fournit les applications (il en est propriétaire)</b>, leur hébergement, leur maintenance, le stockage des données, les mises à jour, et garantit la disponibilité et la sécurité (services en ligne).</div>
<div class="def"><b>3. L'exploitation du système et du matériel</b> : le prestataire fournit et gère le parc informatique, les serveurs, leurs mises à jour, leur sécurité, les interconnexions, et gère la qualité du réseau.</div>
<div class="def"><b>4. L'externalisation de processus métier (BPO, Business Process Outsourcing)</b> : comptabilité, paie, achats. L'enjeu <b>dépasse le SI</b> : c'est une <b>fonction complète</b> de l'entreprise qui est externalisée.</div>
`},
{ id:'m3', title:'Le contenu du contrat d\'infogérance', sub:'Besoin, durée, prix, rupture, propriété intellectuelle, clauses', html:`
<p class="lead">La loi <b>n'impose aucun formalisme</b>, mais certains éléments sont communs à tous les contrats.</p>
<h3>1. Identification des parties et définition du besoin</h3>
<p>Les besoins doivent être <b>précis et explicites</b> (périmètre, prérequis, mise en place). Les <b>modalités de travail</b> (exécution des prestations) peuvent faire l'objet d'un article spécifique.</p>
<h3>2. Durée et prix des prestations</h3>
<ul><li><b>Prix</b> : fixe ou abonnement.</li><li><b>Durée</b> : celle de la réalisation du service (audit, formation programmés sur une période) ou <b>renouvelable</b> (infogérance).</li><li>Il faut <b>prévoir les conditions de rupture</b>.</li></ul>
<h3>3. Modalités de rupture, pénalités, résiliation</h3>
<p>Le prestataire peut ne pas réaliser toutes ses obligations : il faut préciser les <b>conditions de rupture ou de résiliation</b> et les <b>risques encourus</b> (sanctions, pénalités) en cas de non-respect de la procédure ou de <b>dépassement des délais</b>.</p>
<h3>4. Obligations des parties</h3>
<p>Le client comme le prestataire sont tenus par leurs obligations contractuelles (voir chapitre suivant).</p>
<h3>5. Propriété intellectuelle et cession</h3>
<p>Préciser le <b>transfert de propriété</b>. Le client <b>n'est pas forcément propriétaire</b> du service mais peut en tirer profit. Tous les éléments de propriété intellectuelle doivent figurer dans cette partie.</p>
<h3>6. Clauses spécifiques (8 éléments)</h3>
<ul><li>le <b>périmètre</b> de la prestation ;</li><li>les éléments <b>matériels</b> (remplacement, réparation ou non) et les tarifs ;</li><li>les <b>délais et horaires</b> d'intervention ;</li><li>les <b>personnes en charge</b> de la prestation ;</li><li>l'<b>assistance</b> ;</li><li>la <b>sécurité des données</b> ;</li><li>la <b>formation</b> ;</li><li>l'<b>évolution</b>.</li></ul>
<h3>7. Clause de réversibilité</h3>
<div class="def">Pour ne pas être <b>lié définitivement</b> au prestataire : le client peut <b>reprendre la gestion de son SI et sa maintenance</b>. Souvent assortie d'un <b>dédommagement pour le prestataire</b>.</div>
<h3>8. Clause de non-concurrence</h3>
<p>Difficile à appliquer si le prestataire est une <b>ESN</b>. Elle ne doit porter que sur des <b>services spécifiques</b> et être <b>limitée dans l'espace (zone géographique) et dans le temps</b>.</p>
<ul><li>Le prestataire pourrait ensuite travailler pour un concurrent direct grâce à son expérience chez le client : il faut définir les services soumis à la non-concurrence.</li><li>Le client doit veiller à ce que la clause ne l'empêche pas de recourir à une autre ESN.</li></ul>
<h3>9. Clause de confidentialité</h3>
<p>Le prestataire s'engage à <b>ne pas divulguer les informations</b> auxquelles il a accès pendant sa mission.</p>
<h3>10. RGPD</h3>
<p>Point <b>sensible</b> des contrats de services, notamment en <b>infogérance ou sous-traitance</b> (le prestataire traite des données personnelles pour le client).</p>
<div class="note-block">Le diaporama écrit « Clauses de non-clause » : il s'agit de la clause de <b>non-concurrence</b>, comme le montrent le texte et les exemples.</div>
`},
{ id:'m4', title:'Obligations du client et du prestataire', sub:'Moyens ou résultat, payer et collaborer', html:`
<h3>1. Le prestataire : obligation de moyens ou de résultat</h3>
<div class="tablewrap"><table class="laws">
<tr><th>Obligation</th><th>Ce qu'elle impose</th><th>Exemple du cours</th></tr>
<tr><td><b>De moyens</b></td><td>Faire <b>tout son possible</b> pour atteindre l'objectif, dans les délais impartis.</td><td>Le prestataire met tous les outils en place contre les virus. Si une <b>faille nouvelle, non répertoriée</b>, est exploitée, il n'est <b>pas responsable</b> : il a rempli son obligation de moyens.</td></tr>
<tr><td><b>De résultat</b></td><td><b>Atteindre le résultat fixé</b> dans le contrat.</td><td>Le contrat fixe une disponibilité moyenne mensuelle du réseau de <b>97,8 %</b>. Si elle est inférieure, le prestataire <b>ne remplit pas</b> son obligation de résultat.</td></tr>
</table></div>
<div class="key">Moyens = « j'essaie de mon mieux ». Résultat = « je garantis le chiffre ». En cas de problème, avec une obligation de résultat, il suffit de constater que le résultat n'est pas atteint.</div>
<h3>2. Le client : 2 obligations</h3>
<div class="def"><b>1. Payer la prestation</b> : régler les montants prévus dans les délais stipulés.<br><b>2. Collaborer avec le prestataire</b> : fournir les pièces, données ou accès nécessaires (base de données, locaux, mots de passe sensibles…).</div>
<p>Les obligations sont <b>mutuelles</b> : le client comme le prestataire sont engagés.</p>
`},
{ id:'m5', title:'Management et pilotage de la qualité', sub:'ISO 9001, PAQ, non-qualité, 7 principes', html:`
<h3>1. La notion de qualité</h3>
<ul>
<li>La norme <b>ISO 9001</b> a influencé la prise en compte de la qualité dans la gestion des entreprises.</li>
<li>L'activité est représentée par des <b>processus</b> : on passe d'une <b>vision par fonctions</b> à une <b>vision transverse orientée métiers</b> (première couche de la démarche d'<b>urbanisation des SI</b>).</li>
<li>Impliquer les <b>parties prenantes</b> dans l'exécution des processus et déterminer des objectifs.</li>
</ul>
<div class="def"><b>Performance ≠ qualité</b> : la <b>performance</b> s'attache à la <b>réalisation des objectifs</b> ; la <b>qualité</b> est liée à la <b>satisfaction des besoins des clients</b> (et des parties prenantes en général).</div>
<div class="def"><b>Définition (Afnor)</b> : capacité d'un produit ou service à <b>satisfaire les attentes, explicites ou implicites, des clients</b>.</div>
<div class="note-block">Le diaporama attribue cette définition Afnor à la « performance », alors que la diapo précédente lie la satisfaction des clients à la <b>qualité</b>. La définition Afnor usuelle est celle de la qualité. Au QCM, retiens la formule « satisfaire les attentes explicites ou implicites des clients ».</div>
<h3>2. Le pilotage de la qualité</h3>
<p>Il reprend les éléments du pilotage d'entreprise. <b>Première étape : planifier la qualité</b>.</p>
<div class="def"><b>Plan d'assurance qualité (PAQ)</b> : élaboré <b>en accord</b> entre :<br>
• le <b>maître d'ouvrage</b> (le <b>client</b>), qui définit la <b>qualité du produit ou service attendu</b> ;<br>
• le <b>maître d'œuvre</b> (le <b>fournisseur</b>), qui définit la <b>qualité du processus</b>.</div>
<div class="trap">MOA = client = qualité du <b>produit</b>. MOE = fournisseur = qualité du <b>processus</b>. Ne pas inverser.</div>
<h3>3. La non-qualité</h3>
<p>La non-qualité est la <b>non-conformité du produit ou service</b>. Elle entraîne <b>3 types de conséquences</b> :</p>
<div class="formula">Non-conformité → conséquences matérielles · financières · immatérielles</div>
<h3>4. Les 7 principes du management de la qualité</h3>
<ol>
<li><b>Orientation client</b> : c'est lui qui définit les attentes.</li>
<li><b>Leadership</b> : implication de la direction générale et de l'encadrement.</li>
<li><b>Implication du personnel</b> : motivation et engagement.</li>
<li><b>Approche processus</b>.</li>
<li><b>Amélioration continue</b> : basée sur le <b>PDCA</b> (Plan, Do, Check, Act).</li>
<li><b>Prise de décision fondée sur des preuves</b> : tout est documenté.</li>
<li><b>Management des relations avec les parties intéressées</b>.</li>
</ol>
`},
{ id:'m6', title:'Les coûts du SI et le TCO', sub:'Coûts visibles et cachés, capex et opex, coût total de possession', html:`
<div class="def"><b>Coût</b> : ensemble des frais entraînés par la production ou la distribution de quelque chose (Larousse).</div>
<p>Pour le SI, il est souvent <b>difficile d'évaluer la totalité des coûts</b> : un <b>inventaire complet</b> des éléments principaux et annexes est nécessaire. Le relevé doit être <b>exhaustif</b>.</p>
<h3>1. Classement par nature (3 catégories)</h3>
<div class="tablewrap"><table class="laws">
<tr><th>Catégorie</th><th>Unité</th><th>Exemples</th></tr>
<tr><td><b>Équipements</b></td><td>euros</td><td>terminaux (PC, tablettes), réseau (câbles, routeurs, firewalls, armoires de brassage), serveurs (locaux, climatisation, sécurité)</td></tr>
<tr><td><b>Ressources humaines</b></td><td><b>jours-hommes</b></td><td>internes et externes, équipes techniques, sous-traitance et infogérance, utilisateurs, formateurs/coachs</td></tr>
<tr><td><b>Immatériels</b></td><td>euros</td><td>licences, services (SaaS, audits), logiciels</td></tr>
</table></div>
<h3>2. Les coûts cachés (ou indirects) : 3 origines</h3>
<ul>
<li><b>Induits</b> par l'achat d'un matériel ou logiciel, non budgétés : mises à jour, maintenance, migrations, formation, conduite du changement, stockage.</li>
<li><b>Oubliés</b> : frais d'installation, transferts de données, licences, options, évolutions réglementaires.</li>
<li><b>Conséquences d'un choix ou d'un problème non réglé</b> : sécurité à ajuster, logiciels incompatibles, matériel à racheter car trop peu puissant, réversibilité, mauvaise utilisation par les employés.</li>
</ul>
<h3>3. Investissements et dépenses : capex et opex</h3>
<div class="tablewrap"><table class="laws">
<tr><th></th><th>Capex (capital expenditure)</th><th>Opex (operational expenditure)</th></tr>
<tr><td>Nature</td><td>Coûts d'<b>investissement</b></td><td>Coûts de <b>fonctionnement et d'exploitation</b></td></tr>
<tr><td>Fréquence</td><td>Dépenses <b>ponctuelles</b></td><td>Dépenses <b>récurrentes</b></td></tr>
<tr><td>Moment</td><td>Plutôt en <b>début</b> de projet</td><td>Plutôt en <b>milieu et fin</b> de projet</td></tr>
<tr><td>Exemples</td><td>serveurs, licences pluriannuelles, bien dont la durée de vie dépasse 1 an</td><td>développement, exploitation, maintenance</td></tr>
<tr><td>Comptabilité</td><td>investissement</td><td>inscrites au <b>compte de résultat</b> chaque année</td></tr>
</table></div>
<p>Les coûts ne sont pas toujours rattachés au même budget. Les capex peuvent <b>entraîner des opex</b> (maintenance, mises à jour). Quand les budgets sont serrés, on <b>rogne sur les investissements</b>.</p>
<h3>4. Le coût total de possession (TCO)</h3>
<div class="def"><b>TCO (Total Cost of Ownership)</b> : coût global de possession. Il intègre <b>la totalité des coûts</b> constitutifs d'un système <b>tout au long de sa durée de vie</b>, <b>de sa conception jusqu'à son démantèlement</b>.</div>
<div class="formula">TCO = coûts directs + coûts indirects</div>
<p><b>Intérêt du TCO (3 points)</b> :</p>
<ul><li>une meilleure <b>visibilité des coûts réels</b> du SI ou des investissements prévus ;</li><li>améliorer l'<b>efficacité des investissements et des suivis budgétaires</b> ;</li><li><b>évaluer les choix d'investissement</b>, étudier une optimisation économique, <b>aider au calcul du ROI</b>.</li></ul>
<p>Le TCO est cité dans le <b>Code de la commande publique</b> et s'inscrit dans une <b>démarche environnementale</b>.</p>
<h3>5. Le calcul du TCO</h3>
<ul>
<li>Il existe <b>différentes manières</b> de le calculer : <b>Gartner</b> (à l'origine du TCO) et les autres n'intègrent pas les mêmes éléments.</li>
<li>Exemple d'un simple ordinateur : <b>7 000 €</b> pour Gartner, <b>10 000 €</b> pour Citrix, <b>9 000 €</b> pour Fortune, <b>8 000 €</b> pour Forrester.</li>
<li>Il peut se calculer <b>par an</b>, sur la <b>durée de vie</b> ou d'amortissement, ou <b>par utilisateur</b>.</li>
<li>Exemple du <b>Conseil national des achats (CNA)</b> : <b>23 coûts</b> à intégrer pour le TCO d'un meeting. Directs : lieu, transport, annulation, assurances, personnel du site, intervenants, marketing et communication. Indirects : recherche et repérage des lieux, négociation des CGV, appels d'offres.</li>
</ul>
`}
  ]
});
