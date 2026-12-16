// Questions sur le TD 2 (sujet officiel) et le TD 3 (persistance)
(function(){
SIMPLE.j14 = `<p class="lead">TD 2 : créer deux annotations (<b>InfosGen</b> pour l'auteur, la séance et le groupe ; <b>InfosDev</b> pour l'état d'avancement), annoter Calculatrice, puis les lire par introspection pour sortir des comptes-rendus et exécuter seulement les méthodes finalisées.</p><p>Les trois réflexes : <b>RUNTIME</b> sinon getAnnotation renvoie null ; <b>@Documented</b> pour la Javadoc ; un membre sans <b>default</b> est obligatoire.</p>`;
SIMPLE.j19 = `<p class="lead">TD 3 : sauver une promotion d'étudiants dans un fichier et la relire, en testant tous les réglages de la sérialisation.</p><p><b>Serializable</b> : aucun constructeur appelé, transient = pas sauvé, déclarer serialVersionUID. <b>serialPersistentFields</b> : la liste exacte des champs (transient ignoré). <b>Externalizable</b> : on écrit tout soi-même et le constructeur public sans paramètre est appelé (obligatoire).</p>`;

// ---- TD 2 ----
Q('java','j14',"Le sujet demande que InfosGen et InfosDev soient « présentes à l'exécution » et « dans la documentation ». Quelles méta-annotations ?",["@Retention(RetentionPolicy.RUNTIME) et @Documented","@Retention(CLASS) et @Inherited","@Target(TYPE) et @Documented","@Retention(SOURCE) et @Repeatable"],"RUNTIME pour l'introspection, @Documented pour la Javadoc.");
Q('java','j14',"Quel @Target pour InfosGen (classes, constructeurs, méthodes et champs) ?",["{ElementType.TYPE, ElementType.CONSTRUCTOR, ElementType.METHOD, ElementType.FIELD}","{ElementType.CLASS, ElementType.METHOD, ElementType.FIELD}","ElementType.ALL","{ElementType.TYPE, ElementType.PARAMETER}"],"TYPE = classe, interface, enum. Il n'existe pas d'ElementType.CLASS.");
Q('java','j14',"Dans InfosGen, quels membres sont obligatoires à chaque utilisation ?",["nom et groupe (pas de valeur par défaut)","nom seulement","tous","aucun"],"prenom() default \"\" et seance() default 1 peuvent être omis.");
Q('java','j14',"Que se passe-t-il si on pose @InfosDev sur le champ dernierResultat ?",["Erreur de compilation : annotation not applicable to this kind of declaration","Elle est ignorée à l'exécution","getAnnotation renvoie null","Rien, ça marche"],"InfosDev a @Target({CONSTRUCTOR, METHOD}).");
Q('java','j14',"Pour la 3.2, comment obtenir le constructeur par défaut de la classe ?",["c.getDeclaredConstructor() (lève NoSuchMethodException s'il n'existe pas)","c.getConstructors()[0]","c.newInstance()","c.getDeclaredConstructors(null)"],"Sans paramètre = constructeur par défaut ; on vérifie ensuite son InfosDev.");
Q('java','j14',"En 3.2, pourquoi multiplier(double, double) n'est-elle pas exécutée ?",["Elle est annotée etat = COMPLETE, pas FINALISEE","Elle n'a pas de paramètre Double","Elle est private","Elle n'a pas d'InfosGen"],"Seules les méthodes FINALISEE dont tous les paramètres sont double ou Double sont lancées.");
Q('java','j14',"Pourquoi getDernierResultat() n'apparaît-elle pas dans le compte-rendu C ?",["Elle a été créée à la séance 2 (et elle est FINALISEE)","Elle est générée","Elle n'a pas de paramètre","Elle est public"],"C = méthodes de la séance 3 non finalisées.");
Q('java','j14',"La méthode appelée par invoke lève ArithmeticException. Que reçoit l'appelant ?",["Une InvocationTargetException, dont getCause() est l'ArithmeticException","Directement l'ArithmeticException","Une IllegalAccessException","Rien, l'exception est perdue"],"invoke enveloppe toujours l'exception de la méthode appelée.");
Q('java','j14',"Pourquoi une seule méthode afficheAnnotations(AnnotatedElement e, ...) suffit-elle pour classe, champs, constructeurs et méthodes ?",["Class, Field, Constructor et Method implémentent AnnotatedElement","Elles héritent toutes de Member","Grâce aux génériques","Parce que les annotations sont static"],"getDeclaredAnnotations() est défini dans AnnotatedElement.");
Q('java','j14',"AnalyseurDeClasse affiche les annotations de Calculatrice. Pourquoi @Override n'apparaît jamais ?",["Sa rétention est SOURCE : elle n'existe plus dans le .class","Elle n'est pas @Documented","getDeclaredAnnotations ignore java.lang","Elle est sur la superclasse"],"Seules les annotations RUNTIME sont visibles par introspection.");
FILL('java','j14',"Complète la déclaration de InfosDev.",`@Documented
@Retention(RetentionPolicy.⟨1⟩)
@Target({ElementType.CONSTRUCTOR, ElementType.⟨2⟩})
public @interface InfosDev {
    enum Etat { PARTIELLE, COMPLETE, FINALISEE }
    Etat etat() ⟨3⟩ Etat.PARTIELLE;
    boolean teste() default false;
    boolean genere() default false;
}`,[["RUNTIME","CLASS","SOURCE"],["METHOD","FIELD","TYPE"],["default","=","value"]],"Valeurs par défaut demandées : partielle, non testée, non générée.");
FILL('java','j14',"Complète le test de la 3.2 sur une méthode m.",`InfosDev d = m.⟨1⟩(InfosDev.class);
if (d == null || d.etat() != InfosDev.Etat.FINALISEE) continue;
for (Class<?> t : m.⟨2⟩())
    if (t != double.class && t != ⟨3⟩) tousDouble = false;`,[["getAnnotation","getAnnotations","isAnnotationPresent"],["getParameterTypes","getReturnType","getParameters"],["Double.class","Integer.class","double"]],"double.class (primitif) et Double.class (enveloppe) sont deux objets Class différents.");
SORT('java','j14',"Calculatrice annotée : la méthode est-elle exécutée en 3.2 ?",["Exécutée","Non exécutée"],[["additionner (FINALISEE)",0],["soustraire (FINALISEE)",0],["diviser (FINALISEE)",0],["multiplier (COMPLETE)",1],["resetDernierResultat (sans paramètre)",1],["getDernierResultat (sans paramètre)",1],["main (pas d'InfosDev)",1]],"Condition : FINALISEE et au moins un paramètre, tous double ou Double.");

// ---- TD 3 ----
Q('java','j19',"Exercice 1a : comment ne pas sauvegarder le numéro de téléphone ?",["private transient String numTel;","private static String numTel;","private final String numTel;","@Ignore String numTel;"],"Après relecture, numTel vaut null.");
Q('java','j19',"Exercice 1a : après relecture, rootEtudiant == etudiants.get(0) donne…",["true : les 3 objets ont été écrits dans le même flot","false : la désérialisation crée des copies","une exception","true seulement si Etudiant redéfinit equals"],"Dans un même flot, un objet déjà écrit est remplacé par une référence.");
Q('java','j19',"Exercice 1a : les messages « Constructeur par défaut de… » s'affichent-ils au chargement ?",["Non : aucun constructeur des classes Serializable n'est appelé","Oui, pour chaque objet","Seulement pour Etudiant","Seulement pour Adresse"],"Seul le constructeur de la 1re superclasse non sérialisable (Object) est exécuté.");
Q('java','j19',"Exercice 1b : on ajoute prenom2 à Personne SANS serialVersionUID, puis on relit l'ancien fichier.",["InvalidClassException : serialVersionUID incompatible","prenom2 vaut null","prenom2 prend la valeur du constructeur","NotSerializableException"],"L'UID calculé dépend de la structure de la classe : il a changé.");
Q('java','j19',"Exercice 1b, AVEC serialVersionUID = 1L : que vaut prenom2 (initialisé dans le constructeur par défaut) après relecture ?",["null","la valeur du constructeur","\"\"","une exception est levée"],"Le champ absent du flot prend sa valeur par défaut, et le constructeur n'est pas appelé.");
Q('java','j19',"Exercice 1b, AVEC serialVersionUID : on renomme prenom en prenom1. Résultat ?",["Lecture OK mais prenom1 = null : la valeur est perdue","prenom1 reçoit l'ancienne valeur de prenom","InvalidClassException","ClassNotFoundException"],"Un renommage = suppression + ajout d'un champ.");
Q('java','j19',"Exercice 2a : deux façons de ne pas sérialiser l'adresse d'une Personne ?",["transient Adresse adresse, ou serialPersistentFields sans adresse","static Adresse adresse, ou final Adresse adresse","Adresse non Serializable, ou private Adresse","writeExternal, ou @Transient"],"Une Adresse non Serializable lèverait NotSerializableException.");
Q('java','j19',"Exercice 2b : adresse transient dans Personne. Comment la sauver quand même pour un Etudiant ?",["writeObject / readObject privés dans Etudiant qui écrivent et relisent getAdresse() après default…Object()","Redéclarer adresse dans Etudiant","Retirer transient","Rendre Personne Externalizable"],"Les parents (des Personne) gardent adresse = null.");
Q('java','j19',"Exercice 3a : numTel est transient mais figure dans serialPersistentFields d'Etudiant. Est-il sauvegardé ?",["Oui : serialPersistentFields remplace le calcul par défaut, transient est ignoré","Non : transient l'emporte","Erreur de compilation","InvalidClassException"],"Vu à l'exécution : numTel=\"9294562389\" après relecture.");
Q('java','j19',"Exercice 3a : Adresse ne liste que ville et numero. Que vaut rue après relecture ?",["null","\"Valrose\"","\"\"","une exception"],"Seuls les champs listés sont sauvés.");
Q('java','j19',"Exercice 4a : avec Externalizable, que pouvez-vous dire des constructeurs par défaut ?",["Ils sont appelés au chargement et doivent être public et sans paramètre (sinon InvalidClassException: no valid constructor)","Ils ne sont jamais appelés","Ils sont facultatifs","Seul celui d'Object est appelé"],"La JVM crée l'objet avec ce constructeur, puis appelle readExternal.");
Q('java','j19',"Exercice 4a : dans Etudiant2.writeExternal, que faut-il faire en premier ?",["super.writeExternal(out) pour écrire les champs de Personne2","out.defaultWriteObject()","rien, les champs hérités sont automatiques","appeler writeObject(this)"],"Avec Externalizable rien n'est automatique, même pas les champs hérités.");
Q('java','j19',"Exercice 4b : Personne3 n'est pas sérialisable. Pourquoi ne pas faire out.writeObject(parents) ?",["NotSerializableException : un Personne3[] contient des objets non sérialisables","Les tableaux ne sont jamais sérialisables","Cela écrirait null","Ça marche très bien"],"On écrit le nombre de parents puis leurs champs, et on les recrée avec new Personne3().");
SORT('java','j19',"Au chargement, un constructeur est-il appelé ?",["Oui","Non"],[["Etudiant2 (Externalizable)",0],["Adresse2 (Externalizable)",0],["Etudiant3 (Externalizable, parent non sérialisable)",0],["Personne (Serializable)",1],["Etudiant (Serializable)",1],["Adresse (Serializable)",1]],"Externalizable : constructeur public sans paramètre. Serializable : aucun.");
FILL('java','j19',"Complète saveEtudiants.",`void saveEtudiants(String nomFichier) throws ⟨1⟩ {
    try (ObjectOutputStream oos = new ObjectOutputStream(new ⟨2⟩(nomFichier))) {
        oos.writeObject(etudiants);
        oos.writeObject(rootEtudiant);
        oos.⟨3⟩(rootAdresse);
    }
}`,[["IOException","ClassNotFoundException","Exception"],["FileOutputStream","FileWriter","FileInputStream"],["writeObject","write","writeExternal"]],"Le même flot pour les 3 objets : le partage est conservé.");
FILL('java','j19',"Complète la solution de l'exercice 2b (dans Etudiant).",`private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
    ois.⟨1⟩();
    setAdresse((⟨2⟩) ois.readObject());
}`,[["defaultReadObject","readFields","readExternal"],["Adresse","Personne","Object"]],"Lire dans le même ordre qu'à l'écriture.");
})();
