'use strict';
// Lerntexte und Aufgaben sind eigens für Deutsch verfasst.
const photos=[
 ['4/49/Bachalpsee_Reflecting_the_Alps.jpg','Bachalpsee','Sabrina Schreiber','4.0'],
 ['0/0e/Matterhorn_and_Stellisee_in_Twilight.jpg','Stellisee','Michael Kuhn','4.0'],
 ['d/df/Valley_of_Lauterbrunnen%2C_Switzerland.jpg','Lauterbrunnen','Nick Gray','2.0'],
 ['2/21/Oeschinensee%2C_Switzerland.jpg','Oeschinensee','VishnuVaratharajan','4.0'],
 ['8/8d/Lauterbrunnen_view_from_M%C3%BCrren.jpg','Mürren','Deralpinbergsteiger','4.0']
];
const lessons=[
{
 id:'see',title:'Als der See noch größer war',cat:'Erinnerung',kind:'Artikel',img:0,mins:8,
 desc:'Ein Vater kehrt mit seiner Tochter an den See seiner Kindheit zurück. Was bleibt von einem perfekten Sommer?',
 text:`Von der Bushaltestelle bis zum See waren es früher mindestens drei Kilometer. Daran hätte ich keinen Augenblick gezweifelt. Meine Tochter braucht für den Weg genau sieben Minuten. An der kleinen Holzbrücke bleibt sie stehen. „Und wo ist jetzt der große See?“

Ich lache. Als ich zehn war, konnte ich kaum das andere Ufer erkennen. Jetzt sehe ich sogar, dass drüben jemand ein gelbes Handtuch über das Geländer hängt.

Hier haben wir jeden Sommer verbracht. Jeden Sommer? Auf dem Rückweg rufe ich meine Mutter an. „Zweimal wart ihr dort“, sagt sie. „Einmal hat es die ganze Woche geregnet. Weißt du das denn nicht mehr?“

Ich erinnere mich an den Geruch von nassem Holz, an kalte Füße und an den Kiosk, an dem mein Vater mir manchmal ein Eis kaufte. An den Regen kann ich mich nicht erinnern.

Am Abend will meine Tochter wissen, ob wir morgen wieder zum See fahren. „Aber du fandest ihn doch so klein“, sage ich. „Ja“, sagt sie. „Aber auf der Brücke kann man sehen, wie die Fische unter einem durchschwimmen.“

Vielleicht sehne ich mich gar nicht nach dem See. Vielleicht fehlt mir die Zeit, in der ich einen ganzen Nachmittag auf einer Brücke stehen konnte, ohne auch nur einmal auf die Uhr zu schauen.`,
 words:[
 ['gezweifelt','an etwas zweifeln','nicht sicher sein, ob etwas stimmt','Ich zweifle an meiner Erinnerung.'],
 ['das andere Ufer','das Ufer','der Rand eines Sees oder Flusses','Am Ufer stehen zwei Bänke.'],
 ['drüben','drüben','auf der anderen Seite','Wer wohnt da drüben?'],
 ['verbracht','Zeit verbringen','eine Zeit lang irgendwo sein oder etwas tun','Wir verbringen viel Zeit am Wasser.'],
 ['erinnere mich an','sich an etwas erinnern','noch wissen, wie etwas früher war','Ich erinnere mich an unsere erste Reise.'],
 ['sehne ich mich','sich nach etwas sehnen','sich etwas sehr wünschen, das einem fehlt','Ich sehne mich nach einem freien Nachmittag.'],
 ['ohne auch nur einmal','ohne auch nur einmal','kein einziges Mal','Er sprach lange, ohne auch nur einmal zu zögern.']
 ],
 talk:'An welchen Ort deiner Kindheit würdest du gern zurückkehren? Was wäre heute wohl anders? Erzähl eine Minute lang, ohne auf den Text zu schauen.',
 topic:'Als, wenn und wann',
 tasks:[
 ['wahl','Was stellt die Mutter richtig?',['Die Dauer des Fußwegs.','Die Zahl der Urlaube am See.','Die Größe des Sees.'],1,'Der Vater glaubt, sie seien jeden Sommer dort gewesen. Die Mutter erinnert sich an zwei Aufenthalte.'],
 ['luecke','___ ich zehn war, erschien mir der See riesig.','Als','Eine abgeschlossene Phase in der Vergangenheit leiten wir mit „als“ ein.'],
 ['umbau','Bei jedem Besuch kaufte mein Vater ein Eis. (wir · dort sein)','Immer ___, kaufte mein Vater ein Eis.','wenn wir dort waren|wenn wir den See besuchten|wenn wir da waren','Bei wiederholten Ereignissen passt „immer wenn“. Verwende „wir“ und „dort sein“.'],
 ['bildung','Die ___ an den Sommer ist geblieben.','erinnern','Erinnerung','Das Nomen endet auf -ung und wird großgeschrieben.'],
 ['satz',['Ich','weiß','nicht,','wann','wir','wiederkommen.'],'„Wann“ leitet eine indirekte Frage ein. Das Verb steht am Ende.'],
 ['paar',[['sich erinnern','an den Sommer'],['sich sehnen','nach Ruhe'],['zweifeln','an der eigenen Aussage'],['Zeit','verbringen']],'„Sich erinnern an“ verlangt den Akkusativ, „zweifeln an“ den Dativ.'],
 ['korrektur','Wann wir als Kinder dort waren, gingen wir jedes Mal baden.','Wenn wir als Kinder dort waren, gingen wir jedes Mal baden.','„Jedes Mal“ zeigt eine Wiederholung an. Verwende „wenn“.']
 ]
},
{
 id:'stimme',title:'Die Stimme im Radio',cat:'Alltag',kind:'Hörtext',img:2,mins:5,
 desc:'Ein vertrautes Geräusch auf dem Weg zur Arbeit. Hör zu und erzähl die Geschichte weiter.',
 text:`Als ich klein war, lief bei uns in der Küche jeden Morgen das Radio. Mein Vater wollte die Nachrichten hören. Ich wollte wissen, ob es schneien würde. Wenn der Wetterbericht begann, durfte niemand mehr reden.

Heute gehe ich zu Fuß zur Arbeit. Auf dem Weg höre ich oft denselben Sender wie damals. Gestern ist mir etwas aufgefallen. Inzwischen interessiert mich die Politik. Aber sobald die ersten Töne vor dem Wetterbericht erklingen, werde ich wieder zehn Jahre alt.

Heute Morgen hieß es, am Nachmittag könne es schneien. Ich habe meinem Vater eine Nachricht geschickt. Kurz darauf kam seine Antwort. Sie bestand aus einem einzigen Wort. Endlich!`,
 words:[['lief','das Radio läuft','das Radio ist eingeschaltet','Beim Frühstück läuft das Radio.'],['zu Fuß','zu Fuß gehen','gehen, statt zu fahren','Ich gehe zu Fuß zur Arbeit.'],['ist mir etwas aufgefallen','jemandem fällt etwas auf','jemand bemerkt etwas','Mir fällt dein neuer Mantel auf.'],['Inzwischen','inzwischen','in der Zeit bis heute','Inzwischen wohnt er in Bern.'],['sobald','sobald','gleich in dem Moment, in dem','Ruf mich an, sobald du ankommst.']],
 talk:'Warum schreibt der Vater nur „Endlich“? Was löst bei dir eine ganz bestimmte Erinnerung aus?',
 topic:'Perfekt mit sein und haben',
 tasks:[
 ['wahl','Was hat sich für die erzählende Person verändert?',['Der Lieblingssender.','Das Interesse an Politik.','Die Stimme des Vaters.'],1,'Als Kind wollte sie vor allem den Wetterbericht hören.'],
 ['luecke','Gestern ___ mir etwas aufgefallen.','ist','„Auffallen“ bildet das Perfekt mit „sein“.'],
 ['korrektur','Seitdem hat das Wetter besser geworden.','Seitdem ist das Wetter besser geworden.','Eine Veränderung beschreiben wir hier mit „ist … geworden“.'],
 ['satz',['Ich','habe','meinem Vater','eine Nachricht','geschickt.'],'„Habe“ und „geschickt“ bilden die Satzklammer.']
 ]
},
{
 id:'abend',title:'Der letzte Film am Freitag',cat:'Popkultur',kind:'Artikel',img:1,mins:10,
 desc:'Früher gab das Fernsehprogramm den Abend vor. Heute suchen wir manchmal länger, als wir schauen.',
 text:`Es ist Freitagabend, kurz nach acht. Drei Erwachsene haben sich auf dem Sofa versammelt. Auf dem Tisch steht eine Schüssel Popcorn. Eine halbe Stunde später ist die Schüssel leer. Der Fernseher zeigt immer noch eine Liste mit Vorschlägen.

„Damals“, sagt meine Schwester, „hätten wir um diese Zeit schon den halben Film gesehen.“ Als wir Kinder waren, durfte jeder von uns abwechselnd einen Film aussuchen. Wer an der Reihe war, hatte genau fünf Minuten Zeit. Dann schob unser Vater die Kassette in den Videorekorder.

Ich weiß noch, wie sehr ich mich über die Wahl meiner Schwester geärgert habe. Immer wieder derselbe Film! Heute kenne ich jede Zeile auswendig. Und wenn wir uns sehen, reicht oft ein einziger Satz, damit wir beide lachen müssen.

Woran liegt das? Vielleicht hat ein Lieblingsfilm weniger mit der Geschichte zu tun, als man glaubt. Vielleicht kommt es auch darauf an, wer neben einem sitzt.

Inzwischen ist es neun. Meine Schwester steht auf. „So“, sagt sie, „wer ist heute an der Reihe?“`,
 words:[['sich auf dem Sofa versammelt','sich versammeln','an einem Ort zusammenkommen','Alle versammeln sich vor dem Kino.'],['abwechselnd','abwechselnd','der eine, dann der andere','Wir kochen abwechselnd.'],['an der Reihe','an der Reihe sein','als Nächstes etwas tun dürfen oder müssen','Heute bist du an der Reihe.'],['auswendig','etwas auswendig kennen','etwas ohne Vorlage wiedergeben können','Ich kenne die Szene auswendig.'],['kommt es auch darauf an','es kommt darauf an','etwas ist entscheidend','Es kommt darauf an, mit wem ich dort bin.']],
 talk:'Verteidige einen Film, den du als Kind geliebt hast. Was daran würde dich auch heute noch überzeugen?',
 topic:'Hauptsatz und Nebensatz',
 tasks:[
 ['wahl','Welche Funktion hat die letzte Frage?',['Sie fragt nach dem Fernsehprogramm.','Sie führt die alte Familienregel wieder ein.','Sie bittet um mehr Popcorn.'],1,'Die Schwester greift die frühere Reihenfolge wieder auf.'],
 ['luecke','Wir lachen, ___ wir die Szene schon kennen. (Gegensatz)','obwohl','„Obwohl“ beschreibt einen unerwarteten Gegensatz.'],
 ['umbau','Wir lachen. Wir kennen jede Zeile.','Wir lachen, weil ___.','wir jede Zeile kennen','Nach „weil“ steht das konjugierte Verb am Ende.'],
 ['bildung','Die ___ fällt uns schwer.','entscheiden','Entscheidung','Aus „entscheiden“ wird „die Entscheidung“.'],
 ['satz',['Am Freitag','sucht','meine Schwester','den Film','aus.'],'„Aussuchen“ ist trennbar. Der Zusatz steht hier am Satzende.'],
 ['paar',[['eine Entscheidung','treffen'],['einen Film','auswählen'],['an der Reihe','sein'],['eine Rolle','spielen']],'Lerne die Verbindungen als Ganzes.'],
 ['korrektur','Ich frage mich, warum mag ich diesen Film.','Ich frage mich, warum ich diesen Film mag.','In der indirekten Frage steht „mag“ am Ende.']
 ]
},
{
 id:'weg',title:'Allein bis zur Schule',cat:'Familie',kind:'Hörtext',img:4,mins:6,desc:'Der erste Weg ohne die Eltern. Wer lernt hier eigentlich mehr?',
 text:`Mein Sohn will allein zur Schule gehen. Ich sage, dass wir uns die große Kreuzung erst einmal zusammen ansehen müssen. Er nickt.

Am Montag bleibe ich auf dem Hinweg absichtlich ein paar Schritte hinter ihm. Vor der Ampel bleibt er stehen. Er schaut nach links und rechts. Erst als die Autos wirklich stehen, geht er los. Ich bin erleichtert.

Am Dienstag fragt er, ob ich diesmal zu Hause bleiben kann. Ich bin einverstanden. Kaum ist die Tür zu, stehe ich schon am Fenster. Ich mache mir Sorgen, obwohl ich weiß, wie vorsichtig er ist.

Mittags frage ich ihn, wie es gelaufen ist. Er zuckt mit den Schultern. Dann fragt er mich: „Und wie war es für dich?“`,
 words:[['absichtlich','absichtlich','mit Absicht, ganz bewusst','Ich kam absichtlich etwas früher.'],['erleichtert','erleichtert sein','sich keine Sorgen mehr machen müssen','Wir sind erleichtert, dass alles gut ging.'],['einverstanden','einverstanden sein','einem Vorschlag zustimmen','Bist du damit einverstanden?'],['mache mir Sorgen','sich Sorgen machen','Angst haben, dass etwas passieren könnte','Ich mache mir Sorgen um mein Kind.']],
 talk:'Welche Freiheiten hattest du als Kind? Was würdest du heute als Vater anders machen?',
 topic:'Reflexive Verben',
 tasks:[
 ['wahl','Warum ist die letzte Frage überraschend?',['Der Sohn möchte die Schule wechseln.','Der Sohn fragt nach dem Gefühl des Elternteils.','Der Vater hat die Zeit vergessen.'],1,'Der Junge dreht die Rollen um.'],
 ['luecke','Ich mache ___ Sorgen um meinen Sohn.','mir','„Sorgen“ ist das Akkusativobjekt. Das Reflexivpronomen steht im Dativ.'],
 ['luecke','Ich erinnere ___ genau an meinen Schulweg.','mich','„Sich erinnern“ steht mit einem Reflexivpronomen im Akkusativ.'],
 ['korrektur','Machst du dich auch Sorgen?','Machst du dir auch Sorgen?','Die Form für „du“ ist „dir“.']
 ]
},
{
 id:'koffer',title:'Was passt in einen Koffer?',cat:'Literatur',kind:'Artikel',img:3,mins:12,
 desc:'Ein erfundener Brief aus dem Exil und eine Frage für alle, die Remarque gelesen haben.',
 text:`Liebe Clara,

du fragst, was ich mitgenommen habe. Am Bahnhof hätte ich dir die Frage leicht beantworten können. Zwei Hemden, den grauen Anzug und drei Bücher. Heute, nach einem halben Jahr, bin ich mir nicht mehr so sicher.

Der Anzug hängt im Schrank. Er passt mir nicht mehr. Die Bücher liegen auf dem Tisch. Ich schlage sie selten auf. Aber wenn mir im Treppenhaus jemand begegnet, sage ich noch immer leise „Guten Morgen“, bevor mir der richtige Gruß in der neuen Sprache einfällt.

Gestern hat es zum ersten Mal geschneit. Ohne nachzudenken, habe ich das Fenster geöffnet. Ich wollte die Straßenbahn hören, die bei uns im Winter so laut um die Ecke fuhr. Hier gibt es gar keine Straßenbahn.

Es ist seltsam. Was ich im Koffer über die Grenze getragen habe, könnte ich inzwischen entbehren. Was ich nicht eingepackt habe, begleitet mich auf Schritt und Tritt.

Schreib mir doch, ob die Bahn immer noch so laut ist.

Dein Paul`,
 words:[['schlage sie selten auf','ein Buch aufschlagen','ein Buch öffnen, um darin zu lesen','Sie schlägt den Roman auf.'],['begegnet','jemandem begegnen','jemanden zufällig treffen','Ich bin ihm auf der Treppe begegnet.'],['einfällt','jemandem fällt etwas ein','jemand hat plötzlich einen Gedanken','Mir fällt das Wort nicht ein.'],['entbehren','etwas entbehren können','ohne etwas auskommen können','Dieses Buch kann ich entbehren.'],['auf Schritt und Tritt','auf Schritt und Tritt','überall, bei allem, was man tut','Diese Melodie begleitet mich auf Schritt und Tritt.']],
 talk:'Welches Geräusch würdest du im Ausland vermissen? Vergleiche den Brief mit einer Figur aus einem Roman von Remarque.',
 topic:'Präpositionen und Fälle',
 tasks:[
 ['wahl','Wofür steht die Straßenbahn?',['Für einen geplanten Besuch.','Für ein vertrautes Stück Alltag.','Für Pauls Arbeit.'],1,'Das Geräusch ist Teil einer Erinnerung, die Paul nicht bewusst eingepackt hat.'],
 ['luecke','Im Treppenhaus begegnet Paul ___ Nachbarn. (ein, Singular)','einem','„Begegnen“ verlangt den Dativ.'],
 ['luecke','Er legt das Buch auf ___ Tisch.','den','Die Bewegung hat ein Ziel. Auf die Frage „wohin?“ folgt der Akkusativ.'],
 ['satz',['Das Buch','liegt','auf','dem Tisch.'],'Auf die Frage „wo?“ folgt hier der Dativ.']
 ]
},
{
 id:'brief',title:'Post aus Milwaukee',cat:'Amerika',kind:'Hörtext',img:0,mins:6,desc:'Ein Brief aus den USA erzählt viel über das Ankommen. Und wenig über das, was fehlt.',
 text:`Die erste Postkarte, die mein Bruder aus Amerika schickte, zeigte einen See. Ich war enttäuscht. Einen See hatten wir schließlich auch vor der Tür. Ich hatte mir Wolkenkratzer vorgestellt, gelbe Taxis und breite Straßen.

Auf der Rückseite standen nur zwei Sätze. Hier sieht es fast aus wie zu Hause. Zum Glück.

Als ich ihn ein Jahr später in Milwaukee besuchte, gingen wir gleich am ersten Abend ans Wasser. Auf einer Bank saß ein Mann, der eine deutsche Zeitung las. Mein Bruder grüßte ihn auf Englisch. Der Mann antwortete auf Deutsch.

Auf dem Heimweg erzählte mir mein Bruder, dass die beiden sich seit Monaten jeden Abend grüßten. Das sei das Einzige, worauf er sich in seinen ersten Wochen jeden Tag verlassen konnte.`,
 words:[['enttäuscht','enttäuscht sein','traurig sein, weil etwas anders ist als erhofft','Ich war von der Reise enttäuscht.'],['vor der Tür','direkt vor der Tür','ganz in der Nähe','Der Wald liegt direkt vor der Tür.'],['vorgestellt','sich etwas vorstellen','ein Bild im Kopf haben','So habe ich mir das vorgestellt.'],['sich in seinen ersten Wochen jeden Tag verlassen konnte','sich auf etwas verlassen','darauf vertrauen, dass etwas sicher ist','Darauf kannst du dich verlassen.']],
 talk:'Was würde dir in einer neuen Stadt helfen, dich zu Hause zu fühlen? Sprich über eine kleine Alltagsroutine.',
 topic:'Vergleiche',
 tasks:[
 ['wahl','Warum ist der vertraute Anblick für den Bruder wichtig?',['Er sucht ein Fotomotiv.','Er findet in der Fremde etwas Vertrautes.','Er möchte die Reise abbrechen.'],1,'„Zum Glück“ verrät, dass er die Ähnlichkeit schätzt.'],
 ['luecke','Hier sieht es fast so aus ___ zu Hause.','wie','Bei Gleichheit verwenden wir „so … wie“.'],
 ['bildung','Die Straßen sind ___ als erwartet.','breit','breiter','Beim Vergleich zwischen zwei Dingen steht der Komparativ.'],
 ['korrektur','Der See ist größer wie auf dem Foto.','Der See ist größer als auf dem Foto.','Nach dem Komparativ steht in der Standardsprache „als“.']
 ]
}
];
const sources=[
 {id:'srf1',title:'War früher alles besser?',cat:'SRF · Schnabelweid',kind:'Podcast',img:2,desc:'Zwei Menschen aus dem Appenzellerland haben ihre Kindheitserinnerungen aufgeschrieben. Mundart und Hochdeutsch.',url:'https://www.srf.ch/audio/dini-mundart-schnabelweid/erinnern-und-aufschreiben-war-frueher-alles-besser?id=1848785b-7f14-4a62-ac7d-cee264137b1b',talk:'Hör dir einen Ausschnitt an. Welche Erinnerung könntest du auch in deiner Muttersprache besser erzählen als auf Deutsch?'},
 {id:'dlf',title:'Nachrichten in Einfacher Sprache',cat:'Deutschlandfunk',kind:'Podcast',img:1,desc:'Die aktuelle Folge von Nachrichtenleicht. Wähle eine Meldung und erkläre sie in drei Sätzen.',url:'https://www.deutschlandfunk.de/podcast-nachrichtenleicht-der-wochenrueckblick-in-einfacher-sprache-100.html',talk:'Was ist passiert? Wer ist betroffen? Warum ist die Meldung wichtig?'},
 {id:'srf2',title:'Mundart oder Hochdeutsch?',cat:'SRF · Schnabelweid',kind:'Podcast',img:4,desc:'Welche Art von Deutsch braucht man, um in der Schweiz anzukommen?',url:'https://www.srf.ch/audio/dini-mundart-schnabelweid/mundart-oder-hochdeutsch-w?id=AUDI20260618_RS_0018',audio:'https://download-media.srf.ch/world/audio/Schnabelweid_radio/2026/06/Schnabelweid_radio_AUDI20260618_RS_0018_ac974bdaab394fa8a047c1a35b3437d8.mp3?assetId=1d6ef944-3582-370c-a546-ec1cba5ad204&d=ap',talk:'Wie würdest du als Sprachlehrer mit zwei so unterschiedlichen Sprachvarianten umgehen?'}
];
// Übungen zur frei zugänglichen SRF-Sendung. Der Kurztext ist eine eigene Zusammenfassung.
Object.assign(sources.find(s=>s.id==='srf2'),{
  topic:'Infinitiv mit zu',
  text:'Wer neu in die Deutschschweiz kommt, muss sich zwischen zwei Sprachformen zurechtfinden. Viele Menschen lesen und schreiben auf Hochdeutsch, sprechen aber im Alltag miteinander Dialekt. In der Sendung berichten zwei Gäste, was es für sie bedeutet hat, unter diesen Bedingungen Deutsch zu lernen. Welche Rolle spielen persönliche Begegnungen dabei?',
  words:[
    ['sich zwischen zwei Sprachformen zurechtfinden','sich zurechtfinden','in einer neuen Situation wissen, was man tun muss','Wie hast du dich in der neuen Stadt zurechtgefunden?'],
    ['im Alltag','im Alltag','im täglichen Leben','Im Alltag spreche ich oft Dialekt.'],
    ['Welche Rolle spielen','eine Rolle spielen','für etwas wichtig sein','Beim Lernen spielt Motivation eine große Rolle.']
  ],
  tasks:[
    ['wahl','Worin liegt die besondere Herausforderung beim Ankommen in der Deutschschweiz?',['Hochdeutsch kommt nur im Unterricht vor.','Schrift und Alltagsgespräche können unterschiedliche Sprachformen verlangen.','Man muss zwei verschiedene Schriftsysteme lernen.'],1,'Im Alltag hören Neuankömmlinge oft Dialekt, während viele Texte auf Hochdeutsch verfasst sind.'],
    ['luecke','Es ist gar nicht so leicht, einen Dialekt ___ verstehen.','zu','Nach „es ist leicht“ folgt hier ein Infinitiv mit „zu“.'],
    ['umbau','Ich will mich an die Aussprache gewöhnen.','Ich versuche, ___.','mich an die Aussprache zu gewöhnen','Nach „versuchen“ steht „zu“ vor dem Infinitiv.'],
    ['bildung','Um mich besser ___, spreche ich oft mit Nachbarn.','zurechtfinden · Infinitiv mit zu','zurechtzufinden','Bei diesem trennbaren Verb steht „zu“ zwischen „zurecht“ und „finden“.'],
    ['satz',['Ich','muss','mich','erst','an den Dialekt','gewöhnen.'],'Nach dem Modalverb „müssen“ steht der reine Infinitiv.'],
    ['paar',[['eine Sprache','beherrschen'],['sich an einen Klang','gewöhnen'],['eine Rolle','spielen']],'Mit „beherrschen“ sagst du, dass du eine Sprache sehr gut kannst.'],
    ['korrektur','Ich möchte den Dialekt zu verstehen.','Ich möchte den Dialekt verstehen.','Nach „möchte“ folgt der Infinitiv ohne „zu“.']
  ]
});
const themes=[
 ['Erinnerungen','see','stimme','srf1'],
 ['Familie und Alltag','abend','weg','dlf'],
 ['Heimat und Sprache','koffer','brief','srf2'],
 ['Eine andere Perspektive','brief','see','dlf']
];
