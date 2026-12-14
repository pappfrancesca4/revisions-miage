// Programmation avancée (Java) : contrôles à refaire (questions rédigées avec correction) + exercices interactifs annotations / sérialisation
(function(){
const S = SUBJECTS.find(s => s.id === 'java');
const A = S.ANNEXES;
// X = question de contrôle : énoncé + code + barème + éléments attendus + correction (~~~ = bloc de code)
function X(tag, sec, c, q, pts, code, items, model) {
  const o = E('java', c, q, items, Math.max(1, Math.ceil(items.length * 0.6)), model.replace(/~~~/g, '```'), '');
  o.tag = tag; o.sec = sec; o.pts = pts; if (code) o.code = code; o.id = 'java:' + tag + ':' + o.id.split(':').pop();
  return o;
}
const T = (s, extra) => { const o = s; o.tag = 'drill'; return o; };

S.blancs = [
  { icon:'clock', label:'Refaire le contrôle 2025', sub:'Le vrai sujet, question par question, avec la correction', opts:{ tag:'c2025', ordered:true } },
  { icon:'clock', label:'Contrôle d\'entraînement A', sub:'Même structure que 2025 (VoitureElectrique)', opts:{ tag:'cA', ordered:true } },
  { icon:'clock', label:'Contrôle d\'entraînement B', sub:'D\'autres pièges (static, Object, @Repeatable, DTO)', opts:{ tag:'cB', ordered:true } },
  { icon:'quiz', label:'Questions du contrôle 2024', sub:'D\'après la fiche de révision', opts:{ tag:'c2024', ordered:true } },
  { icon:'shuffle', label:'Contrôle généré', sub:'8 questions tirées des 4 sujets, dans l\'ordre du contrôle', opts:{ type:'essay', n:8, ordered:'sec' } },
  { icon:'shuffle', label:'Exercices de code', sub:'Annotations, sérialisation, introspection : compléter, ordonner, écrire', opts:{ tag:'drill', n:15 } },
];

// ================= Contrôle 2025 =================
X('c2025',1,'j10',"Q1.1 · Que pensez-vous de l'affirmation « la description de tous les champs d'un objet se trouve dans une seule classe » ? Justifier.",1,'',
 ["Faux","Les champs sont déclarés dans la classe ET dans ses super-classes","Exemple : nom, universites, AccepteLesAnnotations sont déclarés dans Langage","getDeclaredFields ne donne que la classe elle-même → remonter avec getSuperclass()","getFields : seulement les public (hérités compris)"],
 `Faux. Les champs d'un objet sont déclarés dans sa classe et dans toutes ses super-classes. Un LangageOrienteObjet a NbParentsPossible et trace (déclarés dans LangageOrienteObjet), mais aussi nom, universites et AccepteLesAnnotations, déclarés dans Langage.

Par introspection, getDeclaredFields() ne renvoie que les champs déclarés dans la classe elle-même : pour obtenir tous les champs il faut remonter la hiérarchie avec getSuperclass(). getFields() renvoie aussi les champs hérités, mais seulement les public.
~~~
for (Class<?> c = obj.getClass(); c != null; c = c.getSuperclass())
    for (Field f : c.getDeclaredFields()) System.out.println(f.getName());
~~~`);
X('c2025',1,'j10',"Q1.2 · Que pouvez-vous dire à propos de la déclaration ci-dessous ? Justifier.",1,`@Target({ElementType.ANNOTATION_TYPE})
public class LangageOrienteObjet extends Langage {...}`,
 ["Ne compile pas","@Target est une méta-annotation : seulement sur une déclaration @interface","ANNOTATION_TYPE = l'annotation déclarée ne peut annoter que des annotations","Exemple correct : @Target(ANNOTATION_TYPE) public @interface MaMeta {}"],
 `Cette déclaration ne compile pas. @Target est une méta-annotation : elle ne peut être placée que sur la déclaration d'une annotation (@interface), pas sur une classe.

De plus, ElementType.ANNOTATION_TYPE signifie que l'annotation ainsi déclarée ne pourra être posée que sur d'autres annotations (comme @Retention, @Documented, @Inherited). Usage correct :
~~~
@Target(ElementType.ANNOTATION_TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface MaMetaAnnotation {}
~~~`);
X('c2025',1,'j10',"Q1.3 · Avec l'introspection, sur l'objet référencé par l : i) mettre à jour le 1er élément du tableau caracteristiques avec « langage OO », ii) obtenir le nom. La réponse n'est pas l.getNom() ou l.setCar(« langage OO », 1) !",2,`public class ResumeLangage {
    private String nom;
    private String caracteristiques[];
    public Langage() { caracteristiques = new String[5]; }
    public String getNom() { return nom; }
    public void setCar(String f, int i) { caracteristiques[i] = f; }
    ...
    public static void main(String[] args) {
        ResumeLangage l = new ResumeLangage();
        l.setNom("Java");
    }
}`,
 ["Class<?> c = l.getClass()","getDeclaredField(\"caracteristiques\") + setAccessible(true)","Récupérer le tableau avec get, puis tab[0] = \"langage OO\" (indice 0 !)","Ou getMethod(\"setCar\", String.class, int.class).invoke(l, \"langage OO\", 0)","getDeclaredField(\"nom\") + setAccessible + (String) f.get(l)  (ou getMethod(\"getNom\").invoke(l))"],
 `On passe par l'objet Class et les objets Field / Method. Le premier élément est à l'indice 0.
~~~
Class<?> c = l.getClass();
// i) solution par le champ
Field fc = c.getDeclaredField("caracteristiques");   // private
fc.setAccessible(true);
String[] tab = (String[]) fc.get(l);
tab[0] = "langage OO";
// i) autre solution : par la méthode
c.getMethod("setCar", String.class, int.class).invoke(l, "langage OO", 0);

// ii) le nom
Field fn = c.getDeclaredField("nom");
fn.setAccessible(true);
String nom = (String) fn.get(l);
// ou : String nom = (String) c.getMethod("getNom").invoke(l);
~~~
Remarque : le constructeur de l'extrait s'appelle Langage() au lieu de ResumeLangage() : tel quel, il ne compile pas.`);
X('c2025',2,'j10',"Q2 · Écrire question2(LangageOrienteObjet l) qui, uniquement par introspection : affiche la classe dont l'objet est une instance directe ; initialise NbParentsPossible à 1 et nom à « java » ; affiche ces deux champs. En quoi la visibilité des attributs influe-t-elle sur vos choix ?",5,`public class LangageOrienteObjet extends Langage {
    private int NbParentsPossible;
    private FileWriter trace;
    ...
}
public class Langage {
    private String nom;
    private Universite universites[];
    private Boolean AccepteLesAnnotations;
    public String getNom() {...}  public void setNom(String nom) {...}
    ...
}`,
 ["l.getClass().getName() pour la classe directe","getDeclaredField(\"NbParentsPossible\") + setAccessible(true) + setInt(l, 1)","nom est dans la super-classe : getSuperclass().getDeclaredField(\"nom\")","setAccessible(true) puis set(l, \"java\")","Affichage avec get / getInt","Visibilité : private → getDeclaredField + setAccessible (sinon IllegalAccessException) ; getField ne trouve que les public","Alternative : getMethod sur les setters publics (trouve les méthodes héritées)"],
 `~~~
public void question2(LangageOrienteObjet l) throws Exception {
    Class<?> c = l.getClass();
    System.out.println("Classe : " + c.getName());

    Field fNb = c.getDeclaredField("NbParentsPossible");
    fNb.setAccessible(true);
    fNb.setInt(l, 1);

    Field fNom = c.getSuperclass().getDeclaredField("nom");
    fNom.setAccessible(true);
    fNom.set(l, "java");

    System.out.println("NbParentsPossible = " + fNb.getInt(l));
    System.out.println("nom = " + fNom.get(l));
}
~~~
Visibilité : les deux champs sont private. getField ne trouve que les champs public : il faut getDeclaredField, puis setAccessible(true), sinon IllegalAccessException. getDeclaredField ne cherche que dans la classe elle-même : nom est déclaré dans Langage, donc on passe par getSuperclass() (sinon NoSuchFieldException).

Si on utilise les setters / getters publics, getMethod suffit (il trouve aussi les méthodes héritées) et setAccessible est inutile :
~~~
c.getMethod("setNom", String.class).invoke(l, "java");
~~~`);
X('c2025',3,'j10',"Q3.1 · Compléter la description de l'annotation initAvec pour pouvoir annoter LangageOrienteObjet avec @initAvec(value1=1, value2=\"Java\") et implémenter question3.",2,`public @interface initAvec { int value1(); String value2(); }`,
 ["@Target(ElementType.TYPE) : elle annote une classe","@Retention(RetentionPolicy.RUNTIME) : lisible par introspection","Sans RUNTIME, getAnnotation renvoie null (rétention par défaut CLASS)","Poser @initAvec(value1 = 1, value2 = \"Java\") sur la classe"],
 `~~~
import java.lang.annotation.*;

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface initAvec {
    int value1();      // NbParentsPossible
    String value2();   // nom
}

@initAvec(value1 = 1, value2 = "Java")
public class LangageOrienteObjet extends Langage {...}
~~~
TYPE, car on annote une classe. RUNTIME, car question3 lit l'annotation à l'exécution : avec la rétention par défaut (CLASS), getAnnotation renverrait null.`);
X('c2025',3,'j10',"Q3.2 · Écrire question3(LangageOrienteObjet l) qui réalise les initialisations de question2 à partir des valeurs de l'annotation initAvec, en utilisant l'introspection.",3,'',
 ["getClass().getAnnotation(initAvec.class) (ou isAnnotationPresent)","Tester null / présence","a.value1() et a.value2() : on appelle les éléments comme des méthodes","Même accès aux champs que question2 (getDeclaredField, getSuperclass, setAccessible, set)"],
 `~~~
public void question3(LangageOrienteObjet l) throws Exception {
    Class<?> c = l.getClass();
    if (c.isAnnotationPresent(initAvec.class)) {
        initAvec a = c.getAnnotation(initAvec.class);

        Field fNb = c.getDeclaredField("NbParentsPossible");
        fNb.setAccessible(true);
        fNb.setInt(l, a.value1());

        Field fNom = c.getSuperclass().getDeclaredField("nom");
        fNom.setAccessible(true);
        fNom.set(l, a.value2());
    }
}
~~~`);
X('c2025',4,'j10',"Q4.1 · sauverInstance() fait writeObject(this). Indiquer les modifications pour que l'exécution se déroule sans erreur, ne sérialise pas les champs de Langage et uniquement les champs éligibles de LangageOrienteObjet. Une instance de Langage ne peut pas être rendue persistante.",2,`public void sauverInstance() {
    FileOutputStream support = new FileOutputStream("fichier1");
    ObjectOutputStream poSupport = new ObjectOutputStream(support);
    poSupport.writeObject(this);
    ...
}`,
 ["LangageOrienteObjet implements Serializable (+ serialVersionUID)","trace devient transient : FileWriter n'est pas Serializable (annexe 2)","Langage reste non Serializable : ses champs ne sont pas sérialisés","Langage a un constructeur sans paramètre (nécessaire à la désérialisation)","Seul NbParentsPossible est sérialisé"],
 `~~~
public class LangageOrienteObjet extends Langage implements Serializable {
    private static final long serialVersionUID = 1L;
    private int NbParentsPossible;
    private transient FileWriter trace;
    ...
}
~~~
LangageOrienteObjet doit implémenter Serializable, sinon NotSerializableException. Le champ trace est un FileWriter : d'après l'annexe 2, il n'implémente pas Serializable, donc on le déclare transient pour l'exclure.

Langage n'est pas modifiée : comme elle n'est pas Serializable, ses champs (nom, universites, AccepteLesAnnotations) ne sont pas sérialisés. Elle a un constructeur public sans paramètre, qui sera appelé à la désérialisation. Résultat : seul NbParentsPossible est écrit.`);
X('c2025',4,'j10',"Q4.2 · Même question, mais il faut aussi sérialiser les champs nom et AccepteLesAnnotations de Langage. Une instance de Langage ne peut toujours pas être rendue persistante.",2,'',
 ["Langage reste non Serializable","Méthode private void writeObject(ObjectOutputStream oos) dans LangageOrienteObjet","oos.defaultWriteObject() d'abord","oos.writeObject(getNom()) et oos.writeObject(getAccepteLesAnnotations()) : String et Boolean sont Serializable","trace toujours transient","(readObject symétrique, dans le même ordre)"],
 `~~~
public class LangageOrienteObjet extends Langage implements Serializable {
    private static final long serialVersionUID = 1L;
    private int NbParentsPossible;
    private transient FileWriter trace;

    private void writeObject(ObjectOutputStream oos) throws IOException {
        oos.defaultWriteObject();                      // NbParentsPossible
        oos.writeObject(getNom());
        oos.writeObject(getAccepteLesAnnotations());
    }
    private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
        ois.defaultReadObject();
        setNom((String) ois.readObject());
        setAccepteLesAnnotations((Boolean) ois.readObject());
    }
}
~~~
Langage ne peut pas devenir Serializable : on écrit donc ses champs nous-mêmes, dans writeObject, qui est appelée automatiquement par writeObject(this).`);
X('c2025',4,'j10',"Q4.3 · Indiquer les modifications pour sérialiser les champs éligibles de LangageOrienteObjet, le champ nom et le 1er élément du tableau universites de Langage. Une instance de Langage peut être rendue persistante.",2,'',
 ["Langage implements Serializable (LangageOrienteObjet l'est alors par héritage)","AccepteLesAnnotations transient","universites transient + writeObject dans Langage qui écrit universites[0]","Universite implements Serializable (ou écrire ses champs un par un)","trace toujours transient"],
 `~~~
public class Langage implements Serializable {
    private static final long serialVersionUID = 1L;
    private String nom;
    private transient Universite universites[];
    private transient Boolean AccepteLesAnnotations;

    private void writeObject(ObjectOutputStream oos) throws IOException {
        oos.defaultWriteObject();          // nom
        oos.writeObject(universites[0]);
    }
}
public class Universite implements Serializable { private static final long serialVersionUID = 1L; ... }
public class LangageOrienteObjet extends Langage {     // Serializable par héritage
    private int NbParentsPossible;
    private transient FileWriter trace;
}
~~~
On rend Langage Serializable. On exclut AccepteLesAnnotations et le tableau entier avec transient, puis on écrit seulement universites[0] dans writeObject. Universite doit être Serializable (sinon NotSerializableException dès que la case n'est pas null) ; variante : écrire u.getNom(), u.getNombrePersonnel() et u.getNombreEtudiants() avec writeObject / writeInt.`);

// ================= Contrôle 2024 (fiche) =================
X('c2024',1,'j11',"Q1.1 · Pourquoi la classe Object n'implémente-t-elle pas Serializable ?",1,'',
 ["Sinon toutes les classes seraient Serializable par héritage","Des objets contenant des ressources système (fichiers, threads, sockets) seraient sérialisables","Risques de sécurité (données privées écrites)","Problèmes de compatibilité entre versions","La sérialisation doit être un choix explicite"],
 `Si Object implémentait Serializable, toutes les classes Java le deviendraient par héritage. On pourrait alors sérialiser des objets qui contiennent des ressources système (fichiers ouverts, threads, connexions réseau) impossibles à reconstruire, avec des risques de sécurité (des données privées écrites sur disque) et de compatibilité entre versions de classes. Rendre une classe sérialisable doit rester un choix explicite du développeur.`);
X('c2024',1,'j11',"Q1.2 · Que signifie @Target(ElementType.ANNOTATION_TYPE) sur une annotation ?",1,'',
 ["L'annotation ne peut s'appliquer qu'à d'autres annotations","C'est une méta-annotation","Exemples : @Target, @Retention, @Documented, @Inherited, @Repeatable"],
 `Une annotation déclarée avec @Target(ElementType.ANNOTATION_TYPE) ne peut être posée que sur la déclaration d'autres annotations : c'est une méta-annotation. Exemples : @Target, @Retention, @Documented, @Inherited, @Repeatable.`);
X('c2024',1,'j11',"Q1.3 · Donner deux façons d'obtenir par introspection la valeur du champ private nom d'un objet r de la classe Exemple (qui a un getter getNom).",2,'',
 ["A) Field : getDeclaredField(\"nom\") + setAccessible(true) + (String) f.get(r)","B) JavaBeans : new PropertyDescriptor(\"nom\", Exemple.class)","pd.getReadMethod() donne le getter","(String) getter.invoke(r)","Un Field n'a pas de invoke ; getNom n'est pas un champ"],
 `~~~
// A) par le champ
Field f = Exemple.class.getDeclaredField("nom");
f.setAccessible(true);
String val = (String) f.get(r);

// B) par le getter, avec les JavaBeans
PropertyDescriptor pd = new PropertyDescriptor("nom", Exemple.class);
Method getter = pd.getReadMethod();
String val2 = (String) getter.invoke(r);
~~~
Attention : getDeclaredField("getNom") ne marche pas (getNom est une méthode), et on n'appelle pas invoke sur un Field : Field → get / set, Method → invoke. On peut aussi écrire Exemple.class.getMethod("getNom").invoke(r).`);
X('c2024',3,'j11',"Q3.1 · Définir l'annotation DescMethode, qui décrit une méthode par son auteur, son nombre de paramètres et si c'est une fonction, et qu'on doit pouvoir lire à l'exécution.",2,'',
 ["@Target(ElementType.METHOD)","@Retention(RetentionPolicy.RUNTIME)","public @interface DescMethode","String auteur(); int nbParametres(); boolean estUneFonction();"],
 `~~~
import java.lang.annotation.*;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface DescMethode {
    String auteur();
    int nbParametres();
    boolean estUneFonction();
}
~~~`);
X('c2024',3,'j11',"Q3.2 · Rendre DescMethode répétable et proposer une solution optimale (pour écrire le moins possible en l'utilisant).",3,'',
 ["@Repeatable(DescMethodes.class) sur DescMethode","Annotation conteneur DescMethodes avec DescMethode[] value()","Le conteneur a les mêmes @Target / @Retention","Valeurs par défaut (default 0, default true) : on n'écrit souvent que l'auteur","Lecture : getAnnotationsByType(DescMethode.class)"],
 `~~~
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Repeatable(DescMethodes.class)
public @interface DescMethode {
    String auteur();
    int nbParametres() default 0;
    boolean estUneFonction() default true;
}

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface DescMethodes { DescMethode[] value(); }
~~~
Optimisation : grâce aux valeurs par défaut, on écrit souvent seulement @DescMethode(auteur = "Lahire"). Pour lire toutes les répétitions : m.getAnnotationsByType(DescMethode.class).`);
X('c2024',4,'j11',"Q4.1 · ClasseAIntrospecter (nom : String, prenoms : String[], numero : int) implémente Serializable et hérite de ClasseMere (tab : ArrayList<String>, nomFichier : FileWriter), qui ne l'implémente pas. Quels champs seront sérialisés ?",2,'',
 ["nom : oui (String)","prenoms : oui (tableau de String)","numero : oui (primitif)","tab : NON, car ClasseMere n'est pas Serializable (même si ArrayList l'est)","nomFichier : non (champ de ClasseMere ; FileWriter pas Serializable)"],
 `nom, prenoms et numero sont sérialisés : ils sont déclarés dans ClasseAIntrospecter, qui est Serializable, et leurs types le sont (String, tableau de String, int).

tab et nomFichier ne sont pas sérialisés : ils sont déclarés dans ClasseMere, qui n'implémente pas Serializable. Peu importe qu'ArrayList soit Serializable : c'est la classe qui déclare le champ qui compte. À la désérialisation, ils seront initialisés par le constructeur sans paramètre de ClasseMere.`);
X('c2024',4,'j11',"Q4.2 · Quelles modifications pour sérialiser aussi les champs de la classe mère (sérialisation complète) ?",2,'',
 ["ClasseMere implements Serializable (+ serialVersionUID)","nomFichier transient (FileWriter pas Serializable)","tab est alors sérialisé (ArrayList<String> Serializable)","ClasseAIntrospecter est Serializable par héritage"],
 `~~~
public class ClasseMere implements Serializable {
    private static final long serialVersionUID = 1L;
    transient FileWriter nomFichier;
    ArrayList<String> tab;
}
public class ClasseAIntrospecter extends ClasseMere {
    private static final long serialVersionUID = 1L;
    ...
}
~~~`);
X('c2024',4,'j11',"Q4.3 · Sérialiser les données d'un objet x sans modifier la classe ClasseAIntrospecter.",2,'',
 ["Construire un DTO : Map<String, Object> dto = new HashMap<>()","Y mettre les valeurs (getters ou introspection avec setAccessible)","Ignorer / remplacer le FileWriter (ex. garder le nom du fichier)","oos.writeObject(dto) : HashMap est Serializable"],
 `~~~
Map<String, Object> dto = new HashMap<>();
for (Field f : x.getClass().getDeclaredFields()) {
    f.setAccessible(true);
    dto.put(f.getName(), f.get(x));
}
for (Field f : x.getClass().getSuperclass().getDeclaredFields()) {
    f.setAccessible(true);
    Object v = f.get(x);
    if (!(v instanceof FileWriter)) dto.put(f.getName(), v);
}
dto.put("nomFichier", "fichier1");     // info reconstituable
oos.writeObject(dto);
~~~`);

// ================= Contrôle d'entraînement A =================
X('cA',1,'j12',"Q1.1 · Que pensez-vous de l'affirmation « un objet Field contient la valeur du champ » ?",1,'',
 ["Faux","Field décrit la structure : nom, type, modificateurs, classe déclarante","La valeur est dans l'objet : f.get(obj)","Le même Field sert pour toutes les instances"],
 `Faux. Un Field décrit la structure du champ (son nom, son type, ses modificateurs, la classe qui le déclare). La valeur est stockée dans l'objet : on la lit avec f.get(obj) et on la modifie avec f.set(obj, valeur). Le même objet Field sert pour toutes les instances de la classe.`);
X('cA',1,'j12',"Q1.2 · Peut-on lire cette annotation par introspection sur une classe annotée ? Justifier.",1,`@Retention(RetentionPolicy.SOURCE)
@Target(ElementType.TYPE)
public @interface Auteur { String nom(); }`,
 ["Non","SOURCE : effacée à la compilation, absente du .class","getAnnotation(Auteur.class) renvoie null","Il faut RetentionPolicy.RUNTIME"],
 `Non. Avec RetentionPolicy.SOURCE, l'annotation n'existe que dans le code source : le compilateur l'efface, elle n'est pas dans le .class. getAnnotation(Auteur.class) renvoie donc null. Pour la lire à l'exécution, il faut @Retention(RetentionPolicy.RUNTIME).`);
X('cA',1,'j12',"Q1.3 · Par introspection sur un objet v de type VoitureElectrique : ajouter 50 à l'autonomie et appeler setMarque(\"Renault\").",2,A.a,
 ["getDeclaredField(\"autonomie\") + setAccessible(true)","setInt(v, getInt(v) + 50)","getMethod(\"setMarque\", String.class) : méthode publique héritée","getDeclaredMethod échouerait (déclarée dans Vehicule)","invoke(v, \"Renault\")"],
 `~~~
Class<?> c = v.getClass();
Field fa = c.getDeclaredField("autonomie");
fa.setAccessible(true);
fa.setInt(v, fa.getInt(v) + 50);

Method m = c.getMethod("setMarque", String.class);
m.invoke(v, "Renault");
~~~
setMarque est public mais déclarée dans Vehicule : getMethod la trouve (méthodes publiques héritées comprises), alors que getDeclaredMethod lèverait NoSuchMethodException.`);
X('cA',2,'j12',"Q2 · Écrire question2(VoitureElectrique v) qui, uniquement par introspection : affiche la classe de v et sa super-classe, met autonomie à 500 et marque à « Tesla », puis affiche ces deux valeurs. Expliquer l'influence de la visibilité.",5,'',
 ["getClass().getName() et getSuperclass().getName()","getDeclaredField(\"autonomie\") + setAccessible + setInt(v, 500)","getSuperclass().getDeclaredField(\"marque\") + setAccessible + set(v, \"Tesla\")","Affichage avec getInt / get","Visibilité : private → getDeclaredField + setAccessible ; champ hérité → getSuperclass ; ou setters publics avec getMethod"],
 `~~~
public void question2(VoitureElectrique v) throws Exception {
    Class<?> c = v.getClass();
    System.out.println(c.getName() + " hérite de " + c.getSuperclass().getName());

    Field fa = c.getDeclaredField("autonomie");
    fa.setAccessible(true);
    fa.setInt(v, 500);

    Field fm = c.getSuperclass().getDeclaredField("marque");
    fm.setAccessible(true);
    fm.set(v, "Tesla");

    System.out.println("autonomie = " + fa.getInt(v) + ", marque = " + fm.get(v));
}
~~~
Les deux champs sont private : getDeclaredField puis setAccessible(true). marque est déclaré dans Vehicule : il faut passer par getSuperclass(). Avec le setter public setMarque, getMethod suffirait.`);
X('cA',3,'j12',"Q3.1 · Définir l'annotation Config pour écrire @Config(autonomie = 500, marque = \"Tesla\") sur la classe VoitureElectrique, avec une autonomie de 300 par défaut, lisible à l'exécution.",2,'',
 ["@Target(ElementType.TYPE)","@Retention(RetentionPolicy.RUNTIME)","int autonomie() default 300;","String marque();"],
 `~~~
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface Config {
    int autonomie() default 300;
    String marque();
}
~~~`);
X('cA',3,'j12',"Q3.2 · Écrire question3(VoitureElectrique v) qui initialise autonomie et marque à partir de l'annotation Config.",3,'',
 ["getClass().getAnnotation(Config.class)","Tester null","cfg.autonomie() / cfg.marque()","setInt sur le champ autonomie (setAccessible)","setMarque par getMethod + invoke (ou le champ de la super-classe)"],
 `~~~
public void question3(VoitureElectrique v) throws Exception {
    Config cfg = v.getClass().getAnnotation(Config.class);
    if (cfg == null) return;
    Field fa = v.getClass().getDeclaredField("autonomie");
    fa.setAccessible(true);
    fa.setInt(v, cfg.autonomie());
    v.getClass().getMethod("setMarque", String.class).invoke(v, cfg.marque());
}
~~~`);
X('cA',4,'j12',"Q4.1 · sauver() fait writeObject(this). Modifications pour sérialiser uniquement les champs éligibles de VoitureElectrique, sans erreur. Vehicule ne peut pas être persistante.",2,'',
 ["VoitureElectrique implements Serializable","chargeur transient (Thread n'est pas Serializable)","Vehicule inchangée : ses champs ne sont pas sérialisés","Vehicule a un constructeur sans paramètre","Seule autonomie est sérialisée"],
 `~~~
public class VoitureElectrique extends Vehicule implements Serializable {
    private static final long serialVersionUID = 1L;
    private int autonomie;
    private transient Thread chargeur;
}
~~~
Vehicule n'est pas modifiée : marque, moteurs et annee ne sont pas sérialisés ; son constructeur sans paramètre public sera appelé à la désérialisation.`);
X('cA',4,'j12',"Q4.2 · Sérialiser aussi marque et annee de Vehicule (Vehicule toujours non persistante). Écrire aussi la relecture.",2,'',
 ["private void writeObject(ObjectOutputStream oos) dans VoitureElectrique","defaultWriteObject puis writeObject(getMarque()) et writeObject(getAnnee())","private void readObject(ObjectInputStream ois)","defaultReadObject puis relire dans le même ordre avec cast","setMarque / setAnnee"],
 `~~~
private void writeObject(ObjectOutputStream oos) throws IOException {
    oos.defaultWriteObject();
    oos.writeObject(getMarque());
    oos.writeObject(getAnnee());
}
private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
    ois.defaultReadObject();
    setMarque((String) ois.readObject());
    setAnnee((Integer) ois.readObject());
}
~~~`);
X('cA',4,'j12',"Q4.3 · Vehicule peut être persistante. Sérialiser les champs éligibles de VoitureElectrique, marque, et seulement le 1er moteur.",2,'',
 ["Vehicule implements Serializable","moteurs transient + writeObject(moteurs[0])","annee transient (non demandé)","Moteur implements Serializable","readObject : recréer le tableau puis moteurs[0] = (Moteur) ois.readObject()"],
 `~~~
public class Vehicule implements Serializable {
    private static final long serialVersionUID = 1L;
    private String marque;
    private transient Moteur moteurs[];
    private transient Integer annee;

    private void writeObject(ObjectOutputStream oos) throws IOException {
        oos.defaultWriteObject();
        oos.writeObject(moteurs[0]);
    }
    private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
        ois.defaultReadObject();
        moteurs = new Moteur[2];
        moteurs[0] = (Moteur) ois.readObject();
    }
}
public class Moteur implements Serializable { ... }
public class VoitureElectrique extends Vehicule { private int autonomie; private transient Thread chargeur; }
~~~`);

// ================= Contrôle d'entraînement B =================
X('cB',1,'j13',"Q1.1 · Quelle différence entre Livre.class.getFields() et Livre.class.getDeclaredFields() ? Que renvoie chacune ici ?",1,A.b,
 ["getFields : public, hérités compris → aucun ici","getDeclaredFields : tous les champs déclarés dans Livre, toute visibilité","Pas les hérités → nbPages, verrou, cache"],
 `getFields() renvoie les champs public, y compris hérités : ici aucun (motsCles est protected). getDeclaredFields() renvoie tous les champs déclarés dans Livre, quelle que soit leur visibilité, mais pas les champs hérités : nbPages, verrou et cache.`);
X('cB',1,'j13',"Q1.2 · « Un champ static est sérialisé avec l'objet. » Vrai ou faux ? Justifier.",1,'',
 ["Faux","static appartient à la classe, pas à l'objet","compteur n'est pas sauvegardé","À la relecture : valeur courante de la classe dans la JVM"],
 `Faux. Un champ static appartient à la classe, pas à l'instance : il n'est pas écrit lors de la sérialisation. Ici compteur n'est pas sauvegardé ; après relecture, il a la valeur courante de la classe dans la JVM qui relit.`);
X('cB',1,'j13',"Q1.3 · À quoi sert la méta-annotation @Inherited ?",1,'',
 ["Une annotation de classe est héritée par les sous-classes","getAnnotation sur la sous-classe la trouve","Seulement pour les classes (pas méthodes, pas interfaces)"],
 `@Inherited indique qu'une annotation posée sur une classe est aussi visible sur ses sous-classes : si Document est annotée, Livre.class.getAnnotation(...) la trouve. Cela ne fonctionne que pour les annotations de classe, pas pour les méthodes, les champs ou les interfaces.`);
X('cB',2,'j13',"Q2 · Écrire afficher(Object o) qui affiche tous les champs non static de o avec leur valeur, y compris ceux des super-classes.",5,'',
 ["Boucle sur c = o.getClass() puis c.getSuperclass() jusqu'à Object","getDeclaredFields() à chaque niveau","Ignorer les static : Modifier.isStatic(f.getModifiers())","setAccessible(true)","f.getName() + f.get(o)"],
 `~~~
public static void afficher(Object o) throws Exception {
    for (Class<?> c = o.getClass(); c != Object.class; c = c.getSuperclass()) {
        for (Field f : c.getDeclaredFields()) {
            if (Modifier.isStatic(f.getModifiers())) continue;
            f.setAccessible(true);
            System.out.println(c.getSimpleName() + "." + f.getName() + " = " + f.get(o));
        }
    }
}
~~~`);
X('cB',3,'j13',"Q3 · Définir une annotation répétable Emprunt (lecteur, jours = 14 par défaut) à poser sur la classe Livre, puis afficher tous les emprunts par introspection.",5,'',
 ["@Target(TYPE) + @Retention(RUNTIME)","@Repeatable(Emprunts.class)","String lecteur(); int jours() default 14;","Conteneur Emprunts avec Emprunt[] value()","Lecture : getAnnotationsByType(Emprunt.class)","getAnnotation(Emprunt.class) renverrait null s'il y en a plusieurs"],
 `~~~
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Repeatable(Emprunts.class)
public @interface Emprunt {
    String lecteur();
    int jours() default 14;
}

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface Emprunts { Emprunt[] value(); }

@Emprunt(lecteur = "Ana")
@Emprunt(lecteur = "Léo", jours = 7)
public class Livre extends Document implements Serializable {...}

for (Emprunt e : Livre.class.getAnnotationsByType(Emprunt.class))
    System.out.println(e.lecteur() + " : " + e.jours() + " jours");
~~~`);
X('cB',4,'j13',"Q4.1 · Que se passe-t-il à l'appel de sauver() (writeObject(this)) ? Quels champs seraient sérialisés ? Quelle correction minimale ?",2,'',
 ["verrou (Object) : NotSerializableException","Correction : transient Object verrou","nbPages : oui","cache : non (transient)","titre, auteurs, motsCles : non (Document pas Serializable)","compteur : non (static)"],
 `L'exécution lève NotSerializableException : le champ verrou contient un Object, et Object n'est pas Serializable. Correction minimale : private transient Object verrou;

Ensuite : nbPages est sérialisé ; cache ne l'est pas (transient) ; titre, auteurs et motsCles ne le sont pas, car ils sont déclarés dans Document, qui n'est pas Serializable ; compteur ne l'est pas (static).`);
X('cB',4,'j13',"Q4.2 · Sérialiser aussi titre et motsCles sans rendre Document persistante. Écrire aussi la relecture (et recréer le verrou).",2,'',
 ["writeObject privé dans Livre : defaultWriteObject + writeObject(getTitre()) + writeObject(motsCles)","motsCles est protected : accessible dans la sous-classe","readObject : même ordre, casts","verrou = new Object() à la relecture"],
 `~~~
private void writeObject(ObjectOutputStream oos) throws IOException {
    oos.defaultWriteObject();
    oos.writeObject(getTitre());
    oos.writeObject(motsCles);
}
private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
    ois.defaultReadObject();
    setTitre((String) ois.readObject());
    motsCles = (ArrayList<String>) ois.readObject();
    verrou = new Object();
}
~~~`);
X('cB',4,'j13',"Q4.3 · Sans modifier Livre ni Document, sauvegarder dans « livre.ser » le titre, le nombre de pages et le nom du 1er auteur d'un livre l.",2,'',
 ["Map<String, Object> dto = new HashMap<>()","getTitre() ; nbPages par introspection (private) ","Auteur pas Serializable : garder seulement son nom","new ObjectOutputStream(new FileOutputStream(\"livre.ser\")).writeObject(dto)"],
 `~~~
Map<String, Object> dto = new HashMap<>();
dto.put("titre", l.getTitre());
Field fp = Livre.class.getDeclaredField("nbPages");
fp.setAccessible(true);
dto.put("nbPages", fp.getInt(l));
Auteur a = l.getAuteur(0);
dto.put("auteur0", a == null ? null : a.getNom());
ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("livre.ser"));
oos.writeObject(dto);
oos.close();
~~~`);

// ================= Exercices interactifs : annotations (j8) =================
const a = [
T(Q('java','j8',"Tu veux lire une annotation par introspection à l'exécution. Quelle rétention ?",["RetentionPolicy.RUNTIME","RetentionPolicy.CLASS","RetentionPolicy.SOURCE","Aucune, c'est automatique"],"CLASS est la valeur par défaut : l'annotation est dans le .class mais pas lisible à l'exécution.")),
T(Q('java','j8',"Quelle est la rétention par défaut d'une annotation sans @Retention ?",["CLASS","RUNTIME","SOURCE","TYPE"],"Piège classique : sans @Retention(RUNTIME), getAnnotation renvoie null.")),
T(Q('java','j8',"Ton annotation doit être posée sur une classe. Quel @Target ?",["ElementType.TYPE","ElementType.CLASS","ElementType.FIELD","ElementType.ANNOTATION_TYPE"],"TYPE = classe, interface, enum (et annotation). ElementType.CLASS n'existe pas.")),
T(Q('java','j8',"Que veut dire @Target(ElementType.ANNOTATION_TYPE) ?",["L'annotation ne peut annoter que d'autres annotations","L'annotation peut annoter tout type","L'annotation est répétable","L'annotation est héritée"],"C'est une méta-annotation, comme @Retention.")),
T(CODE('java','j8',"Que se passe-t-il ?",`@Target(ElementType.ANNOTATION_TYPE)
public class Langage {...}`,["Erreur de compilation","La classe devient une annotation","Rien, c'est ignoré","Erreur à l'exécution"],"@Target ne peut être posé que sur une déclaration @interface.")),
T(CODE('java','j8',"Qu'affiche ce code ?",`@Target(ElementType.TYPE)
public @interface Info { String v(); }

@Info(v = "x")
class A {}

System.out.println(A.class.getAnnotation(Info.class));`,["null","@Info(v=\"x\")","x","Erreur de compilation"],"Pas de @Retention(RUNTIME) → rétention CLASS → invisible à l'exécution.")),
T(Q('java','j8',"Quel type n'est PAS autorisé pour un élément d'annotation ?",["List<String>","String[]","Class<?>","un enum"],"Autorisés : primitifs, String, Class, enum, annotation, et tableaux de ces types.")),
T(Q('java','j8',"On a écrit @DescMethode deux fois sur une méthode m. Que renvoie m.getAnnotation(DescMethode.class) ?",["null : il faut getAnnotationsByType","La première","La dernière","Un tableau"],"Les répétitions sont rangées dans l'annotation conteneur.")),
T(Q('java','j8',"Une annotation a un seul élément. Comment l'appeler pour écrire @Nom(\"x\") au lieu de @Nom(v = \"x\") ?",["value","name","default","get"],"Seul l'élément nommé value peut être omis à l'utilisation.")),
T(Q('java','j8',"À quoi sert @Inherited ?",["Une annotation de classe est aussi trouvée sur les sous-classes","Une méthode annotée est héritée","Rendre l'annotation répétable","Lire l'annotation à l'exécution"],"Uniquement pour les annotations de classe.")),
T(FILL('java','j8',"Complète la déclaration d'une annotation lisible à l'exécution, à poser sur une classe.",`@⟨1⟩(ElementType.⟨2⟩)
@Retention(RetentionPolicy.⟨3⟩)
public ⟨4⟩ initAvec {
    int value1();
    String value2() ⟨5⟩ "Java";
}`,[["Target","Retention","Type"],["TYPE","CLASS","FIELD"],["RUNTIME","SOURCE","CLASS"],["@interface","interface","class"],["default","=","value"]],"TYPE pour une classe, RUNTIME pour l'introspection, default pour une valeur par défaut.")),
T(FILL('java','j8',"Complète pour lire l'annotation de la classe et utiliser ses valeurs.",`Class<?> c = l.getClass();
if (c.⟨1⟩(initAvec.class)) {
    initAvec a = c.⟨2⟩(initAvec.class);
    f.setInt(l, a.⟨3⟩);
}`,[["isAnnotationPresent","hasAnnotation","contains"],["getAnnotation","getDeclaredField","annotation"],["value1()","value1","get(\"value1\")"]],"Les éléments d'une annotation s'appellent comme des méthodes : a.value1().")),
T(FILL('java','j8',"Complète l'annotation répétable et son conteneur.",`@Repeatable(⟨1⟩.class)
public @interface DescMethode { String auteur(); }

public @interface DescMethodes { DescMethode⟨2⟩ ⟨3⟩(); }`,[["DescMethodes","DescMethode","Repeatable"],["[]","<>","..."],["value","auteur","list"]],"Le conteneur a un élément value() de type tableau.")),
T(TYPE('java','j8',"Écris l'appel qui récupère TOUTES les annotations DescMethode (répétées) de la méthode m.","DescMethode[] tab = ⟨1⟩;",["m.getAnnotationsByType(DescMethode.class)"],"getAnnotationsByType gère les annotations répétées.","m.getAnnotations…(…)")),
T(ORDER('java','j8',"Remets dans l'ordre la déclaration de l'annotation Config.",["@Target(ElementType.TYPE)","@Retention(RetentionPolicy.RUNTIME)","public @interface Config {","    int autonomie() default 300;","    String marque();","}"],"Les méta-annotations avant @interface.")),
T(ORDER('java','j8',"Remets dans l'ordre : appeler setNom avec la valeur « auteur » de l'annotation posée sur setNom.",["Class<?> c = obj.getClass();","Method m = c.getDeclaredMethod(\"setNom\", String.class);","DescMethode d = m.getAnnotation(DescMethode.class);","m.invoke(obj, d.auteur());"],"Class → Method → annotation → invoke.")),
T(SORT('java','j8',"Quelle rétention ?",["SOURCE","CLASS","RUNTIME"],[["@Override",0],["Effacée par le compilateur",0],["Valeur par défaut",1],["Dans le .class mais invisible à l'exécution",1],["Lisible par getAnnotation",2],["Nécessaire pour question3",2]],"Pour l'introspection : RUNTIME.")),
T(SORT('java','j8',"Quel @Target ?",["TYPE","FIELD","METHOD","ANNOTATION_TYPE"],[["@initAvec sur LangageOrienteObjet",0],["Une annotation sur private int age",1],["@DescMethode sur setNom",2],["@Retention elle-même",3]],"ANNOTATION_TYPE = méta-annotation.")),
];
// ================= Exercices interactifs : sérialisation (j9) =================
const s = [
T(Q('java','j9',"Un objet contient un champ FileWriter non transient. Que se passe-t-il à writeObject ?",["NotSerializableException","Le champ est ignoré","InvalidClassException","Il est écrit comme une chaîne"],"FileWriter n'implémente pas Serializable (Writer, Appendable, Closeable, Flushable).")),
T(Q('java','j9',"Quels champs ne sont JAMAIS sérialisés ?",["static et transient","private et protected","final et static","les tableaux"],"static = de la classe ; transient = exclu volontairement.")),
T(Q('java','j9',"B extends A ; B implements Serializable ; A non. Les champs déclarés dans A sont-ils sérialisés ?",["Non","Oui","Seulement s'ils sont public","Seulement les String"],"Ils seront initialisés par le constructeur sans paramètre de A à la relecture.")),
T(Q('java','j9',"Dans le cas précédent, que doit avoir A pour que la désérialisation fonctionne ?",["Un constructeur sans paramètre accessible","Un serialVersionUID","Une méthode writeObject","Des champs transient"],"Sinon InvalidClassException à la lecture.")),
T(Q('java','j9',"A implements Serializable. B extends A. B est-elle Serializable ?",["Oui, par héritage","Non, il faut le redire","Seulement si B a un serialVersionUID","Seulement ses champs public"],"Serializable se transmet par héritage.")),
T(Q('java','j9',"« Une instance de Langage ne peut pas être rendue persistante. » Qu'est-ce que ça implique ?",["Langage ne doit pas implémenter Serializable","Tous les champs de Langage sont transient","Langage doit être abstraite","Langage doit avoir writeObject"],"Pour quand même sauvegarder certains champs : writeObject dans la sous-classe.")),
T(Q('java','j9',"Un champ ArrayList<String> est déclaré dans une classe Serializable. Est-il sérialisé ?",["Oui : ArrayList implémente Serializable et String aussi","Non, les collections ne le sont jamais","Seulement s'il est transient","Seulement s'il est vide"],"Annexe 2 du contrôle : ArrayList implémente Serializable.")),
T(Q('java','j9',"Un champ Universite[] tab est sérialisé ; Universite n'est pas Serializable mais toutes les cases valent null. Que se passe-t-il ?",["Ça fonctionne (les null s'écrivent sans problème)","NotSerializableException","Le tableau est ignoré","InvalidClassException"],"L'erreur n'arrive que si une case contient réellement un objet Universite.")),
T(Q('java','j9',"À quoi sert serialVersionUID ?",["Vérifier que la classe qui relit est compatible avec celle qui a écrit","Numéroter les objets écrits","Rendre la classe Serializable","Chiffrer le fichier"],"S'il diffère : InvalidClassException.")),
T(Q('java','j9',"Qui appelle la méthode private void writeObject(ObjectOutputStream oos) d'une classe ?",["Le flot ObjectOutputStream, automatiquement","Le programmeur, explicitement","Le constructeur","Personne, elle est private"],"Elle est appelée par oos.writeObject(objet).")),
T(Q('java','j9',"Dans readObject, dans quel ordre relit-on les données écrites en plus ?",["Le même ordre que dans writeObject","L'ordre inverse","Par ordre alphabétique","N'importe lequel"],"Le flux est séquentiel.")),
T(CODE('java','j9',"Quels champs d'un Livre sont écrits par writeObject ?",`public class Doc { String titre; }               // pas Serializable
public class Livre extends Doc implements Serializable {
    static int compteur;
    int nbPages;
    transient String cache;
}`,["nbPages seulement","nbPages et titre","nbPages, cache et compteur","Tous"],"titre : classe non Serializable ; compteur : static ; cache : transient.")),
T(FILL('java','j9',"Complète pour que LangageOrienteObjet soit sérialisable sans erreur (trace est un FileWriter).",`public class LangageOrienteObjet extends Langage implements ⟨1⟩ {
    private static final long ⟨2⟩ = 1L;
    private int NbParentsPossible;
    private ⟨3⟩ FileWriter trace;
}`,[["Serializable","Cloneable","Persistent"],["serialVersionUID","serialID","version"],["transient","static","final"]],"FileWriter n'est pas Serializable → transient.")),
T(FILL('java','j9',"Complète le writeObject personnalisé.",`private void writeObject(⟨1⟩ oos) throws IOException {
    oos.⟨2⟩();
    oos.writeObject(getNom());
}`,[["ObjectOutputStream","FileOutputStream","ObjectInputStream"],["defaultWriteObject","writeDefault","flush"]],"defaultWriteObject écrit les champs normaux, puis on ajoute les nôtres.")),
T(FILL('java','j9',"Complète le readObject symétrique.",`private void readObject(ObjectInputStream ois) throws IOException, ⟨1⟩ {
    ois.⟨2⟩();
    setNom((⟨3⟩) ois.readObject());
}`,[["ClassNotFoundException","NotSerializableException","IllegalAccessException"],["defaultReadObject","readDefault","read"],["String","Object","Langage"]],"readObject renvoie un Object : il faut caster.")),
T(FILL('java','j9',"Complète la sauvegarde dans un fichier.",`ObjectOutputStream oos = new ⟨1⟩(new ⟨2⟩("fichier1"));
oos.⟨3⟩(x);
oos.close();`,[["ObjectOutputStream","FileOutputStream","PrintWriter"],["FileOutputStream","FileWriter","File"],["writeObject","write","save"]],"ObjectOutputStream enveloppe un FileOutputStream.")),
T(TYPE('java','j9',"Écris la ligne qui relit l'objet (de type Personne) depuis le flot ois.","Personne p = ⟨1⟩;",["(Personne) ois.readObject()"],"readObject renvoie Object : cast obligatoire.","(…) ois.read…()")),
T(TYPE('java','j9',"Écris la déclaration du champ trace (FileWriter) pour qu'il ne soit pas sérialisé.","private ⟨1⟩ trace;",["transient FileWriter"],"transient exclut le champ.","Un mot-clé, puis le type")),
T(ORDER('java','j9',"Remets dans l'ordre la méthode qui sérialise nom et AccepteLesAnnotations de la super-classe.",["private void writeObject(ObjectOutputStream oos) throws IOException {","    oos.defaultWriteObject();","    oos.writeObject(getNom());","    oos.writeObject(getAccepteLesAnnotations());","}"],"defaultWriteObject d'abord, puis les données en plus.")),
T(ORDER('java','j9',"Remets dans l'ordre le readObject qui ne relit que le 1er élément du tableau.",["private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {","    ois.defaultReadObject();","    universites = new Universite[5];","    universites[0] = (Universite) ois.readObject();","}"],"On recrée le tableau avant de remplir sa case.")),
T(SORT('java','j9',"Serializable ou pas ?",["Serializable","Pas Serializable"],[["String",0],["Integer / Boolean",0],["ArrayList<String>",0],["int[]",0],["FileWriter",1],["Thread",1],["Object",1],["Une classe à toi sans implements",1]],"Regarde toujours la hiérarchie de types donnée en annexe.")),
T(SORT('java','j9',"LangageOrienteObjet implements Serializable, Langage non. Quels champs sont sérialisés (trace transient) ?",["Sérialisé","Pas sérialisé"],[["NbParentsPossible",0],["trace",1],["nom (de Langage)",1],["universites (de Langage)",1],["AccepteLesAnnotations (de Langage)",1]],"Les champs de Langage ne le sont pas, car Langage n'est pas Serializable.")),
];
// ================= Exercices interactifs : introspection façon contrôle (j10) =================
const c = [
T(CODE('java','j10',"nom est private et déclaré dans Langage. l est un LangageOrienteObjet. Que fait cette ligne ?",`Field f = l.getClass().getDeclaredField("nom");`,["NoSuchFieldException","Elle renvoie le champ nom","IllegalAccessException","Elle renvoie null"],"getDeclaredField ne cherche que dans la classe elle-même : passer par getSuperclass().")),
T(CODE('java','j10',"Que se passe-t-il ?",`Field f = l.getClass().getSuperclass().getDeclaredField("nom");   // private
f.set(l, "java");`,["IllegalAccessException (il manque setAccessible(true))","Ça fonctionne","NoSuchFieldException","NullPointerException"],"Un champ private doit être rendu accessible.")),
T(CODE('java','j10',"setNom est public et déclarée dans Langage. Laquelle fonctionne sur l (un LangageOrienteObjet) ?",`Method m1 = l.getClass().getMethod("setNom", String.class);
Method m2 = l.getClass().getDeclaredMethod("setNom", String.class);`,["m1 seulement","m2 seulement","les deux","aucune"],"getMethod : public, héritées comprises ; getDeclaredMethod : seulement la classe elle-même.")),
T(Q('java','j10',"Le sujet demande le « 1er élément » du tableau caracteristiques. Quel indice ?",["0","1","-1","length"],"Le sujet piège avec setCar(..., 1).")),
T(Q('java','j10',"Pour afficher la classe dont l'objet est une instance DIRECTE :",["l.getClass().getName()","LangageOrienteObjet.class.getSuperclass()","l.getClass().getSuperclass().getName()","l.toString()"],"getClass donne le type dynamique.")),
T(FILL('java','j10',"Complète question2 : NbParentsPossible = 1 et nom = « java ».",`Class<?> c = l.getClass();
Field fNb = c.⟨1⟩("NbParentsPossible");
fNb.⟨2⟩(true);
fNb.setInt(l, 1);
Field fNom = c.⟨3⟩().getDeclaredField("nom");
fNom.setAccessible(true);
fNom.⟨4⟩(l, "java");`,[["getDeclaredField","getField","getMethod"],["setAccessible","setVisible","setPublic"],["getSuperclass","getParent","getClass"],["set","put","invoke"]],"private → getDeclaredField + setAccessible ; nom est dans la super-classe.")),
T(FILL('java','j10',"Complète : mettre « langage OO » dans la 1re case de caracteristiques avec la méthode setCar.",`Method m = l.getClass().getMethod("setCar", String.class, ⟨1⟩);
m.⟨2⟩(l, "langage OO", ⟨3⟩);`,[["int.class","Integer.class","int"],["invoke","call","set"],["0","1","5"]],"Paramètre primitif : int.class ; 1re case : indice 0.")),
T(TYPE('java','j10',"Écris la ligne qui récupère le champ private nom déclaré dans la super-classe de l'objet l.","Field f = ⟨1⟩;",["l.getClass().getSuperclass().getDeclaredField(\"nom\")"],"getSuperclass puis getDeclaredField.","l.getClass().get…().get…(\"nom\")")),
T(TYPE('java','j10',"Écris la ligne qui lit la valeur (String) du champ f dans l'objet l.","String nom = ⟨1⟩;",["(String) f.get(l)"],"Field.get renvoie Object : cast.","(String) f.…(l)")),
T(ORDER('java','j10',"Remets question3 dans l'ordre.",["Class<?> c = l.getClass();","initAvec a = c.getAnnotation(initAvec.class);","Field fNb = c.getDeclaredField(\"NbParentsPossible\");","fNb.setAccessible(true);","fNb.setInt(l, a.value1());"],"Annotation d'abord, puis le champ.")),
T(ORDER('java','j10',"Remets dans l'ordre la boucle qui affiche tous les champs, super-classes comprises.",["for (Class<?> c = o.getClass(); c != null; c = c.getSuperclass())","    for (Field f : c.getDeclaredFields())","        System.out.println(f.getName());"],"On remonte la hiérarchie.")),
T(SORT('java','j10',"Quelle méthode utiliser ?",["getDeclaredField","getField","getMethod","getDeclaredMethod"],[["Champ private de la classe elle-même",0],["Champ public hérité",1],["Setter public hérité",2],["Méthode private de la classe elle-même",3]],"Declared = toute visibilité, pas d'héritage ; sans Declared = public, avec héritage.")),
T(Q('java','j11',"getDeclaredField(\"getNom\") est-il correct pour lire le nom ?",["Non : getNom est une méthode, pas un champ","Oui","Seulement si nom est public","Oui avec setAccessible"],"Field → get/set ; Method → invoke.")),
T(Q('java','j11',"Avec les JavaBeans, quelle méthode de PropertyDescriptor donne le getter ?",["getReadMethod()","getGetter()","getWriteMethod()","getMethod()"],"getWriteMethod donne le setter.")),
];
const all = a.concat(s, c);

// ================= Leçons =================
LESSON('j8', 'Les annotations en 10 étapes', [
  INFO('Une étiquette sur le code', `<p>Une annotation ajoute une <b>information</b> au code sans le changer. On la <b>déclare</b> avec <code>@interface</code>, puis on la <b>pose</b> sur une classe, un champ, une méthode…</p><code-block>public @interface Config {
    int autonomie() default 300;
    String marque();
}
@Config(marque = "Tesla")
public class VoitureElectrique {...}</code-block>`), a[6], a[8],
  INFO('@Target et @Retention', `<ul><li><b>@Target</b> = <b>où</b> : TYPE (classe), FIELD, METHOD, ANNOTATION_TYPE (sur une annotation)…</li><li><b>@Retention</b> = <b>jusqu'à quand</b> : SOURCE, CLASS (défaut), <b>RUNTIME</b> (lisible par introspection).</li></ul>`), a[0], a[1], a[2], a[5], a[16], a[17],
  INFO('Les pièges du contrôle', `<p><b>ANNOTATION_TYPE</b> = l'annotation ne peut annoter que des annotations. Et @Target sur une <b>classe</b> → erreur de compilation.</p>`), a[3], a[4],
  INFO('Lire une annotation', `<code-block>initAvec a = l.getClass().getAnnotation(initAvec.class);
int v = a.value1();   // on appelle l'élément comme une méthode</code-block>`), a[10], a[11], a[15],
  INFO('Annotation répétable', `<p><code>@Repeatable(Conteneur.class)</code> + un conteneur avec <code>X[] value()</code>. Lecture : <code>getAnnotationsByType</code>.</p>`), a[12], a[13], a[7],
]);
LESSON('j9', 'La sérialisation en 10 étapes', [
  INFO('Sauver un objet', `<code-block>ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("fichier1"));
oos.writeObject(x);</code-block><p>La classe de x doit faire <code>implements Serializable</code>, et tout ce qu'elle contient doit l'être aussi.</p>`), s[15], s[16], s[0], s[20],
  INFO('Ce qui n\'est pas sauvé', `<ul><li><b>static</b> (appartient à la classe)</li><li><b>transient</b> (exclu exprès)</li><li>les champs d'une <b>super-classe non Serializable</b></li></ul>`), s[1], s[11], s[2], s[3], s[12], s[21],
  INFO('Sauver des choses en plus', `<code-block>private void writeObject(ObjectOutputStream oos) throws IOException {
    oos.defaultWriteObject();
    oos.writeObject(getNom());
}</code-block><p>Appelée automatiquement. Relire dans le <b>même ordre</b> avec readObject.</p>`), s[13], s[18], s[14], s[10], s[19],
]);
LESSON('j10', 'Les réflexes du contrôle', [
  INFO('Trouver un champ', `<ul><li>Champ <b>private</b> → <code>getDeclaredField</code> + <code>setAccessible(true)</code></li><li>Champ déclaré dans la <b>super-classe</b> → <code>getClass().getSuperclass().getDeclaredField(...)</code></li><li>Méthode <b>publique héritée</b> → <code>getMethod</code></li></ul>`), c[0], c[1], c[2], c[11],
  INFO('Écrire question2', `<p>Classe directe : <code>l.getClass().getName()</code>. Puis pour chaque champ : trouver, rendre accessible, <code>set</code>, puis <code>get</code> pour afficher.</p>`), c[4], c[5], c[7], c[8],
  INFO('Le piège de l\'indice', `<p>« 1ᵉʳ élément » = indice <b>0</b>. Paramètre int → <code>int.class</code>.</p>`), c[3], c[6], c[9],
]);
})();
