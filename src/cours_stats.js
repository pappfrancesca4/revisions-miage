// Statistiques inférentielles (L. Donati, Maths4ML 2) — chapitres ajoutés à la matière Proba
(function(){
const S = SUBJECTS.find(s => s.id === 'proba');
S.name = 'Outils mathématiques';
S.short = 'Maths';
S.parts = [
  { id:'qcm1', label:'1er QCM · Probabilités', chapters:['p1','p2','p3','p4','p5'], blanc:'QCM blanc' },
  { id:'qcm2', label:'2ᵉ QCM · Statistiques inférentielles', chapters:['p6','p7','p8','p9'], blanc:'QCM blanc' },
];
S.focus = S.parts[1];
S.chapters.push(
{ id:'p6', title:'Échantillonnage', sub:'Sondage, échantillon probabiliste, loi mère', html:`
<p class="lead">On ne peut presque jamais mesurer toute la population. On mesure un <b>échantillon</b> et on se demande : quel lien avec la population ? que peut-on en déduire ? avec quelle certitude ? C'est l'objet des <b>statistiques inférentielles</b>.</p>
<h3>1. Ce qu'on va modéliser (4 notions)</h3>
<ol><li>ce qu'est un <b>sondage</b></li><li>ce qu'est un <b>échantillon probabiliste</b></li><li>ce qu'est un <b>bon estimateur</b></li><li>ce qu'est un <b>intervalle de confiance</b></li></ol>
<h3>2. Échantillonnage</h3>
<div class="def"><b>Échantillonnage</b> (ou sondage) d'un caractère sur une population : choisir un échantillon et étudier ce caractère sur cet échantillon. Avec un échantillon de taille n, on obtient une liste de valeurs <b>(x₁, x₂, …, xₙ) ∈ ℝⁿ</b>.</div>
<div class="def"><b>Modèle</b> : choisir un échantillon de taille n = un <b>tirage au sort avec remise</b> de n individus, chacun ayant la <b>même probabilité</b> d'être choisi.<br>L'univers est l'ensemble des n-uplets d'individus : <b>Ω = Eⁿ</b> (E = population totale).</div>
<p>Conséquence : l'échantillon est <b>représentatif</b>, et les mesures sont <b>indépendantes</b> entre elles.</p>
<h3>3. L'échantillon probabiliste</h3>
<p>La mesure du caractère sur l'échantillon est modélisée par n variables aléatoires X₁, …, Xₙ : Xᵢ(e) = valeur du caractère sur le i-ème individu de l'échantillon e.</p>
<div class="def">Le vecteur aléatoire <b>X = (X₁, X₂, …, Xₙ)</b> est l'<b>échantillon probabiliste</b> :<br>
• chaque Xᵢ est une v.a. réelle définie sur Ω ;<br>
• les Xᵢ sont <b>deux à deux indépendantes</b> ;<br>
• les Xᵢ ont <b>toutes la même loi</b>, appelée <b>loi mère</b>.</div>
<p>La loi mère est en général <b>inconnue</b> : le but des stats inférentielles est d'en savoir plus grâce aux sondages.</p>
<div class="def"><b>Réalisation</b> : pour un échantillon concret e, X(e) = (x₁, …, xₙ) est une <b>réalisation</b> de X. Les xᵢ sont des <b>nombres</b>, les Xᵢ sont des <b>variables aléatoires</b>.</div>
<div class="trap"><b>Piège</b> : ne pas confondre X̄ (variable aléatoire, l'estimateur) et mₑ (un nombre, la moyenne calculée sur un échantillon précis).</div>
`},
{ id:'p7', title:'Estimateurs', sub:'Sans biais, convergent, moyenne, variance, proportion, moments, vraisemblance', html:`
<h3>1. Estimer l'espérance</h3>
<p>Sur un échantillon e, la <b>moyenne empirique</b> est mₑ = (1/n) Σ xᵢ. On pose la v.a. <b>X̄ = (1/n) Σ Xᵢ</b> : mₑ = X̄(e) est une réalisation de X̄.</p>
<div class="def"><b>X̄ est un estimateur</b> du paramètre m ; <b>mₑ est une estimation ponctuelle</b> de m.<br>Un estimateur est une <b>variable aléatoire fonction des Xᵢ</b> de l'échantillon probabiliste.</div>
<div class="formula">E(X̄) = m<br>Var(X̄) = σ²/n &nbsp;&nbsp;donc&nbsp;&nbsp; σ(X̄) = σ/√n</div>
<ul><li>E(X̄) = m : X̄ est <b>sans biais</b> (les estimations sont centrées autour de m).</li><li>σ(X̄) = σ/√n → 0 : plus n est grand, plus les estimations sont proches de m.</li></ul>
<h3>2. Estimateur convergent</h3>
<div class="def">B = B(X₁, …, Xₙ) est un <b>estimateur convergent</b> du paramètre θ si :<br><b>1. E(B) = θ</b> (sans biais) &nbsp; et &nbsp; <b>2. Var(B) → 0 quand n → ∞</b>.</div>
<p>Alors θ̂ = B(x₁, …, xₙ) est une bonne estimation de θ, d'autant meilleure que n est grand.</p>
<h3>3. Estimer la variance</h3>
<div class="def">L'estimateur empirique <b>V′ = (1/n) Σ (Xᵢ − X̄)²</b> est <b>biaisé</b> : <b>E(V′) = σ² (n−1)/n ≠ σ²</b>.<br>L'estimateur <b>V = n/(n−1) · V′ = (1/(n−1)) Σ (Xᵢ − X̄)²</b> est <b>sans biais et convergent</b> pour σ².</div>
<div class="formula">σ̂² = σₑ² · n/(n−1) &nbsp;&nbsp;&nbsp; σ̂ = σₑ · √(n/(n−1))</div>
<div class="ex">Variance mesurée σₑ² = 8 sur n = 5 valeurs → σ̂² = 8 × 5/4 = <b>10</b>.</div>
<div class="trap"><b>Piège</b> : pour estimer la variance de la population, on divise par <b>n − 1</b>, pas par n.</div>
<h3>4. Estimer une proportion</h3>
<p>Chaque Xᵢ suit une <b>Bernoulli(p)</b> (1 si l'individu a la caractéristique). Σ Xᵢ ~ B(n, p), donc X̄ a pour espérance <b>p</b> et variance <b>p(1−p)/n</b> : X̄ est un estimateur convergent de p.</p>
<div class="formula">p̂ = (x₁ + … + xₙ)/n = k/n &nbsp;&nbsp;(k = nombre d'individus qui ont la caractéristique)</div>
<h3>5. Trouver un estimateur : 2 méthodes</h3>
<div class="def"><b>Méthode des moments</b> : chercher le moment de la loi mère dont la formule fait intervenir θ, et le calculer sur l'échantillon.<br>Exemple : Xᵢ uniforme sur ]−θ, θ[ : m₁ = 0, m₂ = E(Xᵢ²) = θ²/3, donc <b>B = (3/n) Σ Xᵢ²</b> estime θ² sans biais.</div>
<div class="def"><b>Maximum de vraisemblance</b> : on considère que les valeurs observées sont les plus probables.<br>1. Fonction de vraisemblance <b>L(θ, x₁, …, xₙ) = P(X₁ = x₁) · … · P(Xₙ = xₙ)</b><br>2. On cherche θ̂ qui <b>maximise L</b> (estimation de maximum de vraisemblance)<br>3. Θ = f(X₁, …, Xₙ) est l'<b>estimateur de maximum de vraisemblance (EMV)</b>.</div>
`},
{ id:'p8', title:'Intervalles de confiance', sub:'Moyenne (σ connu / inconnu), variance, proportion', html:`
<div class="def"><b>Intervalle de confiance</b> de θ au risque α : une fourchette <b>[θ₁ ; θ₂]</b> telle que <b>P(B ∈ [θ₁ ; θ₂]) = 1 − α</b>.<br>Typiquement <b>α = 0,01 ou 0,05</b> ; 1 − α est le <b>niveau de confiance</b>.</div>
<h3>1. Moyenne, σ connu (loi normale)</h3>
<p>Par le <b>TCL</b>, si n est grand, X̄ ≈ N(m, σ/√n). Donc U = (X̄ − m)/(σ/√n) ~ N(0, 1).</p>
<div class="formula">[ mₑ − t·σ/√n ; mₑ + t·σ/√n ] &nbsp;&nbsp; avec t = F⁻¹(1 − α/2)</div>
<div class="tablewrap"><table class="laws"><tr><th>α</th><td>0,01</td><td>0,05</td><td>0,10</td></tr><tr><th>t</th><td>2,58</td><td>1,96</td><td>1,645</td></tr></table></div>
<p>T₁ = X̄ − tσ/√n et T₂ = X̄ + tσ/√n (variables aléatoires) forment l'<b>intervalle de fluctuation</b> ; évaluées sur un échantillon concret, elles donnent l'<b>intervalle de confiance</b>.</p>
<div class="ex">n = 100, mₑ = 50, σ = 10, α = 5 % : σ/√n = 1, IC = [50 − 1,96 ; 50 + 1,96] = <b>[48,04 ; 51,96]</b>.</div>
<h3>2. Théorème de Fisher (loi mère normale N(m, σ))</h3>
<ol><li>X̄ est un estimateur convergent de m</li><li>S = √V est un estimateur de σ</li><li><b>Q = (n−1)V/σ² suit un χ² à n − 1 degrés de liberté</b></li><li><b>T = (X̄ − m)/(S/√n) suit une loi de Student à n − 1 degrés de liberté</b></li></ol>
<h3>3. Moyenne, σ inconnu</h3>
<div class="formula">[ mₑ − t·σ̂/√n ; mₑ + t·σ̂/√n ] &nbsp;&nbsp; t = quantile de Student à n − 1 ddl</div>
<p>Par rapport au cas σ connu : on utilise <b>Student</b> au lieu de N(0,1), <b>σ̂</b> (écart-type corrigé) au lieu de σ, et il faut vérifier que la loi mère est <b>approximativement normale</b>.</p>
<h3>4. Variance</h3>
<p>Avec Q = (n−1)V/σ² ~ χ², on cherche k₁, k₂ tels que P(k₁ ≤ Q ≤ k₂) = 1 − α (souvent F(k₁) = α/2 et F(k₂) = 1 − α/2) :</p>
<div class="formula">[ (n−1)σ̂²/k₂ ; (n−1)σ̂²/k₁ ]</div>
<div class="note-block">Le diaporama écrit ici « χ² à n degrés de liberté », alors que le théorème de Fisher (diapo 29) donne <b>n − 1</b> quand la moyenne est estimée. Retiens n − 1 ; si le QCM ne propose que « n », c'est la version du diaporama.</div>
<h3>5. Proportion (méthode de Wald)</h3>
<p>Par <b>De Moivre-Laplace</b>, X̄ ≈ N(p, √(p(1−p))/√n). La méthode de Wald remplace l'écart-type inconnu par son estimation corrigée σ̂ = √(p̂(1−p̂))/√(n−1).</p>
<div class="formula">[ p̂ − t·√(p̂(1−p̂))/√(n−1) ; p̂ + t·√(p̂(1−p̂))/√(n−1) ] &nbsp;&nbsp; avec n &gt; 30, p̂ = k/n</div>
<div class="ex">n = 400, k = 100 : p̂ = 0,25. √(0,25 × 0,75)/√399 ≈ 0,0217. À 95 % : 1,96 × 0,0217 ≈ 0,042, IC ≈ <b>[0,21 ; 0,29]</b>.</div>
<div class="trap"><b>Pièges</b> : diviser par <b>√n</b> (pas n) ; t = 1,96 pour 95 % (pas 1,645, qui sert au risque 10 % bilatéral) ; plus α est petit, plus l'intervalle est <b>large</b>.</div>
`},
{ id:'p9', title:'Tests statistiques', sub:'H0/H1, risques α et β, puissance, tests paramétriques, χ²', html:`
<div class="def"><b>Test statistique</b> : procédure qui permet de <b>trancher entre deux hypothèses</b> à partir d'un échantillon, en <b>quantifiant le risque</b> de la décision.</div>
<p>Exemples d'hypothèses : la moyenne vaut m ; deux caractères sont indépendants ; la loi mère est normale ; la proportion vaut p.</p>
<h3>1. Deux types de tests</h3>
<ul><li><b>Paramétriques</b> : la forme de la loi mère est connue, un paramètre est inconnu ; l'hypothèse porte sur ce paramètre.</li><li><b>Non paramétriques</b> : aucune supposition préalable (test de normalité, test d'indépendance).</li></ul>
<h3>2. Hypothèses</h3>
<div class="def"><b>H₀ = hypothèse nulle</b> (rôle prépondérant), <b>H₁ = hypothèse alternative</b>. Une seule est vraie. On raisonne en <b>supposant H₀ vraie</b> (probabilité conditionnelle).</div>
<p>Exemples : H₀ : μ = μ₀ contre H₁ : μ ≠ μ₀ (ou μ &gt; μ₀) ; H₀ : σ = σ₀ ; H₀ : « X et Y sont indépendantes ».</p>
<h3>3. Risques et puissance</h3>
<div class="tablewrap"><table class="laws">
<tr><th></th><th>H₀ vraie</th><th>H₁ vraie</th></tr>
<tr><th>On décide H₀</th><td>bonne décision</td><td>erreur de 2ᵉ espèce (β)</td></tr>
<tr><th>On décide H₁</th><td>erreur de 1ʳᵉ espèce (α)</td><td>bonne décision : puissance 1 − β</td></tr></table></div>
<div class="formula">α = P(décider H₁ | H₀ vraie) &nbsp;(5 % ou 1 %)<br>β = P(décider H₀ | H₁ vraie)<br>Puissance = 1 − β = P(décider H₁ | H₁ vraie) &nbsp;(exigée ≥ 80 %)</div>
<p>On ne peut pas rendre α et β petits en même temps : <b>plus α est petit, plus β est grand</b>.</p>
<h3>4. Vocabulaire</h3>
<ul>
<li><b>Variable de décision</b> : v.a. dont on connaît la loi quand H₀ est vraie.</li>
<li><b>Région critique / zone de rejet W</b> : valeurs qui conduisent à rejeter H₀. P(X ∈ W | H₀ vraie) = α. La <b>région d'acceptation</b> est son complémentaire.</li>
<li><b>Bilatéral</b> : on regarde l'écart dans les deux sens, zone de rejet symétrique (tests sur la moyenne). <b>Unilatéral</b> : comparaison à un seuil, zone de rejet d'un seul côté (test du χ² d'indépendance).</li>
</ul>
<h3>5. Les 5 étapes d'un test</h3>
<ol><li>Choisir H₀ et H₁</li><li>Déterminer la variable de décision</li><li>Calculer la région critique W selon α (bilatéral ou unilatéral ?)</li><li>Calculer la valeur observée sur l'échantillon</li><li>Conclure : valeur dans W → test <b>significatif</b>, on <b>rejette H₀</b> (risque α) ; sinon test <b>non significatif</b>, on <b>conserve H₀</b> par défaut (risque β, en général inconnu)</li></ol>
<h3>6. Tests paramétriques</h3>
<div class="def"><b>Espérance, σ connu (z-test)</b> : Z = (X̄ − μ₀)/(σ/√n) ~ N(0, 1) sous H₀. Rejet si |z| ≥ t, avec F(t) = 1 − α/2 (t = 1,96 à 5 %). Unilatéral H₁ : μ &gt; μ₀ → W = [t ; +∞[ avec P(Z &gt; t) = α. En R : <code>z.test</code> (TeachingDemos).</div>
<div class="def"><b>Test de Student, σ inconnu</b> : T = (X̄ − μ₀)/(S/√n) ~ <b>St(n − 1)</b> sous H₀. Rejet si |t_obs| ≥ t.</div>
<div class="def"><b>Variance, μ connue</b> : χ² = nV/σ₀² ~ <b>χ²(n)</b> sous H₀. Rejet si la valeur sort de ]t₁ ; t₂[ (quantiles α/2 et 1 − α/2).</div>
<div class="ex">μ₀ = 100, σ = 15, n = 36, moyenne observée 105 : z = 5/(15/6) = <b>2</b>. À 5 % : 2 ≥ 1,96, on rejette H₀. À 1 % : 2 &lt; 2,58, on conserve H₀.</div>
<h3>7. Tests non paramétriques</h3>
<ul>
<li><b>Test de normalité</b> : les tests paramétriques supposent une loi mère normale, il faut le vérifier. <code>qqnorm</code> trace les quantiles de l'échantillon contre ceux d'une normale : <b>points alignés sur la diagonale ⇒ normale</b>. <b>Shapiro-Wilk</b> (<code>shapiro.test</code>) : H₀ « X suit une loi normale » ; on rejette H₀ seulement si la <b>p-value &lt; α</b>.</li>
<li><b>Test du χ² d'indépendance</b> (<code>chisq.test</code>) : H₀ « X et Y indépendantes ». Effectifs théoriques n′ᵢⱼ = nᵢ• n•ⱼ / n.
<div class="formula">Δ = Σᵢ Σⱼ (nᵢⱼ − n′ᵢⱼ)² / n′ᵢⱼ &nbsp;~ χ²((k − 1)(l − 1)) sous H₀</div>
Test <b>unilatéral</b> : W = [t ; +∞[ avec P(Δ ≥ t) = α. Si Δ observé ≥ t, on rejette l'indépendance.</li>
<li>Autres : test d'<b>adéquation</b> (sur la loi mère), de <b>comparaison d'échantillons</b> (même population ?), de <b>proportion</b> (p = p₀ ?).</li>
</ul>
<div class="note-block">Le diaporama écrit pour le test de variance « P(|χ²| ≥ t₂) = 1 − α/2 » : il faut lire P(χ² ≤ t₂) = 1 − α/2 (t₂ est le quantile 1 − α/2).</div>
`}
);

SIMPLE.p6 = `
<p class="lead">Imagine que tu veux connaître la taille moyenne des étudiants de France. Impossible de mesurer tout le monde : tu en mesures 100 au hasard. Les <b>statistiques inférentielles</b>, c'est l'art de deviner la vérité sur <b>tout le monde</b> à partir de <b>quelques-uns</b>, en disant à quel point on est sûr.</p>
<h3>Le vocabulaire</h3>
<div class="dict">
<div><span>Population</span><p>Tout le monde (tous les étudiants). Ce qu'on veut connaître.</p></div>
<div><span>Échantillon / sondage</span><p>Les 100 qu'on mesure vraiment. On obtient 100 nombres (x₁, …, x₁₀₀).</p></div>
<div><span>Loi mère</span><p>La « vraie » répartition des tailles dans la population. On ne la connaît pas : c'est ce qu'on cherche.</p></div>
<div><span>Échantillon probabiliste</span><p>Le modèle mathématique : (X₁, …, Xₙ), n variables aléatoires <b>indépendantes</b> et de <b>même loi</b> (la loi mère).</p></div>
</div>
<h3>Pourquoi des variables aléatoires ?</h3>
<p>Si tu refais le sondage avec 100 autres étudiants, tu obtiens d'autres nombres. Avant de tirer au sort, la taille du 1er étudiant est donc <b>aléatoire</b> : c'est X₁. Une fois l'échantillon tiré, elle vaut un nombre précis x₁ : c'est une <b>réalisation</b>.</p>
<div class="key">Majuscule X = aléatoire (avant le tirage). Minuscule x = un nombre observé (après le tirage).</div>
<p>On modélise le choix comme un tirage <b>avec remise</b>, où chacun a la même chance : ça garantit que l'échantillon est <b>représentatif</b> et que les mesures sont <b>indépendantes</b>.</p>
`;
SIMPLE.p7 = `
<p class="lead">Un <b>estimateur</b>, c'est une <b>recette</b> pour deviner un nombre inconnu de la population à partir de l'échantillon. Exemple : pour deviner la moyenne, on prend la moyenne de l'échantillon.</p>
<h3>Estimateur ou estimation ?</h3>
<ul><li><b>Estimateur X̄</b> = la recette « fais la moyenne » : c'est une <b>variable aléatoire</b> (le résultat change selon l'échantillon).</li><li><b>Estimation mₑ</b> = le <b>nombre</b> obtenu sur ton échantillon (par exemple 172 cm).</li></ul>
<h3>Un bon estimateur, c'est quoi ?</h3>
<p>Pense à un tireur à l'arc :</p>
<ul><li><b>Sans biais</b> : en moyenne, ses flèches sont centrées sur la cible. E(B) = θ.</li><li><b>Convergent</b> : sans biais, ET plus il s'entraîne (n grand), plus ses flèches se resserrent : Var(B) → 0.</li></ul>
<p>La moyenne X̄ est un bon estimateur : centrée sur m, et son écart-type σ/√n diminue quand n grandit.</p>
<h3>Le piège du n − 1</h3>
<p>Si tu calcules la variance de l'échantillon en divisant par n, tu <b>sous-estimes</b> un peu la vraie variance (estimateur biaisé). Pour corriger, on divise par <b>n − 1</b> : σ̂² = σₑ² × n/(n − 1).</p>
<h3>Proportion</h3>
<p>Sur 200 étudiants, 50 ont un iPhone → p̂ = 50/200 = 0,25. C'est la meilleure estimation de la proportion dans la population.</p>
<h3>Deux méthodes pour inventer un estimateur</h3>
<ul><li><b>Méthode des moments</b> : on égale une formule de la loi (moyenne, moyenne des carrés…) à ce qu'on mesure sur l'échantillon.</li><li><b>Maximum de vraisemblance</b> : on choisit la valeur du paramètre qui rend <b>les données observées les plus probables</b>. On écrit L = produit des P(Xᵢ = xᵢ) et on cherche son maximum.</li></ul>
`;
SIMPLE.p8 = `
<p class="lead">Une estimation seule (« 172 cm ») est forcément un peu fausse. Un <b>intervalle de confiance</b> donne une <b>fourchette</b> : « entre 170 et 174 cm, avec 95 % de confiance ».</p>
<h3>L'idée</h3>
<p>Grâce au théorème central limite, la moyenne X̄ suit (presque) une loi normale centrée sur la vraie moyenne m, d'écart-type σ/√n. Donc 95 % du temps, X̄ tombe à moins de <b>1,96 × σ/√n</b> de m. On retourne la phrase : m est à moins de 1,96 × σ/√n de ce qu'on a mesuré.</p>
<div class="formula">IC = mesure ± t × (écart-type)/√n</div>
<div class="key">Les 3 valeurs de t à connaître : <b>95 % → 1,96</b> · <b>99 % → 2,58</b> · <b>90 % → 1,645</b>.<br>Plus tu veux être sûre, plus l'intervalle est large.</div>
<h3>Et si on ne connaît pas σ ?</h3>
<p>C'est le cas en vrai ! On le remplace par l'écart-type corrigé σ̂ de l'échantillon, et pour compenser cette incertitude en plus, on prend t dans la table de <b>Student à n − 1 degrés de liberté</b> (un peu plus grand que 1,96).</p>
<h3>Pour une proportion</h3>
<p>Même principe : p̂ ± t × √(p̂(1 − p̂)) / √(n − 1). Il faut n &gt; 30.</p>
<div class="ex">Sondage : 100 « oui » sur 400 → p̂ = 0,25, fourchette à 95 % ≈ [0,21 ; 0,29].</div>
<h3>Pour une variance</h3>
<p>On utilise la loi du <b>χ²</b> (khi-deux), car (n − 1)V/σ² suit une loi du χ². L'intervalle n'est pas symétrique.</p>
`;
SIMPLE.p9 = `
<p class="lead">Un <b>test</b>, c'est un <b>procès</b>. L'hypothèse H₀ est l'accusé, présumé innocent. On ne la rejette que si les preuves (l'échantillon) sont très fortes contre elle.</p>
<h3>Les deux hypothèses</h3>
<ul><li><b>H₀ (hypothèse nulle)</b> : « rien de spécial » (la moyenne vaut 100, les variables sont indépendantes…). On raisonne en la supposant vraie.</li><li><b>H₁ (alternative)</b> : le contraire.</li></ul>
<h3>Les deux erreurs possibles</h3>
<div class="dict">
<div><span>Erreur de 1ʳᵉ espèce (α)</span><p>Condamner un innocent : rejeter H₀ alors qu'elle est vraie. On la fixe petite : 5 % ou 1 %.</p></div>
<div><span>Erreur de 2ᵉ espèce (β)</span><p>Relâcher un coupable : garder H₀ alors que H₁ est vraie.</p></div>
<div><span>Puissance = 1 − β</span><p>La capacité à condamner un vrai coupable. On veut au moins 80 %.</p></div>
</div>
<p>On ne peut pas avoir α et β petits en même temps : être plus prudent pour ne pas condamner d'innocent (α petit) fait relâcher plus de coupables (β grand).</p>
<h3>La méthode en 5 étapes</h3>
<ol><li>Écrire H₀ et H₁.</li><li>Choisir la variable de décision (souvent un Z ou un T).</li><li>Fixer la zone de rejet selon α.</li><li>Calculer la valeur sur l'échantillon.</li><li>Si elle tombe dans la zone de rejet : on rejette H₀ (test « significatif »). Sinon on garde H₀.</li></ol>
<div class="ex">On prétend que μ = 100 (σ = 15). Sur 36 personnes on trouve 105. z = (105 − 100)/(15/√36) = 5/2,5 = 2. Comme 2 &gt; 1,96, on rejette H₀ au risque 5 %.</div>
<h3>Quel test pour quoi ?</h3>
<ul>
<li>Moyenne, σ connu → <b>test Z</b> (loi normale).</li>
<li>Moyenne, σ inconnu → <b>test de Student</b> (n − 1 ddl).</li>
<li>Variance → <b>test du χ²</b>.</li>
<li>La loi est-elle normale ? → <b>qqnorm</b> (points sur la diagonale) ou <b>Shapiro-Wilk</b> (rejet si p-value &lt; α).</li>
<li>Deux variables indépendantes ? → <b>χ² d'indépendance</b>, (k − 1)(l − 1) degrés de liberté.</li>
</ul>
<div class="key"><b>Bilatéral</b> = on regarde des deux côtés (μ ≠ μ₀). <b>Unilatéral</b> = d'un seul côté (μ &gt; μ₀, ou le χ² d'indépendance).</div>
`;
})();
