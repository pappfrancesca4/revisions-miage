// 3ᵉ QCM : le vrai QCM « partie 3 » (19 questions) + entraînement au même niveau
(function(){
const QT = (tag, c, q, o, e) => { Q('proba', c, q, o, e); const x = QUESTIONS[QUESTIONS.length - 1]; x.tag = tag; return x; };
const R = (c, q, o, e) => QT('qcm3vrai', c, q, o, e);
const N = (c, q, o, e) => QT('qcm3s', c, q, o, e);
const S = SUBJECTS.find(s => s.id === 'proba');
S.blancs = (S.blancs || []).concat([
  { icon:'star', label:'QCM du prof · 3ᵉ QCM (entraînement)', sub:'Les 30 questions du « QCM sur la partie 3 » de l\'ENT, dans l\'ordre', opts:{ tag:'qcm3vrai', ordered:true, exam:true } },
  { icon:'clock', label:'Entraînement 3ᵉ QCM (appli)', sub:'20 questions du même niveau créées pour l\'appli, correction à la fin', opts:{ tag:'qcm3s', n:20, exam:true } },
]);

// ================= Le vrai QCM (partie 3) =================
R('p10',"Dans l'étude de deux variables quantitatives X et Y observées sur n individus, que mesure et vérifie le coefficient de corrélation linéaire de Pearson r(X ; Y) ?",
 ["Il mesure exclusivement la liaison linéaire ; il vaut le cosinus de l'angle entre les deux vecteurs centrés et vérifie −1 ≤ r ≤ 1.","Il correspond au sinus de l'angle entre les deux vecteurs centrés et varie entre 0 et 1.","Il vaut 1 si et seulement si X et Y sont statistiquement indépendantes.","Il mesure toute forme de liaison (linéaire ou non linéaire) et vaut toujours 0 si la variance est constante."],
 "r = Cov / (σx σy) = cos(angle entre les vecteurs centrés), donc entre −1 et 1. Indépendance ⇒ r = 0 (et non 1) ; r ne voit pas les liaisons non linéaires.");
R('p10',"Soit X la matrice n×p des observations et 1 le vecteur colonne de ℝⁿ rempli de 1. Quelle matrice A permet d'obtenir le tableau centré Y = A·X ?",
 ["A = Iₙ − (1/n) 1·1ᵀ","A = I_p − (1/p) 1·1ᵀ","A = (1/n) 1·1ᵀ − Iₙ","A = Iₙ + (1/n) 1·1ᵀ"],
 "(1/n)·1·1ᵀ·X est la matrice dont chaque ligne est le vecteur des moyennes. On le retranche : Y = X − (1/n)11ᵀX. A agit sur les lignes (individus), elle est n×n.");
R('p10',"Soit Y le tableau centré, V = (1/n) YᵀY la matrice des variances-covariances et D_(1/s) la matrice diagonale des inverses des écarts-types. Quelle relation donne la matrice de corrélation R ?",
 ["R = D_(1/s) · V · D_(1/s)","R = V · D_(1/s)","R = D_s · V · D_s","R = (1/n) D_(1/s) · V"],
 "rᵢⱼ = Cov(xⁱ, xʲ) / (sᵢ sⱼ) : on divise à gauche par sᵢ et à droite par sⱼ.");
R('p10',"Soit Y une variable numérique et X¹, …, Xᵖ des variables explicatives. Comment est défini le coefficient de corrélation multiple R ?",
 ["C'est la valeur maximale du coefficient de corrélation linéaire entre Y et toutes les combinaisons linéaires des variables Xʲ.","C'est la moyenne arithmétique des coefficients de corrélation entre Y et chaque variable Xʲ.","C'est le minimum des covariances entre Y et les variables Xʲ.","C'est le produit des coefficients de corrélation deux à deux entre les variables Xʲ."],
 "Le maximum est atteint pour Ŷ, la projection de Y sur l'espace engendré par les Xʲ : R = r(Y, Ŷ).");
R('p11',"Soit X une variable qualitative à p modalités et Y une variable quantitative. Que signifie un rapport de corrélation empirique η²(Y|X) = 1 ?",
 ["La variance intra-modalités (résiduelle) est nulle : à l'intérieur de chaque modalité de X, les valeurs de Y sont toutes identiques.","Les variables X et Y sont indépendantes.","Toutes les moyennes conditionnelles de Y selon les modalités de X sont égales.","La variance inter-modalités est nulle."],
 "η² = variance inter / variance totale. η² = 1 ⇔ variance intra = 0. Moyennes conditionnelles égales ⇔ variance inter nulle ⇔ η² = 0.");
R('p11',"Pour deux variables qualitatives X (r modalités) et Y (s modalités), quelle propriété vérifie le coefficient d'association de Pearson Φ² = χ² / n ?",
 ["Φ² ≤ min(s − 1, r − 1), et l'égalité est atteinte en cas de dépendance fonctionnelle entre X et Y.","Φ² ≥ max(s − 1, r − 1), et l'égalité est atteinte en cas d'indépendance.","Φ² = 1 si et seulement si les deux variables X et Y sont indépendantes.","Φ² est toujours compris entre −1 et 1."],
 "0 ≤ Φ² ≤ min(r − 1, s − 1). Φ² = 0 en cas d'indépendance, maximum en cas de liaison fonctionnelle. D'où le V de Cramér = √(Φ² / min(r − 1, s − 1)) entre 0 et 1.");
R('p12',"Quel est l'objectif géométrique de l'ACP dans l'espace des individus ℝᵖ ?",
 ["Trouver un sous-espace vectoriel de faible dimension passant par le centre de gravité g tel que l'inertie du nuage projeté soit maximale.","Classer des individus selon une variable cible binaire connue à l'avance.","Trouver un sous-espace vectoriel qui minimise la distance entre les variables dans ℝⁿ et annule toute variance.","Minimiser l'inertie du nuage projeté afin de regrouper tous les individus en un seul point."],
 "On veut l'image la moins déformée possible du nuage : inertie projetée maximale (≡ distances au sous-espace minimales, par Pythagore).");
R('p12',"Dans l'espace des individus muni du produit scalaire défini par D_(1/s²), à quoi est égale l'inertie totale I_g du nuage ?",
 ["À la trace de la matrice V·D_(1/s²).","À la plus petite valeur propre de V·D_(1/s²).","Au déterminant de la matrice V·D_(1/s²).","À la somme des moyennes des p variables."],
 "I_g = trace(VM). Avec M = D_(1/s²), chaque terme diagonal vaut sⱼ²/sⱼ² = 1, donc I_g = p (ACP normée). C'est aussi la somme des valeurs propres.");
R('p12',"Dans le formalisme de l'ACP, comment caractérise-t-on les axes principaux d'inertie et les facteurs principaux ?",
 ["Les axes principaux sont les vecteurs propres unitaires de V·D_(1/s²), et les facteurs principaux sont les vecteurs propres de D_(1/s²)·V.","Les axes principaux sont les vecteurs propres de XᵀX uniquement lorsque n < p.","Les axes principaux sont les colonnes brutes de X, et les facteurs principaux sont les lignes de X.","Les axes principaux minimisent la variance des projections et les facteurs principaux valent toujours 1/n."],
 "Avec la métrique M : axes = vecteurs propres de VM (M-normés), facteurs = vecteurs propres de MV (u = M a). Mêmes valeurs propres λ.");
R('p12',"Soit cⱼ = X·uⱼ une composante principale associée à l'axe principal de valeur propre λⱼ. Quelle propriété est vraie ?",
 ["La variance de cⱼ est égale à λⱼ et les composantes principales cⱼ sont orthogonales entre elles.","La variance de cⱼ est égale à 1/λⱼ et les composantes principales sont toutes colinéaires.","Les composantes principales sont identiques aux variables initiales xʲ.","La moyenne de cⱼ est égale à λⱼ et sa variance vaut toujours 1."],
 "Var(cⱼ) = λⱼ, moyenne nulle (tableau centré), composantes non corrélées deux à deux.");
R('p13',"Si les deux premières valeurs propres de l'ACP vérifient (λ₁ + λ₂) / I_g = 0,9, que peut-on en conclure ?",
 ["Le nuage de points en p dimensions est quasiment aplati sur un plan et sa projection sur le premier plan principal est fidèle.","Les deux premières variables initiales suffisent à expliquer 10 % de l'inertie totale.","90 % des individus doivent être supprimés comme valeurs aberrantes.","Il faut impérativement conserver au moins p − 2 composantes principales."],
 "Le premier plan principal conserve 90 % de l'inertie : il résume très bien le nuage.");
R('p13',"Quelles sont les coordonnées associées à une variable xʲ sur le cercle des corrélations des deux premières composantes c₁ et c₂ ?",
 ["( r(xʲ, c₁) ; r(xʲ, c₂) ), les corrélations linéaires entre la variable xʲ et les deux premières composantes principales.","( λ₁ ; λ₂ ), les deux plus grandes valeurs propres.","( u₁ⱼ ; u₂ⱼ ), les coordonnées brutes du j-ème individu sur les deux premiers axes.","( σⱼ² ; x̄ʲ ), la variance et la moyenne de la variable xʲ."],
 "Le cercle des corrélations place chaque variable par ses corrélations avec c₁ et c₂ (rayon 1).");
R('p15',"Dans l'ajustement linéaire par les moindres carrés de Y par X, que valent la pente β₁ et l'ordonnée à l'origine β₀ de la droite y = β₀ + β₁x ?",
 ["β₁ = Cov(X,Y) / σ²(X) et β₀ = μ(Y) − β₁·μ(X), et la droite passe par le centre de gravité du nuage.","β₁ = r(X,Y) et β₀ = μ(Y) + β₁·μ(X).","β₁ = Cov(X,Y) / σ²(Y) et β₀ = 0 dans tous les cas.","β₁ = σ²(X) / Cov(X,Y) et β₀ = μ(X) − β₁·μ(Y)."],
 "β₀ = ȳ − β₁ x̄ ⇔ ȳ = β₀ + β₁ x̄ : le point (x̄, ȳ) est sur la droite.");
R('p15',"Dans le modèle Yᵢ = β₀ + β₁Xᵢ + εᵢ (εᵢ i.i.d. centrées de variance σ²), quel est l'estimateur sans biais s_R² de la variance résiduelle σ² ?",
 ["s_R² = (1 / (n − 2)) Σ (yᵢ − β̂₀ − β̂₁ xᵢ)²","s_R² = (1 / (n − 1)) Σ (xᵢ − x̄)²","s_R² = (1 / n) Σ (yᵢ − β̂₀ − β̂₁ xᵢ)²","s_R² = (1 / (n − 2)) Σ (yᵢ − ȳ)²"],
 "Somme des carrés des résidus divisée par n − 2 (2 paramètres estimés). Avec 1/n, l'estimateur est biaisé.");
R('p15',"Dans le modèle matriciel Y = XΘ + ε, quelle expression de Θ̂ minimise L(Θ) = (1/2)(Y − XΘ)ᵀ(Y − XΘ) ?",
 ["Θ̂ = (XᵀX)⁻¹ Xᵀ Y","Θ̂ = Xᵀ (XᵀX)⁻¹ Y","Θ̂ = (XᵀY)⁻¹ XᵀX","Θ̂ = (X Xᵀ)⁻¹ X Y"],
 "Équations normales : XᵀX Θ = XᵀY, d'où Θ̂ = (XᵀX)⁻¹XᵀY (XᵀX inversible).");
R('p15',"Pour L(Θ) = (1/2)(Y − XΘ)ᵀ(Y − XΘ), quel est le gradient ∇_Θ L(Θ) ?",
 ["∇_Θ L(Θ) = −Xᵀ(Y − XΘ)","∇_Θ L(Θ) = (1/2) XᵀXΘ","∇_Θ L(Θ) = Xᵀ(Y − XΘ)","∇_Θ L(Θ) = −(Y − XΘ)ᵀ X"],
 "En développant : ∇L = XᵀXΘ − XᵀY = −Xᵀ(Y − XΘ). (La réponse d est une ligne, le gradient est une colonne.)");
R('p15',"Dans la descente de gradient avec taux d'apprentissage α, quelle est la règle de mise à jour de Θ à l'itération k+1 ?",
 ["Θ^(k+1) = Θ^(k) − α ∇_Θ L(Θ^(k)), soit θⱼ^(k+1) = θⱼ^(k) + α Σ (yᵢ − Xᵢ Θ^(k)) x_(i,j).","Θ^(k+1) = Θ^(k) − (1/α) (XᵀX)⁻¹ Y.","Θ^(k+1) = α ∇_Θ L(Θ^(k)) sans dépendre de Θ^(k).","Θ^(k+1) = Θ^(k) + α ∇_Θ L(Θ^(k)), soit θⱼ^(k+1) = θⱼ^(k) − α Σ (yᵢ − Xᵢ Θ^(k)) x_(i,j)."],
 "On descend : moins α fois le gradient. Comme ∇L = −Xᵀ(Y − XΘ), le signe devient + dans la formule développée.");
R('p16',"Dans l'approche par maximum de vraisemblance de la régression linéaire avec Y = XΘ + ε et ε ~ N(0, σ²I), quelle est la loi conditionnelle de Yᵢ sachant Xᵢ ?",
 ["Yᵢ | Xᵢ ~ N(Xᵢ Θ, σ²)","Yᵢ | Xᵢ ~ Student(n − 2)","Yᵢ | Xᵢ ~ N(0, Xᵢ Θ)","Yᵢ | Xᵢ ~ Bernoulli(Xᵢ Θ)"],
 "Yᵢ = XᵢΘ + εᵢ : une constante (sachant Xᵢ) plus une gaussienne centrée de variance σ².");
R('p16',"Dans le modèle de régression linéaire gaussien, que montre le développement de la log-vraisemblance ℓ(Θ) = ln L(Θ) ?",
 ["Maximiser ℓ(Θ) revient exactement à minimiser (1/2) Σ (yᵢ − Xᵢ Θ)², la fonction de coût des moindres carrés.","Maximiser ℓ(Θ) revient à maximiser la somme des carrés des erreurs résiduelles.","L'estimateur du maximum de vraisemblance est toujours différent de celui des moindres carrés.","La log-vraisemblance ne dépend pas de Θ lorsque σ est connu."],
 "ℓ(Θ) = −(n/2) ln(2πσ²) − (1/(2σ²)) Σ (yᵢ − XᵢΘ)² : seul le second terme dépend de Θ, avec un signe moins.");

R('p16',"Quelle tâche la régression logistique permet-elle de résoudre, et quelle fonction utilise-t-elle pour transformer ΘᵀX en probabilité ?",
 ["Une tâche de classification supervisée (binaire), en utilisant la fonction sigmoïde S(t) = 1 / (1 + e^(−t)).","Une tâche de réduction de dimensionnalité, en utilisant la fonction exponentielle e^t.","Une tâche de clustering non supervisé, en utilisant la fonction valeur absolue |t|.","Une tâche de régression sur variable cible continue non bornée, en utilisant la fonction identité."],
 "Malgré son nom, la régression logistique classe (Y = 0 ou 1). La sigmoïde envoie ΘᵀX dans ]0 ; 1[ : c'est une probabilité.");

// ---- Vrai QCM partie 3 : questions 21 à 30 ----
R('p16',"En régression logistique binaire (cible Y valant 0 ou 1), quelle loi suit la variable aléatoire conditionnelle Y | X ?",
 ["Une loi de Bernoulli de paramètre p = S(ΘᵀX), d'où P(Y=y | X; Θ) = S(ΘᵀX)^y (1 − S(ΘᵀX))^(1−y).","Une loi uniforme sur l'intervalle [0, 1].","Une loi normale de moyenne S(ΘᵀX) et de variance 1.","Une loi de Poisson de paramètre λ = S(ΘᵀX)."],
 "Y ne prend que 0 ou 1 : c'est une Bernoulli, dont la probabilité de succès est donnée par la sigmoïde.");
R('p16',"Quelle fonction de coût L(Θ), obtenue par maximum de vraisemblance, minimise-t-on en régression logistique ?",
 ["La log-loss (ou entropie croisée) : L(Θ) = −Σ [ yᵢ ln(S(ΘᵀXᵢ)) + (1 − yᵢ) ln(1 − S(ΘᵀXᵢ)) ].","L'inertie totale du nuage : L(Θ) = Σ ‖Xᵢ − g‖².","La somme des valeurs absolues des coefficients : L(Θ) = Σ |θⱼ|.","L'erreur quadratique moyenne simple : L(Θ) = (1/2) Σ (yᵢ − ΘᵀXᵢ)²."],
 "C'est l'opposé de la log-vraisemblance de la loi de Bernoulli.");
R('p16',"Quel est le gradient ∇_Θ L(Θ) de la fonction de coût log-loss en régression logistique ?",
 ["∇_Θ L(Θ) = Σ (S(ΘᵀXᵢ) − yᵢ) Xᵢ","∇_Θ L(Θ) = Σ (S(ΘᵀXᵢ) + yᵢ) Xᵢ","∇_Θ L(Θ) = XᵀXΘ","∇_Θ L(Θ) = −Σ (yᵢ / S(ΘᵀXᵢ))"],
 "Grâce à S' = S(1 − S), tout se simplifie : (prédiction − valeur réelle) × Xᵢ. Même forme qu'en régression linéaire.");
R('p16',"En apprentissage supervisé, pourquoi évalue-t-on la performance d'un modèle de régression sur un jeu de données de test distinct des données d'entraînement ?",
 ["Pour vérifier que le modèle généralise bien sur de nouvelles observations et éviter de se limiter à l'erreur sur les données déjà vues.","Parce que les données de test servent à calculer le gradient à chaque itération.","Pour augmenter artificiellement le nombre de paramètres θⱼ du modèle.","Parce que la descente de gradient ne peut pas s'exécuter sur les données d'entraînement."],
 "Une erreur faible sur l'entraînement peut cacher du sur-apprentissage : seul le test le révèle.");
R('p16',"Parmi les définitions suivantes, laquelle correspond à la RMSE (Root Mean Square Error) ?",
 ["RMSE = √( (1/n) Σ (yᵢ − f_Θ(Xᵢ))² ), qui correspond à une norme euclidienne moyenne des erreurs.","RMSE = (1/(2n)) Σ |yᵢ − f_Θ(Xᵢ)|, la moyenne des erreurs absolues.","RMSE = 1 − R², où R² est le coefficient de corrélation multiple.","RMSE = (1/(2n)) Σ (yᵢ − f_Θ(Xᵢ))², le carré de l'erreur sans racine."],
 "Root (racine) of the Mean (moyenne) of the Squared errors (carrés). Elle est dans la même unité que y.");
R('p15',"Comment la régression polynomiale de degré d permet-elle de modéliser une relation non linéaire entre une variable explicative x et une cible y ?",
 ["En utilisant un modèle de la forme y = θ₀ + θ₁x + θ₂x² + … + θ_d x^d + ε, dont les paramètres Θ sont estimés par moindres carrés ou descente de gradient.","En utilisant uniquement des variables qualitatives dans un tableau de contingence.","En projetant les données sur le premier axe principal d'une ACP puis en appliquant k-means.","En remplaçant la variable cible y par son logarithme et en fixant tous les θⱼ à 1."],
 "Le modèle est non linéaire en x mais linéaire en Θ : c'est le I(taille^2) du TD5.");
R('p16',"Parmi les techniques suivantes, lesquelles relèvent de l'apprentissage non supervisé ?",
 ["Le clustering (k-means, clustering hiérarchique, DBSCAN) et la réduction de dimensionnalité (ACP, t-SNE, autoencodeurs).","La régression linéaire multiple et la régression logistique.","La régression polynomiale et la régression Ridge.","La méthode des moindres carrés appliquée à une variable cible étiquetée Y."],
 "Non supervisé = pas de variable cible Y. Toutes les régressions sont supervisées.");
R('p16',"Pourquoi ajoute-t-on un terme de pénalisation (régularisation) à la fonction de coût d'un modèle de régression ?",
 ["Pour éviter le sur-apprentissage (overfitting) en pénalisant les valeurs trop élevées des paramètres.","Pour supprimer la nécessité de choisir un taux d'apprentissage dans la descente de gradient.","Pour garantir que l'erreur sur les données d'entraînement soit toujours exactement nulle.","Pour transformer un problème de régression en problème d'apprentissage non supervisé."],
 "La pénalité empêche les coefficients d'exploser pour coller au bruit des données d'entraînement.");
R('p16',"Quelle est la différence entre les termes de régularisation ajoutés à la fonction de coût dans les régressions Ridge (L2) et Lasso (L1) ?",
 ["Ridge ajoute λ Σ θⱼ² (somme des carrés des paramètres), tandis que Lasso ajoute λ Σ |θⱼ| (somme des valeurs absolues).","Ridge ajoute λ Σ θⱼ, tandis que Lasso ajoute λ Σ θⱼ³.","Ridge ajoute λ Σ |θⱼ|, tandis que Lasso ajoute λ Σ θⱼ².","Ridge et Lasso utilisent exactement le même terme de pénalisation mais avec des signes opposés."],
 "L2 = carrés (Ridge), L1 = valeurs absolues (Lasso). Attention à l'inversion dans la réponse piège.");
R('p16',"Dans les fonctions de coût des régressions Ridge et Lasso, quel est le rôle de l'hyperparamètre λ ?",
 ["Il contrôle la force (l'intensité) de la régularisation appliquée aux paramètres du modèle.","Il représente le taux d'apprentissage utilisé à chaque pas de la descente de gradient.","Il correspond au nombre de composantes principales retenues lors d'une ACP.","Il désigne le degré du polynôme dans une régression polynomiale."],
 "λ = 0 : régression classique ; λ grand : coefficients fortement réduits (vers 0). Le taux d'apprentissage, c'est α.");

// ================= Entraînement, même niveau =================
// p10 Corrélation, matrices
N('p10',"Quelle propriété vérifie la matrice de centrage A = Iₙ − (1/n) 1·1ᵀ ?",
 ["A est symétrique et idempotente (A² = A) : c'est le projecteur orthogonal sur l'orthogonal de 1.","A est inversible et A⁻¹ = Iₙ + (1/n) 1·1ᵀ.","A est diagonale et ses coefficients valent 1 − 1/n.","A·1 = 1, car centrer ne change pas le vecteur constant."],
 "A·1 = 1 − 1 = 0 : A n'est pas inversible. Elle projette sur les vecteurs de moyenne nulle.");
N('p10',"Avec Y le tableau centré et D_(1/s) la matrice diagonale des inverses des écarts-types, comment s'écrit le tableau centré réduit Z et la matrice de corrélation ?",
 ["Z = Y·D_(1/s) et R = (1/n) ZᵀZ","Z = D_(1/s)·Y et R = (1/n) Z Zᵀ","Z = Y·D_s et R = ZᵀZ","Z = Y − D_(1/s) et R = (1/n) ZᵀZ"],
 "On divise chaque colonne j par sⱼ : multiplication à droite. R est alors la matrice de covariance de Z.");
N('p10',"Quelle propriété vérifie toujours la matrice de corrélation R d'un tableau de p variables ?",
 ["R est symétrique, semi-définie positive, et tous ses coefficients diagonaux valent 1.","R est diagonale si n > p.","Ses coefficients diagonaux sont les variances sⱼ².","R est toujours inversible."],
 "rⱼⱼ = Cov(xʲ, xʲ)/sⱼ² = 1. R n'est pas inversible s'il existe une relation linéaire entre variables.");
N('p10',"Soient a, c > 0 et b, d réels. Que vaut r(aX + b ; cY + d) ?",
 ["r(X ; Y) : le coefficient de corrélation est invariant par changement d'origine et d'échelle positif.","a·c·r(X ; Y)","r(X ; Y) + b + d","(a/c)·r(X ; Y)"],
 "Cov(aX + b, cY + d) = ac·Cov(X, Y) et les écarts-types sont multipliés par a et c : le produit ac se simplifie. Si ac < 0, le signe change.");
N('p10',"Le coefficient de corrélation multiple R entre Y et X¹, …, Xᵖ est égal à…",
 ["…r(Y, Ŷ), où Ŷ est la projection de Y sur l'espace engendré par les Xʲ (et 1).","…la moyenne des r(Y, Xʲ).","…le plus grand des |r(Y, Xʲ)|.","…la somme des r(Y, Xʲ)²."],
 "R = cos de l'angle entre Y centré et sa projection ; R² est le coefficient de détermination de la régression multiple.");
N('p10',"La covariance empirique de X et Y peut s'écrire…",
 ["Cov(X, Y) = (1/n) Σ xᵢyᵢ − x̄ȳ","Cov(X, Y) = (1/n) Σ (xᵢ − ȳ)(yᵢ − x̄)","Cov(X, Y) = σx σy","Cov(X, Y) = (1/n) Σ xᵢyᵢ + x̄ȳ"],
 "Formule de Koenig : moyenne des produits moins produit des moyennes.");
// p11 Autres liaisons
N('p11',"Le coefficient de corrélation de Spearman ρ_S vaut 1 si et seulement si…",
 ["…les rangs de X et de Y sont identiques : la liaison est strictement croissante (monotone), pas forcément linéaire.","…X et Y sont liées par une relation affine.","…X et Y sont indépendantes.","…X et Y ont la même moyenne."],
 "Spearman = Pearson calculé sur les rangs : il détecte les liaisons monotones.");
N('p11',"Soit X qualitative et Y quantitative. Quelle décomposition est à la base du rapport de corrélation η²(Y|X) ?",
 ["Variance totale de Y = variance inter-modalités (des moyennes conditionnelles) + variance intra-modalités (moyenne des variances conditionnelles).","Variance totale = variance inter × variance intra.","Variance de Y = variance de X + covariance.","Variance totale = variance inter − variance intra."],
 "η² = variance inter / variance totale, entre 0 et 1.");
N('p11',"Rapport de corrélation : que signifie η²(Y|X) = 0 ?",
 ["Toutes les moyennes conditionnelles de Y selon les modalités de X sont égales à la moyenne générale.","Dans chaque modalité de X, les valeurs de Y sont identiques.","Y est une fonction de X.","La variance intra-modalités est nulle."],
 "η² = 0 ⇔ variance inter nulle ⇔ X n'explique rien de la moyenne de Y.");
N('p11',"Dans un tableau de contingence (effectifs nᵢⱼ, marges nᵢ. et n.ⱼ), quel est l'effectif théorique sous l'hypothèse d'indépendance ?",
 ["nᵢ. × n.ⱼ / n","nᵢ. + n.ⱼ − n","nᵢⱼ / n","n / (r × s)"],
 "Fréquence conjointe = produit des fréquences marginales : (nᵢ./n)(n.ⱼ/n) × n.");
N('p11',"Quand la statistique χ² d'un tableau de contingence est-elle nulle ?",
 ["Quand chaque effectif observé est égal à son effectif théorique nᵢ. n.ⱼ / n : indépendance empirique parfaite.","Quand les deux variables sont liées fonctionnellement.","Quand n est grand.","Jamais : χ² est toujours strictement positif."],
 "χ² = Σ (nᵢⱼ − nᵢ.n.ⱼ/n)² / (nᵢ.n.ⱼ/n) est une somme de termes positifs.");
N('p11',"Combien de degrés de liberté a le test du χ² d'indépendance pour un tableau r × s ?",
 ["(r − 1)(s − 1)","r × s","r + s − 2","n − 1"],
 "Les marges étant fixées, (r − 1)(s − 1) cases sont libres.");
N('p11',"Le V de Cramér est défini par…",
 ["V = √( Φ² / min(r − 1, s − 1) ), compris entre 0 et 1.","V = χ² / n, compris entre −1 et 1.","V = Φ² × min(r − 1, s − 1).","V = √(χ²), sans borne."],
 "On normalise Φ² par son maximum pour obtenir un indice entre 0 (indépendance) et 1 (liaison fonctionnelle).");
// p12 ACP théorie
N('p12',"L'inertie totale I_g du nuage des individus (poids 1/n, métrique M) est définie par…",
 ["I_g = (1/n) Σ d²_M(xᵢ, g) = trace(V M)","I_g = Σ λⱼ²","I_g = det(V M)","I_g = (1/n) Σ d²_M(xᵢ, 0) quelle que soit la position de g"],
 "Moyenne des carrés des distances au centre de gravité ; égale à la trace de VM et à la somme des valeurs propres.");
N('p12',"Que dit le théorème de Huygens sur l'inertie I_a du nuage par rapport à un point a ?",
 ["I_a = I_g + d²(g, a) : l'inertie est minimale au centre de gravité g.","I_a = I_g − d²(g, a).","I_a = I_g pour tout point a.","I_a = d²(g, a) / I_g."],
 "C'est pourquoi le sous-espace optimal de l'ACP passe par g.");
N('p12',"Pourquoi utilise-t-on la métrique D_(1/s²) (ACP normée) plutôt que la métrique identité ?",
 ["Pour que chaque variable ait le même poids : cela revient à faire l'ACP du tableau centré réduit, utile quand les unités diffèrent.","Pour annuler les corrélations entre variables.","Pour que l'inertie totale soit égale à n.","Pour que toutes les valeurs propres soient égales à 1."],
 "Sans réduction, une variable de grande variance (ex. en euros) écraserait les autres. Inertie totale = p.");
N('p12',"Dans une ACP normée sur p variables, que vaut la somme des valeurs propres λ₁ + … + λ_p ?",
 ["p","1","n","La somme des variances des variables brutes"],
 "Somme des valeurs propres = trace(R) = p.");
N('p12',"L'inertie du nuage projeté sur l'axe engendré par le vecteur u (M-normé) est maximale quand…",
 ["…u est le vecteur propre de V·M associé à la plus grande valeur propre λ₁, et l'inertie projetée vaut alors λ₁.","…u est le vecteur propre associé à la plus petite valeur propre.","…u est l'une des variables initiales.","…u est orthogonal à tous les vecteurs propres de V·M."],
 "Maximiser uᵀMVMu sous uᵀMu = 1 (multiplicateur de Lagrange) donne VMu = λu.");
N('p12',"Combien de valeurs propres non nulles une ACP sur n individus et p variables peut-elle avoir au maximum ?",
 ["min(n − 1, p)","n + p","max(n, p)","p − 1, toujours"],
 "Le rang du tableau centré est au plus min(n − 1, p) : le centrage fait perdre une dimension côté individus.");
N('p12',"Que valent la moyenne et la corrélation entre deux composantes principales cⱼ et cₖ (j ≠ k) ?",
 ["Moyenne nulle et corrélation nulle.","Moyenne λⱼ et corrélation 1.","Moyenne 1 et corrélation λⱼλₖ.","Moyenne nulle et corrélation égale à r(xʲ, xᵏ)."],
 "Les composantes sont des combinaisons linéaires des colonnes centrées (moyenne 0) et sont non corrélées entre elles.");
// p13 ACP lecture
N('p13',"Dans une ACP normée, que représente le pourcentage d'inertie expliquée par l'axe k ?",
 ["λₖ / (λ₁ + … + λ_p) = λₖ / p","λₖ / n","λₖ / λ₁","1 / λₖ"],
 "Part de l'inertie totale (= p en ACP normée) conservée par l'axe k.");
N('p13',"Selon le critère de Kaiser en ACP normée, quels axes conserve-t-on ?",
 ["Ceux dont la valeur propre est supérieure à 1, c'est-à-dire à la moyenne des valeurs propres.","Ceux dont la valeur propre est inférieure à 1.","Toujours les deux premiers.","Ceux qui expliquent moins de 10 % de l'inertie."],
 "La moyenne des λ vaut p/p = 1 : un axe de λ > 1 résume plus qu'une variable initiale.");
N('p13',"Sur le cercle des corrélations, deux variables représentées par des points proches du cercle et proches l'une de l'autre sont…",
 ["…fortement corrélées positivement.","…indépendantes.","…corrélées négativement.","…mal représentées sur le plan."],
 "Proches du cercle = bien représentées ; angle faible entre elles = corrélation proche de 1. Opposées = corrélation négative ; à angle droit = non corrélées.");
N('p13',"Une variable dont le point est proche du centre du cercle des corrélations…",
 ["…est mal représentée dans ce plan : on ne peut pas interpréter sa position.","…est fortement corrélée aux deux axes.","…a une moyenne nulle.","…a la plus grande variance."],
 "Sa corrélation avec c₁ et c₂ est faible : elle est liée à d'autres axes.");
N('p13',"La qualité de représentation d'un individu i sur l'axe k est mesurée par…",
 ["…le cos² de l'angle entre le vecteur g→xᵢ et l'axe k : c²ᵢₖ / d²(xᵢ, g).","…la contribution c²ᵢₖ / (n λₖ).","…la coordonnée cᵢₖ seule.","…λₖ / p."],
 "cos² proche de 1 : l'individu est bien représenté sur l'axe. La contribution mesure autre chose : son poids dans la construction de l'axe.");
N('p13',"La contribution de l'individu i à l'inertie de l'axe k vaut…",
 ["(1/n) c²ᵢₖ / λₖ","c²ᵢₖ / d²(xᵢ, g)","cᵢₖ / λₖ","λₖ / n"],
 "Les contributions de tous les individus à un axe somment à 1.");
N('p13',"Dans une ACP normée, que vaut la corrélation entre la variable xʲ et la composante principale cₖ ?",
 ["r(xʲ, cₖ) = √λₖ · uₖⱼ, où uₖⱼ est la j-ème coordonnée du vecteur propre unitaire de l'axe k.","r(xʲ, cₖ) = λₖ","r(xʲ, cₖ) = uₖⱼ / λₖ","r(xʲ, cₖ) = 1 / p"],
 "Conséquence : Σⱼ r²(xʲ, cₖ) = λₖ.");
N('p13',"Que fait-on d'une variable supplémentaire (illustrative) en ACP ?",
 ["On ne l'utilise pas pour calculer les axes, mais on la projette ensuite sur le cercle des corrélations pour aider l'interprétation.","On l'utilise deux fois dans le calcul des axes.","On la supprime avant de centrer les données.","On la place au centre de gravité g."],
 "Elle n'influence pas les axes ; on calcule ses corrélations avec les composantes.");
// p15 Régression
N('p15',"En régression linéaire simple par moindres carrés, que vaut le coefficient de détermination R² ?",
 ["R² = SCE / SCT = r²(X, Y), la part de la variance de Y expliquée par la droite.","R² = SCR / SCE","R² = r(X, Y), sans carré","R² = 1 + SCR / SCT"],
 "SCT = SCE + SCR, donc R² = 1 − SCR / SCT, entre 0 et 1.");
N('p15',"Quelle propriété vérifient les résidus eᵢ = yᵢ − ŷᵢ d'une régression avec constante ?",
 ["Leur somme est nulle et ils sont non corrélés avec les xᵢ (orthogonaux aux colonnes de X).","Ils sont tous égaux.","Leur somme vaut SCR.","Ils sont proportionnels aux xᵢ."],
 "C'est exactement ce que disent les équations normales Xᵀ(Y − XΘ̂) = 0.");
N('p15',"Dans le modèle linéaire simple gaussien, pour tester H₀ : β₁ = 0, on utilise…",
 ["T = β̂₁ / ŝ(β̂₁), qui suit une loi de Student à n − 2 degrés de liberté sous H₀.","T = β̂₁ × ŝ(β̂₁), de loi normale N(0, 1).","Un test du χ² à (r − 1)(s − 1) degrés de liberté.","T = β̂₀ / β̂₁, de loi de Fisher."],
 "On remplace σ par son estimateur s_R : d'où la loi de Student, n − 2 degrés de liberté.");
N('p15',"Que vaut la variance de l'estimateur β̂₁ dans le modèle simple ?",
 ["σ² / Σ (xᵢ − x̄)²","σ² × Σ (xᵢ − x̄)²","σ² / n","Σ (yᵢ − ȳ)² / (n − 2)"],
 "Plus les xᵢ sont dispersés, plus la pente est estimée précisément.");
N('p15',"Quelle condition garantit l'existence et l'unicité de Θ̂ = (XᵀX)⁻¹XᵀY ?",
 ["Les colonnes de X sont linéairement indépendantes (XᵀX inversible) : pas de colinéarité exacte entre variables explicatives.","n < p","Y est centré.","Les εᵢ suivent une loi de Bernoulli."],
 "Si une variable est combinaison linéaire des autres, XᵀX est singulière.");
N('p15',"La matrice H = X(XᵀX)⁻¹Xᵀ vérifie Ŷ = HY. Quelle est sa nature ?",
 ["Le projecteur orthogonal sur l'espace engendré par les colonnes de X (H symétrique, H² = H).","Une matrice de rotation.","La matrice de corrélation des variables explicatives.","L'inverse de XᵀX."],
 "Les moindres carrés projettent orthogonalement Y sur Im(X).");
N('p15',"Dans la régression linéaire multiple avec p variables explicatives et une constante, l'estimateur sans biais de σ² est…",
 ["SCR / (n − p − 1)","SCR / n","SCR / (n − 2), quel que soit p","SCT / (n − 1)"],
 "On divise par n moins le nombre de paramètres estimés (p + 1). Pour p = 1 on retrouve n − 2.");
N('p15',"Que se passe-t-il si le taux d'apprentissage α de la descente de gradient est trop grand ?",
 ["L'algorithme peut osciller ou diverger au lieu de converger vers le minimum.","Il converge toujours plus vite vers le minimum.","Il converge vers un maximum local.","Le gradient devient nul dès la première itération."],
 "Trop petit : convergence très lente. Trop grand : on « saute » par-dessus le minimum.");
N('p15',"Pourquoi la descente de gradient sur L(Θ) = (1/2)‖Y − XΘ‖² converge-t-elle (avec α bien choisi) vers la solution des moindres carrés ?",
 ["Parce que L est convexe : tout minimum local est global, et il est atteint là où ∇L = 0, c'est-à-dire XᵀXΘ = XᵀY.","Parce que L est linéaire en Θ.","Parce que le gradient est constant.","Parce que XᵀX est toujours la matrice identité."],
 "Fonction quadratique convexe (XᵀX semi-définie positive).");
N('p15',"Quelle est la différence entre descente de gradient « batch » et stochastique ?",
 ["Batch utilise toutes les observations à chaque mise à jour ; stochastique met à jour Θ avec une seule observation (ou un petit lot) à la fois.","Batch utilise une seule observation ; stochastique utilise toutes les données.","Stochastique calcule (XᵀX)⁻¹ à chaque itération.","Il n'y a aucune différence."],
 "Le gradient stochastique est plus rapide par itération, plus bruité.");
// p16 Vraisemblance, logistique, ML
N('p16',"Dans le modèle linéaire gaussien, quel est l'estimateur du maximum de vraisemblance de σ² ?",
 ["(1/n) Σ (yᵢ − XᵢΘ̂)², qui est biaisé.","(1/(n − p − 1)) Σ (yᵢ − XᵢΘ̂)², qui est sans biais.","(1/n) Σ (yᵢ − ȳ)²","σ̂² = Θ̂ᵀΘ̂"],
 "En annulant la dérivée de ℓ par rapport à σ², on obtient SCR / n. L'estimateur sans biais divise par n − p − 1.");
N('p16',"Dans la régression logistique, quelle est la loi de Y sachant X ?",
 ["Bernoulli de paramètre p = S(ΘᵀX), où S(z) = 1 / (1 + e^(−z)) est la sigmoïde.","Normale N(ΘᵀX, σ²).","Student à n − 2 degrés de liberté.","Uniforme sur [0, 1]."],
 "Y vaut 0 ou 1 ; la sigmoïde transforme ΘᵀX en probabilité.");
N('p16',"Quelle propriété vérifie la fonction sigmoïde S(z) = 1 / (1 + e^(−z)) ?",
 ["S(0) = 1/2, S est croissante à valeurs dans ]0 ; 1[ et S'(z) = S(z)(1 − S(z)).","S(0) = 0 et S est décroissante.","S prend ses valeurs dans ℝ.","S'(z) = e^z."],
 "La dérivée S(1 − S) simplifie le gradient de la log-loss.");
N('p16',"En régression logistique, avec un seuil de 0,5, on prédit Y = 1 lorsque…",
 ["ΘᵀX ≥ 0 : la frontière de décision est linéaire.","ΘᵀX ≥ 0,5","ΘᵀX ≤ 0","S(ΘᵀX) = 0"],
 "S(z) ≥ 1/2 ⇔ z ≥ 0.");
N('p16',"Quelle fonction de coût minimise-t-on en régression logistique (maximum de vraisemblance) ?",
 ["La log-loss (entropie croisée) : −Σ [ yᵢ ln S(ΘᵀXᵢ) + (1 − yᵢ) ln(1 − S(ΘᵀXᵢ)) ].","La somme des carrés (1/2) Σ (yᵢ − ΘᵀXᵢ)².","La valeur absolue Σ |yᵢ − ΘᵀXᵢ|.","La trace de XᵀX."],
 "C'est −ℓ(Θ) pour une loi de Bernoulli. Pas de formule explicite : on utilise la descente de gradient.");
N('p16',"Le gradient de la log-loss de la régression logistique s'écrit…",
 ["Xᵀ( S(XΘ) − Y )","−Xᵀ(Y − XΘ)","(XᵀX)⁻¹XᵀY","S(XΘ)ᵀ Y"],
 "Même forme que pour les moindres carrés, avec S(XΘ) à la place de XΘ.");
N('p16',"Qu'apporte la régularisation Ridge (pénalité λ‖Θ‖²) à la régression linéaire ?",
 ["Θ̂ = (XᵀX + λI)⁻¹XᵀY : la matrice devient inversible et les coefficients sont réduits, ce qui limite le sur-apprentissage.","Elle met exactement à zéro les coefficients inutiles.","Elle augmente la variance de l'estimateur.","Elle supprime la constante du modèle."],
 "Lasso (pénalité ‖Θ‖₁) peut annuler des coefficients ; Ridge les réduit sans les annuler.");
N('p16',"Un modèle a une erreur très faible sur les données d'apprentissage et forte sur les données de test. C'est…",
 ["…du sur-apprentissage (overfitting) : le modèle est trop complexe pour les données.","…du sous-apprentissage (underfitting).","…le signe d'un modèle parfait.","…dû à un taux d'apprentissage trop petit."],
 "Remèdes : régularisation, plus de données, modèle plus simple, validation croisée.");
})();
