// English · Final Test preparation (Final test G1)
SUBJECTS.push({
  id: 'anglais',
  name: 'English',
  short: 'Anglais',
  code: 'Final Test',
  color: '#2563eb',
  blancs: [
    { icon:'clock', label:'Test blanc QCM', sub:'20 questions : reading, vocabulary, grammar', opts:{ n:20, exam:true, type:'qcm' } },
    { icon:'shuffle', label:'Grammar drill', sub:'Conditionals + gerund / infinitive à compléter et à écrire', opts:{ n:20, chapter:'part:gram', types:['fill','type','sort'] } },
    { icon:'shuffle', label:'Vocabulary drill', sub:'Proverbs, collocations, linkers : QCM et textes à trous', opts:{ n:20, chapter:'part:voc' } },
    { icon:'quiz', label:'Open questions', sub:'3 questions d\'opinion à rédiger (cooperation, AI), avec modèle', opts:{ n:3, type:'essay' } },
  ],
  parts: [
    { id:'read', label:'Le test, reading et summary', chapters:['a0','a1'] },
    { id:'voc', label:'Vocabulary', chapters:['a2','a3','a4'] },
    { id:'gram', label:'Grammar', chapters:['a5','a6'] },
    { id:'open', label:'Open questions', chapters:['a7'] },
  ],
  chapters: [
{ id:'a0', title:'The Final Test : format et méthode', sub:'Les 4 parties, les 8 tasks à préparer', html:`
<p class="lead">Le Final Test a <b>4 parties</b>. Les 8 « tasks » de la fiche de préparation disent exactement quoi apprendre.</p>
<div class="tablewrap"><table><thead><tr><th>Partie</th><th>Ce qu'on te demande</th><th>Chapitre</th></tr></thead><tbody>
<tr><td><b>1. Reading comprehension</b></td><td>QCM sur un texte + donner le <b>topic</b> et la <b>main idea</b> du texte entier</td><td>Reading, summary, paraphrasing</td></tr>
<tr><td><b>2. Vocabulary</b></td><td><b>Collocations</b>, <b>proverbs</b>, <b>linkers</b>, <b>paraphrasing</b></td><td>Proverbs · Collocations · Linkers</td></tr>
<tr><td><b>3. Grammar</b></td><td><b>Gerund / Infinitive</b> ; <b>Conditionals 1, 2, 3</b></td><td>Conditionals · Gerund and infinitive</td></tr>
<tr><td><b>4. Open questions</b></td><td><b>3 questions</b> : donner et <b>justifier</b> ton opinion sur les thèmes vus (<b>Cooperation</b>, <b>AI</b>)</td><td>Open questions</td></tr>
</tbody></table></div>
<h3>Les 8 tasks de la fiche</h3>
<ol>
<li><b>Task 1</b> : expliquer et écrire les 6 <b>proverbes</b> sur le travail d'équipe.</li>
<li><b>Task 2</b> : répondre aux 12 questions sur le <b>summary</b>.</li>
<li><b>Task 3</b> : <b>paraphraser</b> une phrase.</li>
<li><b>Task 4</b> : trouver le <b>topic</b> et la <b>main idea</b> d'un texte.</li>
<li><b>Task 5</b> : écrire et comprendre les <b>collocations</b> du texte « One bad apple spoils the barrel ».</li>
<li><b>Task 6</b> : écrire et comprendre les 12 <b>linkers</b>.</li>
<li><b>Task 7</b> : exercices sur les <b>Conditionals 1, 2, 3</b>.</li>
<li><b>Task 8</b> : exercices <b>gerund / infinitive</b> à partir de la liste de verbes.</li>
</ol>
<div class="def"><b>Méthode</b> : apprends par cœur les listes (proverbes, collocations, linkers, verbes) en les <b>écrivant</b> : la fiche dit « be ready to write them down ». Pour la grammaire, connais la <b>formule</b> de chaque conditionnel. Pour les open questions, prépare une structure : opinion → 2 arguments avec exemples → conclusion.</div>
<p>La fiche se termine par un titre, « The Happy Ending », sans texte : c'est probablement le texte travaillé en cours pour la lecture. Relis-le si tu l'as.</p>
`},
{ id:'a1', title:'Reading : topic, main idea, summary, paraphrasing', sub:'Tasks 2, 3 et 4', html:`
<p class="lead">Pour la partie lecture, il faut savoir dire <b>de quoi parle</b> le texte (topic) et <b>ce que l'auteur veut dire</b> (main idea), et savoir résumer et reformuler.</p>
<h3>1. Topic ou main idea ? (Task 4)</h3>
<div class="tablewrap"><table><thead><tr><th></th><th>TOPIC</th><th>MAIN IDEA</th></tr></thead><tbody>
<tr><td>Question</td><td><b>What is the text about?</b></td><td><b>What is the author's main message?</b></td></tr>
<tr><td>Forme</td><td>Quelques mots, un <b>groupe nominal</b> (pas une phrase)</td><td>Une <b>phrase complète</b>, avec un verbe : une affirmation</td></tr>
<tr><td>Exemple de la fiche</td><td>The Titanic disaster.</td><td>Genuine love and self-sacrifice can transcend social barriers and survive even the most devastating circumstances.</td></tr>
<tr><td>Texte « One bad apple »</td><td>Bad apples in teams / the impact of one negative member on a group.</td><td>A single negative member (a slacker, a naysayer or a bully) can seriously damage a team's dynamics and make it perform 30–40% worse.</td></tr>
</tbody></table></div>
<p><b>Astuce</b> : la main idea répond à « So what? » à propos du topic. Elle est souvent dans l'introduction ou la conclusion. Elle concerne <b>tout le texte</b>, pas un seul paragraphe ; un détail (un chiffre, un exemple) n'est pas la main idea.</p>

<h3>2. Les 12 questions sur le summary (Task 2)</h3>
<div class="tablewrap"><table><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>1. What is a summary?</td><td>A <b>short version</b> of a text that gives its <b>main ideas in your own words</b>.</td></tr>
<tr><td>2. Does it include the main topic?</td><td><b>Yes</b>, the topic is stated at the beginning.</td></tr>
<tr><td>3. What percentage of the original?</td><td>Usually about <b>a quarter to a third (25–30%)</b> of the original length. <i>Vérifie le chiffre donné par ta prof en cours.</i></td></tr>
<tr><td>4. Main idea of the whole text?</td><td><b>Yes</b>, it is the heart of the summary.</td></tr>
<tr><td>5. Main ideas of the paragraphs?</td><td><b>Yes</b>, the key idea of each paragraph, <b>without the details</b> (examples, figures, quotations).</td></tr>
<tr><td>6. Copy the main ideas?</td><td><b>No</b>, you <b>paraphrase</b> them in your own words.</td></tr>
<tr><td>7. Only the text, or your opinion too?</td><td><b>Only information from the text</b>, no personal opinion, no new information.</td></tr>
<tr><td>8. Do you need linkers?</td><td><b>Yes</b>, to connect the ideas logically (however, therefore, furthermore…).</td></tr>
<tr><td>9. Same order or another order?</td><td>Generally <b>the same logical order</b> as the original, so the reader follows the author's reasoning. You may group related ideas if it is clearer.</td></tr>
<tr><td>10. Does it help your English?</td><td><b>Yes</b> : reading comprehension, vocabulary, paraphrasing, writing concisely.</td></tr>
<tr><td>11. Most important skills?</td><td>Understanding the text, <b>identifying the main ideas</b> and separating them from details, <b>paraphrasing</b>, being <b>concise</b> and <b>objective</b>, linking ideas.</td></tr>
<tr><td>12. What does it mean to paraphrase?</td><td>To express <b>the same meaning</b> with <b>different words and a different structure</b>.</td></tr>
</tbody></table></div>

<h3>3. Paraphraser (Task 3)</h3>
<p>Garder le <b>sens</b>, changer les <b>mots</b> et la <b>structure</b>. Les outils :</p>
<ul>
<li><b>Synonymes</b> : tired → worn out, exhausted ; interesting → engaging, fascinating ; difficult → challenging.</li>
<li><b>Changer la nature du mot</b> : decide → make a decision ; succeed → be successful.</li>
<li><b>Actif ↔ passif</b> : The manager approved the project → The project was approved by the manager.</li>
<li><b>Changer de point de vue / de structure</b> : The film was interesting → It kept me engaged from beginning to end.</li>
</ul>
<div class="tablewrap"><table><thead><tr><th>Phrase</th><th>Paraphrase possible</th></tr></thead><tbody>
<tr><td>She's very tired.</td><td>She is completely worn out.</td></tr>
<tr><td>The film was interesting.</td><td>It kept me engaged from beginning to end.</td></tr>
<tr><td>The exam was very difficult.</td><td>The exam was extremely challenging.</td></tr>
<tr><td>He works very hard.</td><td>He puts a lot of effort into his work.</td></tr>
<tr><td>The team finished the project late.</td><td>The project was not completed on time.</td></tr>
<tr><td>Many people use AI every day.</td><td>AI has become part of daily life for a large number of people.</td></tr>
<tr><td>We must work together.</td><td>Cooperation is essential for us.</td></tr>
<tr><td>The meeting was very boring.</td><td>The meeting dragged on and failed to hold anyone's attention.</td></tr>
</tbody></table></div>
`},
{ id:'a2', title:'Proverbs : teamwork', sub:'Task 1 · les 6 proverbes et leur sens', html:`
<p class="lead">Il faut savoir <b>écrire</b> chaque proverbe et <b>l'expliquer dans le contexte du travail en équipe</b>.</p>
<div class="tablewrap"><table><thead><tr><th>Proverb</th><th>Meaning in teamwork</th><th>En français</th></tr></thead><tbody>
<tr><td><b>1. When spiders unite, they can tie down a lion.</b></td><td>When individuals who are weak on their own work together, they can achieve something huge or defeat a much stronger opponent. <b>Unity is strength.</b></td><td>L'union fait la force.</td></tr>
<tr><td><b>2. The nail that sticks out gets hammered down.</b></td><td>A person who is different or stands out from the group is pressured to conform. In a team, this can push people to stay quiet and discourage new ideas.</td><td>Celui qui se distingue est remis dans le rang.</td></tr>
<tr><td><b>3. Rats do not dance together without bumping tails.</b></td><td>When people work closely together, small conflicts and frictions are inevitable. They are normal and must be managed.</td><td>On ne travaille pas ensemble sans frictions.</td></tr>
<tr><td><b>4. When two elephants fight, it is the grass that suffers.</b></td><td>When powerful people (leaders, managers) are in conflict, it is the people below them (team members) who pay the price.</td><td>Les conflits des puissants retombent sur les petits.</td></tr>
<tr><td><b>5. The best horse does not always make the best team.</b></td><td>The most talented individual is not necessarily the best team player. A team needs cooperation, not only stars.</td><td>Le meilleur individu ne fait pas forcément la meilleure équipe.</td></tr>
<tr><td><b>6. A fish rots from the head down.</b></td><td>When an organisation or a team fails, the problem usually starts with its leadership. Bad leaders spread bad behaviour.</td><td>Le poisson pourrit par la tête.</td></tr>
</tbody></table></div>
<h3>Pour les retenir</h3>
<ul>
<li><b>Positif</b> (unité) : 1 spiders.</li>
<li><b>Conflits</b> : 3 rats (conflits normaux entre membres), 4 elephants (conflits entre chefs).</li>
<li><b>Leadership</b> : 6 fish (le chef est responsable).</li>
<li><b>Individu ↔ groupe</b> : 2 nail (conformité), 5 horse (talent ≠ esprit d'équipe).</li>
</ul>
<p>Le titre du texte de la Task 5, <b>« One bad apple spoils the barrel »</b> (une pomme pourrie gâte tout le panier), est aussi un proverbe : un seul membre négatif peut nuire à toute l'équipe.</p>
`},
{ id:'a3', title:'Collocations : « One bad apple spoils the barrel »', sub:'Task 5 · le texte et ses 15 collocations', html:`
<p class="lead">Les <b>collocations</b> sont des groupes de mots qui vont naturellement ensemble. Celles-ci sont en gras dans le texte de la fiche : il faut savoir les <b>écrire</b> et en connaître le <b>sens</b>.</p>
<div class="tablewrap"><table><thead><tr><th>Collocation</th><th>Meaning</th><th>En français</th></tr></thead><tbody>
<tr><td><b>an assigned task to complete</b></td><td>a job given to you that you must finish</td><td>une tâche attribuée à réaliser</td></tr>
<tr><td><b>complete the assigned task</b></td><td>finish the job you were given</td><td>accomplir la tâche attribuée</td></tr>
<tr><td><b>make decisions</b></td><td>decide, choose what to do</td><td>prendre des décisions</td></tr>
<tr><td><b>be consistent with</b></td><td>be in agreement with, match</td><td>être cohérent avec, en accord avec</td></tr>
<tr><td><b>be interested in arriving at a decision</b></td><td>want to reach a decision</td><td>tenir à parvenir à une décision</td></tr>
<tr><td><b>consistently engage in</b></td><td>regularly, always take part in (a behaviour)</td><td>adopter systématiquement</td></tr>
<tr><td><b>destructive behaviour</b></td><td>behaviour that damages the group</td><td>un comportement destructeur</td></tr>
<tr><td><b>actively oppose</b></td><td>openly work against</td><td>s'opposer activement à</td></tr>
<tr><td><b>refuse to contribute any effort</b></td><td>not want to do any work</td><td>refuser de fournir le moindre effort</td></tr>
<tr><td><b>express (generally) negative feelings</b></td><td>show negative emotions or attitudes</td><td>exprimer des sentiments négatifs</td></tr>
<tr><td><b>without proposing any constructive ideas</b></td><td>criticising but offering no useful solution</td><td>sans proposer d'idées constructives</td></tr>
<tr><td><b>insist on doing (things their way)</b></td><td>demand firmly to do something</td><td>insister pour faire (à leur façon)</td></tr>
<tr><td><b>make (that much of) a difference</b></td><td>have an important effect</td><td>faire (une grande) différence</td></tr>
<tr><td><b>group dynamics</b></td><td>the way people in a group interact and influence each other</td><td>la dynamique de groupe</td></tr>
<tr><td><b>interfere with</b></td><td>disturb, get in the way of</td><td>perturber, gêner</td></tr>
<tr><td><b>prevent (it) from functioning</b></td><td>stop something from working</td><td>empêcher (de fonctionner)</td></tr>
<tr><td><b>spoil the barrel</b></td><td>ruin the whole group</td><td>gâter tout le tonneau (tout le groupe)</td></tr>
</tbody></table></div>
<h3>Les 3 types de « bad apples »</h3>
<ul>
<li><b>Slackers</b> (les tire-au-flanc) : lack of interest, <b>refuse to contribute any effort</b>.</li>
<li><b>Naysayers</b> (les éternels pessimistes) : <b>express negative feelings</b>, criticise others <b>without proposing any constructive ideas</b>.</li>
<li><b>Bullies</b> (les tyrans) : aggressively <b>insist on doing</b> things their way.</li>
</ul>
<h3>Le texte</h3>
<p><i>In general, teams have <b>an assigned task to complete</b>, a report, a project, or an assessment. <b>Completing the assigned task</b> requires making decisions. Of course, individual members of a group may also have their own goals, which may or may not <b>be consistent with</b> the group goals. And some individuals may not be <b>interested in arriving at a decision</b> or completing the project at all. What will you do if your team has a 'bad apple', a person who <b>consistently engages in</b> some sort of negative or <b>destructive behaviour</b>?</i></p>
<p><i>Now 'bad apple' behaviour can take several forms. Some bad apples are slackers. Slackers express a lack of interest in the task. They may not <b>actively oppose</b> the actions or disagree with ideas of other members of the group; they simply <b>refuse to contribute any effort</b> or deal with the task. Other bad apples <b>express generally negative feelings</b> about the group, its task, and its chances of success. These naysayers criticize the ideas and opinions of others <b>without proposing any constructive ideas</b> of their own. Finally, some bad apples are simply bullies. They'll aggressively <b>insist on doing</b> things their way and only their way.</i></p>
<p><i>You might think that in a group, especially in a large group, one person might not <b>make that much of a difference</b>, no matter how badly he or she behaves. But this is not how <b>group dynamics</b> work. Research suggests that it only takes one member of a group to act badly, one bad apple, <b>to interfere with</b> the group's dynamics and <b>prevent it from</b> functioning effectively. <b>One bad apple actually does "spoil the barrel."</b> Groups with a bad apple member generally performed 30–40% worse than groups with no negative members.</i></p>
<div class="def"><b>Topic</b> : bad apples (negative members) in teams. <b>Main idea</b> : one negative member, whether a slacker, a naysayer or a bully, is enough to disrupt group dynamics and lower a team's performance by 30–40%.</div>
`},
{ id:'a4', title:'Linkers', sub:'Task 6 · les 12 mots de liaison et leur sens', html:`
<p class="lead">Les <b>linkers</b> relient les idées. À l'écrit, ils se mettent souvent <b>en début de phrase, suivis d'une virgule</b>.</p>
<div class="tablewrap"><table><thead><tr><th>Fonction</th><th>Linker</th><th>Sens</th><th>Exemple</th></tr></thead><tbody>
<tr><td rowspan="3"><b>Ordre / temps</b></td><td><b>Initially</b></td><td>at first, at the beginning (d'abord, au départ)</td><td>Initially, the team worked well together.</td></tr>
<tr><td><b>Subsequently</b></td><td>after that, later (par la suite)</td><td>Subsequently, conflicts appeared.</td></tr>
<tr><td><b>Meanwhile</b></td><td>at the same time (pendant ce temps)</td><td>Meanwhile, the manager was on holiday.</td></tr>
<tr><td rowspan="3"><b>Ajout</b></td><td><b>Furthermore</b></td><td>also, what is more (de plus)</td><td>Furthermore, AI saves time.</td></tr>
<tr><td><b>Moreover</b></td><td>also, besides (en outre)</td><td>Moreover, it reduces errors.</td></tr>
<tr><td><b>In addition</b></td><td>as well (en plus)</td><td>In addition, it is cheap.</td></tr>
<tr><td><b>Similitude</b></td><td><b>Likewise</b></td><td>in the same way (de même)</td><td>Students need feedback. Likewise, employees need recognition.</td></tr>
<tr><td rowspan="2"><b>Opposition</b></td><td><b>However</b></td><td>but (cependant)</td><td>AI is useful. However, it can make mistakes.</td></tr>
<tr><td><b>In contrast</b></td><td>on the other hand, by comparison (en revanche)</td><td>Some members work hard. In contrast, slackers do nothing.</td></tr>
<tr><td rowspan="2"><b>Conséquence</b></td><td><b>Therefore</b></td><td>for this reason (donc)</td><td>He was late. Therefore, he missed the meeting.</td></tr>
<tr><td><b>Consequently</b></td><td>as a result (par conséquent)</td><td>The team ignored the problem. Consequently, the project failed.</td></tr>
<tr><td><b>Conclusion</b></td><td><b>Overall</b></td><td>in general, taking everything into account (globalement)</td><td>Overall, cooperation brings more benefits than drawbacks.</td></tr>
</tbody></table></div>
<h3>Pièges</h3>
<ul>
<li><b>However</b> ≠ <b>but</b> : « However » commence en général une nouvelle phrase et prend une virgule : <i>It is useful. However, it is expensive.</i></li>
<li><b>Furthermore / Moreover / In addition</b> ajoutent un argument <b>dans le même sens</b> ; <b>In contrast / However</b> introduisent une idée <b>opposée</b>.</li>
<li><b>Therefore / Consequently</b> introduisent une <b>conséquence</b>, pas une cause (la cause : <i>because, since</i>).</li>
<li><b>Meanwhile</b> = au même moment ; <b>Subsequently</b> = après.</li>
</ul>
`},
{ id:'a5', title:'Conditionals 1, 2, 3', sub:'Task 7 · formules, sens, exemples, pièges', html:`
<p class="lead">Trois conditionnels, trois formules à connaître par cœur. Exemple de la fiche : la pizza.</p>
<div class="tablewrap"><table><thead><tr><th></th><th>Sens</th><th>If-clause</th><th>Main clause</th><th>Exemple de la fiche</th></tr></thead><tbody>
<tr><td><b>Conditional 1</b></td><td><b>REAL present / future</b> : possible, probable</td><td>If + <b>present simple</b></td><td><b>will</b> + verb</td><td>If I <b>have</b> €20, I <b>will buy</b> a pizza.</td></tr>
<tr><td><b>Conditional 2</b></td><td><b>UNREAL present</b> : imaginaire, peu probable</td><td>If + <b>past simple</b></td><td><b>would</b> + verb</td><td>If I <b>had</b> €20,000, I <b>would buy</b> a pizzeria.</td></tr>
<tr><td><b>Conditional 3</b></td><td><b>UNREAL past</b> : passé qui n'a pas eu lieu, regret</td><td>If + <b>had + V3</b> (past participle)</td><td><b>would have + V3</b></td><td>If I <b>had had</b> €40,000 last year, I <b>would have bought</b> a pizza chain.</td></tr>
</tbody></table></div>
<h3>Exemples sur les thèmes du cours</h3>
<ul>
<li>C1 : If the team <b>cooperates</b>, it <b>will finish</b> the project on time.</li>
<li>C1 : If you <b>use</b> AI wisely, it <b>will save</b> you a lot of time.</li>
<li>C2 : If I <b>were</b> the manager, I <b>would talk</b> to the bad apple.</li>
<li>C2 : If AI <b>replaced</b> all teachers, students <b>would lose</b> human contact.</li>
<li>C3 : If the team <b>had communicated</b> better, the project <b>would not have failed</b>.</li>
<li>C3 : If she <b>had studied</b> harder, she <b>would have passed</b> the test.</li>
</ul>
<h3>Transformer une situation (exercice classique)</h3>
<ul>
<li>Situation présente irréelle → C2 : <i>I don't have time, so I can't help you.</i> → <b>If I had time, I would help you.</b></li>
<li>Situation passée → C3 : <i>He didn't listen, so he made a mistake.</i> → <b>If he had listened, he wouldn't have made a mistake.</b></li>
<li>On <b>inverse</b> le positif et le négatif : didn't listen → had listened ; made → wouldn't have made.</li>
</ul>
<h3>Pièges</h3>
<ul>
<li><b>Jamais de will ou would dans la if-clause</b> : <s>If I will have</s> → If I have ; <s>If I would have known</s> → If I had known.</li>
<li>C2 avec be : <b>If I were</b> (forme correcte à l'écrit, pour toutes les personnes) : If I were you, I would…</li>
<li>C3 : V3 = participe passé : buy → bought, go → gone, see → seen, take → taken, make → made.</li>
<li><b>had had</b> est correct en C3 (had + participe passé de have).</li>
<li>L'ordre peut s'inverser : <i>I will buy a pizza if I have €20</i> (pas de virgule quand « if » est au milieu).</li>
<li>Formes courtes : I'd buy = I would buy ; I'd have bought = I would have bought ; If I'd known = If I had known.</li>
</ul>
`},
{ id:'a6', title:'Gerund and infinitive', sub:'Task 8 · la liste des verbes à connaître', html:`
<p class="lead">Certains verbes sont suivis du <b>gerund</b> (verbe en <b>-ing</b>), d'autres de l'<b>infinitive</b> (<b>to</b> + verbe). Il faut apprendre la liste de la fiche.</p>
<h3>1. VERB + GERUND (-ing)</h3>
<div class="tablewrap"><table><thead><tr><th>Verbe</th><th>Sens</th><th>Exemple</th></tr></thead><tbody>
<tr><td>admit <b>doing</b></td><td>avouer</td><td>He admitted <b>making</b> a mistake.</td></tr>
<tr><td>appreciate <b>doing</b></td><td>apprécier</td><td>I appreciate <b>working</b> with you.</td></tr>
<tr><td>avoid <b>doing</b></td><td>éviter</td><td>Avoid <b>interrupting</b> your colleagues.</td></tr>
<tr><td>consider <b>doing</b></td><td>envisager</td><td>We are considering <b>using</b> AI tools.</td></tr>
<tr><td>deny <b>doing</b></td><td>nier</td><td>She denied <b>copying</b> the report.</td></tr>
<tr><td>involve <b>doing</b></td><td>impliquer</td><td>The job involves <b>travelling</b> a lot.</td></tr>
<tr><td>mind <b>doing</b></td><td>voir un inconvénient à</td><td>Do you mind <b>helping</b> me?</td></tr>
<tr><td>recollect <b>doing</b></td><td>se souvenir de</td><td>I don't recollect <b>signing</b> this.</td></tr>
<tr><td>resent <b>doing</b></td><td>ne pas supporter, en vouloir de</td><td>He resents <b>doing</b> all the work.</td></tr>
<tr><td>resist <b>doing</b></td><td>résister à</td><td>I couldn't resist <b>checking</b> my phone.</td></tr>
<tr><td>suggest <b>doing</b></td><td>suggérer</td><td>She suggested <b>meeting</b> on Monday.</td></tr>
</tbody></table></div>
<h3>2. PREPOSITION / FIXED EXPRESSION + GERUND</h3>
<div class="tablewrap"><table><thead><tr><th>Expression</th><th>Sens</th><th>Exemple</th></tr></thead><tbody>
<tr><td>can't help <b>doing</b></td><td>ne pas pouvoir s'empêcher de</td><td>I can't help <b>laughing</b>.</td></tr>
<tr><td>can't stand <b>doing</b></td><td>ne pas supporter</td><td>I can't stand <b>waiting</b>.</td></tr>
<tr><td>feel like <b>doing</b></td><td>avoir envie de</td><td>I feel like <b>going</b> out.</td></tr>
<tr><td>give up <b>doing</b></td><td>arrêter, renoncer à</td><td>He gave up <b>smoking</b>.</td></tr>
<tr><td>carry on <b>doing</b></td><td>continuer à</td><td>Carry on <b>working</b>.</td></tr>
<tr><td>look forward to <b>doing</b></td><td>avoir hâte de</td><td>I look forward to <b>hearing</b> from you.</td></tr>
<tr><td>succeed in <b>doing</b></td><td>réussir à</td><td>They succeeded in <b>finishing</b> on time.</td></tr>
<tr><td>insist on <b>doing</b></td><td>insister pour</td><td>He insists on <b>doing</b> it his way.</td></tr>
<tr><td>be responsible for <b>doing</b></td><td>être chargé de</td><td>She is responsible for <b>organising</b> the meetings.</td></tr>
</tbody></table></div>
<div class="def"><b>Règle</b> : après une <b>préposition</b> (in, on, for, of, about, to dans « look forward to »), on met toujours le <b>gerund</b>. Piège n° 1 : <b>look forward to doing</b>, jamais <s>look forward to do</s>.</div>
<h3>3. VERB + INFINITIVE (to do)</h3>
<div class="tablewrap"><table><thead><tr><th>Verbe</th><th>Sens</th><th>Exemple</th></tr></thead><tbody>
<tr><td>agree <b>to do</b></td><td>accepter de</td><td>They agreed <b>to help</b>.</td></tr>
<tr><td>afford <b>to do</b></td><td>avoir les moyens de</td><td>We can't afford <b>to lose</b> this client.</td></tr>
<tr><td>aim <b>to do</b></td><td>viser à</td><td>We aim <b>to finish</b> by Friday.</td></tr>
<tr><td>choose <b>to do</b></td><td>choisir de</td><td>She chose <b>to work</b> alone.</td></tr>
<tr><td>claim <b>to do</b></td><td>prétendre</td><td>He claims <b>to know</b> the answer.</td></tr>
<tr><td>consent <b>to do</b></td><td>consentir à</td><td>She consented <b>to share</b> her data.</td></tr>
<tr><td>decide <b>to do</b></td><td>décider de</td><td>We decided <b>to use</b> AI.</td></tr>
<tr><td>decline <b>to do</b></td><td>refuser de</td><td>He declined <b>to comment</b>.</td></tr>
<tr><td>demand <b>to do</b></td><td>exiger de</td><td>They demanded <b>to see</b> the manager.</td></tr>
<tr><td>expect <b>to do</b></td><td>s'attendre à</td><td>I expect <b>to pass</b>.</td></tr>
<tr><td>fail <b>to do</b></td><td>ne pas réussir à</td><td>The team failed <b>to meet</b> the deadline.</td></tr>
<tr><td>pretend <b>to do</b></td><td>faire semblant de</td><td>He pretended <b>to work</b>.</td></tr>
<tr><td>strive <b>to do</b></td><td>s'efforcer de</td><td>We strive <b>to improve</b>.</td></tr>
</tbody></table></div>
<h3>4. VERB + SOMEONE + INFINITIVE</h3>
<div class="tablewrap"><table><thead><tr><th>Verbe</th><th>Sens</th><th>Exemple</th></tr></thead><tbody>
<tr><td>allow someone <b>to do</b></td><td>permettre à qqn de</td><td>AI allows us <b>to save</b> time.</td></tr>
<tr><td>encourage someone <b>to do</b></td><td>encourager qqn à</td><td>She encouraged me <b>to apply</b>.</td></tr>
<tr><td>enable someone <b>to do</b></td><td>rendre qqn capable de</td><td>Teamwork enables us <b>to achieve</b> more.</td></tr>
<tr><td>force someone <b>to do</b></td><td>forcer qqn à</td><td>They forced him <b>to leave</b>.</td></tr>
<tr><td>permit someone <b>to do</b></td><td>autoriser qqn à</td><td>The rules permit students <b>to use</b> notes.</td></tr>
<tr><td>persuade someone <b>to do</b></td><td>persuader qqn de</td><td>I persuaded him <b>to join</b> us.</td></tr>
<tr><td>urge someone <b>to do</b></td><td>exhorter qqn à</td><td>The teacher urged us <b>to revise</b>.</td></tr>
</tbody></table></div>
<h3>Pièges fréquents</h3>
<ul>
<li><b>suggest</b> + <b>-ing</b> (suggest meeting) ou suggest <b>that</b> + sujet + verbe ; jamais <s>suggest someone to do</s>.</li>
<li><b>mind</b>, <b>avoid</b>, <b>consider</b>, <b>deny</b>, <b>admit</b> : -ing (erreur classique : <s>avoid to do</s>).</li>
<li><b>afford</b>, <b>fail</b>, <b>pretend</b>, <b>decline</b> : to + verbe.</li>
<li><b>insist on</b>, <b>succeed in</b>, <b>be responsible for</b> : préposition → -ing.</li>
<li>La négation se place avant : <i>He pretended <b>not to</b> see me</i> ; <i>I regret <b>not</b> studying</i>.</li>
</ul>
`},
{ id:'a7', title:'Open questions : Cooperation et AI', sub:'Partie 4 · structure, vocabulaire, réponses modèles', html:`
<p class="lead">Trois questions où tu dois <b>donner ton opinion et la justifier</b> sur les thèmes vus en cours : <b>Cooperation</b> (teamwork) et <b>AI</b>.</p>
<h3>1. Structure d'une réponse (environ 100 à 150 mots)</h3>
<ol>
<li><b>Opinion claire</b> : <i>In my opinion, … / I strongly believe that … / From my point of view, …</i></li>
<li><b>Argument 1 + exemple</b> : <i>Firstly, … For instance, …</i></li>
<li><b>Argument 2 + exemple</b> : <i>Furthermore, … / Moreover, …</i></li>
<li><b>Nuance</b> : <i>However, … / In contrast, …</i></li>
<li><b>Conclusion</b> : <i>Overall, … / Therefore, …</i></li>
</ol>
<p>Réutilise ce que tu dois apprendre : <b>linkers</b>, <b>proverbes</b>, <b>collocations</b>, un <b>conditionnel</b> (If teams cooperated more, they would…), des verbes + <b>gerund / infinitive</b> (AI enables us to…, avoid relying on…).</p>
<h3>2. Vocabulaire : Cooperation</h3>
<ul>
<li>teamwork, team player, cooperation, collaboration, team spirit, to work together, to share ideas / responsibilities</li>
<li>to achieve a common goal, to meet a deadline, to divide the workload, to make decisions together</li>
<li>conflict, to resolve a conflict, a bad apple, a slacker, a naysayer, a bully, group dynamics, leadership</li>
<li>trust, communication, mutual respect, synergy, productivity, creativity</li>
</ul>
<h3>3. Vocabulaire : AI</h3>
<ul>
<li>artificial intelligence, an AI tool, a chatbot, machine learning, an algorithm, data, automation</li>
<li>to save time, to boost productivity, to automate repetitive tasks, to make mistakes / « hallucinate »</li>
<li>to replace jobs, to create new jobs, to rely on / depend on, critical thinking, creativity</li>
<li>privacy, personal data, bias, cheating, plagiarism, ethics, regulation</li>
</ul>
<h3>4. Phrases utiles</h3>
<ul>
<li>Donner son avis : <i>In my opinion / I think that / I am convinced that / It seems to me that</i></li>
<li>Être d'accord ou non : <i>I totally agree with the idea that… / I disagree with the statement that…</i></li>
<li>Exemple : <i>For example / For instance / such as</i></li>
<li>Nuancer : <i>On the one hand…, on the other hand… / It depends on…</i></li>
</ul>
<p>Des réponses modèles complètes sont dans les questions « Open questions » de l'app (rédaction avec corrigé).</p>
`},
  ]
});
