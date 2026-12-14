// Programmation avancée (Java) : annotations, persistance, contrôle 2025 corrigé, contrôle 2024 (fiche), contrôles d'entraînement
(function(){
const S = SUBJECTS.find(s => s.id === 'java');
const esc = c => c.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const J = c => '<pre>' + esc(c.replace(/^\n/, '')) + '</pre>';

const ANNEXE25 = `package miage.controleTerminal;
public class LangageOrienteObjet extends Langage {
    private int NbParentsPossible;
    private FileWriter trace;

    public LangageOrienteObjet() { NbParentsPossible = 1; trace = new FileWriter("f"); }
    public int getNbParentsPossible() { return NbParentsPossible; }
    public void setNbParentsPossible(int nbParentsPossible) { NbParentsPossible = nbParentsPossible; }

    public void sauverInstance() {...}
    public void question2(LangageOrienteObjet l) {...}
    public void question3(LangageOrienteObjet l) {}

    public static void main(String[] args) {
        LangageOrienteObjet l1 = new LangageOrienteObjet();
        l1.question2(l1); l1.question3(l1);
        l1.trace.write("trace1");
        l1.sauverInstance();
    }
}
public class Langage {
    private String nom;
    private Universite universites[];
    private Boolean AccepteLesAnnotations;

    public Langage() { universites = new Universite[5]; AccepteLesAnnotations = false; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public Universite getUniversites(int i) { return universites[i]; }
    public void setUniversites(Universite u, int i) { universites[i] = u; }
    public Boolean getAccepteLesAnnotations() { return AccepteLesAnnotations; }
    public void setAccepteLesAnnotations(Boolean accepteLesAnnotations) { AccepteLesAnnotations = accepteLesAnnotations; }
}
public class Universite {
    private String nom;
    private int nombrePersonnel;
    private int nombreEtudiants;
    public Universite() {...}
    // getters / setters publics
}`;
const ANNEXE_A = `package miage.entrainement;
public class Vehicule {
    private String marque;
    private Moteur moteurs[];
    private Integer annee;

    public Vehicule() { moteurs = new Moteur[2]; annee = 2026; }
    public String getMarque() { return marque; }
    public void setMarque(String marque) { this.marque = marque; }
    public Moteur getMoteur(int i) { return moteurs[i]; }
    public void setMoteur(Moteur m, int i) { moteurs[i] = m; }
    public Integer getAnnee() { return annee; }
    public void setAnnee(Integer annee) { this.annee = annee; }
}
public class VoitureElectrique extends Vehicule {
    private int autonomie;
    private Thread chargeur;          // Thread n'est pas Serializable

    public VoitureElectrique() { autonomie = 400; chargeur = new Thread(); }
    public int getAutonomie() { return autonomie; }
    public void sauver() {...}        // ObjectOutputStream.writeObject(this)
    public void question2(VoitureElectrique v) {...}
    public void question3(VoitureElectrique v) {}
}
public class Moteur {
    private String type;
    private int puissance;
    public Moteur() {...}
    // getters / setters publics
}`;
const ANNEXE_B = `package miage.biblio;
public class Document {
    private String titre;
    private Auteur auteurs[];
    private static int compteur;
    protected ArrayList<String> motsCles;

    public Document() { auteurs = new Auteur[3]; motsCles = new ArrayList<>(); compteur++; }
    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }
    public Auteur getAuteur(int i) { return auteurs[i]; }
    public void setAuteur(Auteur a, int i) { auteurs[i] = a; }
}
public class Livre extends Document implements Serializable {
    private int nbPages;
    private Object verrou;             // new Object() : pas Serializable
    private transient String cache;

    public Livre() { nbPages = 100; verrou = new Object(); }
    public void sauver() {...}
}
public class Auteur {
    private String nom;
    private int naissance;
    // getters / setters publics
}`;
S.ANNEXES = { y2025:ANNEXE25, a:ANNEXE_A, b:ANNEXE_B };

const CH = [
{ id:'j8', title:'Les annotations', sub:'@interface, @Target, @Retention, @Repeatable, lire une annotation', html:`
<p class="lead">Une <b>annotation</b> est une <b>étiquette</b> qu'on colle sur un élément du code (classe, champ, méthode…) pour lui ajouter des <b>informations</b>. Elle ne change pas le code : c'est un programme (le compilateur, un framework, ou ton code par introspection) qui la <b>lit</b> et agit en fonction.</p>
<h3>1. Déclarer une annotation</h3>
${J(`import java.lang.annotation.*;

@Target(ElementType.METHOD)              // où on a le droit de la mettre
@Retention(RetentionPolicy.RUNTIME)      // jusqu'où elle est conservée
public @interface DescMethode {
    String auteur();                      // élément obligatoire
    int nbParametres() default 0;         // élément avec valeur par défaut
    boolean estUneFonction() default true;
}`)}
<ul><li>On écrit <code>@interface</code> (et non <code>interface</code>).</li><li>Chaque <b>élément</b> s'écrit comme une méthode sans paramètre : <code>String auteur();</code></li><li>Types autorisés : <b>types primitifs, String, Class, enum, annotation</b>, et <b>tableaux</b> de ces types. Pas d'Object, pas de List.</li><li><code>default</code> donne une valeur par défaut : on n'est plus obligé de l'écrire en l'utilisant.</li><li>Un seul élément nommé <code>value</code> → on peut écrire <code>@Nom("x")</code> au lieu de <code>@Nom(value="x")</code>.</li><li>Annotation sans élément = <b>annotation marqueur</b> (ex. <code>@Override</code>).</li></ul>
<h3>2. Utiliser une annotation</h3>
${J(`@DescMethode(auteur = "Lahire", nbParametres = 1, estUneFonction = false)
public void setNom(String nom) { this.nom = nom; }

@DescMethode(auteur = "Lahire")   // les autres éléments prennent leur valeur par défaut
public String getNom() { return nom; }`)}
<h3>3. Les méta-annotations (annotations d'annotations)</h3>
<div class="tablewrap"><table><tr><th>Méta-annotation</th><th>Rôle</th></tr>
<tr><td><b>@Target</b></td><td>Sur quels éléments on peut poser l'annotation : <code>TYPE</code> (classe, interface, enum), <code>FIELD</code>, <code>METHOD</code>, <code>PARAMETER</code>, <code>CONSTRUCTOR</code>, <code>LOCAL_VARIABLE</code>, <code>ANNOTATION_TYPE</code> (seulement sur une autre annotation), <code>PACKAGE</code>… Sans @Target : presque partout.</td></tr>
<tr><td><b>@Retention</b></td><td><code>SOURCE</code> : effacée à la compilation (ex. @Override) ; <code>CLASS</code> (<b>par défaut</b>) : dans le .class mais <b>pas lisible à l'exécution</b> ; <code>RUNTIME</code> : <b>lisible par introspection</b>.</td></tr>
<tr><td><b>@Repeatable</b></td><td>Permet de mettre <b>plusieurs fois</b> la même annotation. Il faut une annotation <b>conteneur</b> qui a un élément <code>value()</code> tableau.</td></tr>
<tr><td><b>@Inherited</b></td><td>Une annotation de <b>classe</b> est héritée par les sous-classes.</td></tr>
<tr><td><b>@Documented</b></td><td>L'annotation apparaît dans la Javadoc.</td></tr></table></div>
<div class="key"><b>Le piège n° 1 des contrôles</b> : pour lire une annotation avec l'introspection, il faut <b>@Retention(RetentionPolicy.RUNTIME)</b>. Sinon <code>getAnnotation(...)</code> renvoie <b>null</b> (la rétention par défaut est CLASS).</div>
<div class="key"><b>Le piège n° 2</b> : <code>@Target(ElementType.ANNOTATION_TYPE)</code> veut dire « cette annotation ne peut annoter <b>que d'autres annotations</b> ». Exemples : @Target, @Retention, @Documented, @Inherited, @Repeatable. Et @Target lui-même ne peut être mis que sur une déclaration <code>@interface</code>, <b>jamais sur une classe</b>.</div>
<h3>4. Annotation répétable</h3>
${J(`@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Repeatable(DescMethodes.class)
public @interface DescMethode { String auteur(); int nbParametres() default 0; }

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface DescMethodes { DescMethode[] value(); }   // le conteneur

@DescMethode(auteur = "Lahire")
@DescMethode(auteur = "Martin", nbParametres = 1)
public void setNom(String n) {...}`)}
<p>Pour lire toutes les répétitions : <code>m.getAnnotationsByType(DescMethode.class)</code> (renvoie un tableau). <code>getAnnotation(DescMethode.class)</code> renverrait <b>null</b> quand il y en a plusieurs (elles sont rangées dans le conteneur).</p>
<h3>5. Lire une annotation par introspection</h3>
${J(`Class<?> c = obj.getClass();
if (c.isAnnotationPresent(InitAvec.class)) {          // sur la classe
    InitAvec a = c.getAnnotation(InitAvec.class);
    int v1 = a.value1();                                // on appelle l'élément comme une méthode
}
Method m = c.getDeclaredMethod("setNom", String.class); // sur une méthode
DescMethode d = m.getAnnotation(DescMethode.class);
m.invoke(obj, d.auteur());                              // ex. : appeler setNom avec la valeur de l'annotation`)}
<ul><li><code>getAnnotation(X.class)</code> : l'annotation X, ou null.</li><li><code>getAnnotations()</code> : toutes (y compris héritées avec @Inherited) ; <code>getDeclaredAnnotations()</code> : seulement celles posées directement.</li><li>Ces méthodes existent sur <b>Class, Field, Method, Constructor</b>.</li></ul>
<h3>6. Annotations prédéfinies</h3>
<p><code>@Override</code> (vérifie qu'on redéfinit bien une méthode), <code>@Deprecated</code> (obsolète), <code>@SuppressWarnings("unchecked")</code> (masque un avertissement), <code>@FunctionalInterface</code> (une seule méthode abstraite), <code>@SafeVarargs</code>.</p>
` },
{ id:'j9', title:'Persistance et sérialisation', sub:'Serializable, transient, static, héritage, writeObject / readObject', html:`
<p class="lead">Rendre un objet <b>persistant</b>, c'est le faire <b>survivre</b> à la fin du programme : on l'écrit dans un fichier, puis on le relit plus tard. En Java : la <b>sérialisation</b> transforme un <b>graphe d'objets</b> en octets ; la <b>désérialisation</b> le reconstruit.</p>
<h3>1. Le squelette à connaître par cœur</h3>
${J(`// Sauvegarder
ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("fichier1"));
oos.writeObject(x);
oos.close();

// Relire
ObjectInputStream ois = new ObjectInputStream(new FileInputStream("fichier1"));
Personne x2 = (Personne) ois.readObject();   // cast obligatoire
ois.close();`)}
<h3>2. Rendre une classe sérialisable</h3>
${J(`public class Personne implements Serializable {
    private static final long serialVersionUID = 1L;
    ...
}`)}
<ul><li><b>Serializable</b> est une interface <b>marqueur</b> : aucune méthode à écrire.</li><li><b>serialVersionUID</b> : numéro de version de la classe. S'il change entre l'écriture et la lecture → <b>InvalidClassException</b>.</li><li>Si un objet du graphe n'est pas Serializable → <b>NotSerializableException</b> (à l'écriture).</li></ul>
<h3>3. Quels champs sont sérialisés ?</h3>
<div class="tablewrap"><table><tr><th>Champ</th><th>Sérialisé ?</th></tr>
<tr><td>Type primitif (int, boolean…)</td><td>Oui</td></tr>
<tr><td>String, Integer, Boolean, Date, ArrayList, HashMap, tableaux…</td><td>Oui (ils sont Serializable) <i>si leur contenu l'est aussi</i></td></tr>
<tr><td>Objet d'une classe qui n'implémente pas Serializable (FileWriter, Thread, Socket, Object, une classe à toi non Serializable…)</td><td><b>Erreur</b> : NotSerializableException (sauf si le champ vaut null)</td></tr>
<tr><td>Champ <b>static</b></td><td>Non : il appartient à la classe, pas à l'objet</td></tr>
<tr><td>Champ <b>transient</b></td><td>Non : il est ignoré ; à la lecture il vaut la valeur par défaut (null, 0, false)</td></tr>
<tr><td>Champ hérité d'une super-classe <b>non</b> Serializable</td><td><b>Non</b> (voir l'héritage)</td></tr></table></div>
<div class="key"><b>Méthode pour les contrôles</b> : pour chaque champ, demande-toi : 1) est-il static ou transient ? → pas sérialisé ; 2) est-il déclaré dans une classe non Serializable ? → pas sérialisé ; 3) son type est-il Serializable ? (regarde la hiérarchie de types en annexe : ArrayList a Serializable, <b>FileWriter non</b>) → sinon NotSerializableException.</div>
<h3>4. Sérialisation et héritage</h3>
<ul><li>Si la <b>super-classe est Serializable</b>, la sous-classe l'est automatiquement (pas besoin de le réécrire).</li><li>Si la <b>super-classe n'est pas Serializable</b> mais la sous-classe oui :<ul><li>les champs de la super-classe <b>ne sont pas sérialisés</b> ;</li><li>à la désérialisation, Java appelle le <b>constructeur sans paramètre</b> de la super-classe pour les initialiser ; il doit <b>exister et être accessible</b>, sinon <b>InvalidClassException</b>.</li></ul></li><li>« Une instance de la classe X ne peut pas être rendue persistante » = X <b>ne doit pas</b> implémenter Serializable.</li></ul>
<h3>5. Personnaliser : writeObject / readObject</h3>
<p>Pour écrire des données en plus (ex. des champs d'une super-classe non sérialisable, ou seulement la 1ʳᵉ case d'un tableau), on ajoute dans la classe Serializable ces deux méthodes <b>private</b>, avec exactement cette signature :</p>
${J(`private void writeObject(ObjectOutputStream oos) throws IOException {
    oos.defaultWriteObject();          // les champs « normaux » (ni static ni transient)
    oos.writeObject(getNom());         // données en plus
    oos.writeObject(universites[0]);
}
private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
    ois.defaultReadObject();
    setNom((String) ois.readObject());                 // même ORDRE qu'à l'écriture
    universites = new Universite[5];
    universites[0] = (Universite) ois.readObject();
}`)}
<ul><li>Elles sont appelées <b>automatiquement</b> par writeObject / readObject du flot (on ne les appelle jamais soi-même).</li><li>On relit <b>dans le même ordre</b> qu'on a écrit.</li><li>Pour un int : <code>oos.writeInt(n)</code> / <code>ois.readInt()</code>.</li></ul>
<h3>6. Sérialiser sans modifier la classe : un DTO</h3>
<p>Si on n'a pas le droit de modifier la classe, on copie les valeurs utiles dans un objet sérialisable (une <b>Map</b>), éventuellement par introspection, et on sérialise la Map :</p>
${J(`Map<String, Object> dto = new HashMap<>();
for (Field f : x.getClass().getDeclaredFields()) {
    f.setAccessible(true);
    Object v = f.get(x);
    if (v == null || v instanceof Serializable) dto.put(f.getName(), v);   // on ignore FileWriter, Thread...
}
oos.writeObject(dto);`)}
<h3>7. Pourquoi Object n'est pas Serializable ?</h3>
<p>Si Object l'était, <b>toutes</b> les classes le deviendraient par héritage : on pourrait sérialiser des objets qui contiennent des <b>ressources système</b> (fichiers ouverts, threads, connexions) impossibles à reconstruire, et cela poserait des problèmes de <b>sécurité</b> (données privées écrites sur disque) et de <b>compatibilité</b> entre versions. Sérialiser doit être un <b>choix explicite</b> du développeur.</p>
<p class="sub">Bonus : <b>Externalizable</b> (writeExternal / readExternal) donne le contrôle total, mais impose un constructeur public sans paramètre.</p>
` },
{ id:'j10', title:'Contrôle 2025 · sujet et corrigé', sub:'LangageOrienteObjet : introspection, annotations, persistance', html:`
<p class="lead">Contrôle terminal du 18 décembre 2025, 2 h, Ph. Lahire. On ne demande pas de traiter les exceptions : on peut écrire <code>throws Exception</code>. Refais-le d'abord avec la tuile <b>« Refaire le contrôle 2025 »</b>, puis lis la correction.</p>
<h3>Annexe 1 (classes utilisées)</h3>${J(ANNEXE25)}
<p class="sub">Annexe 2 : FileWriter hérite de OutputStreamWriter → Writer → Object et implémente Appendable, Closeable, Flushable : <b>pas Serializable</b>. ArrayList implémente Serializable.</p>

<h3>Q1.1 « La description de tous les champs d'un objet se trouve dans une seule classe » (1 pt)</h3>
<p><b>Faux.</b> Les champs d'un objet sont déclarés dans sa classe <b>et dans toutes ses super-classes</b>. Un objet LangageOrienteObjet a NbParentsPossible et trace (déclarés dans LangageOrienteObjet) <b>et</b> nom, universites, AccepteLesAnnotations (déclarés dans Langage). Par introspection, <code>getDeclaredFields()</code> ne donne que les champs de la classe elle-même : pour tout avoir, il faut <b>remonter</b> avec <code>getSuperclass()</code> jusqu'à Object. (<code>getFields()</code> donne aussi les hérités, mais seulement les <b>public</b>.)</p>
${J(`for (Class<?> c = obj.getClass(); c != null; c = c.getSuperclass())
    for (Field f : c.getDeclaredFields()) System.out.println(f.getName());`)}

<h3>Q1.2 @Target({ElementType.ANNOTATION_TYPE}) sur une classe (1 pt)</h3>
${J(`@Target({ElementType.ANNOTATION_TYPE})
public class LangageOrienteObjet extends Langage {...}`)}
<p><b>Erreur de compilation.</b> @Target est une <b>méta-annotation</b> : elle ne peut être posée que sur la déclaration d'une <b>annotation</b> (<code>@interface</code>), pas sur une classe. De plus, ANNOTATION_TYPE signifie « l'annotation déclarée ne pourra annoter que d'autres annotations » : cela n'a de sens que pour définir une méta-annotation, par exemple :</p>
${J(`@Target(ElementType.ANNOTATION_TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface MaMetaAnnotation {}`)}

<h3>Q1.3 Avec l'introspection : modifier le 1ᵉʳ élément de caracteristiques et obtenir le nom (2 pts)</h3>
${J(`public class ResumeLangage {
    private String nom;
    private String caracteristiques[];
    public Langage() { caracteristiques = new String[5]; }
    public String getNom() { return nom; }
    public void setCar(String f, int i) { caracteristiques[i] = f; }
    ...
}`)}
<p>On ne doit pas écrire <code>l.getNom()</code> ni <code>l.setCar(...)</code> directement : on passe par Field ou Method. Attention, le 1ᵉʳ élément est l'<b>indice 0</b> (le sujet piège avec 1).</p>
${J(`Class<?> c = l.getClass();

// i) 1er élément de caracteristiques = "langage OO"
// Solution 1 : par le champ (private → getDeclaredField + setAccessible)
Field fc = c.getDeclaredField("caracteristiques");
fc.setAccessible(true);
String[] tab = (String[]) fc.get(l);   // on récupère le tableau (une référence)
tab[0] = "langage OO";                 // ou : Array.set(fc.get(l), 0, "langage OO");

// Solution 2 : par la méthode publique setCar
Method m = c.getMethod("setCar", String.class, int.class);
m.invoke(l, "langage OO", 0);

// ii) obtenir le nom
Field fn = c.getDeclaredField("nom");
fn.setAccessible(true);
String nom = (String) fn.get(l);
// ou : String nom = (String) c.getMethod("getNom").invoke(l);`)}
<p class="sub">Remarque : dans l'extrait, le constructeur s'appelle <code>Langage()</code> au lieu de <code>ResumeLangage()</code>. Tel quel, ça ne compile pas (une méthode sans type de retour). Le signaler sur la copie montre que tu as compris.</p>

<h3>Q2 Introspection : la méthode question2 (5 pts)</h3>
<p>Afficher la classe dont l'objet est une instance directe, initialiser NbParentsPossible à 1 et nom à « java », puis les afficher, <b>uniquement par introspection</b>. (Le sujet écrit « NombreParentsPossible » mais le champ de l'annexe s'appelle <b>NbParentsPossible</b> : on utilise le nom exact du champ.)</p>
${J(`public void question2(LangageOrienteObjet l) throws Exception {
    Class<?> c = l.getClass();
    System.out.println("Classe : " + c.getName());       // miage.controleTerminal.LangageOrienteObjet

    Field fNb = c.getDeclaredField("NbParentsPossible");  // private, déclaré dans LangageOrienteObjet
    fNb.setAccessible(true);
    fNb.setInt(l, 1);                                      // ou fNb.set(l, 1)

    Field fNom = c.getSuperclass().getDeclaredField("nom"); // private, déclaré dans Langage !
    fNom.setAccessible(true);
    fNom.set(l, "java");

    System.out.println("NbParentsPossible = " + fNb.getInt(l));
    System.out.println("nom = " + fNom.get(l));
}`)}
<p><b>Influence de la visibilité :</b></p>
<ul><li>Les deux champs sont <b>private</b> : <code>getField</code> ne les trouve pas (il ne donne que les public) → il faut <code>getDeclaredField</code> <b>et</b> <code>setAccessible(true)</code>, sinon <b>IllegalAccessException</b>.</li><li><code>getDeclaredField</code> ne cherche que dans la classe elle-même : <code>nom</code> est déclaré dans <b>Langage</b>, donc <code>c.getDeclaredField("nom")</code> lève <b>NoSuchFieldException</b> → on passe par <code>c.getSuperclass()</code>.</li><li>Autre solution : utiliser les <b>méthodes publiques</b> (getters / setters) avec <code>getMethod</code>, qui trouve aussi les méthodes <b>héritées</b>, sans setAccessible :</li></ul>
${J(`c.getMethod("setNom", String.class).invoke(l, "java");
c.getMethod("setNbParentsPossible", int.class).invoke(l, 1);
System.out.println(c.getMethod("getNom").invoke(l));`)}

<h3>Q3.1 Compléter l'annotation initAvec (2 pts)</h3>
${J(`import java.lang.annotation.*;

@Target(ElementType.TYPE)               // elle annote une CLASSE
@Retention(RetentionPolicy.RUNTIME)     // pour la lire par introspection dans question3
public @interface initAvec {
    int value1();      // NbParentsPossible
    String value2();   // nom
}

// utilisation :
@initAvec(value1 = 1, value2 = "Java")
public class LangageOrienteObjet extends Langage {...}`)}
<p>Sans <code>RUNTIME</code>, la rétention par défaut est CLASS : <code>getAnnotation</code> renverrait <b>null</b> à l'exécution. <code>TYPE</code> car on annote une classe.</p>

<h3>Q3.2 La méthode question3 (3 pts)</h3>
${J(`public void question3(LangageOrienteObjet l) throws Exception {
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
}`)}

<h3>Q4.1 Sérialiser uniquement les champs éligibles de LangageOrienteObjet (2 pts)</h3>
<p>Contraintes : aucune erreur, ne pas sérialiser les champs de Langage, et <b>Langage ne peut pas être persistante</b>.</p>
<ul><li><b>LangageOrienteObjet implements Serializable</b> (+ <code>private static final long serialVersionUID = 1L;</code>) : sinon writeObject(this) lève NotSerializableException.</li><li><b>trace</b> est un FileWriter, qui n'est pas Serializable (annexe 2) → <code>private <b>transient</b> FileWriter trace;</code></li><li><b>Langage</b> ne change pas (elle n'implémente pas Serializable) : ses champs ne seront pas sérialisés. Elle a bien un <b>constructeur public sans paramètre</b>, nécessaire à la désérialisation.</li><li>Résultat : seul <b>NbParentsPossible</b> est sérialisé.</li></ul>
${J(`public class LangageOrienteObjet extends Langage implements Serializable {
    private static final long serialVersionUID = 1L;
    private int NbParentsPossible;
    private transient FileWriter trace;
    ...
}`)}

<h3>Q4.2 Ajouter nom et AccepteLesAnnotations de Langage (2 pts)</h3>
<p>Langage ne peut toujours pas être persistante, donc ses champs ne sont pas sérialisés automatiquement : on les écrit <b>nous-mêmes</b> dans un <b>writeObject privé</b> de LangageOrienteObjet (String et Boolean sont Serializable). universites n'est pas demandé.</p>
${J(`public class LangageOrienteObjet extends Langage implements Serializable {
    private static final long serialVersionUID = 1L;
    private int NbParentsPossible;
    private transient FileWriter trace;

    private void writeObject(ObjectOutputStream oos) throws IOException {
        oos.defaultWriteObject();                      // NbParentsPossible
        oos.writeObject(getNom());                     // champ de Langage
        oos.writeObject(getAccepteLesAnnotations());   // champ de Langage
    }
    // (pour relire, non demandé)
    private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
        ois.defaultReadObject();
        setNom((String) ois.readObject());
        setAccepteLesAnnotations((Boolean) ois.readObject());
    }
}`)}

<h3>Q4.3 Langage peut être persistante : nom + 1ᵉʳ élément de universites (2 pts)</h3>
<ul><li><b>Langage implements Serializable</b> → LangageOrienteObjet l'est automatiquement.</li><li>On ne veut pas AccepteLesAnnotations → <b>transient</b>.</li><li>On ne veut que la 1ʳᵉ case de universites → le tableau devient <b>transient</b> et on écrit universites[0] dans un writeObject de Langage.</li><li>Universite doit être <b>Serializable</b> (ses champs String et int le sont), sinon NotSerializableException quand universites[0] n'est pas null.</li><li>trace reste <b>transient</b> dans LangageOrienteObjet.</li></ul>
${J(`public class Langage implements Serializable {
    private static final long serialVersionUID = 1L;
    private String nom;                                 // sérialisé normalement
    private transient Universite universites[];
    private transient Boolean AccepteLesAnnotations;

    private void writeObject(ObjectOutputStream oos) throws IOException {
        oos.defaultWriteObject();          // nom
        oos.writeObject(universites[0]);   // seulement la 1re université
    }
}
public class Universite implements Serializable {
    private static final long serialVersionUID = 1L;
    ...
}
public class LangageOrienteObjet extends Langage {     // Serializable par héritage
    private int NbParentsPossible;
    private transient FileWriter trace;
}`)}
<p class="sub">Variante sans modifier Universite : dans writeObject, écrire ses valeurs une par une : <code>oos.writeObject(u.getNom()); oos.writeInt(u.getNombrePersonnel()); oos.writeInt(u.getNombreEtudiants());</code></p>
` },
{ id:'j11', title:'Contrôle 2024 · les questions de la fiche', sub:'Object pas Serializable, Field vs JavaBeans, DescMethode, DTO', html:`
<p class="lead">Ces questions viennent du contrôle 2024 (d'après la fiche de révision). La classe s'appelait <b>ClasseAIntrospecter</b> (nom, prenoms, numero) et héritait de <b>ClasseMere</b> (tab : ArrayList, nomFichier : FileWriter).</p>
<h3>Q1.1 Pourquoi Object n'est pas Serializable ?</h3>
<p>Si Object était Serializable, <b>toutes</b> les classes le deviendraient par héritage. On pourrait alors sérialiser des objets contenant des <b>ressources système</b> (fichiers ouverts, threads, sockets) impossibles à reconstruire, avec des risques de <b>sécurité</b> (données privées écrites) et de <b>compatibilité</b> entre versions. La sérialisation doit être un <b>choix explicite</b>.</p>
<h3>Q1.2 @Target(ElementType.ANNOTATION_TYPE)</h3>
<p>Une annotation qui a <code>@Target(ElementType.ANNOTATION_TYPE)</code> ne peut s'appliquer qu'à des <b>annotations</b> : c'est une <b>méta-annotation</b>. Exemples : @Target, @Retention, @Documented, @Inherited, @Repeatable.</p>
<h3>Q1.3 Deux façons d'obtenir la valeur d'un champ</h3>
${J(`// A) Par le champ (Field)
Field f = Exemple.class.getDeclaredField("nom");
f.setAccessible(true);
String val = (String) f.get(r);

// B) Par le getter, avec les JavaBeans (PropertyDescriptor)
import java.beans.*;
PropertyDescriptor pd = new PropertyDescriptor("nom", Exemple.class);
Method getter = pd.getReadMethod();          // trouve getNom()
String val2 = (String) getter.invoke(r);`)}
<div class="key"><b>Erreur fréquente</b> : <code>getDeclaredField("getNom")</code> n'existe pas (getNom est une <b>méthode</b>, pas un champ), et un Field n'a <b>pas</b> de méthode invoke. Field → <code>get</code> / <code>set</code> ; Method → <code>invoke</code>.</div>
<h3>Q3.1 Définir l'annotation DescMethode</h3>
${J(`@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface DescMethode {
    String auteur();
    int nbParametres();
    boolean estUneFonction();
}`)}
<h3>Q3.2 DescMethode répétable + solution optimale</h3>
${J(`@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Repeatable(DescMethodes.class)
public @interface DescMethode {
    String auteur();
    int nbParametres() default 0;
    boolean estUneFonction() default true;
}

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface DescMethodes { DescMethode[] value(); }`)}
<p>Optimisation : les valeurs <b>par défaut</b> permettent de n'écrire souvent que l'auteur.</p>
<h3>Lire l'annotation et s'en servir</h3>
${J(`Method m = c.getDeclaredMethod("setNom", String.class);
DescMethode d = m.getAnnotation(DescMethode.class);
m.invoke(obj, d.auteur());     // appelle setNom avec la valeur « auteur » de l'annotation`)}
<h3>Q4.1 Quels champs seront sérialisés ?</h3>
<div class="tablewrap"><table><tr><th>Champ</th><th>Type</th><th>Sérialisé ?</th><th>Pourquoi</th></tr>
<tr><td>nom</td><td>String</td><td>Oui</td><td>String est Serializable</td></tr>
<tr><td>prenoms</td><td>String[]</td><td>Oui</td><td>Tableau de String</td></tr>
<tr><td>numero</td><td>int</td><td>Oui</td><td>Type primitif</td></tr>
<tr><td>tab (classe mère)</td><td>ArrayList</td><td><b>Non</b></td><td>ArrayList est Serializable, mais <b>ClasseMere ne l'est pas</b> : ses champs ne sont pas sérialisés</td></tr>
<tr><td>nomFichier (classe mère)</td><td>FileWriter</td><td>Non</td><td>Champ d'une classe non Serializable (et FileWriter n'est pas Serializable : NotSerializableException s'il était dans une classe sérialisée)</td></tr></table></div>
<h3>Q4.2 Modifications pour une sérialisation complète</h3>
${J(`public class ClasseMere implements Serializable {
    private static final long serialVersionUID = 1L;
    transient FileWriter nomFichier;   // exclu : FileWriter n'est pas Serializable
    ArrayList<String> tab;             // sérialisable
}
public class ClasseAIntrospecter extends ClasseMere {   // Serializable par héritage
    private static final long serialVersionUID = 1L;
}`)}
<h3>Q4.3 Sérialiser sans modifier ClasseAIntrospecter : un DTO</h3>
${J(`Map<String, Object> dto = new HashMap<>();
dto.put("nom", x.getNom());
dto.put("prenoms", x.getPrenoms());
dto.put("numero", x.getNumero());
dto.put("tab", x.tab);                 // selon l'accessibilité
dto.put("nomFichier", "fichier1");     // FileWriter : on garde une info reconstituable (le chemin)
oos.writeObject(dto);

// Version « propre » par introspection
for (Field f : x.getClass().getDeclaredFields()) { f.setAccessible(true); dto.put(f.getName(), f.get(x)); }
for (Field f : x.getClass().getSuperclass().getDeclaredFields()) {
    f.setAccessible(true);
    Object v = f.get(x);
    if (!(v instanceof FileWriter)) dto.put(f.getName(), v);
}
oos.writeObject(dto);`)}
<h3>Bonus : writeObject / readObject personnalisés</h3>
${J(`private void writeObject(ObjectOutputStream oos) throws IOException {
    oos.defaultWriteObject();
    oos.writeObject(tab);                    // champ de la classe mère non Serializable
}
private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
    ois.defaultReadObject();                 // nom, prenoms, numero
    tab = (ArrayList<String>) ois.readObject();
}`)}
` },
{ id:'j12', title:'Contrôle d\'entraînement A · corrigé', sub:'VoitureElectrique : même structure que le contrôle 2025', html:`
<p class="lead">Un contrôle inventé sur le modèle de celui de 2025. Fais-le d'abord avec la tuile <b>« Contrôle d'entraînement A »</b>, puis compare.</p>
<h3>Annexe</h3>${J(ANNEXE_A)}
<h3>Q1.1 « Un objet Field contient la valeur du champ » (1 pt)</h3>
<p><b>Faux.</b> Un Field décrit la <b>structure</b> du champ (nom, type, modificateurs, classe qui le déclare). La valeur est dans <b>l'objet</b> : on la lit avec <code>f.get(obj)</code>. Le même Field sert pour toutes les instances de la classe.</p>
<h3>Q1.2 Peut-on lire cette annotation par introspection ? (1 pt)</h3>
${J(`@Retention(RetentionPolicy.SOURCE)
@Target(ElementType.TYPE)
public @interface Auteur { String nom(); }`)}
<p><b>Non.</b> Avec SOURCE, l'annotation est <b>effacée à la compilation</b> : elle n'est pas dans le .class, donc <code>getAnnotation(Auteur.class)</code> renvoie <b>null</b>. Il faut <b>RetentionPolicy.RUNTIME</b>.</p>
<h3>Q1.3 Par introspection sur v : ajouter 50 à l'autonomie et appeler setMarque("Renault") (2 pts)</h3>
${J(`Class<?> c = v.getClass();
Field fa = c.getDeclaredField("autonomie");   // private dans VoitureElectrique
fa.setAccessible(true);
fa.setInt(v, fa.getInt(v) + 50);

Method m = c.getMethod("setMarque", String.class);   // public, héritée de Vehicule : getMethod la trouve
m.invoke(v, "Renault");`)}
<p class="sub">Piège : <code>c.getDeclaredMethod("setMarque", ...)</code> lève NoSuchMethodException, car setMarque est déclarée dans Vehicule.</p>
<h3>Q2 question2 (5 pts)</h3>
<p>Afficher la classe de v et sa super-classe, mettre autonomie à 500 et marque à « Tesla », puis les afficher, uniquement par introspection.</p>
${J(`public void question2(VoitureElectrique v) throws Exception {
    Class<?> c = v.getClass();
    System.out.println(c.getName() + " hérite de " + c.getSuperclass().getName());

    Field fa = c.getDeclaredField("autonomie");
    fa.setAccessible(true);
    fa.setInt(v, 500);

    Field fm = c.getSuperclass().getDeclaredField("marque");
    fm.setAccessible(true);
    fm.set(v, "Tesla");

    System.out.println("autonomie = " + fa.getInt(v) + ", marque = " + fm.get(v));
}`)}
<p>Visibilité : les deux champs sont private → getDeclaredField + setAccessible ; marque est dans la <b>super-classe</b> → getSuperclass(). Avec les setters publics, getMethod suffirait (méthodes héritées comprises).</p>
<h3>Q3.1 Annotation Config (2 pts)</h3>
<p>On veut écrire <code>@Config(autonomie = 500, marque = "Tesla")</code> sur VoitureElectrique, avec une autonomie de 300 par défaut.</p>
${J(`@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface Config {
    int autonomie() default 300;
    String marque();
}`)}
<h3>Q3.2 question3 (3 pts)</h3>
${J(`public void question3(VoitureElectrique v) throws Exception {
    Config cfg = v.getClass().getAnnotation(Config.class);
    if (cfg == null) return;
    Field fa = v.getClass().getDeclaredField("autonomie");
    fa.setAccessible(true);
    fa.setInt(v, cfg.autonomie());
    v.getClass().getMethod("setMarque", String.class).invoke(v, cfg.marque());
}`)}
<h3>Q4.1 Sérialiser seulement les champs éligibles de VoitureElectrique ; Vehicule ne peut pas être persistante (2 pts)</h3>
${J(`public class VoitureElectrique extends Vehicule implements Serializable {
    private static final long serialVersionUID = 1L;
    private int autonomie;               // sérialisé
    private transient Thread chargeur;   // Thread n'est pas Serializable
}`)}
<p>Vehicule ne change pas (pas Serializable) : marque, moteurs et annee ne sont pas sérialisés. Elle a un constructeur sans paramètre public : la désérialisation fonctionnera.</p>
<h3>Q4.2 Ajouter marque et annee (Vehicule toujours non persistante) (2 pts)</h3>
${J(`private void writeObject(ObjectOutputStream oos) throws IOException {
    oos.defaultWriteObject();          // autonomie
    oos.writeObject(getMarque());      // String
    oos.writeObject(getAnnee());       // Integer : Serializable
}
private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
    ois.defaultReadObject();
    setMarque((String) ois.readObject());
    setAnnee((Integer) ois.readObject());
}`)}
<h3>Q4.3 Vehicule peut être persistante : marque + 1ᵉʳ moteur seulement (2 pts)</h3>
${J(`public class Vehicule implements Serializable {
    private static final long serialVersionUID = 1L;
    private String marque;                 // sérialisé
    private transient Moteur moteurs[];    // on n'écrit que moteurs[0]
    private transient Integer annee;       // non demandé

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
public class Moteur implements Serializable { private static final long serialVersionUID = 1L; ... }
public class VoitureElectrique extends Vehicule {     // Serializable par héritage
    private int autonomie;
    private transient Thread chargeur;
}`)}
` },
{ id:'j13', title:'Contrôle d\'entraînement B · corrigé', sub:'Livre / Document : getFields, @Repeatable, static, DTO', html:`
<p class="lead">Deuxième contrôle inventé, avec d'autres pièges : champ static, champ Object, annotation répétable, sérialisation sans modifier la classe.</p>
<h3>Annexe</h3>${J(ANNEXE_B)}
<h3>Q1.1 Différence entre getFields() et getDeclaredFields() sur Livre.class (1 pt)</h3>
<p><code>getFields()</code> : les champs <b>public</b>, y compris <b>hérités</b> → ici <b>aucun</b> (motsCles est protected). <code>getDeclaredFields()</code> : <b>tous</b> les champs déclarés <b>dans Livre</b>, quelle que soit leur visibilité, mais <b>pas</b> les hérités → nbPages, verrou, cache.</p>
<h3>Q1.2 Que pensez-vous de cette affirmation : « un champ static est sérialisé avec l'objet » ? (1 pt)</h3>
<p><b>Faux.</b> Un champ static appartient à la <b>classe</b>, pas à l'objet : il n'est pas sérialisé. Ici <code>compteur</code> ne serait pas sauvegardé ; à la relecture, il a la valeur courante de la classe dans la JVM qui relit.</p>
<h3>Q1.3 @Inherited (1 pt)</h3>
<p>Si une annotation de <b>classe</b> porte @Inherited, et qu'on annote Document avec, alors <code>Livre.class.getAnnotation(...)</code> la trouve aussi. Ça ne marche <b>que pour les classes</b> (pas pour les méthodes, ni les interfaces).</p>
<h3>Q2 Afficher tous les champs d'un Livre avec leur valeur, y compris ceux de Document (5 pts)</h3>
${J(`public static void afficher(Object o) throws Exception {
    for (Class<?> c = o.getClass(); c != Object.class; c = c.getSuperclass()) {
        for (Field f : c.getDeclaredFields()) {
            if (Modifier.isStatic(f.getModifiers())) continue;   // pas une donnée de l'objet
            f.setAccessible(true);
            System.out.println(c.getSimpleName() + "." + f.getName() + " = " + f.get(o));
        }
    }
}`)}
<h3>Q3 Annotation répétable @Emprunt (5 pts)</h3>
<p>On veut écrire sur Livre : <code>@Emprunt(lecteur = "Ana") @Emprunt(lecteur = "Léo", jours = 7)</code>, avec 14 jours par défaut, puis afficher tous les emprunts.</p>
${J(`@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Repeatable(Emprunts.class)
public @interface Emprunt {
    String lecteur();
    int jours() default 14;
}

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface Emprunts { Emprunt[] value(); }

// lecture
for (Emprunt e : Livre.class.getAnnotationsByType(Emprunt.class))
    System.out.println(e.lecteur() + " : " + e.jours() + " jours");`)}
<p class="sub">Livre.class.getAnnotation(Emprunt.class) renverrait null : les deux annotations sont rangées dans le conteneur Emprunts.</p>
<h3>Q4.1 Que se passe-t-il à l'appel de sauver() (writeObject(this)) ? Quels champs sont sérialisés ? (2 pts)</h3>
<div class="tablewrap"><table><tr><th>Champ</th><th>Sérialisé ?</th><th>Pourquoi</th></tr>
<tr><td>nbPages</td><td>Oui</td><td>int, déclaré dans Livre (Serializable)</td></tr>
<tr><td>verrou</td><td><b>Erreur</b></td><td><b>Object n'est pas Serializable</b> → NotSerializableException</td></tr>
<tr><td>cache</td><td>Non</td><td>transient</td></tr>
<tr><td>titre, auteurs, motsCles</td><td>Non</td><td>Déclarés dans Document, qui n'est pas Serializable</td></tr>
<tr><td>compteur</td><td>Non</td><td>static</td></tr></table></div>
<p>Correction minimale : <code>private transient Object verrou;</code></p>
<h3>Q4.2 Sérialiser aussi titre et motsCles sans rendre Document persistante (2 pts)</h3>
${J(`// dans Livre (verrou devenu transient)
private void writeObject(ObjectOutputStream oos) throws IOException {
    oos.defaultWriteObject();       // nbPages
    oos.writeObject(getTitre());
    oos.writeObject(motsCles);      // protected : accessible dans la sous-classe ; ArrayList<String> est Serializable
}
private void readObject(ObjectInputStream ois) throws IOException, ClassNotFoundException {
    ois.defaultReadObject();
    setTitre((String) ois.readObject());
    motsCles = (ArrayList<String>) ois.readObject();
    verrou = new Object();          // on recrée la ressource non sérialisée
}`)}
<h3>Q4.3 Sans modifier Livre ni Document : sauvegarder titre, nbPages et le nom du 1ᵉʳ auteur (2 pts)</h3>
${J(`public static void sauverDTO(Livre l) throws Exception {
    Map<String, Object> dto = new HashMap<>();
    dto.put("titre", l.getTitre());
    Field fp = Livre.class.getDeclaredField("nbPages");
    fp.setAccessible(true);
    dto.put("nbPages", fp.getInt(l));
    Auteur a = l.getAuteur(0);
    dto.put("auteur0", a == null ? null : a.getNom());   // Auteur n'est pas Serializable : on garde le nom
    ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("livre.ser"));
    oos.writeObject(dto);           // HashMap, String, Integer : tout est Serializable
    oos.close();
}`)}
` },
];
S.chapters.push(...CH);
S.parts = [
  { id:'cours', label:'Cours et TD', chapters:['j1','j2','j3','j4','j5','j6','j7','j8','j9'] },
  { id:'ctrl', label:'Contrôles corrigés', chapters:['j10','j11','j12','j13'] },
];

SIMPLE.j8 = `<p class="lead">Une annotation, c'est une <b>étiquette</b> sur du code : <code>@Config(marque="Tesla")</code>. Le code ne change pas ; un programme peut la <b>lire</b> et agir.</p><ul><li><b>@Target</b> : <b>où</b> on peut la coller (TYPE = classe, FIELD, METHOD…).</li><li><b>@Retention</b> : <b>jusqu'à quand</b> elle existe. Pour la lire avec l'introspection : <b>RUNTIME</b>.</li><li><b>@Repeatable</b> : on peut la mettre plusieurs fois.</li></ul><p>On la lit avec <code>c.getAnnotation(Config.class)</code>, puis on appelle ses éléments comme des méthodes : <code>cfg.marque()</code>.</p>`;
SIMPLE.j9 = `<p class="lead">Sérialiser = <b>écrire un objet dans un fichier</b> pour le relire plus tard.</p><ul><li>La classe doit faire <code>implements Serializable</code>.</li><li>Tout ce qu'elle contient doit être sérialisable aussi, sinon <b>NotSerializableException</b> (FileWriter, Thread, Object ne le sont pas).</li><li><b>transient</b> = « ne pas sauvegarder ce champ ». <b>static</b> n'est jamais sauvegardé.</li><li>Les champs d'une <b>super-classe non Serializable</b> ne sont pas sauvegardés.</li><li>Pour sauvegarder des choses en plus : <code>private void writeObject(ObjectOutputStream oos)</code> avec <code>oos.defaultWriteObject()</code> puis tes <code>oos.writeObject(...)</code>.</li></ul>`;
SIMPLE.j10 = `<p class="lead">Le vrai contrôle de l'an dernier, question par question, avec la correction complète.</p><p>Les 4 parties reviennent chaque année : <b>compréhension</b>, <b>introspection</b> (getDeclaredField, setAccessible, getSuperclass), <b>annotation</b> (TYPE + RUNTIME, getAnnotation) et <b>sérialisation</b> (Serializable, transient, writeObject).</p>`;
SIMPLE.j11 = `<p class="lead">Les questions de 2024 qui sont sur la fiche : pourquoi Object n'est pas Serializable, ANNOTATION_TYPE, Field ou getter, annotation répétable, et le DTO.</p>`;
SIMPLE.j12 = `<p class="lead">Un contrôle inventé, construit exactement comme celui de 2025, avec une VoitureElectrique.</p>`;
SIMPLE.j13 = `<p class="lead">Un deuxième contrôle inventé avec d'autres pièges : static, Object, @Repeatable, DTO.</p>`;
})();
