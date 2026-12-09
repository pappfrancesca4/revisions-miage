// Programmation avancée (Java) — Ph. Lahire, M1 MIAGE 2026-2027 — 1ʳᵉ partie : réflexivité et introspection + TD1
SUBJECTS.push({
  id: 'java',
  name: 'Programmation avancée (Java)',
  short: 'Java',
  code: 'Prog. avancée',
  color: '#e76f00',
  chapters: [
{ id:'j1', title:'Réflexivité, introspection, intercession', sub:'Définitions, métaprogrammation, AOP, les langages', html:`
<p class="lead">Évaluations : <b>TD noté le jeudi 10 décembre</b> (sur machine, internet autorisé) et <b>contrôle continu le jeudi 17 décembre</b> (sur papier : compréhension + bouts de code). Plan du module : réflexivité et introspection, annotations, persistance / sérialisation (+ flots de données, chargement dynamique, classes internes).</p>
<div class="def"><b>Réflexivité</b> : capacité d'un programme à se manipuler lui-même : inspecter sa propre structure et modifier son comportement <b>pendant l'exécution</b>. Un langage réflexif peut utiliser l'<b>introspection</b> et l'<b>intercession</b>.</div>
<div class="tablewrap"><table class="laws"><tr><th>Introspection</th><th>Intercession</th></tr>
<tr><td>Le programme <b>examine et analyse</b> sa propre structure : variables, fonctions, classes, type, attributs…</td><td>Le programme <b>intervient</b> dans les opérations sur ses composants (accès aux attributs, appels de méthodes) : il <b>modifie ou étend le comportement</b> à la volée, sans changer la définition d'origine.</td></tr>
<tr><td>Utile pour le débogage, la vérification de types, la documentation automatique, les outils de développement.</td><td>Utile pour la sécurité, la journalisation (logs), le cache…</td></tr>
<tr><td>Python : <code>dir()</code>, <code>type()</code>, <code>isinstance()</code>, <code>getattr()</code>, <code>hasattr()</code></td><td>Python : <code>__getattribute__</code>, <code>__setattr__</code>, <code>__delattr__</code>, <code>__getattr__</code> (méthodes « dunder »)</td></tr></table></div>
<div class="def"><b>Métaprogrammation</b> : capacité d'un programme à créer, modifier ou manipuler d'autres programmes pendant l'exécution. Exemple de mise en œuvre : un <b>protocole à métaobjets</b> (l'interprète devient un objet du programme, qu'on peut réécrire).</div>
<h3>Exemple : AspectJ (programmation orientée aspect, AOP)</h3>
<pre>@Aspect
public class LoggingAspect {
  @Pointcut("execution(* *(..))")   // à chaque appel de méthode
  public void logMethod() {}
  @Before("logMethod()")            // exécuté AVANT, avec le contexte
  public void logBefore(JoinPoint jp) { System.out.println("Entrée dans " + jp.getSignature().getName()); }
  @After("logMethod()")             // exécuté APRÈS
  public void logAfter(JoinPoint jp) { System.out.println("Sortie de " + jp.getSignature().getName()); }
}</pre>
<h3>Tour d'horizon des langages</h3>
<ul><li><b>Python</b> : introspection et intercession (méthodes dunder).</li><li><b>JavaScript</b> : introspection + une forme d'intercession avec les <b>Proxy</b> (gestionnaires get, set, has, deleteProperty, apply, defineProperty, construct…).</li><li><b>Ruby</b> : introspection et intercession (alias_method, méthodes magiques, define_method).</li><li><b>PHP</b> : introspection et intercession (méthodes magiques).</li><li><b>C#</b> : introspection + une forme d'intercession (Castle, PostSharp en AOP).</li><li><b>Java</b> : <b>introspection</b> (la persistance est une certaine forme d'intercession). Pas de protocole de métaprogrammation.</li></ul>
<div class="key">Java = <b>introspection réflexive</b>, paquetage <b>java.lang.reflect</b> (+ java.lang) + des éléments de syntaxe (<code>.class</code>).</div>
<h3>À quoi sert l'introspection ?</h3>
<p>Afficher le contenu des classes, exécuter des méthodes, lire/modifier des champs <b>sans écrire le nom de la classe dans le code</b>. Utilisée par : le <b>débogage</b>, <b>JUnit</b>, les annotations avec <b>JPA</b> (correspondance objet/relationnel : Hibernate, OpenJDO), le framework <b>Spring</b>, les environnements de développement, l'échange de classes dans les systèmes distribués, les outils spécifiques.</p>
` },
{ id:'j2', title:'Java : type dynamique et la classe Class', sub:'Type statique/dynamique, RTTI, getClass, .class, forName, getName', html:`
<h3>Type statique et type dynamique</h3>
<pre>Personne p = new Etudiant();   // Etudiant extends Personne
p.setAge(21);</pre>
<ul><li><b>Type statique</b> de p : <b>Personne</b> (vérifié à la <b>compilation</b> : setAge existe-t-il dans Personne ?).</li><li><b>Type dynamique</b> de p : <b>Etudiant</b> (la <b>liaison dynamique</b> à l'exécution choisit la version de setAge d'Etudiant).</li></ul>
<h3>RTTI (Run-Time Type Identification)</h3>
<p>Java garde à l'exécution le type de chaque objet. <code>getClass()</code> (méthode de Object) renvoie la <b>classe dynamique</b> de l'objet, un objet de type <code>Class</code>.</p>
<pre>Personne p2 = new Etudiant("Henri L.");
Class&lt;? extends Personne&gt; c2 = p2.getClass();
System.out.println(c2.getName());   // miage.m1.cm.Etudiant</pre>
<h3>Le « champ » statique .class</h3>
<p>Construction du langage : tout se passe comme si chaque classe, type primitif ou tableau avait un champ statique <code>class</code>. Un objet Class représente un <b>type</b>, pas forcément une classe (interface, int, void, tableau…).</p>
<pre>Class&lt;Etudiant&gt; c1 = Etudiant.class;
Class&lt;Integer&gt; c2 = int.class;
Class&lt;Void&gt; c4 = void.class;
Class&lt;Etudiant[]&gt; c5 = Etudiant[].class;</pre>
<h3>Charger une classe à partir de son nom</h3>
<pre>try {
  Class&lt;?&gt; cl = Class.forName("java.lang.reflect.Array");   // nom COMPLET (avec le package)
  Method[] md = cl.getDeclaredMethods();
} catch (ClassNotFoundException x) { ... }</pre>
<p>Utile pour charger des classes dont on ne connaît pas le nom à l'avance. <code>ClassNotFoundException</code> est une exception <b>vérifiée</b> : il faut la traiter (try/catch ou throws).</p>
<h3>3 façons d'obtenir un objet Class</h3>
<div class="tablewrap"><table class="laws"><tr><td><code>objet.getClass()</code></td><td>à partir d'une instance (type dynamique)</td></tr><tr><td><code>NomClasse.class</code></td><td>à partir du nom écrit dans le code (connu à la compilation)</td></tr><tr><td><code>Class.forName("pkg.Nom")</code></td><td>à partir d'une chaîne (connue à l'exécution)</td></tr></table></div>
<h3>Décoder getName()</h3>
<div class="tablewrap"><table class="laws"><tr><td><code>String.class.getName()</code></td><td>java.lang.String</td></tr><tr><td><code>String[].class.getName()</code></td><td>[Ljava.lang.String;</td></tr><tr><td><code>int[].class.getName()</code></td><td>[I</td></tr><tr><td><code>int.class.getName()</code></td><td>int</td></tr><tr><td><code>getSimpleName()</code></td><td>sans le package : String, String[]</td></tr></table></div>
<h3>Autres méthodes de Class&lt;T&gt;</h3>
<ul><li><code>getSuperclass()</code> : la super-classe (<b>null</b> pour Object, une interface, un type primitif).</li><li><code>getInterfaces()</code> : les interfaces implémentées. Une interface est aussi représentée par un objet Class.</li><li><code>isInterface()</code>, <code>isArray()</code>, <code>isPrimitive()</code>.</li><li><code>isInstance(obj)</code> : équivalent dynamique de <code>instanceof</code>. <code>isAssignableFrom(Class)</code>.</li><li><code>getComponentType()</code> : le type des éléments si c'est un tableau.</li><li><code>getEnclosingClass()</code>, <code>getEnclosingMethod()</code> (classes internes).</li></ul>
<div class="note-block">Le diaporama affiche « [Ljava.lang.String » : la vraie sortie se termine par un point-virgule : <b>[Ljava.lang.String;</b></div>
` },
{ id:'j3', title:'Analyser une classe : Field, Method, Constructor', sub:'getX vs getDeclaredX, Modifier, types génériques', html:`
<p class="lead"><b>Object</b> et <b>Class</b> (java.lang) sont le point de départ pour accéder à « tout ». Dans <b>java.lang.reflect</b> : <b>Field</b>, <b>Method</b>, <b>Constructor</b>, <b>Modifier</b>, Parameter, Array…</p>
<h3>Hiérarchie</h3>
<p><code>AccessibleObject</code> (qui a <b>setAccessible(boolean)</b>) est la super-classe de <b>Field</b>, <b>Method</b> et <b>Constructor</b> ; elle implémente <code>AnnotatedElement</code>. Method et Constructor héritent aussi de <code>Executable</code>.</p>
<h3>Récupérer les membres</h3>
<div class="tablewrap"><table class="laws"><tr><th>Méthode</th><th>Ce qu'elle renvoie</th></tr>
<tr><td><code>getFields()</code></td><td>champs <b>publics</b>, déclarés ET <b>hérités</b></td></tr>
<tr><td><code>getDeclaredFields()</code></td><td><b>tous</b> les champs (même private) déclarés <b>dans cette classe seulement</b></td></tr>
<tr><td><code>getMethods()</code></td><td>méthodes <b>publiques</b>, déclarées et <b>héritées</b></td></tr>
<tr><td><code>getDeclaredMethods()</code></td><td><b>toutes</b> les méthodes <b>locales</b> uniquement</td></tr>
<tr><td><code>getConstructors()</code></td><td>constructeurs <b>publics</b></td></tr>
<tr><td><code>getDeclaredConstructors()</code></td><td><b>tous</b> les constructeurs</td></tr>
<tr><td><code>getDeclaredClasses()</code></td><td>les classes imbriquées (internes et static)</td></tr>
<tr><td><code>getField(nom)</code>, <code>getDeclaredField(nom)</code>, <code>getMethod(nom, types...)</code>, <code>getConstructor(types...)</code></td><td>un seul membre, par son nom (et ses types de paramètres)</td></tr></table></div>
<div class="key">Astuce : <b>Declared</b> = tout ce qui est écrit <b>dans</b> la classe (toutes visibilités, pas d'héritage). <b>Sans Declared</b> = seulement le <b>public</b>, mais <b>avec l'héritage</b>.</div>
<p>Ces méthodes renvoient un <b>tableau vide</b> (longueur 0) s'il n'y a rien ou si la classe est un type primitif.</p>
<h3>Les modificateurs</h3>
<p><code>getModifiers()</code> (sur Class, Field, Method, Constructor) renvoie un <b>int</b> : chaque <b>bit</b> à 0 ou 1 signifie static, public, private… On le décode avec les méthodes <b>statiques</b> de <code>java.lang.reflect.Modifier</code> :</p>
<pre>int mod = f.getModifiers();
Modifier.toString(mod);    // "private static final"
Modifier.isPrivate(mod);   // true / false
Modifier.isStatic(mod); Modifier.isFinal(mod); Modifier.isPublic(mod);</pre>
<p>Pour un champ sans modificateur (visibilité « package »), <code>Modifier.toString</code> renvoie une chaîne <b>vide</b>.</p>
<h3>Infos sur un champ (Field)</h3>
<ul><li><code>getName()</code> (les 4 classes l'ont), <code>getDeclaringClass()</code> (classe où il est déclaré).</li><li><code>getType()</code> : le type statique (un objet Class) ; <code>getGenericType()</code> : un <code>Type</code> qui garde les paramètres génériques.</li></ul>
<pre>public ArrayList&lt;Personne&gt; tab_p;
f.getType().getName();          // java.util.ArrayList
f.getGenericType().getTypeName(); // java.util.ArrayList&lt;miage.m1.td1.Personne&gt;</pre>
<h3>Infos sur une méthode / un constructeur</h3>
<ul><li><code>getParameterTypes()</code> : Class&lt;?&gt;[] ; <code>getGenericParameterTypes()</code> : Type[] ; <code>getParameterCount()</code>.</li><li><code>getReturnType()</code>, <code>getGenericReturnType()</code> (Method).</li><li><code>getExceptionTypes()</code>, <code>getModifiers()</code>, <code>getParameters()</code> (classe Parameter).</li><li><code>isDefault()</code> : méthode default d'une interface.</li></ul>
` },
{ id:'j4', title:'Agir sur les objets : créer, lire, modifier, invoquer', sub:'newInstance, get/set, types primitifs, invoke, setAccessible', html:`
<h3>Créer une instance sans « new »</h3>
<pre>Class&lt;?&gt; cl = Class.forName("miage.m1.cm.Personne");
Constructor&lt;?&gt; c = cl.getConstructor(String.class, String.class);
Object o = c.newInstance("Martin", "Jean");</pre>
<p><code>newInstance(Object... initargs)</code> lève <b>InstantiationException, IllegalAccessException, IllegalArgumentException, InvocationTargetException</b>. <code>cl.newInstance()</code> existe mais est <b>dépréciée</b> : on écrit <code>cl.getDeclaredConstructor().newInstance()</code>.</p>
<h3>Lire et modifier un champ</h3>
<pre>Field f = o.getClass().getField("age");   // champ PUBLIC
Object v = f.get(o);    // lire  (un int est rendu « emballé » en Integer)
int a = f.getInt(o);    // lire directement un int
f.set(o, 2);            // modifier</pre>
<ul><li>Un <b>Field</b> ne contient <b>pas la valeur</b> : il décrit la <b>structure</b> du champ. La valeur est dans l'objet : <code>f.get(obj)</code>.</li><li><code>f.getType()</code> = type statique ; <code>f.get(o).getClass().getTypeName()</code> = type dynamique de la valeur.</li><li>Champ <b>static</b> : le paramètre objet est ignoré (on peut passer <code>null</code>).</li></ul>
<h3>Types primitifs</h3>
<p>char, boolean, float, double, long, int, short, byte sont des <b>valeurs</b>, pas des objets. Classes associées : Character, Boolean, Float, Double, Long, Integer, Short, Byte (<b>boxing</b> / <b>unboxing</b>). <code>f.get(obj)</code> renvoie un <b>Object</b> : la valeur est encapsulée. Field a aussi <code>getInt</code>, <code>getBoolean</code>, <code>getChar</code>, <code>getDouble</code>… et <code>setInt</code>, <code>setBoolean</code>…</p>
<h3>Le contrôle d'accès</h3>
<p>Par défaut, la réflexion <b>respecte le contrôle d'accès</b> : lire un champ <b>private</b> lève <b>IllegalAccessException</b>. Solutions : le mettre public, mettre le code dans la classe, ou appeler <code>setAccessible(true)</code> sur le Field / Method / Constructor (si aucun gestionnaire de sécurité ne l'interdit). Version groupée : <code>AccessibleObject.setAccessible(tableau, true)</code>.</p>
<pre>Field f = cl.getDeclaredField("prenom");   // private : getDECLAREDField
f.setAccessible(true);
Object v = f.get(p);</pre>
<div class="trap"><b>Piège</b> : <code>getField("prenom")</code> sur un champ <b>private</b> ne le trouve pas du tout (<b>NoSuchFieldException</b>), car getField ne voit que les champs publics. Il faut <b>getDeclaredField</b> puis <b>setAccessible(true)</b>. (Le diaporama écrit getField : c'est une erreur.)</div>
<h3>Invoquer une méthode</h3>
<pre>Method m = Personne.class.getMethod("getNom");
String n = (String) m.invoke(p);          // = p.getNom()

Method s = Personne.class.getMethod("setAge", int.class);
s.invoke(p, 33);                          // = p.setAge(33)

Method st = Math.class.getMethod("abs", int.class);
Object r = st.invoke(null, -5);           // méthode STATIQUE : objet = null</pre>
<ul><li><code>Object invoke(Object o, Object... args)</code> : o = l'objet cible (<b>null</b> si méthode <b>statique</b>), args = les paramètres.</li><li>Résultat et paramètres primitifs passent par les classes enveloppes (Integer…).</li><li>Si la méthode appelée lève une exception, invoke la « emballe » dans une <b>InvocationTargetException</b>.</li></ul>
<div class="trap"><b>Piège</b> : pour <code>setAge(int a)</code>, on cherche avec <b>int.class</b>, pas Integer.class (sinon NoSuchMethodException : int et Integer sont deux types différents). Le diaporama utilise Integer.class et <code>new Integer(33)</code> (déprécié) : écris <code>int.class</code> et <code>33</code>.</div>
<h3>Les exceptions à connaître</h3>
<div class="tablewrap"><table class="laws">
<tr><td>ClassNotFoundException</td><td>Class.forName : classe introuvable</td></tr>
<tr><td>NoSuchFieldException / NoSuchMethodException</td><td>getField / getMethod : membre introuvable (ou pas public)</td></tr>
<tr><td>IllegalAccessException</td><td>accès interdit (private sans setAccessible)</td></tr>
<tr><td>IllegalArgumentException</td><td>mauvais objet ou mauvais type d'argument</td></tr>
<tr><td>InvocationTargetException</td><td>la méthode / le constructeur appelé a lui-même levé une exception</td></tr>
<tr><td>InstantiationException</td><td>impossible d'instancier (classe abstraite, interface)</td></tr></table></div>
` },
{ id:'j5', title:'Applications : tableaux génériques et JUnit', sub:'java.lang.reflect.Array, JUnit 3, 4, 5', html:`
<h3>Agrandir un tableau : pourquoi Object[] ne suffit pas</h3>
<pre>static Object[] agrandir(Object[] tab, int n) {
  Object[] newTab = new Object[n];
  System.arraycopy(tab, 0, newTab, 0, Math.min(tab.length, n));
  return newTab;
}
String[] ts = (String[]) agrandir(oldTab, 5);   // ClassCastException !</pre>
<p>Le nouveau tableau est un <b>java.lang.Object[]</b> : on ne peut pas le convertir en String[] (Object[] n'est pas un String[]).</p>
<h3>Solution réflexive avec java.lang.reflect.Array</h3>
<pre>static Object agrandir2(Object[] tab, int n) {
  Class&lt;?&gt; type = tab.getClass().getComponentType();   // String
  Object newTab = Array.newInstance(type, n);            // un vrai String[]
  for (int i = 0; i &lt; Math.min(Array.getLength(tab), n); i++)
    Array.set(newTab, i, tab[i]);
  return newTab;
}
String[] ok = (String[]) agrandir2(oldTab, 5);   // java.lang.String[]</pre>
<p><b>Array</b> permet de <b>créer</b> des tableaux (newInstance), de lire leur taille (getLength) et de <b>lire / modifier</b> leurs éléments (get, set).</p>
<h3>JUnit : l'introspection au service des tests</h3>
<p>JUnit (framework open source de tests unitaires automatisables, tests de non-régression) <b>sépare</b> le code de la classe du code de test : pas de main dans chaque classe. Les tests sont dans des classes dédiées ; JUnit les trouve et les exécute <b>par introspection</b>, et signale une erreur par exception.</p>
<div class="tablewrap"><table class="laws"><tr><th>JUnit 3</th><th>JUnit 4</th><th>JUnit 5</th></tr>
<tr><td>La classe de test <b>hérite de TestCase</b>, est public, a un constructeur sans paramètre.<br>Méthodes de test : <b>nom qui commence par « test »</b>, public, pas de retour (void), pas de paramètre.</td>
<td>Pas d'héritage obligatoire. Méthode de test : <b>annotation @Test</b> (+ public, void, sans paramètre).<br>Aussi <b>@Before / @After</b>, <b>@BeforeClass / @AfterClass</b>.</td>
<td>Annotations différentes et plus nombreuses : <code>org.junit.jupiter.api.Test</code>, <b>@BeforeAll</b>…, <b>@ExtendWith</b>(LogExtension.class) pour ajouter un traitement (ex. un log avant/après).</td></tr></table></div>
<h3>Comment JUnit 3 exécute les tests</h3>
<ol><li><code>c = Class.forName("ExempleClasseTest")</code></li><li>Vérifier que c est sous-classe de <b>TestCase</b>, créer une instance i.</li><li>Parcourir <code>c.getDeclaredMethods()</code> et garder celles dont le nom commence par <b>test</b>.</li><li>Pour chacune : <code>m.invoke(i)</code> (ou <code>null</code> si méthode de classe).</li></ol>
<p>JUnit 4 et 5 = la même chose + l'introspection sur les <b>annotations</b> (chapitre suivant du cours).</p>
<pre>java -cp junit.jar;. junit.textui.TestRunner ExempleClasseTest</pre>
` },
{ id:'j6', title:'TD1 · Exercice 1 : AnalyseurDeClasse', sub:'Reproduire javap : en-tête, champs, constructeurs, méthodes', html:`
<p class="lead">But : on donne le <b>nom d'une classe</b> (une chaîne) et le programme affiche tout ce qu'on peut savoir par introspection, comme la commande <code>javap -public java.lang.Class</code> : modificateurs, super-classe, interfaces, champs, constructeurs, méthodes, sans oublier les <b>classes imbriquées</b>.</p>
<h3>1. Le main et getClasse</h3>
<pre>public static void main(String[] args) {
  String nomClasse = args[0];
  try { analyseClasse(nomClasse, ""); }
  catch (ClassNotFoundException e) { System.out.println("Classe introuvable : " + nomClasse); }
}
public static Class&lt;?&gt; getClasse(String nomClasse) throws ClassNotFoundException {
  return Class.forName(nomClasse);
}</pre>
<h3>2. Le package</h3>
<pre>Package p = cl.getPackage();
if (p != null) System.out.println(decalage + "package " + p.getName() + ";");</pre>
<h3>3. L'en-tête : « public class Toto extends Tata implements Titi, Tutu {»</h3>
<pre>String enTete = decalage + Modifier.toString(cl.getModifiers()) + " class " + cl.getSimpleName();
Class&lt;?&gt; sup = cl.getSuperclass();
if (sup != null &amp;&amp; sup != Object.class) enTete += " extends " + sup.getSimpleName();
Class&lt;?&gt;[] itf = cl.getInterfaces();
if (itf.length &gt; 0) {
  enTete += " implements ";
  for (int i = 0; i &lt; itf.length; i++) { if (i &gt; 0) enTete += ", "; enTete += itf[i].getSimpleName(); }
}
System.out.println(enTete + " {");</pre>
<h3>4. Les classes imbriquées (récursion)</h3>
<pre>for (Class&lt;?&gt; inner : cl.getDeclaredClasses())
  analyseClasse(inner.getName(), decalage + "  ");   // décalage pour l'indentation</pre>
<h3>5. Les champs</h3>
<pre>for (Field f : cl.getDeclaredFields()) {
  System.out.print(decalage + "  " + Modifier.toString(f.getModifiers()) + " ");
  System.out.print(f.getGenericType().getTypeName());   // version « Full » (génériques)
  System.out.println(" " + f.getName() + ";");
}</pre>
<p>Version <b>Basic</b> : <code>f.getType().getSimpleName()</code> (ignore les génériques : ArrayList au lieu de ArrayList&lt;Personne&gt;).</p>
<h3>6. Constructeurs et méthodes</h3>
<pre>for (Constructor&lt;?&gt; c : cl.getDeclaredConstructors()) {
  System.out.print(decalage + "  " + Modifier.toString(c.getModifiers()) + " " + c.getName() + "(");
  afficheParamsFull(c.getParameterTypes(), c.getGenericParameterTypes(), decalage);
  System.out.println(");");
}
for (Method m : cl.getDeclaredMethods()) {
  System.out.print(decalage + "  " + Modifier.toString(m.getModifiers()) + " "
     + m.getGenericReturnType().getTypeName() + " " + m.getName() + "(");
  afficheParamsFull(m.getParameterTypes(), m.getGenericParameterTypes(), decalage);
  System.out.println(");");
}
// afficheParamsFull : séparer par ", " et afficher gparams[i].getTypeName()</pre>
<h3>7. Exemple : java AnalyseurDeClasse exemple.Etudiant</h3>
<pre>package exemple;
public class Etudiant extends Personne {
// Inner Classes
// Champs
   int noteJava;
   exemple.Personne[] parents;

// Constructeurs
  public exemple.Etudiant(java.lang.String, int);
  public exemple.Etudiant(java.lang.String, int, exemple.Personne, exemple.Personne);

// Méthodes
}</pre>
<div class="key">Le champ <code>noteJava</code> n'a pas de modificateur (visibilité package) : Modifier.toString renvoie "" (d'où les espaces). Etudiant ne déclare aucune méthode : les méthodes de Personne ne sont pas listées car on utilise getDeclaredMethods.</div>
` },
{ id:'j7', title:'TD1 · Exercice 2 : GenericToString', sub:'toString récursif avec profondeur, tableaux, héritage', html:`
<p class="lead">But : une méthode <code>public String toString(Object o, int profondeur)</code> qui affiche la valeur de <b>chaque champ</b> d'un objet quelconque, et qui <b>descend récursivement</b> dans les objets référencés, jusqu'à une <b>profondeur</b> donnée (pour que le programme s'arrête, même s'il y a des cycles).</p>
<h3>Le code (dans l'ordre des cas)</h3>
<pre>private void buildString(Object o, int profondeur) {
  if (o == null) { sb.append("null"); return; }                  // cas 1
  if (profondeur &lt;= 0) { sb.append(o.toString()); return; }     // cas 2 : on s'arrête
  Class&lt;?&gt; cl = o.getClass();
  if (o instanceof String) { sb.append("\\"").append(o).append("\\""); return; }   // cas 3
  if (cl == Integer.class || cl == Double.class || ... ) { sb.append(o.toString()); return; } // cas 4 : primitif emballé
  if (cl.isArray()) {                                               // cas 5 : tableau
    sb.append("[");
    for (int i = 0; i &lt; Array.getLength(o); i++) {
      if (i &gt; 0) sb.append(", ");
      buildString(Array.get(o, i), profondeur - 1);
    }
    sb.append("]"); return;
  }
  sb.append(cl.getSimpleName()).append(" {");                       // cas 6 : objet
  boolean premier = true;
  for (Class&lt;?&gt; c = cl; c != null &amp;&amp; c != Object.class; c = c.getSuperclass()) {   // + champs hérités
    for (Field f : c.getDeclaredFields()) {
      f.setAccessible(true);                                        // champs private
      if (!premier) sb.append(","); premier = false;
      sb.append(" ").append(f.getName()).append("=");
      try { buildString(f.get(o), profondeur - 1); }
      catch (IllegalAccessException ex) { sb.append("???"); }
    }
  }
  sb.append(" }");
}</pre>
<h3>Les idées clés</h3>
<ul><li><b>Récursion</b> : chaque champ est affiché avec <code>profondeur - 1</code>.</li><li><b>Tableau</b> : on ne connaît pas son type → <code>java.lang.reflect.Array</code> (getLength, get) marche pour tous les tableaux, même int[].</li><li><b>Champs hérités</b> : getDeclaredFields ne donne que les champs locaux → on remonte avec <code>getSuperclass()</code> jusqu'à Object.</li><li><b>Champs private</b> : <code>setAccessible(true)</code> avant <code>f.get(o)</code>.</li><li>Un int lu par <code>f.get(o)</code> arrive en <b>Integer</b> → traité par le cas 4.</li><li>La <b>profondeur</b> évite les boucles infinies (ex. <code>Object self = this;</code> dans la classe anonyme du main).</li></ul>
<h3>Le main</h3>
<pre>Adresse a = new Adresse("Nice", "Valrose", 28);
Personne p = new Personne("Martin", "jean", a);
Personne m = new Personne("Martin", "jeanne", a);
Etudiant e = new Etudiant("Dupond", 15, p, m);
System.out.println("classic:" + e.toString());   // exemple.Etudiant@1b6d3586 (toString de Object)
System.out.println("deep:" + new GenericToString().toString(e, 4));
// deep:Etudiant { noteJava=15, parents=[Personne { nom="Martin", ... }, ...], nom="Dupond", prenom=null, adresse=null }</pre>
<p>Les champs d'Etudiant (noteJava, parents) apparaissent <b>avant</b> ceux de Personne (nom, prenom, adresse), car la boucle part de la classe dynamique et remonte.</p>
<div class="note-block">Avec Java 17+, <code>setAccessible(true)</code> sur des classes du JDK (ex. les champs internes d'une ArrayList) peut lever <b>InaccessibleObjectException</b> (modules). Pour être robuste, on peut aussi attraper <code>RuntimeException</code>.</div>
` }
  ],
});
