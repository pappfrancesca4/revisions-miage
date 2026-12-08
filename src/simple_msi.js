// Explications simples — Management du numérique et SI
SIMPLE.m1 = `
<p class="lead">Un <b>contrat de services</b>, c'est un accord écrit entre quelqu'un qui rend un service (le <b>prestataire</b>) et quelqu'un qui le paie (le <b>client</b>). Rien de plus.</p>
<h3>Un exemple de tous les jours</h3>
<p>Tu engages un professeur particulier. Vous vous mettez d'accord : <b>quoi</b> (2 h de maths par semaine), <b>combien</b> (30 € de l'heure), et <b>ce qui se passe si</b> quelqu'un ne respecte pas l'accord. C'est un contrat de services.</p>
<p>En informatique, le service peut être une <b>formation</b>, un <b>audit</b> (un contrôle du SI) ou la <b>gestion du SI</b>. Il peut être <b>matériel</b> (installer des serveurs) ou <b>intellectuel</b> (conseiller).</p>
<div class="key">Le cours lui donne 3 noms : contrat de services = <b>prestation de services</b> = <b>louage d'ouvrage</b> (le mot du Code civil). C'est un <b>contrat d'entreprise</b>.</div>
<h3>Les ANS (ou SLA)</h3>
<p>Les <b>accords sur les niveaux de service</b> précisent la qualité promise : « le site sera disponible 99 % du temps », « une panne sera réparée en moins de 4 h ». Le cours insiste sur un cas : quand le contrat est <b>interne</b>, les ANS fixent ce que la <b>DSI</b> (le service informatique) promet aux autres services de l'entreprise (RH, compta…).</p>
<h3>À quoi sert le contrat ? 3 objectifs</h3>
<ol><li><b>Sécuriser</b> la relation juridique (chacun sait à quoi il s'engage).</li><li><b>Limiter les litiges</b> (moins de disputes, car tout est écrit).</li><li><b>Poser un cadre</b> : objectifs, responsabilités, qualité attendue, propriété intellectuelle.</li></ol>
<h3>Le catalogue de services</h3>
<p>Comme le menu d'un restaurant : la liste des services proposés. Il permet de proposer plus d'offres, de négocier plus facilement, et de montrer clairement les objectifs et les priorités (surtout pour la DSI en interne).</p>
`;
SIMPLE.m2 = `
<p class="lead"><b>Infogérance</b> = « confier son informatique à une autre entreprise ». Au lieu d'avoir sa propre équipe pour gérer les serveurs, les PC et les logiciels, on paie un spécialiste pour le faire. On dit qu'on <b>externalise</b>.</p>
<h3>L'image</h3>
<p>C'est comme un syndic qui gère un immeuble à la place des propriétaires : il s'occupe de l'entretien, des réparations, et répond au téléphone en cas de problème (le <b>helpdesk</b> / la <b>hotline</b>).</p>
<p>On peut externaliser <b>tout</b> le SI (infogérance totale) ou <b>une partie</b> (infogérance partielle), toujours grâce à un <b>contrat de services</b>.</p>
<h3>Pourquoi c'est un contrat « stratégique » ?</h3>
<ul>
<li>Le prestataire travaille <b>en autonomie</b>, donc il est <b>responsable</b> de ce qu'il fait (livrables, SAV).</li>
<li>Le contrat a des <b>clauses en plus</b> (support, évolutions).</li>
<li>Il y a beaucoup d'<b>indicateurs de performance</b> et de <b>SLA</b>, car on lui confie des données sensibles.</li>
<li>Le prix est souvent <b>forfaitaire</b> : un montant fixe, même si la tâche prend plus ou moins de temps (service récurrent).</li>
</ul>
<h3>Les 4 types d'infogérance partielle</h3>
<div class="dict">
<div><span>TMA, tierce maintenance applicative</span><p>On confie ses <b>applications</b> : les développer, les faire tourner, les réparer. C'est le 1ᵉʳ type.</p></div>
<div><span>ASP, fournisseur de services d'applications</span><p>On <b>loue</b> des applications en ligne qui appartiennent au prestataire (comme Gmail ou un logiciel SaaS) : il héberge, met à jour, sécurise.</p></div>
<div><span>Exploitation du système et du matériel</span><p>On confie le <b>matériel</b> : PC, serveurs, réseau.</p></div>
<div><span>BPO, externalisation de processus métier</span><p>On confie <b>tout un métier</b> : la paie, la comptabilité, les achats. Ça va au-delà de l'informatique.</p></div>
</div>
<div class="key">Astuce : <b>Applis → TMA</b> · <b>Applis louées → ASP</b> · <b>Machines → exploitation</b> · <b>Métier entier → BPO</b>.</div>
`;
SIMPLE.m3 = `
<p class="lead">Ce chapitre liste ce qu'on écrit dans un contrat d'infogérance. La loi n'impose <b>aucune forme</b>, mais on y retrouve toujours les mêmes rubriques.</p>
<h3>Les rubriques, avec une question simple pour chacune</h3>
<div class="dict">
<div><span>Parties et besoin</span><p><b>Qui</b> signe, et <b>de quoi</b> le client a besoin exactement (précis et explicite).</p></div>
<div><span>Durée et prix</span><p><b>Combien de temps</b> (une mission courte ou un contrat renouvelable) et <b>combien</b> (prix fixe ou abonnement).</p></div>
<div><span>Rupture, pénalités, résiliation</span><p><b>Que se passe-t-il si</b> le prestataire ne fait pas son travail ou dépasse les délais ?</p></div>
<div><span>Obligations des parties</span><p><b>Qui doit faire quoi</b> (chapitre suivant).</p></div>
<div><span>Propriété intellectuelle</span><p><b>À qui appartient</b> ce qui est produit ? Le client n'en est pas forcément propriétaire, mais il peut l'utiliser.</p></div>
<div><span>Clauses spécifiques</span><p>Les <b>détails pratiques</b> : périmètre, matériel, délais et horaires, personnes, assistance, sécurité des données, formation, évolution.</p></div>
</div>
<h3>Les 4 clauses à bien connaître</h3>
<div class="def"><b>Réversibilité</b> : la « porte de sortie ». Le client peut <b>reprendre</b> son SI (ou le confier à un autre). Comme pouvoir récupérer ses clés et ses meubles à la fin d'un bail. Souvent avec un <b>dédommagement</b> pour le prestataire.</div>
<div class="def"><b>Non-concurrence</b> : le prestataire, qui connaît maintenant tous les secrets du client, ne doit pas aller travailler pour un concurrent direct. Elle doit être <b>limitée</b> : certains services seulement, une zone géographique, une durée. Et elle ne doit pas empêcher le client de faire appel à une autre ESN.</div>
<div class="def"><b>Confidentialité</b> : le prestataire s'engage à <b>ne rien divulguer</b> de ce qu'il voit pendant sa mission.</div>
<div class="def"><b>RGPD</b> : le prestataire manipule des <b>données personnelles</b> (clients, salariés) : c'est un point sensible à encadrer.</div>
<div class="key">Astuce : <b>« Le client veut pouvoir partir (réversibilité), que tu ne parles pas (confidentialité), que tu n'ailles pas chez le voisin (non-concurrence), et que tu protèges les données (RGPD). »</b></div>
`;
SIMPLE.m4 = `
<p class="lead">Dans un contrat, <b>les deux</b> parties ont des devoirs. Le prestataire doit faire le travail, le client doit payer et l'aider.</p>
<h3>Le prestataire : moyens ou résultat ?</h3>
<p>Compare un médecin et un garagiste :</p>
<ul>
<li>Le <b>médecin</b> ne peut pas promettre de te guérir, mais il doit tout faire pour : c'est une <b>obligation de moyens</b>.</li>
<li>Le <b>garagiste</b> qui doit changer tes pneus doit te rendre la voiture avec des pneus neufs : c'est une <b>obligation de résultat</b>.</li>
</ul>
<div class="dict">
<div><span>Obligation de moyens (exemple du cours)</span><p>Le prestataire installe tous les outils antivirus. Un virus passe par une faille <b>encore inconnue</b> : il n'est <b>pas fautif</b>, car il a fait tout ce qui était possible.</p></div>
<div><span>Obligation de résultat (exemple du cours)</span><p>Le contrat promet un réseau disponible <b>97,8 %</b> du temps en moyenne chaque mois. On mesure 96 % : le prestataire est <b>en faute</b>, peu importe ses efforts.</p></div>
</div>
<div class="key">Pour reconnaître : un <b>chiffre garanti</b> (taux, délai précis) → résultat. « Mettre tout en œuvre », « faire au mieux » → moyens.</div>
<h3>Le client : 2 devoirs</h3>
<ol><li><b>Payer</b> la prestation, dans les délais prévus.</li><li><b>Collaborer</b> : donner au prestataire ce dont il a besoin (accès aux locaux, à une base de données, mots de passe, documents).</li></ol>
<p>Si le client ne donne pas les accès, le prestataire ne peut pas travailler : c'est pour ça que la collaboration est une vraie obligation.</p>
`;
SIMPLE.m5 = `
<p class="lead">La <b>qualité</b>, c'est le fait que le client soit <b>satisfait</b> : le produit ou service répond à ce qu'il attend, même ce qu'il n'a pas dit.</p>
<h3>Qualité ou performance ?</h3>
<ul><li><b>Performance</b> = atteindre ses <b>objectifs</b> (livrer 100 PC ce mois-ci).</li><li><b>Qualité</b> = <b>satisfaire les besoins du client</b> (les PC marchent et conviennent aux utilisateurs).</li></ul>
<p>La définition à retenir (Afnor) : la capacité d'un produit ou service à <b>satisfaire les attentes explicites ou implicites</b> des clients. Explicite = ce qu'il demande ; implicite = ce qu'il attend sans le dire (qu'un PC neuf ne plante pas).</p>
<p>La norme <b>ISO 9001</b> a poussé les entreprises à s'organiser en <b>processus</b> (des chaînes d'activités qui traversent les services) plutôt qu'en services séparés.</p>
<h3>Le PAQ : le plan qualité à deux</h3>
<p>Imagine la construction d'une maison :</p>
<ul><li>Le <b>maître d'ouvrage</b> (MOA) = le <b>client</b>, celui qui commande la maison. Il définit la qualité du <b>résultat</b> : « je veux 3 chambres, bien isolées ».</li><li>Le <b>maître d'œuvre</b> (MOE) = le <b>fournisseur</b>, celui qui construit. Il définit la qualité de sa <b>façon de faire</b> (le processus).</li></ul>
<p>Le <b>plan d'assurance qualité (PAQ)</b> est écrit <b>ensemble</b>, en accord entre les deux. Planifier la qualité est la <b>première étape</b> du pilotage.</p>
<h3>La non-qualité</h3>
<p>Quand le produit n'est <b>pas conforme</b>, ça coûte de 3 façons : <b>matériellement</b> (refaire, réparer), <b>financièrement</b> (argent perdu, pénalités) et de façon <b>immatérielle</b> (image, confiance).</p>
<h3>Les 7 principes</h3>
<div class="key">Astuce : <b>« Clients, Leaders et Personnel Pilotent l'Amélioration avec Preuves et Partenaires »</b><br>Orientation <b>C</b>lient · <b>L</b>eadership · Implication du <b>P</b>ersonnel · Approche <b>P</b>rocessus · <b>A</b>mélioration continue (PDCA) · Décision fondée sur des <b>P</b>reuves · Relations avec les <b>P</b>arties intéressées.</div>
<p><b>PDCA</b> = la roue de l'amélioration continue : <b>Plan</b> (prévoir), <b>Do</b> (faire), <b>Check</b> (vérifier), <b>Act</b> (corriger), puis on recommence.</p>
`;
SIMPLE.m6 = `
<p class="lead">Quand on achète un ordinateur à 1 000 €, il coûte en réalité beaucoup plus : installation, logiciels, maintenance, formation, électricité, recyclage… Ce chapitre apprend à voir <b>tous</b> les coûts, y compris ceux qu'on ne voit pas.</p>
<h3>3 grandes familles de coûts</h3>
<ul><li><b>Équipements</b> (en euros) : PC, réseau, serveurs.</li><li><b>Ressources humaines</b> (en <b>jours-hommes</b> : le nombre de jours de travail d'une personne) : équipes internes, prestataires, formateurs.</li><li><b>Immatériels</b> (en euros) : licences, logiciels, abonnements SaaS, audits.</li></ul>
<h3>Les coûts cachés : l'iceberg</h3>
<p>Le prix d'achat est la partie visible de l'iceberg. Sous l'eau :</p>
<div class="dict">
<div><span>Les coûts induits</span><p>Ils viennent <b>avec</b> l'achat mais n'étaient pas prévus : mises à jour, maintenance, migration, formation, conduite du changement, stockage.</p></div>
<div><span>Les coûts oubliés</span><p>Installation, transfert de données, licences en plus, options, nouvelles lois à respecter.</p></div>
<div><span>Les coûts de mauvais choix</span><p>Logiciel incompatible, matériel trop faible à racheter, sécurité à refaire, salariés qui utilisent mal l'outil, réversibilité.</p></div>
</div>
<h3>Capex et opex : acheter ou faire tourner</h3>
<p>Pense à une voiture :</p>
<ul><li>L'<b>achat</b> de la voiture = <b>capex</b> (investissement, <b>une fois</b>, au <b>début</b>).</li><li>L'essence, l'assurance, l'entretien = <b>opex</b> (fonctionnement, <b>tous les mois</b>, pendant toute la vie de la voiture).</li></ul>
<div class="key"><b>CAPex = CAPital = j'achète (ponctuel, début).</b> <b>OPex = OPérationnel = je fais tourner (récurrent, milieu et fin).</b><br>Les opex vont dans le <b>compte de résultat</b> chaque année. Un capex entraîne souvent des opex.</div>
<h3>Le TCO : le vrai prix total</h3>
<p>Le <b>coût total de possession</b> additionne <b>tous</b> les coûts d'un système, <b>de sa conception à son démantèlement</b> (de la naissance à la mort).</p>
<div class="formula">TCO = coûts directs + coûts indirects</div>
<p>À quoi ça sert ? Voir les <b>vrais coûts</b>, mieux <b>investir et suivre le budget</b>, <b>comparer des choix</b> et calculer le <b>ROI</b>. Il apparaît aussi dans le <b>Code de la commande publique</b> et dans les démarches <b>environnementales</b>.</p>
<p>Il n'y a pas une seule façon de le calculer : pour le même ordinateur, Gartner (l'inventeur du TCO) trouve 7 000 €, Forrester 8 000 €, Fortune 9 000 €, Citrix 10 000 €. On peut le calculer par an, sur la durée de vie, ou par utilisateur.</p>
`;
