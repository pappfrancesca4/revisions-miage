// Explications pas à pas — statistiques inférentielles (remplacent les versions courtes)
SIMPLE.p6 = `
<p class="lead">Ce chapitre ne contient presque pas de calcul. Il donne le <b>vocabulaire</b> de tout le 2ᵉ QCM. Si tu comprends les 5 mots en gras de cette page, tu as compris l'idée générale.</p>

<h3>D'abord : lire les symboles</h3>
<div class="dict">
<div><span>n</span><p>Le nombre de personnes dans l'échantillon (ex. : 100 étudiants interrogés).</p></div>
<div><span>Σ (sigma majuscule)</span><p>« Fais la somme ». Σ xᵢ = x₁ + x₂ + … + xₙ.</p></div>
<div><span>m ou μ (mu)</span><p>La <b>vraie</b> moyenne de toute la population. On ne la connaît pas.</p></div>
<div><span>σ (sigma minuscule)</span><p>Le <b>vrai</b> écart-type de la population (la dispersion). σ² est la variance.</p></div>
<div><span>mₑ</span><p>La moyenne calculée sur <b>ton</b> échantillon (le « e » veut dire échantillon). On la connaît.</p></div>
<div><span>Le chapeau ^ (θ̂, p̂, σ̂)</span><p>« Estimation de ». p̂ se lit « p chapeau » = ce que je devine pour p.</p></div>
<div><span>θ (thêta)</span><p>N'importe quel paramètre inconnu qu'on veut deviner (une moyenne, une variance, une proportion…).</p></div>
<div><span>α (alpha)</span><p>Le risque de se tromper qu'on accepte (5 % = 0,05 ou 1 % = 0,01).</p></div>
</div>

<h3>L'histoire de tout le chapitre</h3>
<p>Tu veux connaître le temps moyen que les étudiants de France passent sur leur téléphone. Il y a 3 millions d'étudiants : impossible de tous les interroger. Tu en interroges <b>100 au hasard</b>.</p>
<ul>
<li>Les 3 millions d'étudiants = la <b>population</b>.</li>
<li>Les 100 interrogés = l'<b>échantillon</b>. Les interroger = faire un <b>sondage</b> (ou échantillonnage).</li>
<li>Tu obtiens 100 nombres : 3,5 h ; 2 h ; 5 h… On les note <b>x₁, x₂, …, x₁₀₀</b>.</li>
</ul>

<h3>Pourquoi parler de « variables aléatoires » ?</h3>
<p>Le point qui bloque tout le monde : <b>avant</b> de tirer au sort, tu ne sais pas qui sera le 1ᵉʳ étudiant interrogé, donc tu ne sais pas son temps d'écran. Ce temps est <b>aléatoire</b> : on l'appelle <b>X₁</b> (majuscule). Pareil pour le 2ᵉ (X₂), etc.</p>
<p><b>Après</b> le tirage, tu as un vrai nombre : x₁ = 3,5 h (minuscule).</p>
<div class="key"><b>MAJUSCULE = avant le tirage = aléatoire.</b> &nbsp; <b>minuscule = après le tirage = un nombre.</b><br>Cette règle répond à beaucoup de questions du QCM.</div>
<div class="def">L'<b>échantillon probabiliste</b>, c'est la liste (X₁, X₂, …, Xₙ) avec 2 propriétés :<br>
1. les Xᵢ sont <b>indépendantes</b> (le temps du 1ᵉʳ ne dit rien sur le 2ᵉ) ;<br>
2. elles ont <b>toutes la même loi</b>, qu'on appelle la <b>loi mère</b> (la vraie répartition des temps d'écran dans la population).</div>
<p>La loi mère est <b>inconnue</b>. Tout le reste du cours sert à deviner des choses sur elle (sa moyenne, sa variance…).</p>
<p>La liste de nombres (x₁, …, xₙ) obtenue s'appelle une <b>réalisation</b> de l'échantillon.</p>

<h3>Le modèle du tirage</h3>
<p>Le prof modélise le sondage comme un tirage <b>avec remise</b> où <b>chacun a la même chance</b> d'être choisi. Pourquoi ? Pour que l'échantillon soit <b>représentatif</b> et que les mesures soient <b>indépendantes</b>.</p>
<p>Comme un échantillon est une suite de n individus, l'ensemble de tous les échantillons possibles est <b>Ω = Eⁿ</b> (E = la population).</p>

<h3>À retenir pour le QCM</h3>
<div class="formula">Échantillon probabiliste = (X₁, …, Xₙ) indépendantes, même loi (loi mère)<br>Réalisation = (x₁, …, xₙ), des nombres<br>Tirage avec remise, équiprobable, Ω = Eⁿ<br>Loi mère = inconnue = ce qu'on cherche</div>
`;

SIMPLE.p7 = `
<p class="lead">Un <b>estimateur</b>, c'est une <b>recette de calcul</b> pour deviner un nombre inconnu de la population à partir de l'échantillon. Ce chapitre répond à : quelle recette utiliser, et comment savoir si elle est bonne ?</p>

<h3>1. Estimateur ou estimation ? (la différence clé)</h3>
<p>Compare avec une recette de gâteau :</p>
<ul>
<li>La <b>recette</b> « additionne toutes les valeurs et divise par n » = l'<b>estimateur</b>. On l'écrit avec des majuscules : <b>X̄ = (1/n) Σ Xᵢ</b>. Avant le tirage, son résultat est inconnu : c'est une <b>variable aléatoire</b>.</li>
<li>Le <b>gâteau obtenu</b> avec tes vrais ingrédients = l'<b>estimation</b>. Ex. : mₑ = 3,2 h. C'est un <b>nombre</b>.</li>
</ul>
<div class="key">Estimat<b>eur</b> = la recette (aléatoire). Estimat<b>ion</b> = le résultat (un nombre).</div>

<h3>2. Qu'est-ce qu'un bon estimateur ?</h3>
<p>Imagine un tireur à l'arc qui vise le centre de la cible (la vraie valeur θ). Chaque sondage = une flèche.</p>
<div class="dict">
<div><span>Sans biais : E(B) = θ</span><p>En moyenne, ses flèches tombent au centre. Il ne vise pas systématiquement trop haut ou trop bas.</p></div>
<div><span>Convergent</span><p>Sans biais <b>ET</b> Var(B) → 0 quand n grandit : plus l'échantillon est grand, plus les flèches se resserrent autour du centre.</p></div>
</div>

<h3>3. Pour la moyenne : X̄ marche très bien</h3>
<p>Si chaque Xᵢ a pour moyenne m et écart-type σ :</p>
<div class="formula">E(X̄) = m &nbsp;→ sans biais<br>Var(X̄) = σ²/n &nbsp;→ tend vers 0, donc convergent<br>σ(X̄) = σ/√n</div>
<p><b>Pourquoi σ²/n ?</b> Quand on fait la moyenne de beaucoup de valeurs, les valeurs trop grandes et trop petites se compensent. Avec n = 100, l'écart-type de la moyenne est 10 fois plus petit (√100 = 10) que celui d'une seule valeur.</p>
<div class="trap">Piège classique : σ(X̄) = σ/<b>√n</b>, pas σ/n. Et Var(X̄) = σ²/n (sans racine).</div>

<h3>4. Pour la variance : il faut diviser par n − 1</h3>
<p>Si on calcule la variance de l'échantillon « normalement » (en divisant par n), on obtient V′. Problème : V′ <b>sous-estime</b> un peu la vraie variance, car on mesure les écarts par rapport à mₑ (qui est déjà « au milieu » de nos données) au lieu de la vraie moyenne m. V′ est <b>biaisé</b> : E(V′) = σ² × (n−1)/n.</p>
<p>On corrige en multipliant par n/(n − 1), ce qui revient à <b>diviser par n − 1</b> au lieu de n.</p>
<div class="formula">σ̂² = σₑ² × n/(n − 1)</div>
<div class="ex"><b>Exemple complet</b> : valeurs 2, 4, 6.<br>
① Moyenne : mₑ = (2 + 4 + 6)/3 = 4.<br>
② Écarts à la moyenne : −2, 0, +2. Au carré : 4, 0, 4.<br>
③ Variance de l'échantillon : σₑ² = (4 + 0 + 4)/3 = 8/3 ≈ 2,67.<br>
④ Correction : σ̂² = 8/3 × 3/2 = <b>4</b>. (Ou directement : (4 + 0 + 4)/(3 − 1) = 4.)<br>
⑤ Écart-type estimé : σ̂ = √4 = <b>2</b>.</div>

<h3>5. Pour une proportion : p̂ = k/n</h3>
<p>On veut la proportion p d'étudiants qui ont un iPhone. Chaque personne interrogée donne 1 (oui) ou 0 (non) : chaque Xᵢ suit une <b>Bernoulli(p)</b>. La somme Σ Xᵢ compte les « oui » : elle suit une <b>binomiale B(n, p)</b>.</p>
<div class="formula">p̂ = k/n &nbsp;&nbsp;(k = nombre de « oui ») &nbsp;&nbsp;&nbsp; Var(X̄) = p(1 − p)/n</div>
<div class="ex">50 personnes, 20 ont un iPhone → p̂ = 20/50 = 0,4.</div>
<div class="trap">Ce sont les Xᵢ qui sont Bernoulli. C'est la <b>somme</b> qui est binomiale.</div>

<h3>6. Comment inventer un estimateur : 2 méthodes</h3>
<p><b>Méthode des moments.</b> Les « moments » sont m₁ = E(X) (la moyenne) et m₂ = E(X²) (la moyenne des carrés). On cherche celui dont la formule contient θ, puis on le calcule sur l'échantillon.</p>
<div class="ex"><b>Exemple du cours</b> : X uniforme sur ]−θ, θ[.<br>
① m₁ = E(X) = 0 (la loi est symétrique autour de 0) : θ n'apparaît pas, inutilisable.<br>
② m₂ = E(X²) = θ²/3 : θ apparaît !<br>
③ Donc θ² = 3 × m₂. Sur l'échantillon, m₂ s'estime par (1/n) Σ Xᵢ².<br>
④ Estimateur de θ² : <b>B = (3/n) Σ Xᵢ²</b>, et il est sans biais.</div>
<p><b>Maximum de vraisemblance.</b> Idée : « ce que j'ai observé était sûrement probable ». On écrit la probabilité d'avoir obtenu exactement nos données : <b>L = P(X₁ = x₁) × P(X₂ = x₂) × … × P(Xₙ = xₙ)</b> (on multiplie car les Xᵢ sont indépendantes). Puis on cherche le θ qui rend L <b>le plus grand possible</b>. L'estimateur obtenu s'appelle l'<b>EMV</b>.</p>
<div class="ex">Une pièce donne 7 « pile » sur 10 lancers. Quelle probabilité p de pile rend ce résultat le plus probable ? p = 0,7. C'est l'estimation de maximum de vraisemblance.</div>

<h3>À retenir pour le QCM</h3>
<div class="formula">Estimateur = v.a. (recette) ; estimation = nombre<br>Sans biais : E(B) = θ ; convergent : + Var(B) → 0<br>E(X̄) = m ; Var(X̄) = σ²/n ; σ(X̄) = σ/√n<br>Variance : diviser par n − 1 (σ̂² = σₑ² × n/(n−1))<br>Proportion : p̂ = k/n<br>Moments : égaler E(X) ou E(X²) ; vraisemblance : maximiser L</div>
`;

SIMPLE.p8 = `
<p class="lead">Une estimation seule est presque toujours un peu fausse. Un <b>intervalle de confiance</b> donne une <b>fourchette</b> qui a de grandes chances de contenir la vraie valeur : « entre 2,9 h et 3,5 h, avec 95 % de confiance ».</p>

<h3>1. L'idée en image</h3>
<p>Tu lances un filet pour attraper un poisson invisible (la vraie moyenne m). Ton estimation mₑ, c'est l'endroit où tu lances. La <b>largeur du filet</b>, c'est la marge d'erreur. « 95 % de confiance » veut dire : avec cette méthode, 95 lancers sur 100 attrapent le poisson.</p>
<div class="formula">Intervalle de confiance = estimation ± marge<br>marge = t × (écart-type de l'estimateur)</div>

<h3>2. Le cas de base : la moyenne quand σ est connu</h3>
<p>Grâce au <b>théorème central limite</b> (chapitre 4), la moyenne X̄ suit presque une loi normale, centrée sur m, d'écart-type σ/√n. Or dans une loi normale, 95 % des valeurs sont à moins de <b>1,96 écart-type</b> du centre. D'où :</p>
<div class="formula">IC = [ mₑ − t × σ/√n ; mₑ + t × σ/√n ]</div>
<div class="tablewrap"><table class="laws"><tr><th>Confiance</th><th>Risque α</th><th>t</th></tr><tr><td>90 %</td><td>0,10</td><td>1,645</td></tr><tr><td>95 %</td><td>0,05</td><td>1,96</td></tr><tr><td>99 %</td><td>0,01</td><td>2,58</td></tr></table></div>
<p>D'où vient t ? On laisse α/2 de risque à gauche et α/2 à droite, donc t = F⁻¹(1 − α/2), où F est la fonction de répartition de N(0, 1). Pour α = 5 % : F⁻¹(0,975) = 1,96.</p>
<div class="ex"><b>Méthode en 4 étapes</b> : n = 64, mₑ = 20, σ = 8, confiance 95 %.<br>
① Écart-type de la moyenne : σ/√n = 8/√64 = 8/8 = <b>1</b>.<br>
② t pour 95 % : <b>1,96</b>.<br>
③ Marge : 1,96 × 1 = <b>1,96</b>.<br>
④ IC = [20 − 1,96 ; 20 + 1,96] = <b>[18,04 ; 21,96]</b>.</div>
<div class="key"><b>Trois réflexes</b> :<br>• Plus de confiance (99 %) → t plus grand → intervalle <b>plus large</b>.<br>• Plus de monde (n × 4) → √n × 2 → intervalle <b>2 fois plus étroit</b>.<br>• L'intervalle est toujours <b>centré sur mₑ</b>.</div>

<h3>3. Et si on ne connaît pas σ ? (le cas réaliste)</h3>
<p>On remplace σ par son estimation <b>σ̂</b> (écart-type corrigé, divisé par n − 1). Mais comme σ̂ est lui-même un peu incertain, on ajoute de la prudence : on lit t dans la table de la <b>loi de Student à n − 1 degrés de liberté</b>, qui donne un t un peu plus grand que 1,96.</p>
<div class="formula">IC = [ mₑ − t × σ̂/√n ; mₑ + t × σ̂/√n ] &nbsp; avec t ← Student(n − 1)</div>
<p>Condition : la loi mère doit être à peu près <b>normale</b>.</p>
<p>D'où vient Student ? Du <b>théorème de Fisher</b> : si la loi mère est normale, alors (X̄ − m)/(S/√n) suit une Student à n − 1 degrés de liberté, et (n − 1)V/σ² suit un χ² à n − 1 degrés de liberté.</p>
<div class="dict">
<div><span>σ connu</span><p>Loi normale N(0,1), t = 1,96 à 95 %, on utilise σ.</p></div>
<div><span>σ inconnu</span><p>Loi de Student (n − 1), t un peu plus grand, on utilise σ̂, loi mère normale.</p></div>
</div>

<h3>4. Pour une proportion</h3>
<p>Même recette « estimation ± t × écart-type », avec :</p>
<div class="formula">estimation = p̂ = k/n &nbsp;&nbsp; écart-type ≈ √(p̂(1 − p̂)) / √(n − 1)</div>
<p>C'est la <b>méthode de Wald</b> (on remplace le p inconnu par p̂ dans l'écart-type). Elle s'appuie sur <b>De Moivre-Laplace</b> (la binomiale ressemble à une normale) et demande <b>n &gt; 30</b>.</p>
<div class="ex"><b>Exemple</b> : 400 personnes, 100 « oui », 95 %.<br>
① p̂ = 100/400 = 0,25.<br>
② p̂(1 − p̂) = 0,25 × 0,75 = 0,1875 ; √0,1875 ≈ 0,433.<br>
③ √(n − 1) = √399 ≈ 19,97 ; écart-type ≈ 0,433/19,97 ≈ 0,0217.<br>
④ Marge = 1,96 × 0,0217 ≈ 0,042.<br>
⑤ IC ≈ [0,25 − 0,042 ; 0,25 + 0,042] ≈ <b>[0,21 ; 0,29]</b>.</div>

<h3>5. Pour une variance</h3>
<p>Ici la loi utile est le <b>χ²</b> (khi-deux). On cherche deux valeurs k₁ (petite) et k₂ (grande) dans la table du χ², puis :</p>
<div class="formula">IC de σ² = [ (n − 1)σ̂²/k₂ ; (n − 1)σ̂²/k₁ ]</div>
<p>Attention : le grand k₂ donne la <b>petite</b> borne (on divise par un plus grand nombre). Et l'intervalle n'est <b>pas symétrique</b>.</p>
<div class="note-block">Le diaporama dit « χ² à n degrés de liberté » ici ; d'après le théorème de Fisher, c'est n − 1 quand la moyenne est estimée.</div>

<h3>6. Le contresens à éviter</h3>
<div class="trap">« IC à 95 % = [48 ; 52] » ne veut <b>pas</b> dire que 95 % des gens ont une valeur entre 48 et 52. Ça parle de la <b>moyenne</b> : la méthode donne une fourchette qui contient la vraie moyenne dans 95 % des sondages.</div>
`;

SIMPLE.p9 = `
<p class="lead">Un <b>test</b> sert à répondre par oui ou non à une question sur la population, en acceptant un petit risque de se tromper. Exemple : « Le temps d'écran moyen est-il vraiment de 3 h, comme l'affirme un article ? »</p>

<h3>1. L'image du procès (à garder en tête)</h3>
<div class="dict">
<div><span>H₀ (hypothèse nulle)</span><p>L'accusé est <b>innocent</b>. C'est l'affirmation « par défaut » : μ = 3 h. On fait le raisonnement en la supposant vraie.</p></div>
<div><span>H₁ (hypothèse alternative)</span><p>L'accusé est <b>coupable</b> : μ ≠ 3 h.</p></div>
<div><span>L'échantillon</span><p>Les <b>preuves</b>.</p></div>
<div><span>Rejeter H₀</span><p><b>Condamner</b> : les preuves sont trop fortes. On dit que le test est <b>significatif</b>.</p></div>
<div><span>Conserver H₀</span><p><b>Acquitter faute de preuves</b>. Ça ne prouve pas l'innocence !</p></div>
</div>

<h3>2. Les deux erreurs possibles</h3>
<div class="tablewrap"><table class="laws">
<tr><th></th><th>En vrai : innocent (H₀ vraie)</th><th>En vrai : coupable (H₁ vraie)</th></tr>
<tr><th>On acquitte (garde H₀)</th><td>✅ bien</td><td>❌ erreur de 2ᵉ espèce : <b>β</b></td></tr>
<tr><th>On condamne (rejette H₀)</th><td>❌ erreur de 1ʳᵉ espèce : <b>α</b></td><td>✅ bien : <b>puissance = 1 − β</b></td></tr>
</table></div>
<ul>
<li><b>α</b> = condamner un innocent = P(décider H₁ | H₀ vraie). On le <b>choisit</b> petit : 5 % ou 1 %.</li>
<li><b>β</b> = relâcher un coupable = P(décider H₀ | H₁ vraie). En général inconnu.</li>
<li><b>Puissance = 1 − β</b> = condamner un vrai coupable. On veut au moins 80 %.</li>
</ul>
<div class="key">Le balancier : si on veut ne presque jamais condamner d'innocent (α très petit), on relâche plus de coupables (β grand). On ne peut pas avoir α et β petits en même temps.</div>

<h3>3. La méthode en 5 étapes (toujours la même)</h3>
<ol>
<li><b>Hypothèses</b> : H₀ : μ = μ₀ ; H₁ : μ ≠ μ₀ (ou μ &gt; μ₀).</li>
<li><b>Variable de décision</b> : un nombre calculé à partir de l'échantillon, dont on connaît la loi si H₀ est vraie (souvent Z ou T).</li>
<li><b>Zone de rejet W</b> : les valeurs « trop extrêmes » pour être compatibles avec H₀. Sa probabilité sous H₀ vaut α.</li>
<li><b>Valeur observée</b> : on calcule la variable de décision avec nos données.</li>
<li><b>Conclusion</b> : dans W → on rejette H₀ (risque α). Hors de W → on garde H₀ (risque β).</li>
</ol>

<h3>4. Exemple complet : le test Z (σ connu)</h3>
<div class="ex">Un article dit que la moyenne vaut μ₀ = 50. On sait que σ = 10. Sur n = 25 personnes, on trouve une moyenne de 54. Risque α = 5 %.<br>
① H₀ : μ = 50 ; H₁ : μ ≠ 50 (bilatéral).<br>
② Variable de décision : Z = (X̄ − μ₀)/(σ/√n), qui suit N(0, 1) si H₀ est vraie.<br>
③ Zone de rejet à 5 % : |z| ≥ 1,96.<br>
④ Valeur observée : σ/√n = 10/5 = 2, donc z = (54 − 50)/2 = <b>2</b>.<br>
⑤ |2| ≥ 1,96 → <b>on rejette H₀</b> au risque 5 %. (À 1 %, le seuil est 2,58 : 2 &lt; 2,58, on garderait H₀.)</div>
<p><b>Comment interpréter z ?</b> z = 2 veut dire « la moyenne observée est à 2 écarts-types de ce que prétend H₀ ». C'est rare si H₀ est vraie (moins de 5 % de chances), donc on doute de H₀.</p>

<h3>5. Bilatéral ou unilatéral ?</h3>
<ul>
<li><b>Bilatéral</b> (H₁ : μ ≠ μ₀) : on rejette si c'est trop grand <b>ou</b> trop petit. Zone de rejet des deux côtés, seuil 1,96 à 5 %.</li>
<li><b>Unilatéral</b> (H₁ : μ &gt; μ₀) : on ne rejette que si c'est trop grand. Tout le risque d'un seul côté : P(Z &gt; t) = 5 % donne t ≈ 1,645.</li>
</ul>

<h3>6. Quel test choisir ?</h3>
<div class="tablewrap"><table class="laws">
<tr><th>Question</th><th>Test</th><th>Loi sous H₀</th></tr>
<tr><td>Moyenne, σ connu</td><td>Test Z</td><td>N(0, 1)</td></tr>
<tr><td>Moyenne, σ inconnu</td><td>Test de Student</td><td>Student(n − 1)</td></tr>
<tr><td>Variance, μ connue</td><td>Test du χ²</td><td>χ²(n)</td></tr>
<tr><td>La loi est-elle normale ?</td><td>qqnorm, Shapiro-Wilk</td><td>p-value</td></tr>
<tr><td>X et Y indépendantes ?</td><td>χ² d'indépendance</td><td>χ²((k−1)(l−1))</td></tr>
</table></div>
<p>Les 3 premiers sont <b>paramétriques</b> (ils supposent une loi normale et testent un paramètre). Les 2 derniers sont <b>non paramétriques</b> (aucune supposition sur la loi).</p>

<h3>7. La p-value (Shapiro-Wilk)</h3>
<p>La p-value est la probabilité d'observer des données aussi « bizarres » si H₀ était vraie. <b>Petite p-value = preuves fortes contre H₀.</b></p>
<div class="formula">p-value &lt; α → on rejette H₀<br>p-value ≥ α → on garde H₀</div>
<div class="ex">Shapiro-Wilk, H₀ = « la loi est normale », α = 5 %.<br>p-value = 0,003 → 0,003 &lt; 0,05 → on rejette : la loi n'est pas normale (pas de test de Student !).<br>p-value = 0,42 → on garde la normalité (sans l'avoir prouvée).</div>
<p><b>qqnorm</b> : un graphique. Si les points sont alignés sur la diagonale, la loi est normale.</p>

<h3>8. Le χ² d'indépendance, pas à pas</h3>
<p>Question : le genre et le choix de spécialité sont-ils indépendants ? On a un tableau d'effectifs observés nᵢⱼ.</p>
<ol>
<li>Pour chaque case, l'effectif <b>théorique</b> (ce qu'on aurait si c'était indépendant) : <b>n′ᵢⱼ = (total de la ligne × total de la colonne) / n</b>.</li>
<li>On mesure l'écart entre observé et théorique : <b>Δ = Σ (nᵢⱼ − n′ᵢⱼ)² / n′ᵢⱼ</b>.</li>
<li>Sous H₀, Δ suit un χ² à <b>(lignes − 1) × (colonnes − 1)</b> degrés de liberté.</li>
<li>Test <b>unilatéral</b> : si Δ est trop grand (≥ t), on rejette l'indépendance.</li>
</ol>
<div class="ex">Tableau 2 × 3, n = 100, totaux de lignes 40 et 60, totaux de colonnes 30, 50, 20.<br>n′₁₁ = 40 × 30/100 = <b>12</b>. Degrés de liberté = (2 − 1)(3 − 1) = <b>2</b>.</div>

<h3>À retenir pour le QCM</h3>
<div class="formula">α = P(H₁ | H₀ vraie) ; β = P(H₀ | H₁ vraie) ; puissance = 1 − β<br>Rejeter H₀ = significatif (risque α) ; garder H₀ ≠ prouver H₀<br>Z = (x̄ − μ₀)/(σ/√n) ; seuil 1,96 (5 %), 2,58 (1 %), 1,645 (unilatéral 5 %)<br>σ inconnu → Student(n − 1) ; χ² indépendance → (k−1)(l−1) ddl, unilatéral<br>p-value &lt; α → on rejette</div>
`;
