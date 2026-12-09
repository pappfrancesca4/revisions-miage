// Explications simples — Programmation avancée (Java)
SIMPLE.j1 = `
<p class="lead">Imagine un programme qui peut se regarder dans un <b>miroir</b> pendant qu'il tourne : « quelles sont mes classes ? mes champs ? mes méthodes ? ». C'est la <b>réflexivité</b>.</p>
<ul><li><b>Introspection</b> = se <b>regarder</b> (lire sa propre structure). Comme lire l'étiquette d'un vêtement.</li><li><b>Intercession</b> = se <b>modifier</b> pendant l'exécution (changer ce qui se passe quand on lit un attribut ou appelle une méthode). Comme retoucher le vêtement pendant qu'on le porte.</li></ul>
<p>En <b>Java</b>, on fait surtout de l'<b>introspection</b>, avec le paquetage <b>java.lang.reflect</b>.</p>
<p><b>À quoi ça sert ?</b> À écrire des outils qui marchent avec <b>n'importe quelle classe</b>, sans connaître son nom à l'avance : JUnit (trouve tout seul tes méthodes de test), les débogueurs, Hibernate, Spring…</p>
<div class="key">À l'examen : introspection = <b>examiner</b> ; intercession = <b>intervenir / modifier le comportement</b>.</div>`;
SIMPLE.j2 = `
<p class="lead">En Java, chaque objet sait <b>de quelle classe il est</b>, même à l'exécution. Cette info est un objet de type <b>Class</b>.</p>
<p><b>Type statique vs dynamique</b> : <code>Personne p = new Etudiant();</code><br>• statique (ce qui est écrit à gauche) = Personne → le <b>compilateur</b> vérifie avec ça.<br>• dynamique (ce qui est vraiment créé) = Etudiant → à l'<b>exécution</b>, c'est la méthode d'Etudiant qui tourne.</p>
<p><b>3 façons d'obtenir le Class</b> :</p>
<pre>p.getClass()                // depuis un objet → Etudiant (le vrai type)
Etudiant.class              // depuis le nom écrit dans le code
Class.forName("exemple.Etudiant")  // depuis une chaîne (nom complet !)</pre>
<p><b>getName()</b> donne le nom complet (avec le package), <b>getSimpleName()</b> le nom court. Les tableaux ont des noms bizarres : <code>[I</code> = int[], <code>[Ljava.lang.String;</code> = String[].</p>`;
SIMPLE.j3 = `
<p class="lead">Une fois qu'on a le <b>Class</b>, on peut lister ce qu'il y a dedans, comme ouvrir une boîte.</p>
<ul><li><b>Field</b> = un champ (attribut). <b>Method</b> = une méthode. <b>Constructor</b> = un constructeur.</li></ul>
<div class="key"><b>La règle d'or</b> :<br>• <code>getDeclaredXxx()</code> → <b>tout ce qui est écrit dans la classe</b> (même private), mais <b>pas l'héritage</b>.<br>• <code>getXxx()</code> → <b>seulement le public</b>, mais <b>avec l'héritage</b>.</div>
<p><b>Les modificateurs</b> (public, private, static…) sont rangés dans un <b>nombre</b> (int). Pour le lire en français : <code>Modifier.toString(f.getModifiers())</code> → "private static".</p>
<p><b>getType()</b> donne le type d'un champ (ArrayList) ; <b>getGenericType()</b> garde ce qu'il y a entre &lt; &gt; (ArrayList&lt;Personne&gt;).</p>`;
SIMPLE.j4 = `
<p class="lead">L'introspection ne sert pas qu'à regarder : on peut aussi <b>agir</b>, sans écrire le nom des classes dans le code.</p>
<ul><li><b>Créer un objet</b> : on prend un constructeur et on fait <code>c.newInstance(arguments)</code>.</li><li><b>Lire un champ</b> : <code>f.get(objet)</code>. Attention : le Field est le « plan » du champ, la valeur est dans l'objet.</li><li><b>Modifier un champ</b> : <code>f.set(objet, nouvelleValeur)</code>.</li><li><b>Appeler une méthode</b> : <code>m.invoke(objet, arguments)</code>. Si la méthode est <b>static</b>, l'objet est <b>null</b>.</li></ul>
<p><b>Les champs private</b> : Java dit « interdit » (IllegalAccessException). On force la porte avec <code>f.setAccessible(true)</code>. Et pour trouver un champ private, il faut <code>getDeclaredField</code> (getField ne voit que le public).</p>
<p><b>Les int, double…</b> ne sont pas des objets : get() les rend dans une « boîte » (Integer, Double). Pour chercher <code>setAge(int)</code>, on écrit <code>int.class</code>, pas Integer.class.</p>`;
SIMPLE.j5 = `
<p class="lead">Deux exemples concrets où l'introspection est vraiment utile.</p>
<p><b>1. Agrandir un tableau de n'importe quel type</b> : si on crée un <code>new Object[n]</code>, on ne peut plus le transformer en String[]. Avec <code>Array.newInstance(type, n)</code>, on crée un tableau du <b>bon type</b> (le type des éléments est donné par <code>getComponentType()</code>).</p>
<p><b>2. JUnit</b> : tu écris des méthodes de test, JUnit les trouve <b>tout seul</b> par introspection :</p>
<ul><li>JUnit 3 : la classe hérite de <b>TestCase</b> et les méthodes commencent par <b>test</b>.</li><li>JUnit 4/5 : les méthodes ont l'annotation <b>@Test</b>.</li></ul>
<p>Puis JUnit crée une instance et appelle chaque méthode avec <code>invoke</code>.</p>`;
SIMPLE.j6 = `
<p class="lead">On fabrique notre propre <b>javap</b> : on donne un nom de classe, le programme écrit à quoi elle ressemble.</p>
<ol><li><b>Trouver la classe</b> : <code>Class.forName(nom)</code>.</li><li><b>Écrire l'en-tête</b> : modificateurs + "class" + nom, puis "extends" (sauf si c'est Object) et "implements" (s'il y a des interfaces).</li><li><b>Classes imbriquées</b> : pour chacune, on relance l'analyse (récursion) avec un décalage pour l'indentation.</li><li><b>Champs</b> : getDeclaredFields → modificateurs, type, nom.</li><li><b>Constructeurs et méthodes</b> : getDeclaredConstructors / getDeclaredMethods → modificateurs, (type de retour), nom, (paramètres séparés par des virgules).</li><li>Fermer avec <b>}</b>.</li></ol>
<div class="key">Version « Basic » = getSimpleName (sans les génériques). Version « Full » = getGenericType().getTypeName() (avec les &lt; &gt;).</div>`;
SIMPLE.j7 = `
<p class="lead">On veut un <b>toString universel</b> : il prend n'importe quel objet et affiche tous ses champs, et les champs de ses champs… jusqu'à une certaine profondeur.</p>
<p>On regarde l'objet et on se demande « qu'est-ce que c'est ? » :</p>
<ol><li><b>null</b> → on écrit null.</li><li><b>Profondeur épuisée</b> → on s'arrête (toString normal).</li><li><b>Une chaîne</b> → on l'écrit entre guillemets.</li><li><b>Un nombre / booléen emballé</b> (Integer…) → on l'écrit.</li><li><b>Un tableau</b> → [ élément, élément ] avec la classe <b>Array</b>.</li><li><b>Un objet</b> → NomClasse { champ=valeur, … } en remontant les super-classes, avec <b>setAccessible(true)</b> pour les champs private.</li></ol>
<p>À chaque fois qu'on descend dans un champ, la profondeur <b>diminue de 1</b>. C'est ce qui empêche une boucle infinie quand un objet pointe sur lui-même.</p>`;
