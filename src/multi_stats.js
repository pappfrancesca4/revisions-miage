// Questions difficiles à réponses multiples — 2ᵉ QCM (stats inférentielles)
// M(subject, chapitre, question, options, [indices des bonnes réponses], explication, notes par option)

// ---------- p6 Échantillonnage ----------
M('proba','p6',"(X₁, …, Xₙ) est un échantillon probabiliste. Cochez les affirmations vraies.",
 ["Chaque Xᵢ est une variable aléatoire","Les Xᵢ sont deux à deux indépendantes","Les Xᵢ suivent toutes la même loi, la loi mère","(x₁, …, xₙ) est un échantillon probabiliste","La loi mère est en général connue"],[0,1,2],
 "Échantillon probabiliste = n variables aléatoires indépendantes de même loi (la loi mère). La liste de nombres (x₁, …, xₙ) n'est qu'une réalisation, et la loi mère est justement ce qu'on ne connaît pas.",
 ["Oui : avant le tirage, la valeur est aléatoire.","Oui : c'est grâce au tirage avec remise.","Oui : c'est la définition de la loi mère.","Non : ce sont des nombres, c'est une réalisation de l'échantillon.","Non : elle est inconnue, c'est ce qu'on cherche."]);
M('proba','p6',"Dans le modèle du cours, le choix d'un échantillon de taille n dans une population E…",
 ["est un tirage au sort avec remise","donne à chaque individu la même probabilité d'être choisi","a pour univers Ω = Eⁿ","est un tirage sans remise","a pour univers Ω = E"],[0,1,2],
 "Tirage avec remise et équiprobable ; un résultat est un n-uplet d'individus, donc Ω = Eⁿ.",
 ["Oui.","Oui.","Oui : un échantillon = n individus.","Non : avec remise.","Non : Ω contient des n-uplets, pas des individus seuls."]);
M('proba','p6',"Parmi les objets suivants, lesquels sont des NOMBRES (et non des variables aléatoires) ?",
 ["x₃, la valeur mesurée sur le 3ᵉ individu","mₑ, la moyenne calculée sur l'échantillon","X̄ = (1/n) Σ Xᵢ","X₃","p̂ = k/n calculé sur un sondage"],[0,1,4],
 "Minuscules et valeurs calculées sur un échantillon précis = nombres. Majuscules (X₃, X̄) = variables aléatoires.",
 ["Nombre : c'est une valeur observée.","Nombre : c'est une estimation.","Variable aléatoire : c'est l'estimateur.","Variable aléatoire.","Nombre : c'est une estimation ponctuelle."]);
M('proba','p6',"Pourquoi le cours modélise-t-il le sondage par un tirage avec remise équiprobable ?",
 ["Pour que l'échantillon soit représentatif","Pour que les mesures soient indépendantes","Pour que la loi mère soit normale","Pour que la variance soit nulle"],[0,1],
 "Remarque du cours : l'échantillon est assuré d'être représentatif, et les mesures indépendantes entre elles.",
 ["Oui.","Oui.","Non : le tirage ne change pas la loi de la population.","Non : aucun rapport."]);
M('proba','p6',"Quel est le but des statistiques inférentielles ?",
 ["Décrire seulement l'échantillon, sans rien en déduire","En savoir plus sur la loi mère à partir d'un échantillon","Mesurer le caractère sur toute la population","Calculer des probabilités sans aucune donnée"],[1],
 "Une seule bonne réponse : on infère (on déduit) des informations sur la population à partir d'un échantillon.",
 ["Ça, c'est la statistique descriptive.","Oui.","Justement, on ne peut pas.","On part toujours d'un échantillon."]);

// ---------- p7 Estimateurs ----------
M('proba','p7',"Les Xᵢ ont pour espérance m et écart-type σ. On pose X̄ = (1/n) Σ Xᵢ. Cochez les affirmations vraies.",
 ["E(X̄) = m","Var(X̄) = σ²/n","σ(X̄) = σ/n","X̄ est un estimateur sans biais de m","X̄ est un estimateur convergent de m"],[0,1,3,4],
 "E(X̄) = m (sans biais) et Var(X̄) = σ²/n → 0 (convergent). L'écart-type est σ/√n, pas σ/n.",
 ["Par linéarité de l'espérance.","Les Xᵢ sont indépendantes : nσ²/n².","Piège : c'est σ/√n.","Car E(X̄) = m.","Sans biais et variance qui tend vers 0."]);
M('proba','p7',"On considère V′ = (1/n) Σ (Xᵢ − X̄)². Cochez les affirmations vraies.",
 ["V′ est un estimateur biaisé de σ²","E(V′) = σ² (n − 1)/n","En moyenne, V′ sous-estime σ²","V′ est sans biais","V = n/(n − 1) · V′ est sans biais pour σ²"],[0,1,2,4],
 "E(V′) = σ²(n−1)/n < σ² : V′ sous-estime. On corrige en multipliant par n/(n−1), ce qui revient à diviser par n − 1.",
 ["Oui.","Formule du cours.","Car (n−1)/n < 1.","Non, c'est V qui l'est.","Oui : c'est l'estimateur corrigé."]);
M('proba','p7',"B est un estimateur convergent du paramètre θ si et seulement si…",
 ["E(B) = θ","Var(B) → 0 quand n → ∞","B = θ pour tout échantillon","Var(B) = 0 pour tout n","E(B) → 0"],[0,1],
 "Définition du cours : sans biais ET variance qui tend vers 0 quand n grandit.",
 ["Condition 1 (sans biais).","Condition 2.","Impossible : B est aléatoire.","Trop fort : elle doit seulement tendre vers 0.","Non, c'est E(B) = θ."]);
M('proba','p7',"Lesquels sont des ESTIMATEURS (variables aléatoires) ?",
 ["X̄ = (1/n) Σ Xᵢ","V = (1/(n−1)) Σ (Xᵢ − X̄)²","mₑ = 12,3","(3/n) Σ Xᵢ²","θ, le paramètre inconnu"],[0,1,3],
 "Un estimateur est une variable aléatoire fonction des Xᵢ. mₑ est une estimation (un nombre) et θ est le paramètre (un nombre inconnu).",
 ["Estimateur de m.","Estimateur de σ².","Nombre : estimation ponctuelle.","Estimateur de θ² (méthode des moments).","C'est ce qu'on cherche, pas un estimateur."]);
M('proba','p7',"Un sondage donne les valeurs 2, 4 et 6. Cochez les affirmations vraies.",
 ["La moyenne mₑ vaut 4","La variance empirique σₑ² vaut 8/3","L'estimation sans biais de σ² vaut 4","σ̂ = 2","L'estimation sans biais de σ² vaut 8/3"],[0,1,2,3],
 "mₑ = 12/3 = 4. Écarts² : 4, 0, 4 → σₑ² = 8/3. Correction : 8/3 × 3/2 = 4, donc σ̂ = 2.",
 ["(2+4+6)/3.","(4+0+4)/3.","8/3 × n/(n−1) = 8/3 × 3/2.","√4.","Non : il faut corriger par n/(n−1)."]);
M('proba','p7',"On estime une proportion p sur n = 50 personnes ; 20 ont la caractéristique. Cochez les affirmations vraies.",
 ["p̂ = 0,4","Chaque Xᵢ suit une loi de Bernoulli de paramètre p","Σ Xᵢ suit une loi binomiale B(50, p)","Var(X̄) = p(1 − p)/50","Chaque Xᵢ suit une loi binomiale B(50, p)"],[0,1,2,3],
 "p̂ = 20/50. Chaque individu donne 1 ou 0 (Bernoulli), la somme compte les « 1 » (binomiale), et Var(X̄) = p(1−p)/n.",
 ["20/50.","Oui.","Oui.","np(1−p)/n².","Non : c'est la somme qui est binomiale, pas chaque Xᵢ."]);
M('proba','p7',"Méthode du maximum de vraisemblance : cochez les affirmations vraies.",
 ["On écrit L(θ, x₁, …, xₙ) = P(X₁ = x₁) × … × P(Xₙ = xₙ)","On cherche θ qui maximise L","On cherche θ qui minimise L","L'estimateur obtenu s'appelle l'EMV","On égale un moment théorique à un moment de l'échantillon"],[0,1,3],
 "On choisit θ qui rend les données observées les plus probables : on maximise la vraisemblance. Égaler des moments, c'est l'autre méthode.",
 ["Produit grâce à l'indépendance.","Oui.","Non : on maximise.","Estimateur de maximum de vraisemblance.","Ça, c'est la méthode des moments."]);
M('proba','p7',"Les Xᵢ suivent une loi uniforme sur ]−θ, θ[. Méthode des moments : cochez les affirmations vraies.",
 ["m₁ = E(Xᵢ) = 0","m₂ = E(Xᵢ²) = θ²/3","Le moment d'ordre 1 ne permet pas d'estimer θ","B = (3/n) Σ Xᵢ² est un estimateur sans biais de θ²","X̄ est un estimateur de θ"],[0,1,2,3],
 "La loi est symétrique : m₁ = 0 ne contient pas θ. On passe à m₂ = θ²/3, d'où B = 3 × (moyenne des Xᵢ²).",
 ["Symétrique autour de 0.","Var = (2θ)²/12 = θ²/3.","Il vaut 0 quel que soit θ.","E(B) = 3 × θ²/3.","Non : E(X̄) = 0."]);
M('proba','p7',"Cochez les ESTIMATIONS PONCTUELLES (et pas les estimateurs).",
 ["X̄","mₑ = 172 cm, calculé sur l'échantillon","V","Θ, l'EMV"],[1],
 "Une seule bonne réponse : une estimation ponctuelle est un nombre obtenu sur un échantillon concret.",
 ["Estimateur (aléatoire).","Oui : un nombre.","Estimateur.","Estimateur."]);
M('proba','p7',"Sur n = 5 valeurs, la variance mesurée est σₑ² = 8. Cochez les affirmations vraies.",
 ["L'estimation sans biais de σ² vaut 10","L'estimation de σ vaut √10","L'estimation sans biais de σ² vaut 6,4","L'estimation sans biais de σ² vaut 8"],[0,1],
 "σ̂² = σₑ² × n/(n−1) = 8 × 5/4 = 10, et σ̂ = √10 ≈ 3,16.",
 ["8 × 5/4.","Racine de σ̂².","Erreur : 8 × 4/5 (correction à l'envers).","Oubli de la correction."]);

// ---------- p8 Intervalles de confiance ----------
M('proba','p8',"Intervalle de confiance de la moyenne m avec σ connu : cochez les affirmations vraies.",
 ["IC = [mₑ − tσ/√n ; mₑ + tσ/√n]","t = F⁻¹(1 − α/2), F fonction de répartition de N(0, 1)","Pour α = 5 %, t = 1,96","Pour α = 5 %, t = 1,645","t = F⁻¹(1 − α)"],[0,1,2],
 "On laisse α/2 de chaque côté, d'où F⁻¹(1 − α/2). À 95 %, t = 1,96. 1,645 correspond à α = 10 % en bilatéral.",
 ["Formule du cours.","α/2 de chaque côté.","Oui.","Non : c'est pour α = 10 %.","Non : ce serait un intervalle unilatéral."]);
M('proba','p8',"On passe d'un intervalle de confiance à 95 % à un intervalle à 99 %. Que se passe-t-il ?",
 ["t passe de 1,96 à 2,58","L'intervalle devient plus large","Le risque α diminue","L'intervalle devient plus étroit"],[0,1,2],
 "Plus on veut être sûr (α plus petit), plus il faut une fourchette large.",
 ["Tableau du cours.","t plus grand → marge plus grande.","α passe de 0,05 à 0,01.","C'est l'inverse."]);
M('proba','p8',"On multiplie la taille de l'échantillon par 4 (même σ, même α). Que se passe-t-il ?",
 ["σ/√n est divisé par 2","La largeur de l'intervalle est divisée par 2","La largeur de l'intervalle est divisée par 4","Le niveau de confiance change"],[0,1],
 "√(4n) = 2√n : la marge t·σ/√n est divisée par 2, pas par 4.",
 ["√4 = 2.","Oui.","Piège : c'est √4.","Non : α ne dépend pas de n."]);
M('proba','p8',"n = 64, mₑ = 20, σ = 8, α = 5 %. Cochez les affirmations vraies.",
 ["σ/√n = 1","IC = [18,04 ; 21,96]","La demi-largeur vaut 1,96","IC = [4,32 ; 35,68]","IC = [17,42 ; 22,58]"],[0,1,2],
 "σ/√n = 8/8 = 1 ; marge = 1,96 × 1 ; IC = 20 ± 1,96.",
 ["8/√64.","20 ± 1,96.","t × σ/√n.","Oubli du √n (20 ± 1,96 × 8).","C'est avec t = 2,58 (99 %)."]);
M('proba','p8',"Intervalle de confiance de la moyenne quand σ est INCONNU : cochez les affirmations vraies.",
 ["t se lit dans la loi de Student à n − 1 degrés de liberté","On remplace σ par l'écart-type corrigé σ̂","Il faut que la loi mère soit approximativement normale","t se lit dans la loi N(0, 1)","t se lit dans la loi de Student à n degrés de liberté"],[0,1,2],
 "Les 3 changements du cours : Student au lieu de N(0,1), σ̂ au lieu de σ, et vérifier la normalité.",
 ["Oui.","Oui.","Oui.","Non : c'est le cas σ connu.","Non : n − 1."]);
M('proba','p8',"La loi mère est N(m, σ). Cochez les affirmations vraies (théorème de Fisher).",
 ["(n − 1)V/σ² suit un χ² à n − 1 degrés de liberté","(X̄ − m)/(S/√n) suit une loi de Student à n − 1 degrés de liberté","(X̄ − m)/(S/√n) suit une loi N(0, 1)","(n − 1)V/σ² suit une loi de Student"],[0,1],
 "Fisher : la variance corrigée donne un χ²(n−1), et la moyenne standardisée avec S donne une Student(n−1).",
 ["Point 3 du théorème.","Point 4 du théorème.","Non : avec S (estimé), c'est Student.","Non : c'est un χ²."]);
M('proba','p8',"Intervalle de confiance de la variance σ² : cochez les affirmations vraies.",
 ["On utilise la loi du χ²","Les bornes sont (n−1)σ̂²/k₂ et (n−1)σ̂²/k₁","On prend souvent F(k₁) = α/2 et F(k₂) = 1 − α/2","L'intervalle est symétrique autour de σ̂²","On utilise la loi de Student"],[0,1,2],
 "Q = (n−1)V/σ² suit un χ² ; on l'encadre entre k₁ et k₂, puis on isole σ². Le χ² n'est pas symétrique, l'intervalle non plus.",
 ["Oui.","Attention : k₂ (le plus grand) donne la plus petite borne.","Oui.","Non : le χ² est asymétrique.","Non."]);
M('proba','p8',"Proportion : n = 400 personnes, k = 100 répondent oui, α = 5 %. Cochez les affirmations vraies.",
 ["p̂ = 0,25","√(p̂(1 − p̂))/√(n − 1) ≈ 0,0217","IC ≈ [0,21 ; 0,29]","IC ≈ [0,24 ; 0,26]","La méthode suppose n > 30"],[0,1,2,4],
 "p̂ = 100/400. σ̂ = √(0,1875)/√399 ≈ 0,433/19,97. Marge = 1,96 × 0,0217 ≈ 0,042.",
 ["k/n.","Méthode de Wald.","0,25 ± 0,042.","Trop étroit : oubli du facteur t ou de la racine.","Condition du cours."]);
M('proba','p8',"On obtient l'intervalle de confiance à 95 % [48 ; 52] pour la moyenne m. Cochez les affirmations vraies.",
 ["mₑ = 50, le centre de l'intervalle","Si on refaisait beaucoup de sondages, environ 95 % des intervalles obtenus contiendraient m","95 % des individus de la population ont une valeur entre 48 et 52","L'intervalle à 99 % serait plus étroit"],[0,1],
 "L'intervalle est centré sur l'estimation mₑ. Le 95 % porte sur la méthode (la fourchette), pas sur les individus.",
 ["IC = mₑ ± marge.","C'est le sens de P(B ∈ [θ₁ ; θ₂]) = 1 − α.","Piège : l'intervalle concerne la moyenne, pas les individus.","Plus large."]);
M('proba','p8',"Quel théorème permet d'approcher la binomiale par une loi normale pour l'intervalle d'une proportion ?",
 ["Le théorème de Fisher","Le théorème de De Moivre-Laplace","La formule de Bayes","Le test de Shapiro-Wilk"],[1],
 "Une seule bonne réponse : De Moivre-Laplace (B(n, p) ≈ N(np, √(np(1−p))) pour n grand).",
 ["Il concerne une loi mère normale.","Oui.","Aucun rapport.","C'est un test de normalité."]);

// ---------- p9 Tests ----------
M('proba','p9',"Le risque α d'un test : cochez les affirmations vraies.",
 ["α = P(décider H₁ | H₀ vraie)","C'est le risque de première espèce","On le fixe souvent à 5 % ou 1 %","α = P(décider H₀ | H₁ vraie)","α est la puissance du test"],[0,1,2],
 "α = rejeter H₀ à tort (« condamner un innocent »). P(décider H₀ | H₁ vraie), c'est β.",
 ["Définition.","Oui.","Oui.","Non : c'est β.","Non : la puissance est 1 − β."]);
M('proba','p9',"Risque β et puissance : cochez les affirmations vraies.",
 ["β = P(décider H₀ | H₁ vraie)","La puissance vaut 1 − β","La puissance = P(décider H₁ | H₁ vraie)","La puissance vaut 1 − α","On exige souvent une puissance d'au moins 80 %"],[0,1,2,4],
 "β = garder H₀ à tort. La puissance = rejeter H₀ à raison = 1 − β.",
 ["Erreur de 2ᵉ espèce.","Oui.","Oui.","Non : 1 − α = P(garder H₀ | H₀ vraie).","Remarque du cours."]);
M('proba','p9',"On choisit un risque α plus petit (1 % au lieu de 5 %). Que se passe-t-il ?",
 ["β augmente","La zone de rejet devient plus petite","Il devient plus difficile de rejeter H₀","La puissance augmente"],[0,1,2],
 "On ne peut pas avoir α et β petits en même temps : en étant plus prudent, on rejette moins souvent H₀, donc on rate plus souvent H₁.",
 ["Oui.","t passe de 1,96 à 2,58.","Oui.","Non : β augmente donc 1 − β diminue."]);
M('proba','p9',"La valeur observée n'est PAS dans la zone de rejet W. Cochez les affirmations vraies.",
 ["Le test n'est pas significatif","On conserve H₀ par défaut","On a prouvé que H₀ est vraie","Le risque de se tromper est β, en général inconnu","On rejette H₀"],[0,1,3],
 "Garder H₀ ne prouve rien : on manque seulement de preuves contre elle (comme un acquittement faute de preuves).",
 ["Oui.","Oui.","Piège : on ne prouve jamais H₀.","Erreur possible de 2ᵉ espèce.","Non."]);
M('proba','p9',"La valeur observée est dans la zone de rejet W. Cochez les affirmations vraies.",
 ["Le test est significatif au niveau α","On rejette H₀ et on décide H₁","Le risque de se tromper est α","H₁ est vraie avec certitude"],[0,1,2],
 "Rejeter H₀ comporte toujours un risque α de se tromper.",
 ["Oui.","Oui.","Erreur de 1ʳᵉ espèce possible.","Jamais de certitude en statistique."]);
M('proba','p9',"Test bilatéral H₀ : μ = 50 contre H₁ : μ ≠ 50, σ = 10 connu, n = 25, moyenne observée 54. Cochez les affirmations vraies.",
 ["z = 2","On rejette H₀ au risque 5 %","On rejette H₀ au risque 1 %","Sous H₀, Z suit une loi N(0, 1)","z = 0,4"],[0,1,3],
 "z = (54 − 50)/(10/√25) = 4/2 = 2. Rejet à 5 % car 2 ≥ 1,96, mais pas à 1 % car 2 < 2,58.",
 ["4/2.","2 ≥ 1,96.","Non : 2 < 2,58.","Test d'espérance avec σ connu.","Oubli du √n (4/10)."]);
M('proba','p9',"Test unilatéral H₀ : μ = μ₀ contre H₁ : μ > μ₀ (σ connu), α = 5 %. Cochez les affirmations vraies.",
 ["La zone de rejet est W = [t ; +∞[","t vérifie P(Z > t) = 0,05, soit t ≈ 1,645","t = 1,96","La zone de rejet est des deux côtés"],[0,1],
 "En unilatéral, tout le risque α est d'un seul côté : P(Z > t) = 5 % donne t ≈ 1,645 (la même valeur que α = 10 % en bilatéral).",
 ["Un seul côté.","Oui.","Non : 1,96 laisse seulement 2,5 % à droite.","Non : c'est le bilatéral."]);
M('proba','p9',"Test de Student sur la moyenne : cochez les affirmations vraies.",
 ["On l'utilise quand σ est inconnu","Sous H₀, T suit une loi de Student à n − 1 degrés de liberté","On utilise S, l'écart-type corrigé","On suppose la loi mère normale","Sous H₀, T suit une loi N(0, 1)"],[0,1,2,3],
 "T = (X̄ − μ₀)/(S/√n) ~ St(n − 1), avec une loi mère N(μ, σ).",
 ["Oui.","Oui.","S = √V.","Hypothèse du test.","Non : c'est le test Z (σ connu)."]);
M('proba','p9',"Cochez les tests NON paramétriques.",
 ["Le test de Shapiro-Wilk","Le test du χ² d'indépendance","Le test de Student sur la moyenne","Le test d'espérance avec σ connu","Le test d'adéquation"],[0,1,4],
 "Non paramétrique = aucune supposition sur la forme de la loi (normalité, indépendance, adéquation).",
 ["Test de normalité.","Test d'indépendance.","Paramétrique (porte sur μ).","Paramétrique.","Porte sur la loi elle-même."]);
M('proba','p9',"Cochez les tests UNILATÉRAUX.",
 ["Le test du χ² d'indépendance","H₀ : μ = μ₀ contre H₁ : μ > μ₀","H₀ : μ = μ₀ contre H₁ : μ ≠ μ₀"],[0,1],
 "Unilatéral = zone de rejet d'un seul côté. « ≠ » regarde des deux côtés : bilatéral.",
 ["W = [t ; +∞[.","Un seul sens.","Bilatéral."]);
M('proba','p9',"Tableau de contingence 2 × 3, n = 100. Totaux des lignes : 40 et 60. Totaux des colonnes : 30, 50 et 20. Cochez les affirmations vraies.",
 ["L'effectif théorique n′₁₁ vaut 12","Le nombre de degrés de liberté vaut 2","Le nombre de degrés de liberté vaut 6","Le test est unilatéral","On rejette l'indépendance si Δ observé ≥ t"],[0,1,3,4],
 "n′₁₁ = 40 × 30/100 = 12. ddl = (2 − 1)(3 − 1) = 2. Zone de rejet [t ; +∞[.",
 ["n₁• × n•₁ / n.","(k−1)(l−1).","Non : 6 = 2 × 3, on a oublié les −1.","Oui.","Oui."]);
M('proba','p9',"Test de Shapiro-Wilk au risque 5 % : la p-value vaut 0,003. Cochez les affirmations vraies.",
 ["H₀ est « la loi mère est normale »","On rejette H₀","On ne peut pas supposer la loi normale","On peut appliquer un test de Student sans problème"],[0,1,2],
 "p-value < α → test significatif → on rejette la normalité. Or le test de Student suppose une loi normale.",
 ["Oui.","0,003 < 0,05.","Oui.","Non : sa condition n'est pas remplie."]);
M('proba','p9',"Test de Shapiro-Wilk au risque 5 % : la p-value vaut 0,42. Quelle(s) conclusion(s) ?",
 ["On ne rejette pas la normalité","On a prouvé que la loi mère est normale","On rejette la normalité"],[0],
 "Une seule bonne réponse : p-value > α, le test n'est pas significatif. On garde H₀ par défaut, sans l'avoir prouvée.",
 ["Oui.","Piège : on ne prouve jamais H₀.","Non : 0,42 > 0,05."]);
M('proba','p9',"Fonctions R du cours : cochez les associations correctes.",
 ["shapiro.test : test de normalité","chisq.test : test du χ² d'indépendance","z.test (TeachingDemos) : test d'espérance σ connu","qqnorm : renvoie une p-value"],[0,1,2],
 "qqnorm trace un graphique (quantiles), il ne donne pas de p-value.",
 ["Oui.","Oui.","Oui.","Non : c'est un graphique."]);
M('proba','p9',"Test sur la variance avec μ connue : cochez les affirmations vraies.",
 ["La variable de décision est χ² = nV/σ₀²","Sous H₀, elle suit un χ² à n degrés de liberté","On rejette H₀ si la valeur sort de ]t₁ ; t₂[","On utilise la loi de Student"],[0,1,2],
 "Comme μ est connue, on garde n degrés de liberté (et non n − 1). Le test est bilatéral avec deux seuils.",
 ["Diapo 55.","μ connue → n ddl.","t₁ et t₂ : quantiles α/2 et 1 − α/2.","Non : χ²."]);
M('proba','p9',"Quelle est la première étape d'une démarche de test ?",
 ["Calculer la valeur observée sur l'échantillon","Choisir les hypothèses H₀ et H₁","Calculer la zone de rejet","Conclure"],[1],
 "Une seule bonne réponse. Ordre : hypothèses → variable de décision → zone de rejet → valeur observée → conclusion.",
 ["Étape 4.","Étape 1.","Étape 3.","Étape 5."]);
