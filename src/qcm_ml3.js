// 3ᵉ QCM : questions supplémentaires (calculs rapides + pièges), comptées dans « Entraînement 3ᵉ QCM »
(function(){
const N = (c, q, o, e) => { Q('proba', c, q, o, e); QUESTIONS[QUESTIONS.length - 1].tag = 'qcm3s'; };

// ---------- p10 Corrélation, matrices ----------
N('p10',"x = (1, 2, 3) et y = (2, 4, 6). Que valent Cov(X, Y) (en 1/n) et r(X, Y) ?",["Cov = 4/3 et r = 1","Cov = 4 et r = 1","Cov = 4/3 et r = 0,5","Cov = 2 et r = 2"],"x̄ = 2, ȳ = 4 ; Σ(xᵢ − x̄)(yᵢ − ȳ) = 2 + 0 + 2 = 4 ; Cov = 4/3. y = 2x exactement ⇒ r = 1.");
N('p10',"On sait que Cov(X, Y) = 6, σ_X = 2 et σ_Y = 5. Que vaut r(X, Y) ?",["0,6","1,2","0,3","3"],"r = 6 / (2 × 5) = 0,6.");
N('p10',"Que valent r(X, X) et r(X, −X) ?",["1 et −1","1 et 0","0 et −1","1 et 1"],"X et −X sont liés par une relation affine de pente négative.");
N('p10',"Que vaut Cov(X, X) ?",["Var(X)","0","1","σ_X"],"La diagonale de V contient les variances.");
N('p10',"Pour un tableau X de n individus et p variables, quelles sont les tailles de V = (1/n) YᵀY et de la matrice de centrage A ?",["V est p × p et A est n × n","V est n × n et A est p × p","V et A sont n × p","V est p × n et A est n × p"],"V croise les variables entre elles ; A agit sur les lignes (individus).");
N('p10',"Les données sont centrées réduites. Quelle relation lie V et R ?",["V = R","V = n R","R = V²","R = V⁻¹"],"Après réduction, les variances valent 1 et les covariances sont les corrélations.");
N('p10',"Avec 6 variables, combien de coefficients de corrélation distincts (hors diagonale) contient la matrice R ?",["15","36","30","6"],"p(p − 1)/2 = 6 × 5 / 2 = 15 (R est symétrique).");
N('p10',"Deux variables ont r = 0. Que peut-on conclure ?",["Il n'y a pas de liaison linéaire entre elles, mais il peut exister une liaison non linéaire","Elles sont indépendantes","Elles sont égales","L'une est constante"],"Contre-exemple classique : y = x² avec x symétrique autour de 0 donne r = 0.");
N('p10',"Dans l'espace ℝⁿ des variables centrées, que signifie r(xʲ, xᵏ) = 0 ?",["Les vecteurs xʲ et xᵏ sont orthogonaux","Les vecteurs sont colinéaires","Les vecteurs ont la même norme","Les variables ont la même moyenne"],"r = cosinus de l'angle : cos = 0 ⇔ angle droit.");
N('p10',"Un coefficient de corrélation multiple R(Y ; X¹, X²) = 0,95 signifie…",["qu'une combinaison linéaire de X¹ et X² approche très bien Y : une régression linéaire est pertinente","que X¹ et X² sont très corrélées entre elles","que Y est indépendante de X¹ et X²","que r(Y, X¹) = 0,95 nécessairement"],"R est la meilleure corrélation possible entre Y et une combinaison des Xʲ.");

// ---------- p11 Autres liaisons ----------
N('p11',"Deux juges classent 5 candidats dans l'ordre exactement inverse. Que vaut le coefficient de Spearman ?",["−1","0","1","−5"],"Rangs parfaitement inversés.");
N('p11',"La variance inter-modalités de Y vaut 6 et la variance intra-modalités vaut 2. Que vaut η²(Y|X) ?",["0,75","3","0,25","0,33"],"Variance totale = 6 + 2 = 8 ; η² = 6/8 = 0,75.");
N('p11',"Dans un tableau de contingence avec n = 200, une ligne a pour total 80 et une colonne 50. Quel est l'effectif théorique de la case sous indépendance ?",["20","40","130","16"],"80 × 50 / 200 = 20.");
N('p11',"Pour un tableau de contingence 3 × 4, quelle est la valeur maximale de Φ² ?",["2","3","6","1"],"min(r − 1, s − 1) = min(2, 3) = 2.");
N('p11',"Combien de degrés de liberté pour le test du χ² sur un tableau 3 × 4 ?",["6","12","7","5"],"(3 − 1)(4 − 1) = 6.");
N('p11',"Pour deux variables qualitatives, χ² = 18 et n = 90. Que vaut Φ² ?",["0,2","5","1 620","0,02"],"Φ² = χ² / n = 18/90.");
N('p11',"Quel outil choisir pour mesurer la liaison entre la filière (qualitative) et la note (quantitative) ?",["Le rapport de corrélation η²","Le coefficient de Pearson r","Le coefficient de Spearman","La covariance"],"Une qualitative et une quantitative : η².");
N('p11',"Pourquoi utilise-t-on le coefficient de Spearman plutôt que Pearson ?",["Pour des variables ordinales ou une liaison monotone non linéaire","Pour deux variables qualitatives nominales","Pour mesurer une covariance","Pour calculer une moyenne conditionnelle"],"Spearman ne regarde que les rangs.");

// ---------- p12 ACP théorie ----------
N('p12',"L'inertie du nuage par rapport à g vaut 5 et d²(g, a) = 2. Que vaut l'inertie par rapport au point a ?",["7","3","10","2,5"],"Huygens : I_a = I_g + d²(g, a).");
N('p12',"Une ACP est faite sur n = 3 individus et p = 10 variables. Combien de valeurs propres non nulles au plus ?",["2","3","10","9"],"min(n − 1, p) = min(2, 10) = 2.");
N('p12',"Dans une ACP non normée (métrique identité), l'inertie totale est égale à…",["la somme des variances des variables (trace de V)","p","n","1"],"I_g = trace(V·M) ; avec M = I, trace(V).");
N('p12',"Quelle est la variance de la 2ᵉ composante principale c₂ ?",["λ₂","λ₁","1","λ₂²"],"Var(cⱼ) = λⱼ.");
N('p12',"Pourquoi le sous-espace principal doit-il passer par le centre de gravité g ?",["Parce que l'inertie est minimale en g (Huygens) : c'est là que la projection perd le moins","Parce que g est toujours l'origine des variables brutes","Parce que g est un individu du nuage","Pour que les valeurs propres soient égales à 1"],"I_a = I_g + d²(g, a) est minimale pour a = g.");
N('p12',"L'ACP est une méthode…",["non supervisée de réduction de dimension","supervisée de classification","de régression sur une variable cible","de test d'hypothèse"],"Pas de variable cible : on résume le tableau.");
N('p12',"Dans l'espace des variables ℝⁿ (variables centrées, poids 1/n), à quoi correspond la norme d'une variable ?",["À son écart-type","À sa moyenne","À sa variance au carré","À n"],"‖xʲ‖² = variance, donc ‖xʲ‖ = écart-type.");
N('p12',"Quelle affirmation sur les axes principaux est vraie ?",["Ils sont orthogonaux deux à deux (pour la métrique M)","Ils sont tous colinéaires","Ils correspondent aux variables initiales","Ils sont triés par valeur propre croissante"],"Vecteurs propres d'une matrice M-symétrique : orthogonaux ; on les classe par λ décroissante.");

// ---------- p13 ACP lecture ----------
N('p13',"ACP normée sur 5 variables, λ₁ = 2,5. Quel pourcentage d'inertie porte l'axe 1 ?",["50 %","25 %","2,5 %","12,5 %"],"λ₁ / p = 2,5 / 5.");
N('p13',"ACP normée, valeurs propres 2,5 ; 1,5 ; 0,6 ; 0,3 ; 0,1. Combien d'axes garde Kaiser, et quel % le plan 1-2 résume-t-il ?",["2 axes, 80 %","3 axes, 92 %","2 axes, 40 %","1 axe, 50 %"],"λ > 1 pour 2,5 et 1,5 ; (2,5 + 1,5)/5 = 80 %.");
N('p13',"ACP normée : λ₁ = 4 et la coordonnée de la variable xʲ sur le 1er vecteur propre unitaire est u₁ⱼ = 0,4. Que vaut r(xʲ, c₁) ?",["0,8","1,6","0,1","0,4"],"r = √λ₁ · u₁ⱼ = 2 × 0,4.");
N('p13',"Sur le cercle des corrélations, deux variables bien représentées forment un angle droit. Que vaut approximativement leur corrélation ?",["0","1","−1","0,5"],"cos(90°) = 0.");
N('p13',"Pour un individu, que vaut la somme de ses cos² sur tous les axes ?",["1","λ₁","p","0"],"Sur tous les axes, l'individu est parfaitement représenté.");
N('p13',"Que vaut la somme des contributions de tous les individus à un axe donné ?",["100 %","λₖ %","Le nombre d'individus","0"],"Chaque contribution est une part de l'inertie de l'axe.");
N('p13',"Quelle commande FactoMineR affiche le cercle des corrélations du plan 1-3 ?",["plot(res, choix = \"var\", axes = c(1, 3))","plot(res, choix = \"ind\", axes = c(1, 3))","res$eig[1:3]","summary(res, axes = 3)"],"choix = \"var\" : variables ; axes = c(1, 3) : plan 1-3.");
N('p13',"Que contient res$eig après PCA() ?",["Les valeurs propres, le % d'inertie et le % cumulé de chaque axe","Les coordonnées des individus","Les corrélations des variables","Les cos² des individus"],"Sert à choisir le nombre d'axes.");
N('p13',"Un individu a une très forte contribution à l'axe 1 et se trouve très loin du centre. Qu'en penser ?",["Il pèse beaucoup dans la construction de l'axe : l'axe est en partie dû à lui (individu atypique possible)","Il est mal représenté","Il faut l'ajouter en supplémentaire","Il n'a aucune influence sur l'ACP"],"Un individu extrême peut « tirer » un axe à lui seul.");

// ---------- p15 Régression ----------
N('p15',"On a Cov(X, Y) = 6, σ²(X) = 4, x̄ = 10 et ȳ = 20. Quelle est la droite des moindres carrés ?",["y = 5 + 1,5x","y = 1,5 + 5x","y = 20 + 1,5x","y = −10 + 3x"],"β₁ = 6/4 = 1,5 ; β₀ = 20 − 1,5 × 10 = 5.");
N('p15',"r(X, Y) = 0,8, σ_Y = 10 et σ_X = 4. Que vaut la pente β₁ ?",["2","0,32","3,2","8"],"β₁ = r σ_Y / σ_X = 0,8 × 10 / 4.");
N('p15',"La droite des moindres carrés est y = 1 + 2x et x̄ = 3. Que vaut ȳ ?",["7","6","3","1"],"La droite passe par (x̄, ȳ) : ȳ = 1 + 2 × 3.");
N('p15',"SCT = 50 et SCR = 12. Que valent SCE et R² ?",["SCE = 38 et R² = 0,76","SCE = 62 et R² = 0,24","SCE = 38 et R² = 0,24","SCE = 12 et R² = 0,76"],"SCE = SCT − SCR ; R² = SCE/SCT.");
N('p15',"En régression simple, r(X, Y) = −0,9. Que vaut R² ?",["0,81","−0,81","0,9","−0,9"],"R² = r² ≥ 0.");
N('p15',"Régression simple avec n = 11 et SCR = 18. Que vaut l'estimation sans biais s²_R ?",["2","18/11","1,8","9"],"s²_R = SCR / (n − 2) = 18 / 9.");
N('p15',"β̂₁ = 2,4 et son écart-type estimé s_B₁ = 0,8. Que vaut la statistique de test de H₀ : β₁ = 0 ?",["3","1,92","0,33","3,2"],"t = β̂₁ / s_B₁.");
N('p15',"β̂₁ = 2, s_B₁ = 0,5 et le quantile de Student vaut 2,1. Quel est l'intervalle de confiance de β₁ ?",["[0,95 ; 3,05]","[1,5 ; 2,5]","[−0,1 ; 4,1]","[1,05 ; 2,95]"],"2 ± 2,1 × 0,5 = 2 ± 1,05.");
N('p15',"L'intervalle de confiance à 95 % de la pente est [−0,3 ; 1,2]. Que conclut-on au risque 5 % ?",["On ne rejette pas H₀ : β₁ = 0, la pente n'est pas significative","La pente est significativement positive","La pente vaut 0,45 avec certitude","Le modèle est faux"],"0 appartient à l'intervalle.");
N('p15',"Régression multiple : n = 30 observations, p = 4 variables explicatives et une constante. Combien de degrés de liberté pour les tests de Student ?",["25","26","28","30"],"n − p − 1 = 30 − 4 − 1.");
N('p15',"R² = 0,8, n = 21 et p = 4. Que vaut le R² ajusté ?",["0,75","0,8","0,84","0,6"],"1 − (1 − 0,8)(21 − 1)/(21 − 4 − 1) = 1 − 0,2 × 20/16 = 0,75.");
N('p15',"SCE = 60, SCR = 40, p = 2 et n = 23. Que vaut la statistique F du test global ?",["15","1,5","30","7,5"],"F = (SCE/p) / (SCR/(n − p − 1)) = 30 / 2.");
N('p15',"Avec une constante et 3 variables explicatives, quelle est la taille de XᵀX ?",["4 × 4","3 × 3","n × n","n × 4"],"X a 3 + 1 colonnes ; XᵀX est (p + 1) × (p + 1).");
N('p15',"Descente de gradient : θ = 1, la composante du gradient vaut 4 et α = 0,1. Que vaut θ après une itération ?",["0,6","1,4","−3","0,96"],"θ − α × gradient = 1 − 0,4.");
N('p15',"Que vaut la moyenne des valeurs ajustées ŷᵢ dans une régression avec constante ?",["ȳ","0","x̄","β₁"],"Σ eᵢ = 0 donc la moyenne des ŷᵢ est celle des yᵢ.");
N('p15',"On note b la pente de Y en X et b' la pente de X en Y. Que vaut b × b' ?",["r²","1","r","0"],"b = Cov/σ²_X et b' = Cov/σ²_Y ⇒ b·b' = Cov²/(σ²_X σ²_Y) = r². Les deux droites sont différentes sauf si |r| = 1.");
N('p15',"Que signifie l'hypothèse d'homoscédasticité du modèle linéaire ?",["Les erreurs εᵢ ont toutes la même variance σ²","Les erreurs sont nulles","Les variables explicatives sont indépendantes","Y suit une loi uniforme"],"Les 4 hypothèses : linéarité, indépendance, normalité, variance constante.");
N('p15',"Dans R, que fait lm(y ~ x - 1) ?",["Une régression sans ordonnée à l'origine (passant par 0)","Une régression de y sur x − 1","Une régression qui enlève la première observation","Une régression polynomiale"],"Le « − 1 » retire la constante du modèle.");

// ---------- p16 Vraisemblance, logistique, ML ----------
N('p16',"Régression simple gaussienne : SCR = 20 et n = 10. Que valent l'estimateur du maximum de vraisemblance de σ² et l'estimateur sans biais ?",["EMV = 2 et sans biais = 2,5","EMV = 2,5 et sans biais = 2","Les deux valent 2","EMV = 20 et sans biais = 2"],"EMV = SCR/n ; sans biais = SCR/(n − 2) = 20/8.");
N('p16',"Que vaut S(ln 3) pour la sigmoïde S(t) = 1/(1 + e⁻ᵗ) ?",["0,75","0,25","3","0,5"],"e^(−ln 3) = 1/3 ; S = 1/(1 + 1/3) = 3/4.");
N('p16',"En régression logistique, ΘᵀX = −1 pour une observation. Quelle classe prédit-on (seuil 0,5) ?",["0","1","On ne peut pas décider","−1"],"ΘᵀX < 0 ⇒ S(ΘᵀX) < 0,5.");
N('p16',"Les erreurs de prédiction d'un modèle sur 4 points de test sont 2, −2, 2, −2. Que vaut la RMSE ?",["2","0","4","1"],"Moyenne des carrés = 4 ; racine = 2. (La moyenne simple des erreurs vaut 0 : c'est pour ça qu'on met au carré.)");
N('p16',"Que se passe-t-il quand on fait tendre λ vers l'infini en régression Ridge ?",["Les coefficients θⱼ (sauf la constante) sont écrasés vers 0","Le modèle sur-apprend de plus en plus","Le taux d'apprentissage augmente","On retrouve exactement les moindres carrés"],"λ = 0 : moindres carrés ; λ très grand : pénalité dominante, coefficients proches de 0.");
N('p16',"Quelle régularisation peut mettre certains coefficients exactement à 0 (sélection de variables) ?",["Lasso (L1)","Ridge (L2)","La descente de gradient sans pénalité","La log-loss"],"La pénalité en valeur absolue produit des solutions creuses.");
N('p16',"Un polynôme de degré 15 passe par presque tous les points d'entraînement mais prédit mal sur le test. Ce phénomène s'appelle…",["le sur-apprentissage (overfitting)","le sous-apprentissage (underfitting)","la régularisation","la multicolinéarité"],"Le modèle a appris le bruit.");
N('p16',"Le K-means regroupe des clients en 4 groupes sans étiquette connue. C'est…",["de l'apprentissage non supervisé (clustering)","de la régression supervisée","de la classification supervisée","une ACP"],"Pas de variable cible.");
N('p16',"Pour une observation avec yᵢ = 1, quelle prédiction p̂ = S(ΘᵀXᵢ) donne la plus grande log-loss ?",["p̂ = 0,01","p̂ = 0,99","p̂ = 0,5","p̂ = 0,9"],"Le terme vaut −ln(p̂) : très grand quand on prédit presque 0 alors que la vérité est 1.");
N('p16',"Quelle est la vraisemblance d'un échantillon i.i.d. de Bernoulli(p) contenant k succès sur n ?",["pᵏ (1 − p)ⁿ⁻ᵏ","k p","p / n","(1 − p)ᵏ pⁿ⁻ᵏ"],"Produit des P(Yᵢ = yᵢ) ; l'EMV est p̂ = k/n.");
N('p16',"Parmi ces méthodes, laquelle est une méthode de classification supervisée ?",["La régression logistique","Le K-means","L'ACP","Le clustering hiérarchique"],"Elle apprend à partir de données étiquetées 0/1.");

// ---------- p17 TD5 ----------
N('p17',"Dans un graphique des résidus contre les valeurs ajustées, les résidus forment une parabole. Que faire ?",["Ajouter un terme au carré (régression polynomiale)","Supprimer la constante","Utiliser un test du χ²","Rien : c'est le comportement attendu"],"Une forme dans les résidus montre que la relation n'est pas linéaire.");
N('p17',"Dans summary(lm(...)), « Residual standard error: 2 on 48 degrees of freedom » pour une régression simple. Combien d'observations ?",["50","48","49","46"],"ddl = n − 2 ⇒ n = 50 (et s_R = 2).");
N('p17',"Quelle commande donne les résidus d'un modèle m ?",["residuals(m)","fitted(m)","coef(m)","predict(m)"],"Résidus = valeurs observées − fitted(m).");
})();
