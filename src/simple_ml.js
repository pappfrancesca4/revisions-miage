// Explications simples — 3ᵉ QCM
SIMPLE.p10 = `
<p class="lead">Question de départ : <b>quand l'une monte, est-ce que l'autre monte aussi ?</b> (ex. : la taille et le poids).</p>
<p>Le <b>coefficient r</b> répond avec un nombre entre <b>−1 et 1</b> :</p>
<ul><li>r proche de <b>1</b> : elles montent ensemble (les points forment une droite qui monte).</li><li>r proche de <b>−1</b> : quand l'une monte, l'autre descend.</li><li>r proche de <b>0</b> : pas de lien <b>linéaire</b> (mais il peut y avoir un lien en courbe !).</li></ul>
<p><b>L'image à retenir</b> : chaque variable est une flèche. r est le <b>cosinus de l'angle</b> entre les deux flèches. Même direction → cos = 1 ; à angle droit → cos = 0.</p>
<p><b>Avec beaucoup de variables</b>, on range les données dans un tableau : <b>lignes = individus</b> (les étudiants), <b>colonnes = variables</b> (les notes).</p>
<ul><li><b>Centrer</b> = enlever la moyenne à chaque colonne (la nouvelle moyenne vaut 0). La matrice A fait ça d'un coup.</li><li><b>Réduire</b> = diviser par l'écart-type (on enlève l'unité, tout devient comparable).</li><li><b>V</b> = le tableau de toutes les covariances (les variances sur la diagonale). <b>R</b> = le tableau de toutes les corrélations (des 1 sur la diagonale).</li></ul>
<p><b>Corrélation multiple R</b> : la meilleure corrélation qu'on peut obtenir entre Y et un mélange des X. Si elle est forte, ça vaut le coup de faire une régression.</p>`;
SIMPLE.p11 = `
<p class="lead">Pas toutes les variables sont des nombres. Selon le type, on prend un outil différent.</p>
<ul><li><b>Deux classements</b> (ex. : classement au 100 m et au saut) → <b>Spearman</b>. On remplace les valeurs par les rangs (1er, 2e…) et on calcule r sur les rangs. 1 = même classement, −1 = classement inversé.</li>
<li><b>Une catégorie et un nombre</b> (ex. : filière et note) → <b>η²</b>. On compare les moyennes par catégorie. η² = 0 : toutes les catégories ont la même moyenne (pas de lien). η² = 1 : dans chaque catégorie, tout le monde a la même note (lien total).</li>
<li><b>Deux catégories</b> (ex. : sexe et filière) → tableau croisé + <b>χ²</b>. χ² = 0 : aucun lien (indépendance). Plus χ² est grand, plus on s'éloigne de l'indépendance. Φ² = χ²/n.</li></ul>
<div class="key">Variance totale = variance <b>entre</b> les groupes (inter) + variance <b>dans</b> les groupes (intra).</div>`;
SIMPLE.p12 = `
<p class="lead">Imagine une photo d'un objet en 3D : tu veux choisir <b>l'angle de vue qui montre le plus de choses</b>. L'ACP fait pareil avec des données à 15 dimensions : elle trouve les angles (les <b>axes</b>) qui montrent le plus de différences entre les individus.</p>
<ul><li><b>Inertie</b> = à quel point les points sont étalés autour du centre. L'ACP garde le maximum d'étalement.</li><li><b>Axe principal</b> = une direction, donnée par un <b>vecteur propre</b>. Sa <b>valeur propre λ</b> = la quantité d'information qu'il garde.</li><li><b>Composante principale</b> = une nouvelle variable, mélange des anciennes (ex. : 0,7 × Maths + 0,7 × Info). Les composantes ne sont pas corrélées entre elles.</li></ul>
<p>Deux façons de voir le tableau : <b>les individus sont des points</b> (espace des individus) ; <b>les variables sont des flèches</b> (espace des variables, où l'angle donne la corrélation).</p>
<div class="key">Recette : calculer valeurs et vecteurs propres → garder les k plus grandes valeurs propres → calculer les k composantes.</div>`;
SIMPLE.p13 = `
<p class="lead">Une fois l'ACP faite, on lit 3 choses.</p>
<p><b>1. Combien d'axes ?</b> On regarde le <b>% d'inertie</b>. Si les 2 premiers axes gardent 90 %, une carte en 2D suffit. On peut aussi garder les axes de valeur propre > 1 (<b>Kaiser</b>).</p>
<p><b>2. La carte des individus</b> : des points proches = des individus qui se ressemblent. On repère des groupes.</p>
<p><b>3. Le cercle des corrélations</b> : chaque variable est une flèche.</p>
<ul><li>Flèche <b>longue</b> (près du cercle) = bien représentée.</li><li>Deux flèches <b>dans le même sens</b> = corrélées ; <b>opposées</b> = corrélées négativement ; <b>à angle droit</b> = pas de lien.</li><li>Toutes les flèches du même côté = <b>effet taille</b> : l'axe mesure le niveau général.</li></ul>
<p><b>Variables supplémentaires</b> : on les ajoute après coup sans qu'elles influencent les axes, juste pour aider à interpréter (en R : <code>quanti.sup</code>, <code>quali.sup</code>).</p>`;
SIMPLE.p14 = `
<p class="lead">Le TD4 raconte une histoire simple sur <b>74 étudiants</b> et leurs notes.</p>
<ol><li>La moyenne générale tourne autour de <b>11,5</b> ; 10 étudiants sont sous 10 ; un étudiant est très en dessous (4,44).</li><li>Les variables les plus liées sont <b>une matière et son UE</b>, ou <b>une UE et la moyenne</b> (normal : l'une est calculée avec l'autre).</li><li>Entre matières, les liens sont <b>modérés</b> ; les corrélations négatives sont <b>presque nulles</b>.</li><li>L'ACP trouve 2 grands axes : <b>axe 1 = le niveau général</b> (bons à droite, faibles à gauche), <b>axe 2 = les matières non techniques</b> (expression, gestion, anglais).</li><li>Conclusion : être bon en technique et être bon en matières transversales sont <b>deux choses indépendantes</b>.</li></ol>
<div class="key">Fonctions à reconnaître : <code>read.table</code>, <code>summary</code>, <code>sd</code>, <code>hist</code>, <code>plot</code>, <code>abline(lm(...))</code>, <code>cor</code>, <code>cov</code>, <code>pairs</code>, <code>scatterplotMatrix</code>, <code>corrplot</code>, <code>ggpairs</code>, <code>PCA</code>.</div>`;
SIMPLE.p15 = `
<p class="lead">On veut <b>tracer la droite qui passe le mieux</b> au milieu des points, pour prédire Y à partir de X (ex. : prédire le prix d'un appart avec sa surface).</p>
<ul><li>Pour chaque point, on mesure l'<b>écart vertical</b> avec la droite, on le met au carré, on additionne. La meilleure droite = celle où cette somme est <b>la plus petite</b> (moindres carrés).</li><li><b>Pente</b> β₁ = Cov(X, Y) / Var(X) ; <b>ordonnée à l'origine</b> β₀ = ȳ − β₁ x̄. La droite passe toujours par le point moyen (x̄, ȳ).</li></ul>
<p><b>Est-ce que X sert vraiment ?</b> On teste « la pente vaut 0 » (H₀). Si le test est significatif, on rejette H₀ : X a un effet. Loi utilisée : Student à <b>n − 2</b> degrés de liberté (on a estimé 2 paramètres).</p>
<p><b>Avec plusieurs X</b> : même idée, en matrices : Θ̂ = (XᵀX)⁻¹XᵀY.</p>
<p><b>Descente de gradient</b> : comme descendre une montagne dans le brouillard : à chaque pas, on va dans le sens de la pente la plus forte vers le bas ; α = la taille du pas.</p>`;
SIMPLE.p16 = `
<p class="lead">Trois idées à retenir.</p>
<p><b>1. Vraisemblance</b> : choisir les paramètres qui rendent les données observées <b>les plus probables</b>. Pour la régression avec erreurs normales, ça donne <b>exactement les moindres carrés</b>.</p>
<p><b>2. Régression logistique</b> : pour répondre <b>oui/non</b> (spam ou pas spam). On calcule une combinaison des X, puis la <b>sigmoïde</b> la transforme en probabilité entre 0 et 1. Coût : la <b>log-loss</b>.</p>
<p><b>3. Le machine learning en général</b> : on choisit un modèle, une fonction de coût, une méthode d'optimisation. On apprend sur les données d'<b>entraînement</b>, on vérifie sur les données de <b>test</b>.</p>
<ul><li><b>Overfitting</b> = apprendre par cœur au lieu de comprendre. Remède : <b>régularisation</b> (Ridge L2 = carrés, Lasso L1 = valeurs absolues).</li><li><b>Supervisé</b> = on a la bonne réponse (régression, classification). <b>Non supervisé</b> = pas de réponse : clustering (K-means), réduction de dimension (ACP).</li></ul>`;
