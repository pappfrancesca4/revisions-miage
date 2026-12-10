// 3ᵉ QCM — Analyse de données multivariées, régression, ML (L. Donati, Maths4BigData2) + TD4 en R
(function(){
const S = SUBJECTS.find(s => s.id === 'proba');
S.parts.push({ id:'qcm3', label:'3ᵉ QCM · Données multivariées, ACP, régression', chapters:['p10','p11','p12','p13','p14','p15','p16'], blanc:'QCM blanc' });
S.focus = S.parts[S.parts.length - 1];
S.chapters.push(
{ id:'p10', title:'Corrélation linéaire et matrices', sub:'Pearson, géométrie, centrage, V, R, corrélation multiple', html:`
<p class="lead">On observe <b>n individus</b> et on veut savoir si deux (ou plusieurs) variables numériques sont <b>liées</b>.</p>
<h3>1. Deux variables : le nuage de points</h3>
<p>Chaque observation est un point (xᵢ, yᵢ) de ℝ². La forme du nuage donne une idée du type de liaison. Un couple qui apparaît plusieurs fois n'apparaît <b>qu'une fois</b> dans le nuage.</p>
<h3>2. Coefficient de corrélation linéaire (Pearson)</h3>
<div class="formula">r = Cov(X, Y) / (σₓ σᵧ) &nbsp;&nbsp; avec Cov(X, Y) = (1/n) Σ (xᵢ − x̄)(yᵢ − ȳ)</div>
<ul><li>Il mesure <b>exclusivement le caractère linéaire</b> du nuage.</li><li><b>−1 ≤ r ≤ 1</b>.</li><li><b>|r| = 1</b> ⟺ relation affine exacte : a xᵢ + b yᵢ + c = 0 pour tout i.</li></ul>
<div class="def"><b>Interprétation géométrique</b> : la covariance est le <b>produit scalaire</b> des vecteurs centrés x − x̄ et y − ȳ de ℝⁿ (avec le poids 1/n) ; leurs normes sont σₓ et σᵧ. Donc <b>r est le cosinus de l'angle</b> entre les deux vecteurs centrés.<br>r = ±1 ⟹ angle nul ou π &nbsp;·&nbsp; r = 0 ⟹ angle π/2 (vecteurs orthogonaux).</div>
<h3>3. p variables : la matrice des données</h3>
<p>X est une matrice <b>n × p</b> : chaque <b>colonne</b> est une <b>variable</b>, chaque <b>ligne</b> est un <b>individu</b>.</p>
<div class="formula">Opérateur de recentrage : A = Iₙ − (1/n)·𝟙𝟙ᵀ &nbsp;&nbsp; Y = A·X (chaque colonne de Y est de moyenne nulle)</div>
<p>𝟙 est le vecteur colonne de ℝⁿ rempli de 1, donc 𝟙𝟙ᵀ est une matrice n × n de 1. Le vecteur des moyennes est g = (1/n) 𝟙ᵀX, et Y = X − 𝟙g.</p>
<div class="ex">Pour n = 3 : A = I₃ − (1/3)·(matrice de 1) : <b>2/3</b> sur la diagonale, <b>−1/3</b> ailleurs.</div>
<div class="formula">Centrées-réduites : Z = Y·D₁/ₛ &nbsp;&nbsp;(D₁/ₛ = diagonale des <b>inverses</b> des écarts-types)</div>
<h3>4. Matrices de variance-covariance et de corrélation</h3>
<div class="formula">V = (1/n) Yᵀ·Y &nbsp;&nbsp;&nbsp; R = D₁/ₛ · V · D₁/ₛ = (1/n) ZᵀZ</div>
<ul><li><b>V</b> (p × p) : la <b>diagonale</b> donne les <b>variances</b> ; en (i, j), la covariance des variables i et j. V est <b>symétrique et définie positive</b>.</li>
<li><b>R</b> (p × p) : en (i, j), le coefficient rᵢⱼ ; <b>des 1 sur la diagonale</b>.</li>
<li>Si toutes les variables sont centrées-réduites, <b>V = R</b>.</li></ul>
<h3>5. Corrélation multiple</h3>
<div class="def">Le coefficient de corrélation multiple <b>R</b> entre Y et X¹, …, Xᵖ est la <b>valeur maximale</b> du coefficient de corrélation linéaire entre Y et toutes les combinaisons linéaires Σ aⱼXʲ.</div>
<ul><li><b>R ≤ 1</b> ; si R = 1, alors Y = a₀ + Σ aⱼ Xʲ exactement.</li><li>R mesure l'<b>opportunité de chercher un modèle de régression linéaire</b> entre Y et les Xⁱ.</li></ul>
<p>En R : <code>pairs(~ disp + wt + mpg + hp, data = mtcars)</code> (package <b>car</b>) trace tous les nuages de points.</p>
<div class="note-block">Coquilles du diaporama : D₁/ₛ contient les <b>inverses</b> des écarts-types (une diapo dit « les écarts-types ») ; la formule correcte est R = D₁/ₛ·<b>V</b>·D₁/ₛ (une diapo écrit Y à la place de V).</div>
` },
{ id:'p11', title:'Autres liaisons : rangs, η², χ²', sub:'Spearman, rapport de corrélation, tableau de contingence, Φ²', html:`
<p class="lead">Pearson ne marche que pour deux variables <b>numériques</b>. Selon le type des variables, on utilise un autre outil.</p>
<div class="tablewrap"><table class="laws"><tr><th>Variables</th><th>Outil</th></tr>
<tr><td>2 numériques</td><td>r de Pearson</td></tr>
<tr><td>2 ordinales (classements)</td><td>r<sub>s</sub> de <b>Spearman</b></td></tr>
<tr><td>1 qualitative + 1 quantitative</td><td><b>rapport de corrélation η²</b></td></tr>
<tr><td>2 qualitatives</td><td><b>χ²</b> et <b>Φ²</b> (tableau de contingence)</td></tr></table></div>
<h3>1. Deux variables ordinales : Spearman</h3>
<p>Variables ordinales = qualitatives dont l'ordre a un sens, ou classements (l'ordre importe plus que la valeur). On remplace chaque valeur par son <b>rang</b> (1 à n).</p>
<div class="formula">r<sub>s</sub> = cov(r, s) / (σ<sub>r</sub> σ<sub>s</sub>) &nbsp;&nbsp;(r, s = les rangs)</div>
<ul><li>r<sub>s</sub> = 1 : classements <b>identiques</b> ; r<sub>s</sub> = −1 : classements <b>inversés</b> ; r<sub>s</sub> = 0 : classements <b>indépendants</b>.</li></ul>
<h3>2. Qualitative X / quantitative Y : rapport de corrélation</h3>
<div class="formula">η²<sub>Y|X</sub> = Σ nᵢ (ȳᵢ − ȳ)² / (n σ²<sub>Y</sub>)</div>
<p>ȳᵢ = moyenne conditionnelle de Y pour la modalité xᵢ. On décompose la variance :</p>
<div class="formula">σ²<sub>Y</sub> = (1/n) Σ nᵢ (ȳᵢ − ȳ)² &nbsp;+&nbsp; (1/n) Σ nᵢ σᵢ² &nbsp;=&nbsp; variance <b>inter</b>-modalités + variance <b>intra</b>-modalités (résiduelle)</div>
<ul><li><b>η² = 1</b> : variance intra nulle → dans chaque modalité, toutes les valeurs de Y sont <b>identiques</b>.</li><li><b>η² = 0</b> : toutes les <b>moyennes conditionnelles sont égales</b>.</li></ul>
<h3>3. Deux variables qualitatives</h3>
<p><b>Tableau de contingence</b> : r lignes, s colonnes, nᵢⱼ = effectif avec X = xᵢ et Y = yⱼ. Effectifs <b>marginaux</b> nᵢ• (somme d'une ligne) et n•ⱼ (somme d'une colonne).</p>
<div class="formula">χ² = Σᵢ Σⱼ (nᵢⱼ − nᵢ•n•ⱼ/n)² / (nᵢ•n•ⱼ/n) &nbsp;&nbsp;&nbsp; Φ² = χ²/n</div>
<ul><li>Si X et Y sont <b>indépendantes</b>, χ² = 0 : χ² mesure l'<b>écart à l'indépendance</b>.</li><li><b>Φ² ≤ min(s − 1 ; r − 1)</b>, avec égalité en cas de <b>dépendance fonctionnelle</b> (un seul effectif non nul par ligne ou par colonne).</li></ul>
` },
{ id:'p12', title:'ACP : la théorie', sub:'Réduction de dimension, espaces, inertie, axes, composantes', html:`
<p class="lead">Quand il y a trop de variables (p grand), l'<b>ACP</b> (analyse en composantes principales) cherche quelques <b>axes</b> (combinaisons de variables) qui résument au mieux les données.</p>
<div class="def">Géométriquement : trouver un <b>sous-espace de faible dimension</b> sur lequel les projections des individus sont à <b>distance maximale</b>, c'est-à-dire où l'<b>inertie du nuage projeté est maximale</b>.</div>
<h3>1. Notations</h3>
<ul><li>X : matrice n × p ; colonnes x¹…xᵖ = variables (dans ℝⁿ) ; lignes e₁…eₙ = individus (dans ℝᵖ).</li><li>g = vecteur des moyennes = <b>centre de gravité</b> du nuage.</li><li>D = (1/n) Iₙ : matrice des <b>poids</b> (cas uniforme).</li><li>V = YᵀDY ; R = ZᵀDZ.</li></ul>
<h3>2. Deux espaces</h3>
<div class="tablewrap"><table class="laws"><tr><th>Espace des individus ℝᵖ</th><th>Espace des variables ℝⁿ</th></tr>
<tr><td>Chaque individu eᵢ est un point ; le nuage a pour centre g.<br>Distance pondérée par D₁/ₛ² (on divise par les variances).</td><td>Chaque variable xʲ est un vecteur ; produit scalaire ⟨xʲ, xᵏ⟩ = (1/n) Σ xᵢʲ xᵢᵏ.<br>Variables centrées : ⟨xʲ, xᵏ⟩ = covariance ; ‖xʲ‖ = écart-type ; <b>cos(angle) = corrélation</b>.</td></tr></table></div>
<p>À chaque variable correspond un vecteur de l'espace des variables <b>et</b> un axe de l'espace des individus (et inversement pour chaque individu).</p>
<div class="formula">Inertie totale : I<sub>g</sub> = (1/n) Σ ‖eᵢ − g‖² = trace(V·D₁/ₛ²)</div>
<h3>3. Composante, axe, facteur</h3>
<p>On projette les individus sur un axe dirigé par un vecteur unitaire a : la coordonnée de eᵢ est cᵢ = ⟨a, eᵢ⟩. Le vecteur c = (c₁…cₙ) est une nouvelle variable : la <b>composante</b> selon a. Avec u = D₁/ₛ² a :</p>
<div class="formula">c = X·u = Σ uⱼ xʲ &nbsp;&nbsp;&nbsp; Var(c) = uᵀ V u</div>
<p>Trois notions : un <b>axe</b> (espace des individus), un vecteur <b>composante</b> (espace des variables), une forme linéaire u appelée <b>facteur</b>.</p>
<h3>4. Axes et composantes principales</h3>
<ul><li>L'axe qui maximise l'inertie projetée est dirigé par un <b>vecteur propre</b> de V·D₁/ₛ² : ce sont les <b>axes principaux d'inertie</b> (de norme 1).</li>
<li>Les <b>facteurs principaux</b> sont les vecteurs propres de D₁/ₛ²·V.</li>
<li>Les <b>composantes principales</b> cⱼ = X uⱼ ; la <b>variance de cⱼ est la valeur propre λⱼ</b> ; les cⱼ sont <b>orthogonales</b> entre elles (non corrélées).</li></ul>
<div class="def"><b>Fonctionnement de l'ACP</b> : 1. calculer les valeurs propres et vecteurs propres de D₁/ₛ²V ; 2. garder les <b>k plus grandes</b> valeurs propres ; 3. en déduire k facteurs principaux u₁…uₖ ; 4. calculer les composantes principales cᵢ = X uᵢ.</div>
<div class="note-block">Coquille du diaporama : « a doit être une <i>valeur</i> propre de VD₁/ₛ² » : il faut lire <b>vecteur propre</b> (et a ∈ ℝᵖ, l'espace des individus).</div>
` },
{ id:'p13', title:'ACP : lire les résultats (+ R)', sub:'% d\'inertie, plan principal, cercle des corrélations, variables supplémentaires', html:`
<h3>1. Combien d'axes garder ? Le pourcentage d'inertie</h3>
<div class="formula">% d'inertie des k premiers axes = (λ₁ + λ₂ + … + λₖ) / I<sub>g</sub></div>
<div class="ex">(λ₁ + λ₂)/I<sub>g</sub> = 0,9 : le nuage en p dimensions est <b>presque aplati sur un plan</b>, la projection sur les 2 premiers axes est <b>fidèle</b>.</div>
<p><b>Critère de Kaiser</b> (vu au TD4) : avec des données centrées-réduites, on garde les axes de <b>valeur propre > 1</b> (plus d'information qu'une variable seule).</p>
<h3>2. Le premier plan principal (individus)</h3>
<p>Le plan défini par les <b>2 premiers axes principaux</b>. Projeter les individus dessus permet de <b>distinguer des tendances</b> et d'<b>opposer des groupes</b> d'individus. Attention aux individus mal représentés (<b>cos² faible</b>).</p>
<h3>3. Le cercle des corrélations (variables)</h3>
<p>Chaque variable xʲ est placée au point <b>(r(xʲ, c₁) ; r(xʲ, c₂))</b> : ses corrélations avec les deux premières composantes. Toutes sont dans le cercle de rayon 1.</p>
<ul><li>Variable <b>proche du cercle</b> : bien représentée sur le plan.</li><li>Deux variables proches (angle aigu) : <b>corrélées positivement</b> ; opposées : corrélées négativement ; à angle droit : <b>non corrélées</b>.</li><li>Toutes les variables du même côté d'un axe : <b>effet taille</b> (l'axe mesure un niveau général).</li></ul>
<h3>4. Variables passives (supplémentaires)</h3>
<p>Des variables mises de côté, <b>ignorées pour construire les axes</b>, puis projetées pour voir si les tendances du plan sont liées à elles.</p>
<h3>5. En R avec FactoMineR</h3>
<div class="formula">res.pca &lt;- PCA(decath, quanti.sup = 11:12, quali.sup = 13)</div>
<ul><li><code>quanti.sup</code> : variables <b>quantitatives</b> supplémentaires ; <code>quali.sup</code> : variables <b>qualitatives</b> supplémentaires.</li><li><code>res.pca$eig</code> : valeurs propres, % de variance, % cumulé. <code>barplot(res.pca$eig[, 2])</code> : diagramme des % d'inertie.</li><li><code>plot(res.pca, choix = "ind")</code> : individus ; <code>choix = "var"</code> : cercle des corrélations ; <code>axes = c(1, 3)</code> : plan 1-3.</li><li><code>summary(res.pca)</code> : coordonnées, <b>contributions (ctr)</b> et <b>cos²</b>.</li></ul>
<p>Exemple du cours : décathlon (41 observations, 10 épreuves + classement + points + meeting JO/Décastar), d'après Husson et al.</p>
` },
{ id:'p14', title:'TP R : TD4 notes d\'étudiants', sub:'cor, corrplot, PCA, interprétation des axes', html:`
<p class="lead">Données : jury d'un diplôme d'informatique, <b>74 étudiants</b>, <b>19 variables</b> : la moyenne, 3 UE, 15 matières.</p>
<h3>1. Lecture et description</h3>
<div class="formula">notes &lt;- read.table("Bilan_Notes.csv", sep = ";", dec = ",", header = TRUE, check.names = FALSE)<br>dim(notes) &nbsp;→ 74 19</div>
<ul><li><code>hist(notes$Moyenne, breaks = 15)</code> ; <code>summary(...)</code> : min 4,44 ; Q1 10,78 ; <b>médiane 11,58</b> ; moyenne 11,42 ; Q3 12,20 ; max 14,70 ; <code>sd</code> ≈ 1,47.</li>
<li><code>sum(notes$Moyenne &lt; 10)</code> = <b>10</b> étudiants sous la moyenne. Distribution étirée vers la gauche à cause de l'<b>individu 1</b> (4,44).</li>
<li><code>plot(UE1, UE2)</code> + <code>abline(lm(UE2 ~ UE1), col = "red")</code> : droite de régression. <code>cor(UE1, UE2)</code> ≈ <b>0,40</b> (faible à modérée) ; <code>cor(UE1, Moyenne)</code> ≈ <b>0,84</b> (forte, logique : la moyenne est calculée à partir des UE).</li></ul>
<h3>2. Tous les couples</h3>
<p>19 variables → <b>171 couples</b> (19×18/2). <code>pairs(notes)</code> trace tous les nuages ; <code>scatterplotMatrix(notes)</code> (package <b>car</b>) ajoute la distribution de chaque variable sur la diagonale. Algo et Web : les moins bien notées ; Gestion et Modélisation : les mieux notées ; Droit : la plus dispersée (6 étudiants à 0).</p>
<h3>3. Matrices cov et cor</h3>
<ul><li><code>cov(notes)</code>, <code>cor(notes)</code> : matrices <b>19 × 19</b>, symétriques ; diagonale de cov = <b>variances</b>, diagonale de cor = <b>1</b>.</li>
<li>La covariance dépend de la dispersion (difficile à comparer) ; la <b>corrélation = covariance / (produit des écarts-types)</b>, entre −1 et 1, comparable.</li>
<li>Couples les plus corrélés : <b>Méthodologie–UE3 (0,93)</b>, UE1–Moyenne (0,84), UE3–Moyenne (0,83), Gestion–UE2 (0,80) : une matière avec son UE, ou une UE avec la moyenne.</li>
<li>Entre matières seules : corrélations modérées (r ≤ 0,56), surtout entre matières techniques de l'UE1.</li>
<li><b>26 couples négatifs</b>, tous très faibles (entre −0,22 et 0) ; le plus marqué : <b>Droit–Web (−0,22)</b> → matières presque <b>indépendantes</b>, pas opposées.</li>
<li><code>which(lower.tri(notes.cor), arr.ind = TRUE)</code> : indices du triangle inférieur pour lister les couples sans doublon.</li></ul>
<h3>4. Visualiser les corrélations</h3>
<p><code>corrplot(notes.cor, method = "number", type = "lower")</code> : code couleur, fait apparaître des <b>blocs</b> correspondant aux UE. <code>ggpairs(notes)</code> (package <b>GGally</b>) : nuages + densités + coefficients.</p>
<h3>5. L'ACP</h3>
<div class="formula">notes.pca &lt;- PCA(notes, quanti.sup = c(1, 2, 9, 16))</div>
<p>La moyenne et les 3 UE (colonnes 1, 2, 9, 16) sont <b>calculées à partir des matières</b> → déclarées en <b>variables supplémentaires</b> : elles ne construisent pas les axes, elles aident à les interpréter.</p>
<div class="tablewrap"><table class="laws"><tr><th>Axe</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>Valeur propre</th><td>4,00</td><td>2,45</td><td>1,85</td><td>1,25</td><td>0,87</td></tr>
<tr><th>% inertie</th><td>26,6</td><td>16,3</td><td>12,3</td><td>8,3</td><td>5,8</td></tr>
<tr><th>% cumulé</th><td>26,6</td><td>42,9</td><td>55,3</td><td>63,6</td><td>69,4</td></tr></table></div>
<ul><li>Les % décroissent lentement, aucun axe ne domine : matières globalement peu corrélées.</li>
<li>Plan 1-2 = <b>43 %</b> de l'information : représentation correcte mais partielle. <b>Kaiser</b> (λ > 1) → garder <b>4 axes</b>. cos² moyen des individus sur le plan 1-2 ≈ 0,35 : prudence.</li>
<li><b>Axe 1 = effet taille</b> (réussite globale) : toutes les variables du même côté ; porté par Méthodologie (0,78), Système, Réseaux, POO (0,75), Proba (0,62), Projet (0,61) ; <b>Moyenne corrélée à 0,94</b>. Faibles à gauche (individus 1, 31, 38), meilleurs à droite (46, 64, 74).</li>
<li><b>Axe 2</b> : matières <b>non techniques</b> : Expression (0,79), Gestion (0,69), Anglais (0,65), PPP (0,59), Modélisation (0,56) ; seule UE2 y est liée (0,68). Contributions : Expression 26 %, Gestion 20 %, Anglais 17 %, PPP 14 %.</li>
<li><b>Axe 3</b> : oppose Algo (0,76) et Web (0,75) à Droit (−0,58) : profil « développement ».</li>
<li>Conclusion : compétences <b>techniques</b> et <b>transversales</b> largement <b>indépendantes</b> (axes orthogonaux).</li></ul>
` },
{ id:'p15', title:'Régression linéaire', sub:'Moindres carrés, modèle simple, IC et tests, régression multiple, gradient', html:`
<h3>1. Ajustement linéaire et moindres carrés</h3>
<p>On cherche une fonction affine <b>Y = b₀ + b₁X</b>. Il n'y a en général pas d'ajustement exact : on cherche la <b>meilleure approximation</b>.</p>
<div class="formula">d(b₀, b₁) = Σ (yₖ − b₀ − b₁xₖ)² &nbsp;→ minimum en (β₀, β₁)</div>
<div class="formula">β₁ = Cov(X, Y) / σ²(X) &nbsp;&nbsp;&nbsp; β₀ = μ(Y) − β₁ μ(X)</div>
<ul><li>β₁ = <b>pente</b> ; β₀ = <b>ordonnée à l'origine</b> (<i>intercept</i> dans R).</li><li>La droite minimise le carré de la <b>distance verticale</b> entre les points et la droite.</li><li>Elle <b>passe par le centre de gravité</b> (x̄, ȳ) du nuage.</li></ul>
<div class="def"><b>Vocabulaire ML</b> (apprentissage <b>supervisé</b>) : X = <b>features</b> (variables explicatives) ; Y = <b>variable cible</b> ; b₀, b₁ = <b>paramètres</b> à apprendre ; d = <b>fonction de perte (loss)</b> à minimiser ; (xᵢ, yᵢ) = <b>données d'entraînement</b>.</div>
<h3>2. Modèle de régression linéaire simple</h3>
<div class="formula">Yᵢ = β₀ + β₁Xᵢ + εᵢ &nbsp;&nbsp; εᵢ indépendantes, de loi N(0, σ²)</div>
<ul><li>β̂₀, β̂₁ sont des estimateurs <b>sans biais</b> : E(B₀) = β₀, E(B₁) = β₁.</li><li>Variance résiduelle : <b>s²<sub>R</sub> = (1/(n−2)) Σ (yᵢ − β̂₀ − β̂₁xᵢ)²</b> (sans biais ; on divise par <b>n − 2</b>).</li>
<li>S²<sub>B₁</sub> = S²<sub>R</sub> / (n V(X)) ; S²<sub>B₀</sub> = S²<sub>R</sub> (1/n + x̄²/(n V(X))).</li><li>T<sub>B₁</sub> = (B₁ − β₁)/S<sub>B₁</sub> et T<sub>B₀</sub> suivent une loi de <b>Student à n − 2 degrés de liberté</b>.</li></ul>
<div class="formula">IC au risque α : [β̂₁ − t·S<sub>B₁</sub> ; β̂₁ + t·S<sub>B₁</sub>] &nbsp; avec P(|T| ≥ t) = α, T ~ St(n − 2)</div>
<div class="def"><b>Test sur la pente</b> : H₀ : β₁ = 0 contre H₁ : β₁ ≠ 0. Sous H₀, T = B₁/S<sub>B₁</sub> ~ St(n−2). Zone de rejet W = ]−∞ ; −t[ ∪ ]t ; +∞[. Si β̂₁/s<sub>B₁</sub> ∈ W, le test est <b>significatif</b> : on rejette H₀ (la pente n'est pas nulle, X a un effet). Sinon on garde H₀ avec un risque de 2ᵉ espèce. Même test pour β₀.</div>
<h3>3. Régression linéaire multiple</h3>
<div class="formula">Yᵢ = θ₀ + θ₁Xᵢ,₁ + … + θₚXᵢ,ₚ + εᵢ &nbsp;&nbsp;⟺&nbsp;&nbsp; Y = XΘ + ε (X avec une colonne de 1)</div>
<div class="formula">L(Θ) = ½ Σ (yᵢ − XᵢΘ)² = ½ (Y − XΘ)ᵀ(Y − XΘ) &nbsp;→&nbsp; <b>Θ̂ = (XᵀX)⁻¹ XᵀY</b></div>
<ul><li>Θ̂ est <b>sans biais</b> ; Var(Θ̂) = σ²(XᵀX)⁻¹ ; IC et tests sur chaque θⱼ comme en simple.</li><li>X : n × p (données d'entraînement) ; Y : n × 1 (étiquettes) ; Θ : (p+1) × 1.</li></ul>
<h3>4. Descente de gradient</h3>
<div class="formula">∇L(Θ) = −Xᵀ(Y − XΘ) &nbsp;&nbsp;&nbsp; Θ⁽ᵏ⁺¹⁾ = Θ⁽ᵏ⁾ − α ∇L(Θ⁽ᵏ⁾)</div>
<p>α = <b>taux d'apprentissage</b> (learning rate). Θ⁽⁰⁾ initial <b>aléatoire</b> ; on s'arrête quand ‖Θ⁽ᵏ⁺¹⁾ − Θ⁽ᵏ⁾‖ &lt; ε. On descend la pente de la fonction de coût.</p>
<div class="note-block">Coquilles du diaporama : le quantile vérifie P(|T| ≥ t) = α (ou P(|T| &lt; t) = 1 − α) ; la zone de rejet est ]−∞ ; <b>−t</b>[ ∪ ]t ; +∞[.</div>
` },
{ id:'p16', title:'Vraisemblance, logistique et principes du ML', sub:'Log-vraisemblance, sigmoïde, log-loss, coûts, régularisation, clustering', html:`
<h3>1. Maximum de vraisemblance</h3>
<p>Si Y = XΘ + ε avec ε ~ N(0, σ²I), alors Yᵢ | Xᵢ ~ N(XᵢΘ, σ²). La vraisemblance est L(Θ) = Π P(Yᵢ | Xᵢ ; Θ). On maximise plutôt la <b>log-vraisemblance</b> ℓ(Θ) = ln L(Θ) :</p>
<div class="formula">ℓ(Θ) = −(n/2) ln(2π) − n ln σ − (1/(2σ²)) Σ (yᵢ − XᵢΘ)²</div>
<div class="key">Maximiser la vraisemblance revient à <b>minimiser la somme des carrés des erreurs</b> : on retrouve exactement les <b>moindres carrés</b>.</div>
<h3>2. Régression logistique (classification binaire)</h3>
<div class="formula">P(Y = 1 | X) = S(θ₀ + θ₁x₁ + … + θₚxₚ) &nbsp;&nbsp; S(t) = 1 / (1 + e⁻ᵗ) (sigmoïde)</div>
<ul><li>Méthode de <b>classification supervisée</b> : prédit la <b>probabilité</b> d'appartenir à une classe ; Y vaut 0 ou 1.</li><li>La sigmoïde transforme la combinaison linéaire en une probabilité <b>entre 0 et 1</b>.</li><li>Y | X suit une loi de <b>Bernoulli</b> de paramètre p = S(ΘᵀX) : P(Y = y | X) = S(ΘᵀX)ʸ (1 − S(ΘᵀX))¹⁻ʸ.</li><li>Paramètres par maximum de vraisemblance ; coût = <b>log-loss (entropie croisée)</b> : L(Θ) = −Σ [yᵢ ln S + (1 − yᵢ) ln(1 − S)] ; optimisé par <b>descente de gradient</b>.</li></ul>
<h3>3. Principes généraux</h3>
<div class="tablewrap"><table class="laws"><tr><th>Régression</th><th>Classification</th></tr><tr><td>prédit une variable <b>continue</b></td><td>prédit une <b>classe</b> (catégorie discrète)</td></tr></table></div>
<p>3 choix : le <b>modèle</b> (forme de f), la <b>fonction de coût</b>, la <b>méthode d'estimation</b>. On cherche Θ̂ = arg min L(y, f<sub>Θ</sub>(x)) sur les <b>données d'entraînement</b>, puis on évalue sur des <b>données de test</b> distinctes (généralisation).</p>
<ul><li><b>MSE</b> (la plus utilisée) : (1/2n) Σ (yᵢ − f(Xᵢ))² ; <b>MAE</b> : erreur absolue moyenne ; <b>RMSE</b> : racine de l'erreur quadratique moyenne.</li>
<li><b>Régularisation</b> contre le <b>sur-apprentissage (overfitting)</b> : <b>Ridge (L2)</b> ajoute λ Σ θⱼ² ; <b>Lasso (L1)</b> ajoute λ Σ |θⱼ|.</li>
<li><b>Métriques</b> : <b>R²</b> (part de variance expliquée), RMSE, MAE.</li>
<li><b>Optimisation</b> : descente de gradient, moindres carrés (solution analytique), Adam, RMSprop (taux d'apprentissage adaptatif).</li>
<li><b>Modèles</b> : linéaire simple/multiple, <b>polynomiale</b> (y = θ₀ + θ₁x + … + θ_d x^d : relations non linéaires, mais toujours estimée par moindres carrés), logistique, Ridge/Lasso, forêts aléatoires, SVR, réseaux de neurones.</li></ul>
<h3>4. Apprentissage non supervisé</h3>
<p>Pas de variable cible (données non étiquetées).</p>
<ul><li><b>Clustering</b> : regrouper des observations similaires : <b>K-means</b>, clustering <b>hiérarchique</b>, <b>DBSCAN</b>.</li><li><b>Réduction de dimension</b> : <b>ACP (PCA)</b>, <b>t-SNE</b>, <b>autoencodeurs</b>.</li></ul>
` }
);
})();
SUBJECTS.find(s => s.id === 'proba').negative = true;
