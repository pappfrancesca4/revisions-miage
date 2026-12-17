// 3ᵉ QCM : fiche complète « Régression linéaire » + explications simples réécrites (p10–p13, p15, p16)
(function(){
const S = SUBJECTS.find(s => s.id === 'proba');
const ch = id => S.chapters.find(c => c.id === id);

// ======================= Fiche détaillée : Régression linéaire =======================
const oldP15 = ch('p15').html, i8 = oldP15.indexOf('<h3>8. Exemple complet'), i9 = oldP15.indexOf('<h3>9.', i8);
const exemple5 = (i8 >= 0 && i9 > i8) ? oldP15.slice(i8, i9).replace('<h3>8. Exemple complet (5 points)</h3>', '<h3>Exemple complet : tout calculer sur 5 points</h3>') : '';
Object.assign(ch('p15'), { sub:'Moindres carrés, R², modèle simple, IC et tests, multiple, gradient, R', html:`
<p class="lead">But : expliquer (et prédire) une variable <b>cible</b> Y par une ou plusieurs variables <b>explicatives</b> X avec un modèle <b>linéaire</b>. C'est de l'<b>apprentissage supervisé</b> : on connaît les vraies valeurs yᵢ des données d'entraînement.</p>

<h3>1. Ajustement linéaire : la méthode des moindres carrés</h3>
<p>On cherche une fonction affine <b>Y = b₀ + b₁X</b>. En général il n'y a pas d'ajustement exact : on cherche la <b>meilleure approximation</b>. Pour chaque couple (b₀, b₁) on mesure l'erreur :</p>
<div class="formula">d(b₀, b₁) = Σₖ (yₖ − b₀ − b₁xₖ)² &nbsp;→ minimum global en (β₀, β₁)</div>
<div class="formula">β₁ = Cov(X, Y) / σ²(X) &nbsp;&nbsp;&nbsp; β₀ = μ(Y) − β₁ μ(X)</div>
<ul>
<li><b>β₁ = pente</b> : variation moyenne de Y quand X augmente de 1. <b>β₀ = ordonnée à l'origine</b> (« intercept » dans R).</li>
<li>La droite <b>y = β₀ + β₁x</b> s'appelle la <b>droite de régression linéaire</b> de Y en X. Elle minimise la somme des carrés des <b>distances verticales</b> entre les points et la droite.</li>
<li>Elle passe par le <b>centre de gravité</b> (x̄, ȳ) du nuage (car β₀ = ȳ − β₁x̄).</li>
<li>Autre écriture : <b>β₁ = r · σ_Y / σ_X</b> : la pente a le signe de la corrélation r.</li>
<li>D'où viennent les formules : on annule les dérivées de d par rapport à b₀ et b₁ (équations normales) : Σ eᵢ = 0 et Σ xᵢ eᵢ = 0, où eᵢ = yᵢ − b₀ − b₁xᵢ.</li>
<li>Régression de Y en X ≠ régression de X en Y (on minimise des écarts verticaux, pas horizontaux) : les deux droites sont différentes, sauf si |r| = 1.</li>
</ul>
<div class="ex"><b>Exemple</b> : x = (1, 2, 3, 4), y = (2, 3, 5, 6). x̄ = 2,5 ; ȳ = 4 ; Cov(X, Y) = 1,75 ; σ²(X) = 1,25.<br>
β₁ = 1,75 / 1,25 = <b>1,4</b> ; β₀ = 4 − 1,4 × 2,5 = <b>0,5</b>. Droite : y = 0,5 + 1,4x.<br>
Prévisions ŷ = 1,9 ; 3,3 ; 4,7 ; 6,1. Résidus e = 0,1 ; −0,3 ; 0,3 ; −0,1 (somme nulle).</div>
<p><b>Vocabulaire Machine Learning</b> : X = <i>features</i> (variables explicatives) ; Y = variable <b>cible</b> ; b₀, b₁ = <b>paramètres</b> du modèle à apprendre ; d = <b>fonction de coût / de perte</b> (loss) à minimiser ; les couples (xᵢ, yᵢ) = <b>données d'entraînement</b>.</p>

<h3>2. Qualité de l'ajustement : résidus et R²</h3>
<ul>
<li><b>Valeur ajustée</b> (prédite) : ŷᵢ = β̂₀ + β̂₁xᵢ. <b>Résidu</b> : eᵢ = yᵢ − ŷᵢ.</li>
<li>Avec une constante dans le modèle : Σ eᵢ = 0 et les résidus sont non corrélés avec X (et avec Ŷ).</li>
</ul>
<div class="formula">SCT = SCE + SCR<br>Σ(yᵢ − ȳ)² = Σ(ŷᵢ − ȳ)² + Σ eᵢ²<br>(totale = expliquée + résiduelle)</div>
<div class="formula">R² = SCE / SCT = 1 − SCR / SCT &nbsp;&nbsp;(entre 0 et 1)</div>
<ul>
<li><b>R² (coefficient de détermination)</b> = part de la variance de Y expliquée par le modèle. R² = 0,8 : 80 % de la variabilité de Y est expliquée par X.</li>
<li>En régression simple : <b>R² = r²</b> (carré du coefficient de corrélation).</li>
<li>Exemple ci-dessus : SCT = 10, SCR = 0,2 ⇒ R² = 1 − 0,2/10 = 0,98 (et r ≈ 0,99).</li>
<li>R² = 1 : tous les points sur la droite ; R² = 0 : la droite n'explique rien (β₁ = 0).</li>
</ul>

<h3>3. Le modèle de régression linéaire simple (statistique)</h3>
<p>On considère maintenant un <b>échantillon aléatoire</b> ((X₁, Y₁), …, (Xₙ, Yₙ)) et on suppose :</p>
<div class="formula">Yᵢ = β₀ + β₁Xᵢ + εᵢ &nbsp;&nbsp; (i = 1, …, n)</div>
<ul>
<li>β₀ et β₁ sont <b>inconnus mais fixes</b> (ce sont eux qu'on estime) ;</li>
<li>les εᵢ sont <b>indépendantes</b>, de loi <b>normale centrée</b>, de <b>même variance</b> inconnue σ² (homoscédasticité).</li>
<li>Donc 4 hypothèses à vérifier : <b>linéarité</b>, <b>indépendance</b>, <b>normalité</b> des erreurs, <b>variance constante</b>.</li>
<li>Il faut : estimer β₀, β₁ et leur donner des intervalles de confiance ; estimer σ², la <b>variance résiduelle</b> de Y.</li>
</ul>
<p><b>Estimateurs</b> : B₀ et B₁ (les β̂₀, β̂₁ calculés sur l'échantillon) sont <b>sans biais</b> : E(B₀) = β₀, E(B₁) = β₁.</p>
<div class="formula">s²_R = (1/(n − 2)) Σ (yᵢ − β̂₀ − β̂₁xᵢ)² = SCR / (n − 2) &nbsp;&nbsp;(sans biais)</div>
<p>On divise par <b>n − 2</b> car on a estimé 2 paramètres (β₀ et β₁). Diviser par n donne un estimateur biaisé (c'est celui du maximum de vraisemblance).</p>
<div class="formula">S²_B₁ = S²_R / (n V(X)) = S²_R / Σ(xᵢ − x̄)²<br>S²_B₀ = S²_R ( 1/n + x̄² / (n V(X)) )</div>
<p>(Ici n V(X) = Σ(xᵢ − x̄)², avec V(X) la variance empirique en 1/n.) Plus les xᵢ sont dispersés, plus la pente est estimée précisément.</p>
<div class="formula">T_B₁ = (B₁ − β₁) / S_B₁ ~ St(n − 2) &nbsp;&nbsp;&nbsp; T_B₀ = (B₀ − β₀) / S_B₀ ~ St(n − 2)</div>
<p><b>Intervalles de confiance</b> au risque α :</p>
<div class="formula">β₁ ∈ [ β̂₁ − t·S_B₁ ; β̂₁ + t·S_B₁ ] &nbsp;&nbsp; β₀ ∈ [ β̂₀ − t·S_B₀ ; β̂₀ + t·S_B₀ ]<br>avec P(|T| ≥ t) = α (soit P(|T| &lt; t) = 1 − α), T ~ St(n − 2)</div>
<p><b>Test sur la pente</b> (le plus important : « X a-t-il un effet sur Y ? ») :</p>
<ol>
<li>Hypothèses : H₀ : β₁ = 0 contre H₁ : β₁ ≠ 0.</li>
<li>Variable de décision : T = B₁ / S_B₁ ; sous H₀, T ~ St(n − 2).</li>
<li>Zone de rejet au risque α : W = ]−∞ ; −t[ ∪ ]t ; +∞[ avec P(|T| ≥ t) = α.</li>
<li>Conclusion : si t_obs = β̂₁ / s_B₁ ∈ W, le test est <b>significatif</b> : on rejette H₀, la pente n'est pas nulle, X a un effet sur Y (risque α). Sinon on garde H₀ en courant un risque de 2ᵉ espèce.</li>
</ol>
<p>Même test pour β₀ (H₀ : β₀ = 0) avec T = B₀ / S_B₀. Équivalence : on rejette H₀ : β₁ = 0 au risque α ⇔ 0 n'est pas dans l'IC de β₁ au niveau 1 − α ⇔ p-value &lt; α.</p>
<p><b>Prévision</b> : pour une nouvelle valeur x₀, on prédit ŷ₀ = β̂₀ + β̂₁x₀ (fiable surtout dans la plage des x observés).</p>

${exemple5}
<h3>4. Régression linéaire multiple</h3>
<p>Plusieurs variables explicatives X₁, …, Xₚ, toujours <b>une seule cible</b> Y :</p>
<div class="formula">Yᵢ = θ₀ + θ₁Xᵢ,₁ + θ₂Xᵢ,₂ + … + θₚXᵢ,ₚ + εᵢ &nbsp;&nbsp; εᵢ indépendantes ~ N(0, σ²)</div>
<ul>
<li><b>X</b> = matrice des variables explicatives (données d'entraînement) ; on lui ajoute une <b>colonne de 1</b> (pour θ₀) : X est alors n × (p + 1), la ligne i est Xᵢ = (1, xᵢ,₁, …, xᵢ,ₚ).</li>
<li><b>Y</b> = vecteur colonne n × 1 des cibles (les étiquettes) ; <b>Θ</b> = (θ₀, θ₁, …, θₚ)ᵀ, taille (p + 1) × 1 ; <b>ε</b> = vecteur des erreurs.</li>
</ul>
<div class="formula">Y = XΘ + ε</div>
<div class="formula">L(Θ) = ½ Σ (yᵢ − XᵢΘ)² = ½ (Y − XΘ)ᵀ(Y − XΘ) &nbsp;&nbsp;(LMS = moindres carrés)</div>
<div class="formula">Θ̂ = (XᵀX)⁻¹ XᵀY</div>
<ul>
<li>Obtenue en annulant le gradient : XᵀXΘ = XᵀY (<b>équations normales</b>). Il faut XᵀX <b>inversible</b> : colonnes de X linéairement indépendantes (pas de variable combinaison linéaire des autres = pas de multicolinéarité exacte).</li>
<li>Θ̂ est un estimateur <b>sans biais</b> de Θ ; <b>Var(Θ̂) = σ²(XᵀX)⁻¹</b>.</li>
<li>Variance résiduelle : <b>s²_R = SCR / (n − p − 1)</b> (n − 2 quand p = 1).</li>
<li>IC et tests sur chaque θⱼ comme en simple, avec Student à <b>n − p − 1</b> degrés de liberté.</li>
<li>Valeurs ajustées : Ŷ = XΘ̂ = HY avec H = X(XᵀX)⁻¹Xᵀ (projection orthogonale de Y sur les colonnes de X).</li>
<li><b>R² ajusté</b> = 1 − (1 − R²)(n − 1)/(n − p − 1) : le R² augmente toujours quand on ajoute une variable, le R² ajusté pénalise les variables inutiles.</li>
<li><b>Test global de Fisher</b> : H₀ : θ₁ = … = θₚ = 0 ; F = (SCE/p) / (SCR/(n − p − 1)) ~ F(p, n − p − 1).</li>
<li>Lien avec le chapitre corrélation : le coefficient de corrélation multiple vérifie R = r(Y, Ŷ), et son carré est le R² de la régression.</li>
</ul>

<h3>5. Optimisation par descente de gradient</h3>
<p>Autre méthode pour minimiser L(Θ), utile quand p est grand (inverser XᵀX coûte cher) :</p>
<div class="formula">∇_Θ L(Θ) = −Xᵀ(Y − XΘ)</div>
<div class="formula">Θ⁽ᵏ⁺¹⁾ = Θ⁽ᵏ⁾ − α ∇_Θ L(Θ⁽ᵏ⁾)<br>soit, pour chaque j = 0, …, p : θⱼ⁽ᵏ⁺¹⁾ = θⱼ⁽ᵏ⁾ + α Σᵢ (yᵢ − XᵢΘ⁽ᵏ⁾) xᵢ,ⱼ</div>
<ul>
<li><b>α = taux d'apprentissage</b> (learning rate) : trop petit → convergence lente ; trop grand → oscillations, divergence.</li>
<li>Départ : Θ⁽⁰⁾ choisi <b>aléatoirement</b>. Arrêt : quand ‖Θ⁽ᵏ⁺¹⁾ − Θ⁽ᵏ⁾‖ &lt; ε (deux itérations très proches).</li>
<li>On va dans le sens <b>opposé</b> au gradient (le gradient indique la montée). Le signe + dans la formule développée vient du − de ∇L.</li>
<li>L(Θ) est convexe (quadratique) : le minimum trouvé est le minimum global, égal à la solution (XᵀX)⁻¹XᵀY.</li>
</ul>

<h3>6. Liens avec les autres chapitres</h3>
<ul>
<li><b>Maximum de vraisemblance</b> : si ε ~ N(0, σ²I), maximiser la vraisemblance revient exactement à minimiser les moindres carrés (chapitre suivant).</li>
<li><b>Régression polynomiale</b> : y = θ₀ + θ₁x + θ₂x² + … + θ_d x^d + ε. Non linéaire en x mais <b>linéaire en Θ</b> : même méthode (colonnes x, x², …, x^d dans X).</li>
<li><b>Métriques</b> : R², RMSE = √((1/n) Σ (yᵢ − ŷᵢ)²), MAE ; à calculer sur des données de <b>test</b>.</li>
</ul>

<h3>7. En R</h3>
<pre><code>model &lt;- lm(y ~ x, data = d)            # multiple : lm(y ~ x1 + x2, data = d) ; toutes : lm(y ~ ., data = d)
summary(model)                            # coefficients, tests, R², F
coef(model); confint(model, level = 0.95) # coefficients et leurs IC
fitted(model); residuals(model)           # ŷᵢ et eᵢ
predict(model, newdata = data.frame(x = 5))
plot(model)                               # diagnostics des résidus
shapiro.test(residuals(model))            # normalité des résidus</code></pre>
<p>Dans <code>summary</code> : Estimate = β̂ ; Std. Error = s_B ; t value = Estimate / Std. Error ; Pr(&gt;|t|) = p-value du test « coefficient = 0 » ; Residual standard error = s_R (avec n − p − 1 ddl) ; Multiple / Adjusted R-squared ; F-statistic.</p>

<h3>8. Récapitulatif des formules</h3>
<div class="tablewrap"><table><thead><tr><th>Quoi</th><th>Formule</th></tr></thead><tbody>
<tr><td>Pente</td><td>β₁ = Cov(X, Y) / σ²(X) = r σ_Y / σ_X</td></tr>
<tr><td>Ordonnée à l'origine</td><td>β₀ = ȳ − β₁ x̄</td></tr>
<tr><td>Décomposition</td><td>SCT = SCE + SCR</td></tr>
<tr><td>R²</td><td>SCE / SCT = 1 − SCR/SCT ; = r² en simple</td></tr>
<tr><td>Variance résiduelle</td><td>s²_R = SCR / (n − 2) ; SCR / (n − p − 1) en multiple</td></tr>
<tr><td>Variance de la pente</td><td>S²_B₁ = S²_R / Σ(xᵢ − x̄)²</td></tr>
<tr><td>Test / IC</td><td>T = β̂ / S_β̂ ~ St(n − 2) ; IC = β̂ ± t·S_β̂</td></tr>
<tr><td>Multiple</td><td>Θ̂ = (XᵀX)⁻¹XᵀY ; Var(Θ̂) = σ²(XᵀX)⁻¹</td></tr>
<tr><td>Gradient</td><td>∇L = −Xᵀ(Y − XΘ) ; Θ ← Θ − α∇L</td></tr>
</tbody></table></div>
<div class="trap"><b>Pièges du QCM</b> :<br>• β₁ = Cov / σ²(<b>X</b>), pas σ²(Y), ni r.<br>• β₀ = μ(Y) <b>−</b> β₁μ(X) (et non +).<br>• s²_R divise par <b>n − 2</b> (sans biais) ; 1/n donne l'estimateur biaisé.<br>• Θ̂ = (XᵀX)⁻¹XᵀY : dans cet ordre ; pas Xᵀ(XᵀX)⁻¹Y ni (XXᵀ)⁻¹XY.<br>• Gradient = <b>−</b>Xᵀ(Y − XΘ) (vecteur colonne) ; mise à jour Θ − α∇L.<br>• Test « pente nulle » significatif ⇒ X a un effet ; non significatif ne prouve pas l'absence d'effet.</div>
<p class="sub">Coquilles du diaporama : le quantile vérifie P(|T| ≥ t) = α (ou P(|T| &lt; t) = 1 − α) ; la zone de rejet est ]−∞ ; −t[ ∪ ]t ; +∞[.</p>
`});

// ======================= p16 : compléter (gradient logistique) =======================
const c16 = ch('p16');
if (!c16.html.includes('Mise à jour logistique')) {
  c16.html = c16.html.replace('optimisé par <b>descente de gradient</b>.</li></ul>', 'optimisé par <b>descente de gradient</b>.</li></ul><div class="formula">Mise à jour logistique : ∇_Θ L(Θ) = Σ (S(ΘᵀXᵢ) − yᵢ) Xᵢ &nbsp;&nbsp; θⱼ ← θⱼ + α Σ (yᵢ − S(ΘᵀXᵢ)) xᵢ,ⱼ</div><ul><li>S(0) = 1/2 ; on prédit 1 si S(ΘᵀX) ≥ 0,5, c\'est-à-dire si ΘᵀX ≥ 0 (frontière linéaire). Malgré son nom, c\'est une méthode de <b>classification</b>.</li></ul>');
}

// ======================= Explications simples =======================
SIMPLE.p10 = `
<p class="lead">Question de départ : quand une variable monte, est-ce que l'autre monte aussi ? (la taille et le poids, les heures de révision et la note). Ce chapitre donne <b>un nombre</b> pour le mesurer, puis apprend à ranger beaucoup de variables dans des <b>matrices</b>.</p>

<h3>1. Le nuage de points</h3>
<p>Chaque individu est un point (x, y). On regarde la forme : des points alignés sur une droite qui monte, qui descend, une courbe, ou un nuage sans forme.</p>

<h3>2. La covariance : « est-ce qu'elles bougent ensemble ? »</h3>
<p>Pour chaque individu, on regarde s'il est au-dessus ou en dessous de la moyenne pour x et pour y, et on multiplie les deux écarts. Si les deux sont souvent du même côté (les deux au-dessus, ou les deux en dessous), les produits sont positifs : covariance positive.</p>
<div class="formula">Cov(X, Y) = (1/n) Σ (xᵢ − x̄)(yᵢ − ȳ)</div>
<p>Problème : son chiffre dépend des unités (en cm ou en m, ce n'est pas le même). On ne peut pas dire si 12 est « beaucoup ».</p>

<h3>3. La corrélation r : la même chose, mais entre −1 et 1</h3>
<div class="formula">r = Cov(X, Y) / (σ_X × σ_Y)</div>
<div class="dict">
<div><span>r proche de 1</span><p>Les points sont presque sur une droite qui monte.</p></div>
<div><span>r proche de −1</span><p>Presque sur une droite qui descend.</p></div>
<div><span>r proche de 0</span><p>Pas de lien <b>linéaire</b>. Attention : il peut quand même y avoir un lien en courbe (une parabole donne r ≈ 0).</p></div>
<div><span>|r| = 1 exactement</span><p>Tous les points sont exactement sur une droite.</p></div>
</div>
<div class="ex"><b>Exemple</b> : x = (1, 2, 3, 4), y = (2, 3, 5, 6). x̄ = 2,5 ; ȳ = 4.<br>
Produits des écarts : (−1,5)(−2) = 3 ; (−0,5)(−1) = 0,5 ; 0,5 × 1 = 0,5 ; 1,5 × 2 = 3 → somme 7, Cov = 7/4 = 1,75.<br>
σ_X = √1,25 ≈ 1,118 ; σ_Y = √2,5 ≈ 1,581 → r = 1,75 / 1,768 ≈ <b>0,99</b> : lien linéaire très fort.</div>
<div class="key"><b>L'image géométrique</b> (souvent au QCM) : on écrit les écarts à la moyenne comme deux vecteurs. Alors la covariance est leur produit scalaire, les écarts-types sont leurs longueurs, et <b>r est le cosinus de l'angle</b> entre eux. Vecteurs dans le même sens → r = 1 ; perpendiculaires → r = 0 ; opposés → r = −1.</div>
<div class="trap">r = 0 ne veut pas dire « indépendantes » (seulement « pas de lien linéaire »). Mais indépendantes ⇒ r = 0.</div>

<h3>4. Beaucoup de variables : les matrices</h3>
<p>On range les données dans un tableau <b>X</b> de n lignes (les individus) et p colonnes (les variables).</p>
<div class="dict">
<div><span>Centrer</span><p>Enlever à chaque colonne sa moyenne : toutes les colonnes ont alors une moyenne de 0. En matrices : <b>Y = A·X</b> avec <b>A = Iₙ − (1/n)·𝟙𝟙ᵀ</b> (𝟙 = colonne de 1). (1/n)𝟙𝟙ᵀX est le tableau où chaque ligne est le vecteur des moyennes : on le retire.</p></div>
<div><span>Centrer-réduire</span><p>En plus, diviser chaque colonne par son écart-type : <b>Z = Y·D₁/ₛ</b> (D₁/ₛ = diagonale des 1/écart-type). Toutes les variables ont alors moyenne 0 et écart-type 1.</p></div>
<div><span>V, matrice de variances-covariances</span><p><b>V = (1/n) YᵀY</b>, p × p. Sur la diagonale : les variances. Ailleurs : les covariances. Symétrique.</p></div>
<div><span>R, matrice de corrélation</span><p><b>R = D₁/ₛ · V · D₁/ₛ = (1/n) ZᵀZ</b>. Sur la diagonale : des 1. Ailleurs : les r entre variables. On divise à gauche par sᵢ et à droite par sⱼ.</p></div>
</div>

<h3>5. La corrélation multiple R</h3>
<p>Peut-on bien expliquer Y avec <b>plusieurs</b> variables X¹, …, Xᵖ à la fois ? On cherche la combinaison a₁X¹ + … + aₚXᵖ qui ressemble le plus à Y. <b>R = la plus grande corrélation possible</b> entre Y et une telle combinaison.</p>
<ul><li>R entre 0 et 1 ; R = 1 : Y est exactement une combinaison linéaire des Xʲ.</li><li>R grand ⇒ ça vaut la peine de faire une <b>régression linéaire</b> (chapitre régression : R² = le carré de R).</li></ul>`;

SIMPLE.p11 = `
<p class="lead">r de Pearson ne marche que pour deux variables <b>numériques</b>. Si l'une des variables est un classement ou une catégorie (homme/femme, ville…), il faut un autre outil. <b>Tout le chapitre tient dans ce tableau</b> :</p>
<div class="tablewrap"><table><thead><tr><th>Les deux variables sont…</th><th>Outil</th><th>Valeurs</th></tr></thead><tbody>
<tr><td>2 nombres</td><td>r de Pearson</td><td>−1 à 1</td></tr>
<tr><td>2 classements (rangs)</td><td>rs de Spearman</td><td>−1 à 1</td></tr>
<tr><td>1 catégorie + 1 nombre</td><td>rapport de corrélation η²</td><td>0 à 1</td></tr>
<tr><td>2 catégories</td><td>χ² et Φ² (tableau de contingence)</td><td>0 à min(r − 1, s − 1)</td></tr>
</tbody></table></div>

<h3>1. Deux classements : Spearman</h3>
<p>Exemple : le classement de 10 élèves en maths et en physique. On remplace chaque valeur par son <b>rang</b> (1er, 2e, …) et on calcule le r de Pearson <b>sur les rangs</b>.</p>
<ul><li>rs = 1 : même classement ; rs = −1 : classements inversés ; rs = 0 : aucun rapport.</li><li>Il détecte toute relation <b>monotone</b> (toujours croissante), même en courbe, parce qu'il ne regarde que l'ordre.</li></ul>

<h3>2. Une catégorie et un nombre : η² (« êta deux »)</h3>
<p>Exemple : la filière (catégorie) et la note (nombre). Question : la filière explique-t-elle les différences de notes ?</p>
<p>On coupe la variance des notes en deux morceaux :</p>
<div class="formula">variance totale = variance <b>inter</b> (entre les moyennes des groupes) + variance <b>intra</b> (à l'intérieur des groupes)</div>
<div class="formula">η² = variance inter / variance totale</div>
<div class="dict">
<div><span>η² = 1</span><p>Variance intra nulle : dans chaque groupe, tout le monde a <b>la même note</b>. La catégorie explique tout.</p></div>
<div><span>η² = 0</span><p>Variance inter nulle : tous les groupes ont <b>la même moyenne</b>. La catégorie n'explique rien.</p></div>
</div>
<div class="ex"><b>Exemple</b> : groupe A : notes 10 et 12 (moyenne 11) ; groupe B : 14 et 16 (moyenne 15). Moyenne générale 13.<br>
Variance totale = (9 + 1 + 1 + 9)/4 = 5. Inter = (2 × 4 + 2 × 4)/4 = 4. Intra = 1. On vérifie 4 + 1 = 5.<br>
η² = 4/5 = <b>0,8</b> : le groupe explique 80 % des différences de notes.</div>

<h3>3. Deux catégories : χ² et Φ²</h3>
<p>On fait un <b>tableau de contingence</b> : les catégories de X en lignes (r lignes), celles de Y en colonnes (s colonnes), et dans chaque case le nombre de personnes nᵢⱼ. On ajoute les totaux de lignes nᵢ• et de colonnes n•ⱼ.</p>
<p>Idée : on compare le tableau <b>observé</b> au tableau qu'on <b>aurait si X et Y étaient indépendantes</b> (effectif théorique = total ligne × total colonne / n).</p>
<div class="formula">χ² = Σ (observé − théorique)² / théorique &nbsp;&nbsp;&nbsp; théorique = nᵢ• × n•ⱼ / n &nbsp;&nbsp;&nbsp; Φ² = χ² / n</div>
<div class="ex"><b>Exemple</b> (n = 100) : 50 hommes, 50 femmes ; 60 « oui », 40 « non ». Observé : hommes 40 oui / 10 non ; femmes 20 oui / 30 non.<br>
Théorique : 50 × 60/100 = 30 oui et 20 non pour chaque sexe.<br>
χ² = 10²/30 + 10²/20 + 10²/30 + 10²/20 ≈ 3,33 + 5 + 3,33 + 5 = <b>16,7</b> ; Φ² = 0,167.</div>
<ul>
<li>χ² = 0 ⇔ le tableau observé est exactement celui de l'indépendance.</li>
<li>Plus χ² est grand, plus les variables sont liées.</li>
<li><b>0 ≤ Φ² ≤ min(r − 1 ; s − 1)</b>, avec égalité quand la liaison est totale (dépendance fonctionnelle : un seul effectif non nul par ligne ou par colonne).</li>
<li>Pour avoir un indice entre 0 et 1 : V de Cramér = √(Φ² / min(r − 1, s − 1)). Dans l'exemple : √0,167 ≈ 0,41.</li>
<li>Le test du χ² d'indépendance (2ᵉ QCM) utilise (r − 1)(s − 1) degrés de liberté.</li>
</ul>`;

SIMPLE.p12 = `
<p class="lead">Tu as un tableau avec beaucoup de variables (15 matières, 10 épreuves de décathlon…). Impossible de faire un graphique en 15 dimensions. L'<b>ACP</b> (analyse en composantes principales) fabrique 2 ou 3 <b>nouvelles variables</b> qui résument presque toute l'information, pour pouvoir tout voir sur une carte en 2D.</p>

<h3>1. L'image à retenir</h3>
<p>Prends un objet en 3D et cherche l'<b>angle de photo</b> qui montre le plus de choses : une photo de face d'une voiture la montre mal, une photo de côté la montre bien. L'ACP cherche l'angle de vue (le plan) où les individus sont <b>le plus étalés</b>, donc le plus faciles à distinguer.</p>
<div class="key">« Le plus étalés » = <b>l'inertie du nuage projeté est maximale</b>. C'est la phrase du cours à reconnaître.</div>

<h3>2. Le vocabulaire</h3>
<div class="dict">
<div><span>Le nuage des individus</span><p>Chaque individu (ligne du tableau) est un point dans un espace à p dimensions (ℝᵖ). Le centre du nuage est <b>g</b>, le point moyen.</p></div>
<div><span>Les variables comme vecteurs</span><p>Chaque variable (colonne) est un vecteur de ℝⁿ. Une fois centrées : longueur du vecteur = écart-type, cosinus de l'angle entre deux vecteurs = corrélation.</p></div>
<div><span>Inertie</span><p>La « quantité d'étalement » du nuage : la moyenne des distances² au centre g. <b>I_g = (1/n) Σ ‖eᵢ − g‖² = trace(V·D₁/ₛ²)</b>. Avec des variables centrées réduites, elle vaut <b>p</b> (le nombre de variables).</p></div>
<div><span>Axe principal</span><p>Une direction de l'espace des individus. Le 1er axe est celle où le nuage est le plus étalé ; le 2e est la meilleure direction perpendiculaire au 1er, etc.</p></div>
<div><span>Composante principale c</span><p>La <b>nouvelle variable</b> : la coordonnée de chaque individu sur l'axe. C'est une combinaison des anciennes variables : c = X·u = u₁x¹ + … + uₚxᵖ.</p></div>
<div><span>Facteur u</span><p>Les coefficients u₁, …, uₚ de cette combinaison.</p></div>
<div><span>Valeur propre λ</span><p>L'étalement (la variance) le long d'un axe : <b>Var(c) = λ</b>. Plus λ est grand, plus l'axe porte d'information.</p></div>
</div>

<h3>3. Comment on trouve les axes</h3>
<p>Pas besoin de chercher au hasard : les meilleurs axes sont les <b>vecteurs propres</b> d'une matrice, et l'étalement sur chaque axe est la <b>valeur propre</b> associée.</p>
<ul>
<li>Axes principaux = vecteurs propres (de norme 1) de <b>V·D₁/ₛ²</b> ; facteurs principaux = vecteurs propres de <b>D₁/ₛ²·V</b>.</li>
<li>On classe les valeurs propres de la plus grande à la plus petite : λ₁ ≥ λ₂ ≥ … Leur somme = l'inertie totale.</li>
<li>Les composantes principales sont <b>non corrélées</b> entre elles (orthogonales) : chacune apporte une information nouvelle.</li>
</ul>
<div class="formula">Recette : ① valeurs et vecteurs propres de D₁/ₛ²V ② garder les k plus grandes valeurs propres ③ les k facteurs u₁…uₖ ④ les composantes cᵢ = X·uᵢ</div>

<h3>4. Pourquoi D₁/ₛ² (ACP normée)</h3>
<p>Si une variable est en euros (valeurs de l'ordre de 1000) et une autre en notes sur 20, la première écraserait tout. On divise par les variances pour que chaque variable compte autant : c'est l'<b>ACP normée</b>, équivalente à travailler sur le tableau <b>centré réduit</b>, donc sur la matrice de <b>corrélation R</b>.</p>
<div class="trap">Pièges : l'ACP <b>maximise</b> l'inertie projetée (jamais « minimise ») ; le sous-espace passe par le <b>centre de gravité g</b> ; ce n'est pas une méthode supervisée (il n'y a pas de variable cible).</div>`;

SIMPLE.p13 = `
<p class="lead">L'ACP est calculée (souvent par R). Il faut maintenant <b>lire</b> les résultats : combien d'axes garder, que montre la carte des individus, que montre le cercle des variables.</p>

<h3>1. Combien d'axes garder ?</h3>
<p>Chaque axe garde un pourcentage de l'information (de l'inertie) :</p>
<div class="formula">% de l'axe k = λₖ / (somme des λ) &nbsp;&nbsp; (en ACP normée, la somme des λ = p)</div>
<div class="ex"><b>Exemple</b> : 4 variables, λ = 2,5 ; 1,2 ; 0,2 ; 0,1 (somme 4).<br>
Axe 1 : 62,5 % ; axe 2 : 30 % ; plan 1-2 : <b>92,5 %</b> → une carte en 2D suffit, presque rien n'est perdu.<br>
Kaiser (garder λ &gt; 1) : on garde 2 axes.</div>
<ul>
<li>(λ₁ + λ₂)/I_g = 0,9 ⇒ le nuage est presque <b>plat</b> : il tient dans un plan, la carte 2D est fidèle.</li>
<li><b>Critère de Kaiser</b> (ACP normée) : garder les axes de λ &gt; 1. Pourquoi 1 ? C'est la valeur propre moyenne : un tel axe résume plus qu'une variable seule.</li>
<li>On peut aussi chercher le « coude » dans le diagramme des % (barplot).</li>
</ul>

<h3>2. La carte des individus (premier plan principal)</h3>
<ul>
<li>Deux individus proches sur la carte ont des profils proches (s'ils sont bien représentés).</li>
<li>On repère des groupes, des oppositions, des individus atypiques.</li>
<li><b>cos²</b> = qualité de représentation d'un individu : proche de 1 → bien représenté, on peut interpréter sa position ; faible → il est « vu de travers », prudence.</li>
<li><b>Contribution</b> = à quel point un individu a pesé dans la construction de l'axe.</li>
</ul>

<h3>3. Le cercle des corrélations (les variables)</h3>
<p>Chaque variable est une flèche dont les coordonnées sont <b>ses corrélations avec c₁ et c₂</b> : (r(xʲ, c₁) ; r(xʲ, c₂)). Toutes les flèches sont dans un cercle de rayon 1.</p>
<div class="dict">
<div><span>Flèche longue (proche du cercle)</span><p>Variable bien représentée sur ce plan : on peut l'interpréter.</p></div>
<div><span>Flèche courte (près du centre)</span><p>Mal représentée : elle est liée à d'autres axes, ne rien conclure.</p></div>
<div><span>Deux flèches dans le même sens</span><p>Variables corrélées positivement.</p></div>
<div><span>Deux flèches opposées</span><p>Corrélées négativement.</p></div>
<div><span>Deux flèches à angle droit</span><p>Non corrélées.</p></div>
<div><span>Toutes les flèches du même côté de l'axe 1</span><p><b>Effet taille</b> : l'axe 1 mesure un niveau général (les « bons partout » d'un côté, les « faibles partout » de l'autre).</p></div>
</div>
<p><b>Donner un nom à un axe</b> : on regarde les variables très corrélées à cet axe (flèches longues, proches de l'axe) et on cherche ce qu'elles ont en commun.</p>

<h3>4. Les variables supplémentaires (passives)</h3>
<p>Des variables qu'on met de côté : elles <b>ne participent pas</b> au calcul des axes, on les place seulement après, pour aider à interpréter (ex. : le classement final au décathlon, la moyenne générale calculée à partir des matières).</p>

<h3>5. Dans R (FactoMineR)</h3>
<div class="formula">res &lt;- PCA(donnees, quanti.sup = …, quali.sup = …)<br>res$eig → valeurs propres, % et % cumulé<br>plot(res, choix = "ind") → individus ; choix = "var" → cercle ; axes = c(1, 3) → plan 1-3<br>summary(res) → coordonnées, contributions, cos²</div>`;

SIMPLE.p15 = `
<p class="lead">But : <b>prédire</b> une variable Y à partir d'une variable X (ou de plusieurs) avec une droite. Exemple : prédire la masse d'un fruit avec sa taille, le prix d'un appartement avec sa surface. C'est le cœur du 3ᵉ QCM.</p>

<h3>1. Trouver la meilleure droite : les moindres carrés</h3>
<p>Pour une droite y = b₀ + b₁x, chaque point est un peu au-dessus ou en dessous. On mesure ces <b>écarts verticaux</b>, on les met au carré (pour que les négatifs ne compensent pas les positifs) et on additionne. La meilleure droite est celle où cette somme est <b>la plus petite</b>.</p>
<div class="formula">pente β₁ = Cov(X, Y) / Var(X) &nbsp;&nbsp;&nbsp; ordonnée à l'origine β₀ = ȳ − β₁ x̄</div>
<div class="ex"><b>Exemple</b> : x = (1, 2, 3, 4), y = (2, 3, 5, 6). Cov = 1,75 ; Var(X) = 1,25.<br>
β₁ = 1,75 / 1,25 = <b>1,4</b> (y augmente de 1,4 quand x augmente de 1) ; β₀ = 4 − 1,4 × 2,5 = <b>0,5</b>.<br>
Droite : y = 0,5 + 1,4x. Elle passe par le point moyen (2,5 ; 4).</div>
<div class="key">À savoir par cœur : la droite passe toujours par le <b>point moyen (x̄, ȳ)</b> ; la pente a le même signe que la corrélation r.</div>

<h3>2. La droite est-elle bonne ? Résidus et R²</h3>
<div class="dict">
<div><span>Valeur prédite ŷ</span><p>Ce que la droite prédit pour chaque x.</p></div>
<div><span>Résidu e = y − ŷ</span><p>L'erreur sur chaque point. Leur somme vaut toujours 0.</p></div>
<div><span>R² (coefficient de détermination)</span><p>La part des variations de Y expliquée par la droite. R² = 0,98 : la droite explique 98 % des variations. En régression simple, <b>R² = r²</b>.</p></div>
</div>
<div class="formula">variation totale = variation expliquée + variation résiduelle (SCT = SCE + SCR) &nbsp;&nbsp; R² = SCE / SCT</div>

<h3>3. Le modèle statistique : on ne connaît qu'un échantillon</h3>
<p>On imagine qu'il existe une « vraie » droite dans la population, et que chaque observation s'en écarte un peu au hasard :</p>
<div class="formula">Yᵢ = β₀ + β₁Xᵢ + εᵢ &nbsp;&nbsp; (εᵢ = bruit : indépendants, loi normale de moyenne 0, même variance σ²)</div>
<p>Avec notre échantillon, on <b>estime</b> β₀ et β₁ (les formules du §1, qui sont sans biais) et le bruit :</p>
<div class="formula">s²_R = (somme des résidus²) / (n − 2)</div>
<p>Pourquoi <b>n − 2</b> ? On a déjà utilisé les données pour estimer 2 nombres (β₀ et β₁) : il reste n − 2 « informations libres ». C'est la même idée que le n − 1 de la variance corrigée.</p>

<h3>4. X sert-il vraiment ? Le test sur la pente</h3>
<p>Si la vraie pente était 0, X n'aurait aucun effet sur Y. On teste <b>H₀ : β₁ = 0</b>.</p>
<ol>
<li>On calcule t = β̂₁ / (écart-type estimé de β̂₁).</li>
<li>Si H₀ est vraie, t suit une loi de <b>Student à n − 2</b> degrés de liberté.</li>
<li>Si |t| est trop grand (dans la zone de rejet), ou si la p-value &lt; 5 % : on rejette H₀, <b>X a un effet</b>.</li>
</ol>
<p>Intervalle de confiance de la pente : β̂₁ ± t × (écart-type de β̂₁). S'il contient 0, la pente n'est pas significative.</p>
<p>L'écart-type de β̂₁ est petit quand le bruit est faible et quand les x sont <b>bien étalés</b> : S²_B₁ = s²_R / Σ(xᵢ − x̄)².</p>

<h3>5. Avec plusieurs X : la régression multiple</h3>
<p>Même idée avec plusieurs variables : Y = θ₀ + θ₁X₁ + … + θₚXₚ + ε. Tout s'écrit en matrices (on ajoute à X une colonne de 1 pour θ₀) :</p>
<div class="formula">Y = XΘ + ε &nbsp;&nbsp; Θ̂ = (XᵀX)⁻¹XᵀY</div>
<ul>
<li>Il faut que XᵀX soit inversible : aucune variable ne doit être une combinaison des autres.</li>
<li>Variance du bruit estimée par SCR / (n − p − 1) ; tests avec Student à n − p − 1 ddl.</li>
<li>Avec beaucoup de variables, on regarde le <b>R² ajusté</b> : le R² monte toujours quand on ajoute une variable, même inutile.</li>
</ul>

<h3>6. La descente de gradient : une autre façon de trouver Θ</h3>
<p>Image : tu es dans le brouillard sur une montagne et tu veux descendre au point le plus bas (le coût minimal). À chaque pas, tu regardes où ça descend le plus et tu fais un pas dans cette direction.</p>
<div class="formula">Θ_nouveau = Θ_ancien − α × gradient &nbsp;&nbsp; avec gradient = −Xᵀ(Y − XΘ)</div>
<ul>
<li><b>α</b> (taux d'apprentissage) = la taille du pas : trop petit → très lent ; trop grand → on saute par-dessus le minimum et ça diverge.</li>
<li>On part d'un Θ au hasard et on s'arrête quand Θ ne bouge presque plus.</li>
<li>Utile quand il y a énormément de variables (inverser XᵀX devient trop coûteux).</li>
</ul>
<div class="trap">Pièges : β₁ = Cov / Var(<b>X</b>) (pas Var(Y)) ; β₀ = ȳ <b>−</b> β₁x̄ ; on divise par <b>n − 2</b> ; Θ̂ = (XᵀX)⁻¹XᵀY dans cet ordre ; on va dans le sens <b>moins</b> le gradient.</div>`;

SIMPLE.p16 = `
<p class="lead">Ce chapitre fait le lien avec le <b>machine learning</b> : une autre justification des moindres carrés (la vraisemblance), un modèle pour répondre <b>oui / non</b> (la régression logistique), et le vocabulaire général du ML.</p>

<h3>1. Le maximum de vraisemblance</h3>
<p>Idée : parmi tous les paramètres possibles, choisir ceux qui rendent <b>les données qu'on a observées les plus probables</b>. Exemple : tu observes 7 Pile sur 10 lancers ; la valeur de p qui rend ce résultat le plus probable est p = 0,7.</p>
<p>Pour la régression avec un bruit normal : Yᵢ sachant Xᵢ suit une loi normale de moyenne XᵢΘ et de variance σ². On écrit la probabilité des données, on prend le logarithme (plus simple : les produits deviennent des sommes) :</p>
<div class="formula">ℓ(Θ) = constante − (1/(2σ²)) × Σ (yᵢ − XᵢΘ)²</div>
<div class="key">Maximiser ℓ = rendre la somme des carrés <b>la plus petite</b> possible. Conclusion : <b>maximum de vraisemblance = moindres carrés</b> (même Θ̂).</div>

<h3>2. La régression logistique : prédire oui / non</h3>
<p>Exemples : un mail est-il un spam ? un client va-t-il acheter ? Y vaut 0 ou 1. Malgré son nom, c'est une méthode de <b>classification</b> supervisée.</p>
<p>Problème : une droite peut donner n'importe quel nombre (−3, 12…), alors qu'on veut une <b>probabilité</b> entre 0 et 1. Solution : on passe la combinaison ΘᵀX dans la <b>sigmoïde</b> :</p>
<div class="formula">S(t) = 1 / (1 + e⁻ᵗ) &nbsp;&nbsp;&nbsp; P(Y = 1 | X) = S(ΘᵀX)</div>
<div class="ex">S(0) = 0,5 ; S(2) ≈ 0,88 ; S(−2) ≈ 0,12 ; S(t) → 1 quand t → +∞ et → 0 quand t → −∞. On prédit « 1 » si la probabilité dépasse 0,5, c'est-à-dire si ΘᵀX ≥ 0.</div>
<ul>
<li>Y | X suit une loi de <b>Bernoulli</b> de paramètre p = S(ΘᵀX) : P(Y = y | X) = S(ΘᵀX)ʸ (1 − S(ΘᵀX))¹⁻ʸ.</li>
<li>On trouve Θ par maximum de vraisemblance. Le coût à minimiser s'appelle la <b>log-loss</b> (entropie croisée) : L(Θ) = −Σ [ yᵢ ln S(ΘᵀXᵢ) + (1 − yᵢ) ln(1 − S(ΘᵀXᵢ)) ]. Elle punit fort une prédiction confiante et fausse.</li>
<li>Pas de formule directe : on utilise la <b>descente de gradient</b>, avec ∇L = Σ (S(ΘᵀXᵢ) − yᵢ) Xᵢ (prédiction − vraie valeur, comme en régression linéaire).</li>
</ul>

<h3>3. Le vocabulaire du machine learning</h3>
<div class="dict">
<div><span>Régression / classification</span><p>Régression : prédire un <b>nombre</b> (un prix). Classification : prédire une <b>classe</b> (spam / pas spam).</p></div>
<div><span>Les 3 choix</span><p>① le <b>modèle</b> (la forme de f : droite, polynôme…) ② la <b>fonction de coût</b> (comment on mesure l'erreur) ③ la <b>méthode d'optimisation</b> (moindres carrés, descente de gradient, Adam, RMSprop).</p></div>
<div><span>Entraînement / test</span><p>On apprend Θ sur les données d'<b>entraînement</b>, puis on mesure l'erreur sur des données de <b>test</b> jamais vues, pour vérifier que le modèle <b>généralise</b>.</p></div>
<div><span>MSE, MAE, RMSE</span><p>MSE = moyenne des erreurs² (la plus utilisée, (1/2n) Σ dans le cours) ; MAE = moyenne des erreurs en valeur absolue ; RMSE = <b>racine</b> de la moyenne des erreurs² (même unité que y). Avec le R², ce sont les métriques d'évaluation.</p></div>
<div><span>Sur-apprentissage (overfitting)</span><p>Le modèle apprend les données d'entraînement par cœur (bruit compris) : erreur très faible à l'entraînement, forte au test.</p></div>
<div><span>Régularisation</span><p>On ajoute une pénalité au coût pour empêcher les paramètres d'être trop grands : <b>Ridge (L2)</b> ajoute λ Σ θⱼ² (les carrés) ; <b>Lasso (L1)</b> ajoute λ Σ |θⱼ| (les valeurs absolues), qui peut mettre des θⱼ à 0. <b>λ</b> règle la force de la pénalité (λ = 0 : pas de régularisation). À ne pas confondre avec <b>α</b>, le taux d'apprentissage.</p></div>
<div><span>Régression polynomiale</span><p>y = θ₀ + θ₁x + θ₂x² + … + θ_d x^d : une courbe au lieu d'une droite, mais toujours estimée par moindres carrés ou gradient (linéaire en Θ).</p></div>
<div><span>Autres modèles cités</span><p>Ridge, Lasso, forêts aléatoires, SVR (machines à vecteurs de support), réseaux de neurones.</p></div>
</div>

<h3>4. Supervisé ou non supervisé ?</h3>
<ul>
<li><b>Supervisé</b> : on connaît la bonne réponse y pour les données d'entraînement (données étiquetées). Toutes les régressions, la régression logistique.</li>
<li><b>Non supervisé</b> : pas de y. <b>Clustering</b> (regrouper des individus semblables : K-means, clustering hiérarchique, DBSCAN) et <b>réduction de dimension</b> (ACP, t-SNE, autoencodeurs).</li>
</ul>`;
})();
