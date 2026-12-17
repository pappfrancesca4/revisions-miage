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
