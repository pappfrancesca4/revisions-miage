// Leçons des TP (TD4, TD5) recentrées sur les FORMULES utilisées, sans les résultats numériques
(function(){
const S = SUBJECTS.find(s => s.id === 'proba');
const ch = id => S.chapters.find(c => c.id === id);

// ================= TD4 =================
Object.assign(ch('p14'), { title:'TD4 · Corrélations et ACP sous R : les formules', sub:'Ce que calcule chaque commande : moyenne, variance, cov, cor, droite, ACP normée', html:`
<p class="lead">Pour le QCM, il ne faut pas retenir les résultats du TD4, mais <b>la formule derrière chaque commande R</b> et <b>comment interpréter</b> ce qu'elle renvoie.</p>

<h3>1. Décrire une variable</h3>
<div class="tablewrap"><table><thead><tr><th>Commande R</th><th>Formule / sens</th></tr></thead><tbody>
<tr><td><code>dim(notes)</code></td><td>(nombre de lignes = individus n ; nombre de colonnes = variables p)</td></tr>
<tr><td><code>mean(x)</code></td><td>x̄ = (1/n) Σ xᵢ</td></tr>
<tr><td><code>var(x)</code></td><td>variance <b>corrigée</b> : (1/(n − 1)) Σ (xᵢ − x̄)²</td></tr>
<tr><td><code>sd(x)</code></td><td>√var(x), écart-type corrigé</td></tr>
<tr><td><code>summary(x)</code></td><td>min, Q1 (25 %), médiane (50 %), moyenne, Q3 (75 %), max</td></tr>
<tr><td><code>sum(x &lt; 10)</code></td><td>nombre de valeurs &lt; 10 (TRUE compte 1, FALSE compte 0)</td></tr>
<tr><td><code>hist(x, breaks = 15)</code></td><td>histogramme en 15 classes</td></tr>
</tbody></table></div>
<ul>
<li><b>Moyenne &lt; médiane</b> : distribution étirée vers la <b>gauche</b> (quelques valeurs très basses tirent la moyenne vers le bas). Moyenne &gt; médiane : étirée vers la droite.</li>
<li>La moyenne est sensible aux valeurs extrêmes, la médiane non.</li>
</ul>

<h3>2. Deux variables : nuage et droite de régression</h3>
<pre><code>plot(UE1, UE2)
abline(lm(UE2 ~ UE1), col = "red")</code></pre>
<ul>
<li>Droite des moindres carrés de UE2 en fonction de UE1 : <b>pente β₁ = cov(UE1, UE2) / var(UE1)</b>, <b>ordonnée β₀ = ȳ − β₁ x̄</b>.</li>
<li>Elle passe par le point moyen (x̄, ȳ).</li>
</ul>

<h3>3. Covariance et corrélation</h3>
<div class="tablewrap"><table><thead><tr><th>Notion</th><th>Formule</th></tr></thead><tbody>
<tr><td><code>cov(x, y)</code></td><td>(1/(n − 1)) Σ (xᵢ − x̄)(yᵢ − ȳ) (R divise par n − 1)</td></tr>
<tr><td><code>cor(x, y)</code></td><td>r = cov(x, y) / (sₓ s_y), entre −1 et 1 (le facteur n − 1 se simplifie)</td></tr>
<tr><td>Nombre de couples de p variables</td><td><b>p(p − 1) / 2</b></td></tr>
<tr><td><code>cov(notes)</code></td><td>matrice p × p, symétrique, <b>diagonale = variances</b></td></tr>
<tr><td><code>cor(notes)</code></td><td>matrice p × p, symétrique, <b>diagonale = 1</b> ; R = D_(1/s) · V · D_(1/s)</td></tr>
</tbody></table></div>
<ul>
<li><b>Pourquoi la corrélation plutôt que la covariance</b> : la covariance dépend des unités et de la dispersion ; la corrélation est sans unité, entre −1 et 1, donc comparable entre couples.</li>
<li><b>Lire r</b> : |r| proche de 1 = liaison linéaire forte ; proche de 0 = pas de liaison linéaire ; r &lt; 0 = quand l'une monte, l'autre baisse. Une corrélation négative <b>proche de 0</b> veut dire « presque indépendantes », pas « opposées ».</li>
<li>Une variable calculée à partir d'autres (la moyenne à partir des UE, une UE à partir de ses matières) leur est <b>forcément</b> fortement corrélée.</li>
<li><code>which(lower.tri(M), arr.ind = TRUE)</code> : positions du triangle inférieur, pour lister chaque couple une seule fois (sans la diagonale ni les doublons).</li>
<li>Graphiques : <code>pairs()</code> (tous les nuages), <code>scatterplotMatrix()</code> (package car, + distributions sur la diagonale), <code>corrplot()</code> (code couleur), <code>ggpairs()</code> (package GGally).</li>
</ul>

<h3>4. ACP normée : PCA(notes, quanti.sup = …) (FactoMineR)</h3>
<p>Par défaut, <code>PCA</code> fait une ACP <b>normée</b> (<code>scale.unit = TRUE</code>) : elle travaille sur le tableau centré réduit.</p>
<div class="tablewrap"><table><thead><tr><th>Élément de la sortie</th><th>Formule</th></tr></thead><tbody>
<tr><td>Tableau centré réduit</td><td>zᵢⱼ = (xᵢⱼ − x̄ⱼ) / sⱼ</td></tr>
<tr><td>Matrice diagonalisée</td><td>R = (1/n) ZᵀZ, la matrice des corrélations des variables <b>actives</b></td></tr>
<tr><td>Inertie totale</td><td>I_g = trace(R) = <b>p</b> = nombre de variables actives</td></tr>
<tr><td>Valeurs propres</td><td>λ₁ ≥ λ₂ ≥ …, avec Σ λₖ = p</td></tr>
<tr><td>% d'inertie de l'axe k</td><td><b>λₖ / p × 100</b></td></tr>
<tr><td>% cumulé du plan 1-2</td><td>(λ₁ + λ₂) / p × 100</td></tr>
<tr><td>Critère de Kaiser</td><td>garder les axes avec <b>λₖ &gt; 1</b> (1 = moyenne des λ)</td></tr>
<tr><td>Composante principale k</td><td>cₖ = Z uₖ, moyenne 0, variance λₖ, non corrélées entre elles</td></tr>
<tr><td>Coordonnée d'une variable (cercle)</td><td>r(xʲ, cₖ) = √λₖ · uₖⱼ ; Σⱼ r²(xʲ, cₖ) = λₖ</td></tr>
<tr><td>Contribution d'une variable à l'axe k</td><td>r²(xʲ, cₖ) / λₖ = uₖⱼ² (les contributions somment à 100 %)</td></tr>
<tr><td>Qualité de représentation d'un individu</td><td>cos² = c²ᵢₖ / d²(xᵢ, g)</td></tr>
<tr><td>Contribution d'un individu à l'axe k</td><td>c²ᵢₖ / (n λₖ)</td></tr>
</tbody></table></div>
<ul>
<li><b>Variables supplémentaires</b> (<code>quanti.sup</code>) : variables calculées à partir des autres (moyenne, UE) ou qu'on veut seulement illustrer. Elles <b>ne construisent pas</b> les axes (pas dans R, pas dans p) ; on calcule seulement leurs corrélations avec les composantes pour aider l'interprétation. Nombre de variables actives = nombre de colonnes − nombre de supplémentaires.</li>
<li><b>Effet taille</b> : si toutes les variables sont du même côté de l'axe 1, cet axe mesure le niveau général (bons à droite, faibles à gauche).</li>
<li>Variables proches du cercle et proches entre elles = fortement corrélées ; opposées = corrélées négativement ; à angle droit = non corrélées ; proches du centre = mal représentées sur le plan.</li>
<li>Pourcentages qui décroissent lentement = variables peu corrélées entre elles, aucun axe ne domine.</li>
<li>cos² faibles sur le plan 1-2 : beaucoup d'individus sont mal représentés, interpréter avec prudence.</li>
</ul>
`});
SIMPLE.p14 = `
<p class="lead">Le TD4, c'est le cours sur la corrélation et l'ACP, mais <b>fait avec R</b> sur un vrai tableau : les notes d'étudiants (une ligne = un étudiant, une colonne = une matière). Pour le QCM, il faut comprendre <b>ce que fait chaque étape</b> et <b>quelle formule R utilise</b>.</p>
<p><b>Étape 1 · Regarder une colonne.</b> On résume les notes : moyenne, médiane, écart-type. Si la <b>moyenne est plus basse que la médiane</b>, c'est que quelques notes très basses « tirent » la moyenne vers le bas : la distribution est étirée vers la gauche. Attention : dans R, <code>var</code> et <code>sd</code> divisent par <b>n − 1</b>, pas par n.</p>
<p><b>Étape 2 · Regarder deux colonnes ensemble.</b> On trace le nuage (une matière en x, une autre en y) et la droite qui passe au milieu. Sa pente se calcule toujours pareil : <b>cov(x, y) / var(x)</b>.</p>
<p><b>Étape 3 · Mesurer si deux matières « vont ensemble ».</b> La <b>covariance</b> dit si elles montent ensemble, mais son chiffre dépend des unités : difficile à comparer. On la divise par les deux écarts-types et on obtient la <b>corrélation r</b>, toujours entre −1 et 1 :</p>
<ul><li>r proche de 1 : quand l'une est haute, l'autre aussi ;</li><li>r proche de −1 : quand l'une monte, l'autre baisse ;</li><li>r proche de 0 (même négatif, comme −0,2) : pas de lien, elles sont presque indépendantes.</li></ul>
<p>Avec p matières, il y a <b>p(p − 1)/2</b> couples à comparer (ex. 4 matières → 6 couples). C'est pour ça qu'on les range dans une <b>matrice</b> : une case par couple, symétrique, avec des 1 sur la diagonale (une matière est parfaitement corrélée avec elle-même).</p>
<p><b>Étape 4 · L'ACP, pour tout voir d'un coup.</b> Trop de matières pour tout regarder ? L'ACP fabrique de <b>nouveaux axes</b> qui résument le tableau. Chaque axe a une <b>valeur propre λ</b> = la quantité d'information qu'il porte.</p>
<ul><li>En ACP normée, l'information totale vaut <b>p</b> (le nombre de matières utilisées). Donc la part d'un axe = <b>λ / p</b>. Ex. : λ₁ = 3 sur p = 10 matières → l'axe 1 porte 30 % de l'information.</li><li>On garde les axes avec <b>λ &gt; 1</b> (critère de Kaiser) : ils résument plus qu'une matière toute seule.</li><li>Si toutes les matières sont du même côté de l'axe 1, cet axe mesure tout simplement le <b>niveau général</b> de l'étudiant (« effet taille »).</li></ul>
<p><b>Les variables supplémentaires</b> (la moyenne générale, les UE) : elles sont calculées à partir des matières, donc on ne les laisse pas construire les axes (ce serait compter deux fois la même chose). On les place juste après, pour aider à lire le graphique.</p>`;

// Retirer les questions qui demandaient des résultats chiffrés du TD4
const drop = ["Dans le TD4, que renvoie dim(notes)","Combien d'étudiants ont une moyenne inférieure à 10","Quelle est la médiane des moyennes dans le TD4","Pourquoi la distribution des moyennes est-elle étirée","Dans le TD4, cor(UE1, Moyenne)","Combien y a-t-il de couples de variables possibles avec 19","Quel couple est le plus corrélé dans le TD4","Comment interpréter les 26 corrélations","Quel % de l'information le plan 1-2","Combien d'axes garderait le critère de Kaiser dans le TD4","Comment interpréter l'axe 1 de l'ACP du TD4","Quelles matières portent l'axe 2 du TD4","Que fait apparaître l'axe 3 du TD4","Quelle conclusion générale tire-t-on de l'ACP du TD4","Le cos² moyen des individus sur le plan 1-2"];
for (let i = QUESTIONS.length - 1; i >= 0; i--) { const q = QUESTIONS[i]; if (q.s === 'proba' && q.c === 'p14' && drop.some(d => q.q.startsWith(d))) QUESTIONS.splice(i, 1); }

const T4 = (q, o, e) => { Q('proba', 'p14', q, o, e); QUESTIONS[QUESTIONS.length - 1].tag = 'qcm3s'; };
T4("Que renvoie dim(notes) pour un tableau de données ?",["Le nombre de lignes (individus) puis le nombre de colonnes (variables)","Le nombre de colonnes puis le nombre de lignes","La moyenne de chaque colonne","La dimension de l'ACP"],"Ex. dim(notes) = n p.");
T4("Que calcule var(x) dans R ?",["(1/(n − 1)) Σ (xᵢ − x̄)², la variance corrigée","(1/n) Σ (xᵢ − x̄)², la variance empirique","Σ (xᵢ − x̄)²","√((1/n) Σ xᵢ²)"],"var et sd divisent par n − 1.");
T4("Que renvoie sum(notes$Moyenne < 10) ?",["Le nombre d'étudiants dont la moyenne est inférieure à 10","La somme des moyennes inférieures à 10","La proportion d'étudiants sous 10","TRUE ou FALSE"],"La comparaison donne des TRUE (= 1) et FALSE (= 0) ; sum les compte.");
T4("La moyenne d'une variable est nettement inférieure à sa médiane. Que peut-on dire de sa distribution ?",["Elle est étirée vers la gauche : quelques valeurs très basses tirent la moyenne vers le bas","Elle est étirée vers la droite","Elle est parfaitement symétrique","La variance est nulle"],"La moyenne est sensible aux valeurs extrêmes, la médiane non.");
T4("Avec p variables, combien de couples de variables distincts peut-on former ?",["p(p − 1) / 2","p²","2p","p(p + 1)"],"Ex. 19 variables → 19 × 18 / 2 = 171 couples.");
T4("Quelle est la pente de la droite tracée par abline(lm(UE2 ~ UE1)) ?",["cov(UE1, UE2) / var(UE1)","cov(UE1, UE2) / var(UE2)","cor(UE1, UE2)","var(UE1) / var(UE2)"],"Pente des moindres carrés de Y = UE2 en fonction de X = UE1.");
T4("Pourquoi une UE est-elle forcément très corrélée à la moyenne générale ?",["Parce que la moyenne est calculée à partir des UE","Parce que les UE sont indépendantes","Parce que la corrélation vaut toujours 1 entre notes","Parce que la covariance est nulle"],"Une variable construite à partir d'une autre lui est liée par construction.");
T4("Une corrélation de −0,2 entre deux matières signifie…",["Une liaison linéaire très faible : les matières sont presque indépendantes, pas opposées","Une forte opposition entre les deux matières","Une erreur de calcul","Que l'une est la moyenne de l'autre"],"Seule une valeur proche de −1 indiquerait une forte opposition.");
T4("Dans PCA(notes, quanti.sup = c(1, 2, 9, 16)) sur 19 colonnes, que vaut l'inertie totale de l'ACP normée ?",["15, le nombre de variables actives","19, le nombre de colonnes","4, le nombre de variables supplémentaires","1"],"Inertie totale = trace(R) = nombre de variables actives = 19 − 4.");
T4("Dans une ACP normée à p variables actives, quel est le % d'inertie de l'axe k ?",["λₖ / p × 100","λₖ × 100","λₖ / n × 100","λₖ / λ₁ × 100"],"Car Σ λ = p.");
T4("Dans une ACP normée, les valeurs propres sont λ₁ = 4 et λ₂ = 2,5 sur p = 15 variables. Quel % le plan 1-2 résume-t-il ?",["(4 + 2,5) / 15 ≈ 43 %","(4 + 2,5) / 19 ≈ 34 %","4 + 2,5 = 6,5 %","2,5 / 4 ≈ 62 %"],"% cumulé = (λ₁ + λ₂) / p.");
T4("Sur le cercle des corrélations d'une ACP normée, quelle est la coordonnée de la variable xʲ sur l'axe k ?",["r(xʲ, cₖ) = √λₖ · uₖⱼ","λₖ · uₖⱼ","uₖⱼ / λₖ","x̄ʲ / sⱼ"],"Et Σⱼ r²(xʲ, cₖ) = λₖ.");
T4("Comment calcule-t-on la contribution d'une variable xʲ à l'axe k (ACP normée) ?",["r²(xʲ, cₖ) / λₖ, soit uₖⱼ²","r(xʲ, cₖ) × λₖ","λₖ / p","cos² de la variable"],"Les contributions des variables à un axe somment à 100 %.");
T4("Toutes les variables actives sont corrélées positivement à l'axe 1. Comment l'interpréter ?",["Comme un effet taille : l'axe 1 mesure le niveau général des individus","Comme une opposition entre deux groupes de variables","Comme un axe sans intérêt","Comme une erreur de centrage"],"Les individus à droite ont de bonnes valeurs partout, ceux à gauche de faibles valeurs.");
T4("La plupart des individus ont un cos² faible sur le plan 1-2. Qu'en déduire ?",["Ils sont mal représentés sur ce plan : il faut interpréter leurs positions avec prudence","Ils sont parfaitement représentés","Il faut les supprimer","Les valeurs propres sont fausses"],"cos² = c²ᵢₖ / d²(xᵢ, g) mesure la qualité de la projection.");

// ================= TD5 : formules en tête =================
const c17 = ch('p17');
c17.title = 'TD5 · Régression sous R : les formules';
c17.html = c17.html
  .replace(/^\s*<p class="lead">[\s\S]*?<\/p>/, `
<p class="lead">Ce qu'il faut savoir pour le QCM : <b>la formule derrière chaque nombre</b> de <code>summary(lm(...))</code> et <b>comment l'interpréter</b>, pas les valeurs obtenues dans le TD.</p>
<h3>Les formules du TD5</h3>
<div class="tablewrap"><table><thead><tr><th>Quantité</th><th>Formule</th><th>Dans R</th></tr></thead><tbody>
<tr><td>Pente</td><td>β̂₁ = cov(x, y) / var(x)</td><td><code>coef(model)[2]</code></td></tr>
<tr><td>Ordonnée à l'origine</td><td>β̂₀ = ȳ − β̂₁ x̄ (la droite passe par (x̄, ȳ))</td><td><code>coef(model)[1]</code></td></tr>
<tr><td>Valeur prédite</td><td>ŷᵢ = β̂₀ + β̂₁ xᵢ</td><td><code>fitted(model)</code></td></tr>
<tr><td>Résidu</td><td>eᵢ = yᵢ − ŷᵢ (somme nulle)</td><td><code>residuals(model)</code></td></tr>
<tr><td>Décomposition</td><td>SCT = SCE + SCR : Σ(yᵢ − ȳ)² = Σ(ŷᵢ − ȳ)² + Σ eᵢ²</td><td></td></tr>
<tr><td>R²</td><td>SCE / SCT = 1 − SCR / SCT ; en simple, R² = r²</td><td>Multiple R-squared</td></tr>
<tr><td>R² ajusté</td><td>1 − (1 − R²)(n − 1) / (n − p − 1)</td><td>Adjusted R-squared</td></tr>
<tr><td>Variance résiduelle</td><td>s_R² = SCR / (n − p − 1) ; n − 2 en simple</td><td>Residual standard error = s_R</td></tr>
<tr><td>Test d'un coefficient</td><td>t = β̂ⱼ / ŝ(β̂ⱼ) ~ Student(n − p − 1) sous H₀ : βⱼ = 0</td><td>t value, Pr(&gt;|t|)</td></tr>
<tr><td>IC d'un coefficient</td><td>β̂ⱼ ± t₁₋α/₂(n − p − 1) · ŝ(β̂ⱼ)</td><td><code>confint(model)</code></td></tr>
<tr><td>Test global</td><td>F = (SCE / p) / (SCR / (n − p − 1)) ~ Fisher(p, n − p − 1)</td><td>F-statistic, p-value</td></tr>
<tr><td>Forme matricielle</td><td>Θ̂ = (XᵀX)⁻¹XᵀY</td><td><code>lm</code> la calcule</td></tr>
<tr><td>Polynôme de degré 2</td><td>y = β₀ + β₁x + β₂x² + ε (linéaire en β)</td><td><code>lm(y ~ x + I(x^2))</code></td></tr>
<tr><td>Normalité des résidus</td><td>H₀ : résidus normaux ; on rejette si p-value &lt; α</td><td><code>shapiro.test(residuals(model))</code></td></tr>
</tbody></table></div>
<p>p = nombre de variables explicatives (sans compter la constante), n = nombre d'observations.</p>`)
  .replace(/<div class="def">Les valeurs numériques dépendent[\s\S]*?<\/div>/, '');
SIMPLE.p17 = `
<p class="lead">Le TD5, c'est la <b>régression linéaire faite avec R</b> : prédire la masse d'un fruit à partir de sa taille. Une seule commande fait tout le calcul : <code>lm(masse ~ taille)</code>. Le travail, c'est de <b>lire et comprendre</b> ce qu'elle renvoie.</p>
<p><b>1 · La droite.</b> R cherche la droite qui passe le plus près de tous les points. Elle s'écrit masse = β₀ + β₁ × taille :</p>
<ul><li><b>β₁</b>, la pente = de combien la masse augmente quand la taille augmente de 1. Formule : cov(taille, masse) / var(taille).</li><li><b>β₀</b> = la masse « de départ » quand la taille vaut 0. Formule : moyenne(masse) − β₁ × moyenne(taille).</li><li>Conséquence : la droite passe toujours par le <b>point moyen</b> du nuage.</li></ul>
<p><b>2 · Les résidus.</b> Pour chaque fruit, le résidu = masse réelle − masse prédite par la droite. C'est l'erreur du modèle sur ce fruit (le petit trait vertical entre le point et la droite sur le graphique).</p>
<p><b>3 · Est-ce que la droite explique bien ?</b> Le <b>R²</b> donne la part des variations de la masse expliquée par la taille. R² = 0,8 → la taille explique 80 % des différences de masse. Avec plusieurs variables, on regarde le <b>R² ajusté</b>, qui ne grimpe pas juste parce qu'on ajoute des variables.</p>
<p><b>4 · Est-ce que la taille sert vraiment ?</b> Pour chaque coefficient, R fait un test : « ce coefficient vaut-il 0 ? ». On lit la colonne <b>Pr(&gt;|t|)</b> :</p>
<ul><li>p-value &lt; 0,05 (des étoiles) → le coefficient est utile, la variable a un vrai effet ;</li><li>p-value &gt; 0,05 → on ne peut pas dire qu'elle sert.</li></ul>
<p><b>5 · Le modèle est-il valable ?</b> Il suppose que les erreurs (résidus) suivent une loi normale. On le vérifie avec <code>shapiro.test</code> :</p>
<ul><li>p-value &gt; 0,05 → on garde la normalité, le modèle est valable ;</li><li>p-value &lt; 0,05 → les résidus ne sont pas normaux, le modèle est à améliorer.</li></ul>
<p><b>6 · Améliorer : la courbe.</b> Dans le TD, les erreurs sont plus grandes aux deux bouts : la relation n'est pas vraiment une droite. On ajoute un terme <b>taille²</b> pour obtenir une courbe (une parabole). Dans R on écrit <code>I(taille^2)</code>. C'est toujours <code>lm</code> qui calcule : on parle encore de modèle linéaire, car il est linéaire en ses coefficients β.</p>
<p><b>Avec plusieurs variables</b> (exercice 2, prédire la moyenne avec les notes) : même lecture, une ligne de coefficients par variable ; <code>confint</code> donne leurs intervalles de confiance, <code>predict</code> fait une prédiction pour un nouvel étudiant.</p>`;
})();

// ================= Fiche complète : Régression linéaire (p15) =================
(function(){
const S = SUBJECTS.find(s => s.id === 'proba');
Object.assign(S.chapters.find(c => c.id === 'p15'), { sub:'Moindres carrés, droite, résidus, R², modèle simple, variances, IC, tests, multiple, matrices, gradient, exemple complet', html:`
<p class="lead">Objectif : <b>expliquer une variable Y (la cible) par une ou plusieurs variables X</b> avec une relation affine, puis savoir si ce modèle est fiable (intervalles de confiance, tests, R²). Diapos 58 à 83 du cours.</p>

<h3>1. Ajustement linéaire : le problème</h3>
<p>On cherche une fonction affine <b>Y = b₀ + b₁X</b>. En général, aucun (b₀, b₁) ne passe exactement par tous les points : on cherche la <b>meilleure approximation</b>.</p>
<p><b>Méthode des moindres carrés</b> : pour chaque couple (b₀, b₁), on calcule la somme des carrés des écarts <b>verticaux</b> entre les points et la droite :</p>
<div class="formula">d(b₀, b₁) = Σₖ (yₖ − b₀ − b₁xₖ)²</div>
<p>Cette fonction a un <b>minimum global</b> en (β₀, β₁) : d(β₀, β₁) = min d(b₀, b₁). La droite <b>y = β₀ + β₁x</b> s'appelle la <b>droite de régression linéaire</b> (de Y en X).</p>
<div class="def"><b>Vocabulaire ML</b> (apprentissage <b>supervisé</b>) : X = <b>features</b> / variables explicatives ; Y = <b>variable à expliquer / cible</b> ; Y = b₀ + b₁X = <b>modèle de régression linéaire</b> ; b₀, b₁ = <b>paramètres</b> à apprendre ; d(b₀, b₁) = <b>fonction de coût / de perte (loss function)</b> à minimiser ; (x₁, y₁), …, (xₙ, yₙ) = <b>données d'entraînement</b>.</div>

<h3>2. Les formules de la droite</h3>
<p>On annule les deux dérivées partielles de d : ∂d/∂b₀ = −2 Σ (yₖ − b₀ − b₁xₖ) = 0 et ∂d/∂b₁ = −2 Σ xₖ(yₖ − b₀ − b₁xₖ) = 0. On obtient :</p>
<div class="formula">β₁ = Cov(X, Y) / σ²(X) = Σ (xᵢ − x̄)(yᵢ − ȳ) / Σ (xᵢ − x̄)² = r(X, Y) · σ(Y) / σ(X)</div>
<div class="formula">β₀ = μ(Y) − β₁ μ(X) = ȳ − β₁ x̄</div>
<ul>
<li><b>β₁ = la pente</b> : quand X augmente de 1, Y augmente en moyenne de β₁. Elle a <b>le signe de la covariance</b> (et de r).</li>
<li><b>β₀ = l'ordonnée à l'origine</b> (« intercept » dans R) : valeur prédite pour X = 0.</li>
<li>La droite <b>passe par le centre de gravité</b> (x̄, ȳ) du nuage (car ȳ = β₀ + β₁x̄).</li>
<li>Attention à l'ordre : la droite de Y en X (on divise par σ²(X)) n'est pas la même que celle de X en Y.</li>
<li>Cov et σ² peuvent être pris tous les deux en 1/n ou tous les deux en 1/(n − 1) : le rapport ne change pas.</li>
</ul>

<h3>3. Valeurs prédites, résidus, qualité de l'ajustement</h3>
<div class="tablewrap"><table><thead><tr><th>Notion</th><th>Formule</th><th>Propriété</th></tr></thead><tbody>
<tr><td>Valeur prédite (ajustée)</td><td>ŷᵢ = β̂₀ + β̂₁xᵢ</td><td>moyenne des ŷᵢ = ȳ</td></tr>
<tr><td>Résidu</td><td>eᵢ = yᵢ − ŷᵢ</td><td>Σ eᵢ = 0 et Σ eᵢxᵢ = 0</td></tr>
<tr><td>Somme des carrés totale</td><td>SCT = Σ (yᵢ − ȳ)²</td><td>variabilité totale de Y</td></tr>
<tr><td>Somme des carrés expliquée</td><td>SCE = Σ (ŷᵢ − ȳ)²</td><td>part expliquée par la droite</td></tr>
<tr><td>Somme des carrés résiduelle</td><td>SCR = Σ eᵢ² = d(β₀, β₁)</td><td>ce qui reste (le minimum)</td></tr>
<tr><td>Décomposition</td><td><b>SCT = SCE + SCR</b></td><td></td></tr>
<tr><td>Coefficient de détermination</td><td><b>R² = SCE / SCT = 1 − SCR / SCT</b></td><td>entre 0 et 1 ; en simple, <b>R² = r²</b></td></tr>
<tr><td>R² ajusté (p variables)</td><td>1 − (1 − R²)(n − 1)/(n − p − 1)</td><td>pour comparer des modèles</td></tr>
</tbody></table></div>
<p>R² = 0,8 : 80 % de la variabilité de Y est expliquée par X. Le coefficient de corrélation r mesure l'<b>opportunité</b> d'une régression linéaire : r proche de 0 ⇒ une droite n'explique presque rien.</p>

<h3>4. Le modèle statistique de régression linéaire simple</h3>
<p>On ne travaille plus sur toute la population mais sur un <b>échantillon</b> ((X₁, Y₁), …, (Xₙ, Yₙ)). On suppose :</p>
<div class="formula">Yᵢ = β₀ + β₁Xᵢ + εᵢ &nbsp;&nbsp; i = 1, …, n</div>
<ul>
<li>β₀ et β₁ : <b>inconnus mais fixes</b> ;</li>
<li>les εᵢ : <b>indépendantes</b>, de loi <b>normale centrée</b>, de <b>même variance</b> σ² inconnue : εᵢ ~ N(0, σ²). σ² s'appelle la <b>variance résiduelle</b>.</li>
</ul>
<p>Il faut donc : estimer β₀, β₁ et σ², leur trouver des intervalles de confiance, et faire des tests.</p>

<h3>5. Les estimateurs</h3>
<div class="tablewrap"><table><thead><tr><th>Paramètre</th><th>Estimateur</th><th>Propriété</th></tr></thead><tbody>
<tr><td>β₀, β₁</td><td>B₀, B₁ = les coefficients β̂₀, β̂₁ de la droite calculée sur l'échantillon</td><td><b>sans biais</b> : E(B₀) = β₀, E(B₁) = β₁</td></tr>
<tr><td>σ² (variance résiduelle)</td><td><b>s²_R = (1/(n − 2)) Σ (yᵢ − β̂₀ − β̂₁xᵢ)² = SCR / (n − 2)</b></td><td>sans biais ; <b>n − 2</b> car 2 paramètres estimés</td></tr>
<tr><td>Variance de B₁</td><td><b>S²_B₁ = S²_R / (n V(X))</b> = S²_R / Σ (xᵢ − x̄)²</td><td>T_B₁ = (B₁ − β₁) / S_B₁ ~ <b>St(n − 2)</b></td></tr>
<tr><td>Variance de B₀</td><td><b>S²_B₀ = S²_R (1/n + x̄² / (n V(X)))</b></td><td>T_B₀ = (B₀ − β₀) / S_B₀ ~ <b>St(n − 2)</b></td></tr>
</tbody></table></div>
<p>Ici n V(X) = Σ (xᵢ − x̄)² (V(X) = variance empirique de X). Plus les xᵢ sont <b>dispersés</b>, plus S_B₁ est petit : la pente est estimée plus précisément.</p>

<h3>6. Intervalles de confiance (risque α)</h3>
<div class="formula">β₁ ∈ [ β̂₁ − t·S_B₁ ; β̂₁ + t·S_B₁ ] &nbsp;&nbsp;&nbsp; β₀ ∈ [ β̂₀ − t·S_B₀ ; β̂₀ + t·S_B₀ ]</div>
<p>avec t tel que <b>P(|T| ≥ t) = α</b> (soit P(|T| &lt; t) = 1 − α), T ~ St(n − 2). À 5 % : t = quantile 0,975 de Student à n − 2 ddl (≈ 1,96 quand n est grand). Dans R : <code>confint(model)</code>.</p>

<h3>7. Tests d'hypothèses</h3>
<p><b>Test sur la pente</b> (« X sert-il à expliquer Y ? ») :</p>
<ol>
<li>Hypothèses : <b>H₀ : β₁ = 0</b> contre <b>H₁ : β₁ ≠ 0</b> (bilatéral).</li>
<li>Variable de décision : <b>T_B₁ = B₁ / S_B₁</b> ; si H₀ est vraie, T_B₁ ~ St(n − 2).</li>
<li>Zone de rejet au risque α : <b>W = ]−∞ ; −t[ ∪ ]t ; +∞[</b> avec P(|T| ≥ t) = α.</li>
<li>Conclusion : si β̂₁ / s_B₁ ∈ W, le test est <b>significatif</b> : on rejette H₀, la pente n'est pas nulle, X a un effet sur Y. Sinon on garde H₀, avec un risque de <b>seconde espèce</b>.</li>
</ol>
<p><b>Test sur β₀</b> : exactement pareil avec H₀ : β₀ = 0 et T_B₀ = B₀ / S_B₀ ~ St(n − 2).</p>
<p>Lien avec l'IC : on rejette H₀ : β₁ = 0 au risque α ⇔ 0 n'est pas dans l'IC de β₁ au niveau 1 − α. Dans R, <code>summary(model)</code> donne t value = β̂ / S et la p-value Pr(&gt;|t|) : <b>p-value &lt; α ⇒ significatif</b>.</p>
<p><b>Prédiction</b> : pour une nouvelle valeur x₀, ŷ₀ = β̂₀ + β̂₁x₀ (dans R : <code>predict(model, newdata = data.frame(x = x₀))</code>).</p>

<h3>8. Exemple complet (5 points)</h3>
<p>x = 1, 2, 3, 4, 5 et y = 2, 4, 5, 4, 5. Donc n = 5, x̄ = 3, ȳ = 4.</p>
<div class="tablewrap"><table><thead><tr><th>Étape</th><th>Calcul</th></tr></thead><tbody>
<tr><td>Σ (xᵢ − x̄)(yᵢ − ȳ)</td><td>(−2)(−2) + (−1)(0) + 0 + (1)(0) + (2)(1) = 6</td></tr>
<tr><td>Σ (xᵢ − x̄)²</td><td>4 + 1 + 0 + 1 + 4 = 10</td></tr>
<tr><td>Pente</td><td>β̂₁ = 6 / 10 = <b>0,6</b></td></tr>
<tr><td>Ordonnée</td><td>β̂₀ = 4 − 0,6 × 3 = <b>2,2</b> → droite y = 2,2 + 0,6x</td></tr>
<tr><td>Prédictions ŷᵢ</td><td>2,8 ; 3,4 ; 4,0 ; 4,6 ; 5,2</td></tr>
<tr><td>Résidus eᵢ</td><td>−0,8 ; 0,6 ; 1,0 ; −0,6 ; −0,2 (somme = 0)</td></tr>
<tr><td>SCR, SCT, SCE</td><td>SCR = 2,4 ; SCT = 6 ; SCE = 3,6</td></tr>
<tr><td>R²</td><td>3,6 / 6 = <b>0,6</b> (= r², r ≈ 0,77)</td></tr>
<tr><td>s²_R</td><td>2,4 / (5 − 2) = <b>0,8</b></td></tr>
<tr><td>S_B₁</td><td>√(0,8 / 10) ≈ <b>0,283</b></td></tr>
<tr><td>Test β₁ = 0</td><td>t = 0,6 / 0,283 ≈ <b>2,12</b> ; seuil St(3) à 5 % : 3,182 ⇒ 2,12 &lt; 3,182, <b>non significatif</b></td></tr>
<tr><td>IC 95 % de β₁</td><td>0,6 ± 3,182 × 0,283 = <b>[−0,30 ; 1,50]</b>, contient 0 (cohérent avec le test)</td></tr>
<tr><td>S_B₀</td><td>√(0,8 × (1/5 + 9/10)) ≈ 0,938 ; t = 2,2 / 0,938 ≈ 2,35 &lt; 3,182</td></tr>
</tbody></table></div>
<p>Avec seulement 5 points, même un R² de 0,6 ne suffit pas à conclure : n petit ⇒ quantile de Student grand.</p>

<h3>9. Régression linéaire multiple</h3>
<p>Plusieurs variables explicatives X₁, …, Xₚ, une seule cible Y :</p>
<div class="formula">Yᵢ = θ₀ + θ₁Xᵢ,₁ + θ₂Xᵢ,₂ + … + θₚXᵢ,ₚ + εᵢ &nbsp;&nbsp; εᵢ indépendantes, N(0, σ²)</div>
<ul>
<li><b>X</b> = (xᵢⱼ) : matrice n × p des variables explicatives (données d'entraînement) ;</li>
<li><b>Y</b> : vecteur colonne n × 1 des cibles (étiquettes) ;</li>
<li><b>Θ</b> = (θ₀, θ₁, …, θₚ)ᵀ : vecteur (p + 1) × 1 des paramètres à apprendre.</li>
</ul>
<p><b>Écriture matricielle</b> : on ajoute à X une <b>colonne de 1</b> (pour θ₀), donc Xᵢ = (1, xᵢ,₁, …, xᵢ,ₚ) et X devient n × (p + 1) :</p>
<div class="formula">Y = XΘ + ε &nbsp;&nbsp;&nbsp; L(Θ) = ½ Σ (yᵢ − XᵢΘ)² = ½ (Y − XΘ)ᵀ(Y − XΘ)</div>
<p>L est la fonction de coût des moindres carrés (<b>LMS</b>, least mean squares). Le ½ simplifie la dérivée.</p>
<p><b>Solution exacte</b> : ∇L(Θ) = −Xᵀ(Y − XΘ) = 0 ⇔ <b>XᵀX Θ = XᵀY</b> (équations normales), d'où :</p>
<div class="formula">Θ̂ = (XᵀX)⁻¹ XᵀY</div>
<ul>
<li>Il faut <b>XᵀX inversible</b> : colonnes de X linéairement indépendantes (pas de variable combinaison des autres).</li>
<li>Θ̂ est un estimateur <b>sans biais</b> de Θ ; <b>Var(Θ̂) = σ² (XᵀX)⁻¹</b>.</li>
<li>σ² est estimé par SCR / (n − p − 1) ; IC et tests sur chaque θⱼ comme en simple, avec Student à n − p − 1 ddl.</li>
<li>Ŷ = XΘ̂ = X(XᵀX)⁻¹XᵀY : projection orthogonale de Y sur l'espace engendré par les colonnes de X.</li>
<li>En simple (p = 1), on retrouve β̂₁ = Cov/σ² et β̂₀ = ȳ − β̂₁x̄.</li>
</ul>

<h3>10. Optimisation par descente de gradient</h3>
<p>Autre façon de minimiser L, sans inverser XᵀX (utile quand p est grand) :</p>
<div class="formula">∇_Θ L(Θ) = −Xᵀ(Y − XΘ) &nbsp;&nbsp;&nbsp; Θ := Θ − α ∇_Θ L(Θ)</div>
<p>On construit une suite Θ⁽⁰⁾, Θ⁽¹⁾, … avec <b>Θ⁽⁰⁾ choisi aléatoirement</b> et :</p>
<div class="formula">Θ⁽ᵏ⁺¹⁾ = Θ⁽ᵏ⁾ − α ∇L(Θ⁽ᵏ⁾) &nbsp;⟺&nbsp; θⱼ⁽ᵏ⁺¹⁾ = θⱼ⁽ᵏ⁾ + α Σᵢ (yᵢ − XᵢΘ⁽ᵏ⁾) xᵢ,ⱼ &nbsp;(j = 0, …, p)</div>
<ul>
<li><b>α = taux d'apprentissage</b> (learning rate) : trop grand ⇒ l'algorithme oscille ou diverge ; trop petit ⇒ convergence très lente.</li>
<li><b>Arrêt</b> quand ‖Θ⁽ᵏ⁺¹⁾ − Θ⁽ᵏ⁾‖ &lt; ε (deux itérations très proches).</li>
<li>Signe : on va dans le sens <b>opposé</b> au gradient (« − α ∇L ») ; comme ∇L contient un « − », la formule développée a un « + ».</li>
<li>L est <b>convexe</b> (une « cuvette ») : le minimum trouvé est le minimum global, le même que Θ̂ = (XᵀX)⁻¹XᵀY.</li>
<li>Image : descendre une montagne dans le brouillard en suivant la plus forte pente ; α = la longueur du pas.</li>
</ul>

<h3>11. À retenir pour le QCM</h3>
<div class="tablewrap"><table><thead><tr><th>Question type</th><th>Réponse</th></tr></thead><tbody>
<tr><td>Pente / ordonnée</td><td>β₁ = Cov(X,Y)/σ²(X), β₀ = μ(Y) − β₁μ(X), la droite passe par le centre de gravité</td></tr>
<tr><td>Estimateur sans biais de σ²</td><td>(1/(n − 2)) Σ (yᵢ − β̂₀ − β̂₁xᵢ)² (pas 1/n, pas Σ(yᵢ − ȳ)²)</td></tr>
<tr><td>Loi des statistiques de test</td><td>Student à n − 2 ddl (n − p − 1 en multiple)</td></tr>
<tr><td>Solution des moindres carrés</td><td>Θ̂ = (XᵀX)⁻¹XᵀY</td></tr>
<tr><td>Gradient du coût</td><td>−Xᵀ(Y − XΘ)</td></tr>
<tr><td>Mise à jour</td><td>Θ − α∇L, soit θⱼ + α Σ (yᵢ − XᵢΘ) xᵢ,ⱼ</td></tr>
<tr><td>R²</td><td>SCE/SCT = r² en simple</td></tr>
</tbody></table></div>
<div class="note-block">Coquilles du diaporama : le quantile vérifie P(|T| ≥ t) = α (la diapo écrit P(|T| &lt; t) = α) ; la zone de rejet est ]−∞ ; <b>−t</b>[ ∪ ]t ; +∞[ (la diapo écrit ]−∞ ; t[).</div>
`});
})();
