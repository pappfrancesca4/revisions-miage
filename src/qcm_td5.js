// Vrai QCM 2 (statistiques inférentielles, 23 questions) + TD5 Régression (chapitre + questions)
(function(){
const S = SUBJECTS.find(s => s.id === 'proba');
S.profLabel = 'QCM du prof · 1er QCM (probas)';
S.fichesPlus = (S.fichesPlus || []).concat([{ label:'Fiche de révision 3ᵉ QCM (PDF)', sub:'Toutes les formules et les pièges : corrélation, ACP, régression, ML, TD4-TD5', href:'fiches/Fiche_revision_Maths_QCM3.pdf' }]);
const tagLast = t => { QUESTIONS[QUESTIONS.length - 1].tag = t; };
const R1 = (c, q, o, e) => { Q('proba', c, q, o, e); tagLast('qcm2vrai'); };
const RM = (c, q, o, good, e) => { M('proba', c, q, o, good, e); tagLast('qcm2vrai'); };
const VF = (c, q, vrai, e) => R1(c, q, vrai ? ['Vrai', 'Faux'] : ['Faux', 'Vrai'], e);

S.blancs = [{ icon:'star', label:'QCM du prof · 2ᵉ QCM (stats)', sub:'Les 23 questions du 2ᵉ QCM (estimation, IC, tests, R), dans l\'ordre', opts:{ tag:'qcm2vrai', ordered:true, exam:true } }].concat(S.blancs || []);

// ================= Vrai QCM 2 =================
RM('p8',"Un intervalle de confiance à 95 % pour une différence de moyennes est [−1,2 ; 0,4]. Au seuil de 5 %, quelles conclusions sont compatibles avec cet intervalle ? (plusieurs réponses)",
 ["Avec le test bilatéral correspondant, on ne rejette pas l'égalité des moyennes au seuil de 5 %","La valeur nulle appartient à l'intervalle","Les deux moyennes sont nécessairement identiques dans la population","La différence est statistiquement significative au seuil de 5 %"],[0,1],
 "0 ∈ [−1,2 ; 0,4] : on ne rejette pas H₀ « différence nulle ». Ne pas rejeter ne prouve pas l'égalité, et ce n'est pas significatif.");
R1('p8',"Si l'on passe d'un intervalle de confiance à 90 % à un intervalle à 99 %, sur les mêmes données et avec la même méthode, que se passe-t-il généralement ?",
 ["L'intervalle à 99 % est plus large","L'intervalle à 99 % est plus étroit","Le niveau de confiance ne change pas la largeur","Les deux intervalles ont toujours les mêmes bornes"],
 "Plus de confiance ⇒ quantile plus grand (2,58 au lieu de 1,645) ⇒ intervalle plus large.");
RM('p7',"Soit X = (X₁, …, Xₙ) un échantillon aléatoire de taille n dont la loi mère a une espérance m et un écart-type σ. Soit X̄ = (1/n) Σ Xᵢ. Lesquelles sont vraies ? (plusieurs réponses)",
 ["E(X̄) = m","E(X̄) = E(X₁)","lim (n→∞) σ(X̄) = 0","σ(X̄) = σ","E(X̄) = n"],[0,1,2],
 "E(X̄) = m = E(X₁) ; σ(X̄) = σ/√n, qui tend vers 0.");
RM('p8',"Pour un intervalle de confiance à 95 % construit à partir d'échantillons répétés selon une méthode valide, quelles affirmations sont justes ? (plusieurs réponses)",
 ["La largeur de l'intervalle reflète notamment la précision de l'estimation","À long terme, environ 95 % des intervalles ainsi construits contiennent le paramètre fixe","Après calcul, le paramètre fixe a une probabilité de 95 % d'être dans cet intervalle précis","Un intervalle à 95 % contient nécessairement 95 % des observations"],[0,1],
 "Le paramètre est fixe : une fois l'intervalle calculé, il le contient ou non. Les 95 % portent sur la méthode (intervalles répétés).");
R1('p8',"Si B est un estimateur d'un paramètre θ de la loi mère, alors un intervalle de confiance [θ₁, θ₂] avec un risque d'erreur α est tel que P(B ∈ [θ₁, θ₂]) = 1 − α.",
 ["Vrai","Faux"],
 "C'est la définition du cours (diapo intervalle de confiance). Sur la copie, les deux cases étaient marquées « Vrai » (erreur d'énoncé).");
RM('p7',"Quelles propriétés sont souhaitables pour un estimateur ? (plusieurs réponses)",
 ["Être sans biais, ou avoir un biais qui tend vers zéro","Avoir une variance faible parmi les estimateurs comparables","Être convergent vers le paramètre lorsque la taille de l'échantillon augmente","Avoir nécessairement une variance égale à zéro pour tout échantillon"],[0,1,2],
 "Une variance nulle est impossible pour un estimateur qui dépend de l'échantillon.");
R1('p9',"Dans R, quelle fonction teste l'indépendance entre deux variables qualitatives représentées par un tableau d'effectifs tab ?",
 ["chisq.test(tab)","t.test(tab)","sd(tab)","lm(tab)"],"Test du χ² d'indépendance.");
R1('p8',"Dans R, quelle commande calcule un intervalle de confiance t pour la moyenne d'un échantillon x ?",
 ["t.test(x)$conf.int","mean(x)$conf.int","chisq.test(x)$conf.int","sd(x)$p.value"],"t.test renvoie un objet dont le champ conf.int est l'IC (95 % par défaut).");
VF('p7',"Si σₑ est l'écart-type empirique calculé sur un échantillon de taille n, alors un estimateur sans biais de l'écart-type de la population est σₑ √(n/(n − 1)).",true,
 "C'est la formule du cours : σ̂ = σₑ √(n/(n−1)) (racine de l'estimateur sans biais de la variance). Réponse attendue : Vrai.");
R1('p8',"Toutes choses égales par ailleurs, que devient la largeur d'un intervalle de confiance pour une moyenne quand la taille de l'échantillon augmente ?",
 ["Elle tend à diminuer","Elle tend à augmenter","Elle devient toujours exactement nulle","Elle ne dépend jamais de la taille de l'échantillon"],"Largeur proportionnelle à σ/√n.");
VF('p9',"Le test du χ² est un test non paramétrique qui permet de savoir s'il faut rejeter l'hypothèse d'indépendance de deux variables aléatoires discrètes X et Y.",true,
 "Le cours classe le χ² d'indépendance parmi les tests non paramétriques.");
R1('p9',"Au seuil de 5 %, la valeur-p observée vaut 0,03. Quelle décision prend-on selon la règle usuelle ?",
 ["Rejeter H₀ au seuil de 5 %","Ne pas rejeter H₀ au seuil de 5 %","Conclure que H₁ est certainement vraie","Conclure que H₀ a une probabilité de 3 % d'être vraie"],"p = 0,03 < 0,05 ⇒ rejet de H₀ (avec un risque α de se tromper).");
VF('p9',"Dans un test statistique, on commet une erreur de deuxième espèce lorsqu'on décide à tort de garder l'hypothèse nulle H₀ alors que c'est l'hypothèse alternative H₁ qui est vraie.",true,
 "Erreur de 2ᵉ espèce = conserver H₀ à tort, de probabilité β.");
VF('p5',"L'opération de centrage d'une variable aléatoire X consiste à lui soustraire sa moyenne E(X) pour obtenir une nouvelle variable X_c = X − E(X) telle que E(X_c) = 0.",true,"Linéarité de l'espérance.");
VF('p5',"Le coefficient de corrélation linéaire de Pearson r entre deux variables aléatoires X et Y est tel que 0 ≤ r ≤ 1.",false,"−1 ≤ r ≤ 1 : il est négatif pour une liaison décroissante.");
R1('p7',"Dans R, par défaut, quelle commande calcule l'écart-type empirique corrigé du vecteur x ?",
 ["sd(x)","var(x)","mean(abs(x))","sqrt(mean(x^2))"],"sd divise par n − 1 ; var donne la variance (corrigée), pas l'écart-type.");
RM('p9',"À propos d'un test d'hypothèse de niveau α, quelles affirmations sont vraies ? (plusieurs réponses)",
 ["La décision dépend d'une règle fixée avant l'observation des données","α est la probabilité maximale de rejeter H₀ alors qu'elle est vraie","H₀ est l'hypothèse nulle soumise au test","Une petite valeur-p prouve que H₀ est vraie"],[0,1,2],
 "Une petite valeur-p va contre H₀ ; aucune valeur-p ne « prouve » une hypothèse.");
R1('p9',"Dans R, on veut tester si la moyenne d'un échantillon x est égale à μ₀ = 10. Quelle commande convient pour un test t à un échantillon ?",
 ["t.test(x, mu = 10)","var.test(x, mu = 10)","chisq.test(x, mu = 10)","cor.test(x, mu = 10)"],"Argument mu = valeur de H₀.");
RM('p9',"Quelles affirmations décrivent correctement les erreurs d'un test ? (plusieurs réponses)",
 ["L'erreur de deuxième espèce consiste à ne pas rejeter H₀ alors qu'elle est fausse","La puissance est la probabilité de rejeter H₀ lorsque H₁ est vraie","L'erreur de première espèce consiste à rejeter H₀ alors qu'elle est vraie","Le niveau α est la probabilité de l'erreur de deuxième espèce"],[0,1,2],
 "α = risque de 1ʳᵉ espèce ; β = risque de 2ᵉ espèce ; puissance = 1 − β.");
VF('p9',"Le test de normalité est un test paramétrique qui permet de savoir s'il faut rejeter ou pas l'hypothèse que la loi mère suit une loi normale.",false,
 "Le cours classe le test de normalité (Shapiro-Wilk) parmi les tests NON paramétriques : il ne porte pas sur un paramètre d'une loi connue.");
RM('p9',"Lorsque le résultat d'un test statistique est significatif, alors… (plusieurs réponses)",
 ["on doit rejeter l'hypothèse nulle H₀","en rejetant H₀ on court un risque de première espèce","c'est que la variable de décision observée est dans la zone critique","on doit garder l'hypothèse nulle H₀","alors la puissance du test vaut β"],[0,1,2],
 "Significatif = valeur dans la zone de rejet W ⇒ on rejette H₀, avec le risque α.");
R1('p7',"Un estimateur θ̂ d'un paramètre θ est sans biais si…",
 ["E(θ̂) = θ","E(θ̂) = 0","Var(θ̂) = 0","θ̂ = θ pour chaque échantillon"],"Le biais vaut E(θ̂) − θ.");
R1('p7',"Pour un échantillon x₁, …, xₙ, quelle expression donne la variance empirique corrigée utilisée pour estimer sans biais la variance d'une population ?",
 ["(1/(n − 1)) Σ (xᵢ − x̄)²","(1/n) Σ (xᵢ − x̄)²","(1/(n − 1)) Σ xᵢ²","Σ (xᵢ − x̄)²"],"On divise par n − 1.");

// ================= TD5 : chapitre =================
S.chapters.push({ id:'p17', title:'TD5 · Régression sous R', sub:'lm, summary, résidus, Shapiro, régression multiple, polynomiale', html:`
<p class="lead">Le TD5 met en pratique le chapitre <b>Régression linéaire</b> : il fait partie du 3ᵉ QCM. Il faut savoir lire la sortie de <code>summary(lm(...))</code> et connaître les commandes R.</p>
<h3>Exercice 1 · Modèle linéaire (bignones : masse en fonction de la taille)</h3>
<pre><code>library(BioStatR)
bignones &lt;- subset(Mesures, Mesures$espece == "bignone")   # 70 fruits
plot(bignones$taille, bignones$masse)
model &lt;- lm(masse ~ taille, data = bignones)                 # Y ~ X : masse expliquée par taille
summary(model)</code></pre>
<p><b>Lire summary(model)</b> :</p>
<div class="tablewrap"><table><thead><tr><th>Ligne de la sortie</th><th>Ce que c'est</th></tr></thead><tbody>
<tr><td><code>(Intercept)</code> Estimate</td><td>β̂₀, l'ordonnée à l'origine</td></tr>
<tr><td><code>taille</code> Estimate</td><td>β̂₁, la pente : variation de masse quand la taille augmente de 1</td></tr>
<tr><td>Std. Error</td><td>écart-type estimé du coefficient, ŝ(β̂)</td></tr>
<tr><td>t value</td><td>Estimate / Std. Error : statistique du test H₀ « coefficient = 0 », Student à n − 2 ddl</td></tr>
<tr><td>Pr(&gt;|t|)</td><td>p-value de ce test : &lt; 0,05 ⇒ coefficient significatif (étoiles *, **, ***)</td></tr>
<tr><td>Residual standard error</td><td>s_R = √(SCR / (n − 2)), « on 68 degrees of freedom » pour n = 70</td></tr>
<tr><td>Multiple R-squared</td><td>R² = SCE / SCT = r² en régression simple</td></tr>
<tr><td>Adjusted R-squared</td><td>R² pénalisé par le nombre de variables (pour comparer des modèles)</td></tr>
<tr><td>F-statistic, p-value</td><td>test global H₀ « tous les coefficients (sauf β₀) sont nuls »</td></tr>
</tbody></table></div>
<p><b>Question 3 · Interprétation</b> :</p>
<ul>
<li><b>Équation de la droite</b> : masse = β̂₀ + β̂₁ × taille, avec les deux valeurs de la colonne Estimate.</li>
<li><b>Centre de gravité</b> : vérifier que β̂₀ + β̂₁ × mean(taille) = mean(masse), car β̂₀ = ȳ − β̂₁ x̄.</li>
<li><b>Formules du cours</b> : <code>b1 &lt;- cov(taille, masse) / var(taille)</code> ; <code>b0 &lt;- mean(masse) - b1 * mean(taille)</code>. (cov et var de R divisent toutes deux par n − 1 : le rapport est le même qu'avec 1/n.)</li>
<li><b>R²</b> : <code>cor(taille, masse)^2</code>, identique au « Multiple R-squared ».</li>
</ul>
<p><b>Question 4 · Normalité des résidus</b> :</p>
<pre><code>res &lt;- residuals(model)
shapiro.test(res)        # H0 : les résidus suivent une loi normale</code></pre>
<p>Si la p-value est <b>&gt; 0,05</b>, on conserve H₀ : la normalité des résidus est acceptable, on est dans les conditions du modèle linéaire gaussien (tests et IC valides). Si elle est <b>&lt; 0,05</b>, on rejette la normalité : les tests sur les coefficients sont moins fiables. Dans le TD, les résidus sont plus grands aux extrémités (valeurs prédites basses et hautes), ce qui annonce le modèle polynomial de l'exercice 3.</p>
<p><b>Questions 5 et 6 · Visualiser</b> : <code>plot(model, which = 1)</code> trace résidus contre valeurs ajustées (on veut un nuage sans forme). <code>abline(model)</code> trace la droite ; <code>segments(taille, masse, taille, fitted(model))</code> dessine chaque résidu (écart vertical entre le point et la droite) ; <code>fitted(model)</code> = valeurs prédites ŷᵢ.</p>

<h3>Exercice 2 · Régression multiple (notes du TD4)</h3>
<pre><code>notes.lm &lt;- lm(Moyenne ~ . - UE1 - UE2 - UE3, data = notes)   # "." = toutes les autres colonnes
summary(notes.lm)</code></pre>
<ul>
<li><code>Moyenne ~ .</code> utilise toutes les autres variables ; <code>- UE1 - UE2 - UE3</code> les retire : on explique la moyenne par les <b>15 matières</b>.</li>
<li><b>Qualité</b> : Multiple R² et surtout <b>Adjusted R²</b> (beaucoup de variables), plus la p-value du test F global.</li>
<li><b>Résidus</b> : <code>residuals(notes.lm)</code>, résumés en haut de la sortie (Min, 1Q, Median, 3Q, Max).</li>
<li><b>Variables les plus significatives</b> : les plus petites p-values Pr(&gt;|t|), avec le plus d'étoiles.</li>
<li><b>Coefficients et IC à 95 %</b> : <code>coef(notes.lm)</code> et <code>confint(notes.lm, level = 0.95)</code> ; IC = β̂ ± t(n − p − 1) × ŝ(β̂). Un IC qui contient 0 ⇔ coefficient non significatif.</li>
<li><b>Prédiction</b> : <code>predict(modele, newdata = data.frame(UE1 = 12, UE2 = 10, UE3 = 6))</code>. Attention : le modèle ci-dessus <b>n'utilise pas</b> UE1, UE2, UE3. Pour prédire à partir des UE, il faut le modèle <code>lm(Moyenne ~ UE1 + UE2 + UE3, data = notes)</code>. Comme la moyenne est calculée à partir des UE (moyenne pondérée), ce modèle a un R² presque égal à 1.</li>
<li><b>Diagnostic</b> : <code>par(mfrow = c(2, 2)); plot(notes.lm)</code> donne 4 graphiques : résidus vs ajustés (pas de forme), Q-Q plot normal (points sur la droite = normalité), Scale-Location (variance constante), résidus vs leverage (points influents, distance de Cook).</li>
<li><code>check_model(notes.lm)</code> (package <b>performance</b>) : tous les diagnostics d'un coup (linéarité, homogénéité de la variance, colinéarité VIF, observations influentes, normalité).</li>
<li><code>shapiro.test(residuals(notes.lm))</code> : normalité des résidus.</li>
</ul>

<h3>Exercice 3 · Régression polynomiale (degré 2)</h3>
<pre><code>model2 &lt;- lm(masse ~ taille + I(taille^2), data = bignones)
summary(model2)
shapiro.test(residuals(model2))</code></pre>
<ul>
<li><code>I(taille^2)</code> : le <b>I()</b> est obligatoire, sinon <code>^</code> est lu comme un opérateur de formule et non comme un carré.</li>
<li>Le modèle reste <b>linéaire en ses paramètres</b> (masse = β₀ + β₁ taille + β₂ taille²) : on l'estime toujours par moindres carrés avec lm.</li>
<li>La courbe : tracer <code>fitted(model2)</code> en fonction de <code>sort(taille)</code> (avec <code>[order(taille)]</code>) pour relier les points dans l'ordre.</li>
<li>Question 3 : la p-value de Shapiro sur les nouveaux résidus doit être &gt; 0,05 : la normalité est alors retenue au niveau 5 %, contrairement au modèle de degré 1.</li>
<li>Pour comparer les deux modèles : Adjusted R² plus grand, et la p-value du coefficient de <code>I(taille^2)</code> (significatif ⇒ le terme de degré 2 est utile). Aussi <code>anova(model, model2)</code>.</li>
</ul>
<div class="def">Les valeurs numériques dépendent du jeu de données BioStatR : lance les commandes dans R pour les obtenir. Le QCM porte sur la lecture de la sortie et le sens des commandes.</div>
` });
const td = S.parts.find(p => p.id === 'qcm3'); if (td && !td.chapters.includes('p17')) td.chapters.push('p17');
SIMPLE.p17 = `<p class="lead">Le TD5 fait des régressions avec R : <b>lm(Y ~ X)</b> calcule la droite, <b>summary</b> donne les coefficients, leurs tests et le R², <b>shapiro.test(residuals(model))</b> vérifie que les résidus sont normaux.</p><p>Si les résidus sont grands aux extrémités, on ajoute un terme <b>I(taille^2)</b> : régression polynomiale.</p>`;

// ================= TD5 : questions (comptent aussi dans l'entraînement partie 3) =================
const T = (q, o, e) => { Q('proba', 'p17', q, o, e); tagLast('qcm3s'); };
T("Dans R, quelle commande ajuste le modèle linéaire de la masse en fonction de la taille ?",
 ["lm(masse ~ taille, data = bignones)","lm(taille ~ masse, data = bignones)","cor(masse ~ taille)","t.test(masse ~ taille)"],"Y ~ X : la variable expliquée est à gauche du ~.");
T("Dans summary(lm(...)), la colonne « t value » d'un coefficient est égale à…",
 ["Estimate / Std. Error, statistique du test H₀ « coefficient nul »","Estimate × Std. Error","1 − Pr(>|t|)","le coefficient de corrélation r"],"Sous H₀, elle suit une loi de Student à n − p − 1 ddl (n − 2 en simple).");
T("Une ligne de summary indique Pr(>|t|) = 2e−16 *** pour la variable taille. Que conclut-on ?",
 ["Le coefficient de taille est significativement non nul : la taille a un effet sur la masse.","La taille n'a aucun effet sur la masse.","Le modèle est parfait (R² = 1).","Les résidus suivent une loi normale."],"p-value minuscule ⇒ rejet de H₀ « β₁ = 0 ».");
T("En régression linéaire simple, le « Multiple R-squared » de summary est égal à…",
 ["cor(taille, masse)^2","cor(taille, masse)","1 − cor(taille, masse)","var(masse) / var(taille)"],"R² = r² en régression simple.");
T("Pour 70 bignones, « Residual standard error: … on … degrees of freedom » affiche combien de degrés de liberté ?",
 ["68","70","69","2"],"n − 2 = 68 (deux paramètres estimés : β₀ et β₁).");
T("Comment vérifier dans R que la droite passe par le centre de gravité du nuage ?",
 ["coef(model)[1] + coef(model)[2] * mean(taille) est égal à mean(masse)","coef(model)[1] vaut 0","mean(residuals(model)) vaut 1","cor(taille, masse) vaut 1"],"β̂₀ = ȳ − β̂₁ x̄ ⇔ ȳ = β̂₀ + β̂₁ x̄.");
T("Comment retrouver la pente β̂₁ avec les formules du cours dans R ?",
 ["cov(taille, masse) / var(taille)","cov(taille, masse) / var(masse)","cor(taille, masse) / sd(taille)","var(taille) / cov(taille, masse)"],"Le facteur n − 1 de cov et var se simplifie.");
T("Quelle commande teste la normalité des résidus du modèle ?",
 ["shapiro.test(residuals(model))","t.test(residuals(model))","chisq.test(residuals(model))","cor.test(residuals(model))"],"Test de Shapiro-Wilk, H₀ : normalité.");
T("shapiro.test(residuals(model)) donne p-value = 0,012. Au seuil de 5 %…",
 ["…on rejette la normalité des résidus : les conditions du modèle linéaire gaussien ne sont pas bien vérifiées.","…on conserve la normalité des résidus.","…le coefficient de taille est nul.","…le R² vaut 0,012."],"0,012 < 0,05 ⇒ rejet de H₀ « résidus normaux ».");
T("shapiro.test sur les résidus du modèle polynomial donne p-value = 0,41. Que conclut-on ?",
 ["On ne rejette pas la normalité au seuil de 5 % : l'hypothèse de normalité des résidus peut être retenue.","On rejette la normalité.","Le terme en taille² est inutile.","Le modèle polynomial est faux."],"0,41 > 0,05 ⇒ on conserve H₀.");
T("Que représente fitted(model) ?",
 ["Les valeurs prédites ŷᵢ = β̂₀ + β̂₁ xᵢ","Les résidus yᵢ − ŷᵢ","Les coefficients β̂₀ et β̂₁","Les p-values des tests"],"residuals(model) = masse − fitted(model).");
T("Dans le graphique de l'exercice 1, que dessine segments(taille, masse, taille, fitted(model)) ?",
 ["Chaque résidu, comme un segment vertical entre le point observé et la droite","La droite de régression","Les intervalles de confiance","Le cercle des corrélations"],"Les moindres carrés minimisent la somme des carrés de ces segments.");
T("plot(model, which = 1) trace les résidus en fonction des valeurs ajustées. Que veut-on voir ?",
 ["Un nuage sans forme particulière autour de 0 (pas de courbure, variance constante)","Une droite parfaite de pente 1","Une parabole","Tous les points sur l'axe des abscisses exactement"],"Une courbure (résidus grands aux extrémités) suggère un modèle non linéaire, d'où le polynôme.");
T("Pourquoi écrit-on I(taille^2) dans lm(masse ~ taille + I(taille^2)) ?",
 ["Pour que ^ soit le carré arithmétique et non un opérateur de formule","Pour inverser la taille","Pour imposer un coefficient égal à 1","Pour enlever la constante du modèle"],"Dans une formule R, ^ a un autre sens (interactions) : I() protège le calcul.");
T("Le modèle masse = β₀ + β₁ taille + β₂ taille² est-il un modèle linéaire ?",
 ["Oui : il est linéaire en ses paramètres β, on l'estime par moindres carrés avec lm.","Non : il faut une descente de gradient obligatoirement.","Non : lm ne peut pas l'estimer.","Oui, mais seulement si β₂ = 0."],"« Linéaire » porte sur les paramètres, pas sur la variable taille.");
T("Dans lm(Moyenne ~ . - UE1 - UE2 - UE3, data = notes), que signifie la formule ?",
 ["Moyenne est expliquée par toutes les autres colonnes sauf UE1, UE2 et UE3","Moyenne est expliquée par UE1, UE2 et UE3 seulement","On soustrait les UE de la moyenne","On fait une ACP sans les UE"],"Le point = toutes les autres variables ; le signe − en retire.");
T("Avec beaucoup de variables explicatives, quel indicateur de qualité faut-il regarder plutôt que le R² simple ?",
 ["L'Adjusted R-squared, qui pénalise le nombre de variables","La Std. Error de la constante","La médiane des résidus","Le nombre d'étoiles de l'Intercept"],"Le R² augmente toujours quand on ajoute une variable, même inutile.");
T("Quelle commande donne les intervalles de confiance à 95 % des coefficients ?",
 ["confint(notes.lm, level = 0.95)","t.test(notes.lm)$conf.int","summary(notes.lm)$r.squared","predict(notes.lm, level = 0.95)"],"IC = β̂ ± t × ŝ(β̂) ; s'il contient 0, le coefficient n'est pas significatif.");
T("Quelle commande prédit la moyenne d'un étudiant ayant UE1 = 12, UE2 = 10, UE3 = 6 ?",
 ["predict(m, newdata = data.frame(UE1 = 12, UE2 = 10, UE3 = 6)) avec m <- lm(Moyenne ~ UE1 + UE2 + UE3, data = notes)","predict(m, 12, 10, 6)","lm(Moyenne ~ 12 + 10 + 6)","fitted(m)[c(12, 10, 6)]"],"newdata doit contenir les variables utilisées par le modèle, avec les mêmes noms.");
T("Que fait check_model() de la librairie performance ?",
 ["Il affiche d'un coup les diagnostics de la régression : linéarité, homogénéité de la variance, colinéarité, points influents, normalité des résidus","Il calcule une ACP","Il ajuste un modèle polynomial","Il teste l'indépendance par le χ²"],"Même rôle que par(mfrow = c(2,2)); plot(model), en plus complet.");
T("Dans par(mfrow = c(2,2)); plot(notes.lm), que vérifie le graphique « Normal Q-Q » ?",
 ["La normalité des résidus : les points doivent suivre la droite","L'indépendance des variables explicatives","La linéarité entre deux variables explicatives","Le nombre de valeurs propres à garder"],"Points éloignés de la droite aux extrémités ⇒ écart à la normalité.");
})();
