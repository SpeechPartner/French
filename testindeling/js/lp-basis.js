// Stap 0 "Eerst de basis" per gespreksonderwerp (Leren), voor de app in het Frans. Gemaakt met
// tests/indeling/basis/patch-basis-talen.py uit talen/fr.txt. Zelfde opbouw als in de Spaanse app:
// LP_BASIS_W = stukje -> betekenis; LP_BASIS = per onderwerp de regels (nummers in RULES) en de zinnen.
var LP_BASIS_W = {
"Salut !": {
"nl": "hoi, hallo (informeel)",
"en": "hi (informal)",
"de": "hallo (informell)",
"fr": "hoi, hallo (informeel)",
"es": "hola (informal)"
},
"Je": {
"nl": "ik",
"en": "I",
"de": "ich",
"fr": "ik",
"es": "yo"
},
"je": {
"nl": "ik",
"en": "I",
"de": "ich",
"fr": "ik",
"es": "yo"
},
"suis": {
"nl": "ben (van être)",
"en": "am (from être)",
"de": "bin (von être)",
"fr": "ben (van être)",
"es": "soy, estoy (de être)"
},
"Je m'appelle": {
"nl": "ik heet (letterlijk: ik noem mezelf)",
"en": "my name is (literally: I call myself)",
"de": "ich heiße (wörtlich: ich nenne mich)",
"fr": "ik heet (letterlijk: ik noem mezelf)",
"es": "me llamo"
},
"Comment": {
"nl": "hoe",
"en": "how",
"de": "wie",
"fr": "hoe",
"es": "cómo"
},
"tu t'appelles ?": {
"nl": "heet jij (tu = jij, informeel)",
"en": "are you called (tu = informal you)",
"de": "heißt du (tu = du)",
"fr": "heet jij (tu = jij, informeel)",
"es": "te llamas (tu = tú)"
},
"viens": {
"nl": "kom (van venir)",
"en": "come (from venir)",
"de": "komme (von venir)",
"fr": "kom (van venir)",
"es": "vengo (de venir)"
},
"des Pays-Bas": {
"nl": "uit Nederland (des = de + les)",
"en": "from the Netherlands (des = de + les)",
"de": "aus den Niederlanden (des = de + les)",
"fr": "uit Nederland (des = de + les)",
"es": "de los Países Bajos (des = de + les)"
},
"C'est": {
"nl": "het is, dat is",
"en": "it is",
"de": "es ist",
"fr": "het is, dat is",
"es": "es"
},
"un plaisir": {
"nl": "een plezier (mannelijk: un)",
"en": "a pleasure (masculine: un)",
"de": "eine Freude (männlich: un)",
"fr": "een plezier (mannelijk: un)",
"es": "un placer (masculino: un)"
},
"Un": {
"nl": "een (bij een mannelijk woord)",
"en": "a (with a masculine word)",
"de": "ein (bei einem männlichen Wort)",
"fr": "een (bij een mannelijk woord)",
"es": "un (con una palabra masculina)"
},
"un": {
"nl": "een (bij een mannelijk woord)",
"en": "a (with a masculine word)",
"de": "ein (bei einem männlichen Wort)",
"fr": "een (bij een mannelijk woord)",
"es": "un (con una palabra masculina)"
},
"billet,": {
"nl": "kaartje (le billet)",
"en": "ticket (le billet)",
"de": "Fahrkarte (le billet)",
"fr": "kaartje (le billet)",
"es": "billete (le billet)"
},
"s'il vous plaît": {
"nl": "alstublieft (letterlijk: als het u bevalt)",
"en": "please (literally: if it pleases you)",
"de": "bitte (wörtlich: wenn es Ihnen gefällt)",
"fr": "alstublieft (letterlijk: als het u bevalt)",
"es": "por favor (literalmente: si le gusta)"
},
"aller-retour": {
"nl": "retour (heen en terug)",
"en": "return (there and back)",
"de": "Hin- und Rückfahrt",
"fr": "retour (heen en terug)",
"es": "ida y vuelta"
},
"À quelle heure": {
"nl": "hoe laat",
"en": "what time",
"de": "um wie viel Uhr",
"fr": "hoe laat",
"es": "a qué hora"
},
"part": {
"nl": "vertrekt (van partir)",
"en": "leaves (from partir)",
"de": "fährt ab (von partir)",
"fr": "vertrekt (van partir)",
"es": "sale (de partir)"
},
"le train ?": {
"nl": "de trein (le: mannelijk)",
"en": "the train (le: masculine)",
"de": "der Zug (le: männlich)",
"fr": "de trein (le: mannelijk)",
"es": "el tren (le: masculino)"
},
"Merci beaucoup": {
"nl": "heel erg bedankt",
"en": "thank you very much",
"de": "vielen Dank",
"fr": "heel erg bedankt",
"es": "muchas gracias"
},
"Pardon,": {
"nl": "pardon",
"en": "excuse me",
"de": "Entschuldigung",
"fr": "pardon",
"es": "perdone"
},
"où est": {
"nl": "waar is",
"en": "where is",
"de": "wo ist",
"fr": "waar is",
"es": "dónde está"
},
"le musée ?": {
"nl": "het museum (le: mannelijk)",
"en": "the museum (le: masculine)",
"de": "das Museum (le: männlich)",
"fr": "het museum (le: mannelijk)",
"es": "el museo (le: masculino)"
},
"Tout droit": {
"nl": "rechtdoor",
"en": "straight on",
"de": "geradeaus",
"fr": "rechtdoor",
"es": "todo recto"
},
"À gauche": {
"nl": "naar links",
"en": "to the left",
"de": "nach links",
"fr": "naar links",
"es": "a la izquierda"
},
"ou": {
"nl": "of",
"en": "or",
"de": "oder",
"fr": "of",
"es": "o"
},
"à droite": {
"nl": "naar rechts",
"en": "to the right",
"de": "nach rechts",
"fr": "naar rechts",
"es": "a la derecha"
},
"loin ?": {
"nl": "ver",
"en": "far",
"de": "weit",
"fr": "ver",
"es": "lejos"
},
"À l'hôtel,": {
"nl": "naar het hotel (à + l'hôtel)",
"en": "to the hotel (à + l'hôtel)",
"de": "zum Hotel (à + l'hôtel)",
"fr": "naar het hotel (à + l'hôtel)",
"es": "al hotel (à + l'hôtel)"
},
"Ce n'est pas": {
"nl": "het is niet (ne … pas = niet)",
"en": "it is not (ne … pas = not)",
"de": "es ist nicht (ne … pas = nicht)",
"fr": "het is niet (ne … pas = niet)",
"es": "no es (ne … pas = no)"
},
"urgent": {
"nl": "dringend",
"en": "urgent",
"de": "dringend",
"fr": "dringend",
"es": "urgente"
},
"combien ?": {
"nl": "hoeveel",
"en": "how much",
"de": "wie viel",
"fr": "hoeveel",
"es": "cuánto"
},
"combien": {
"nl": "hoeveel",
"en": "how much",
"de": "wie viel",
"fr": "hoeveel",
"es": "cuánto"
},
"Merci.": {
"nl": "dank u, bedankt",
"en": "thanks",
"de": "danke",
"fr": "dank u, bedankt",
"es": "gracias"
},
"Merci": {
"nl": "dank u, bedankt",
"en": "thank you",
"de": "danke",
"fr": "dank u, bedankt",
"es": "gracias"
},
"Au revoir !": {
"nl": "tot ziens",
"en": "goodbye",
"de": "auf Wiedersehen",
"fr": "tot ziens",
"es": "adiós"
},
"café,": {
"nl": "koffie (le café)",
"en": "coffee (le café)",
"de": "Kaffee (le café)",
"fr": "koffie (le café)",
"es": "café (le café)"
},
"Avec": {
"nl": "met",
"en": "with",
"de": "mit",
"fr": "met",
"es": "con"
},
"du lait": {
"nl": "melk (du = wat, een beetje)",
"en": "milk (du = some)",
"de": "Milch (du = etwas)",
"fr": "melk (du = wat, een beetje)",
"es": "leche (du = un poco de)"
},
"À emporter": {
"nl": "om mee te nemen",
"en": "to take away",
"de": "zum Mitnehmen",
"fr": "om mee te nemen",
"es": "para llevar"
},
"Sur place": {
"nl": "hier (opeten of opdrinken)",
"en": "to have here",
"de": "hier (essen oder trinken)",
"fr": "hier (opeten of opdrinken)",
"es": "para tomar aquí"
},
"Une": {
"nl": "een (bij een vrouwelijk woord)",
"en": "a (with a feminine word)",
"de": "eine (bei einem weiblichen Wort)",
"fr": "een (bij een vrouwelijk woord)",
"es": "una (con una palabra femenina)"
},
"une": {
"nl": "een (bij een vrouwelijk woord)",
"en": "a (with a feminine word)",
"de": "eine (bei einem weiblichen Wort)",
"fr": "een (bij een vrouwelijk woord)",
"es": "una (con una palabra femenina)"
},
"table": {
"nl": "tafel (la table)",
"en": "table (la table)",
"de": "Tisch (la table)",
"fr": "tafel (la table)",
"es": "mesa (la table)"
},
"pour deux,": {
"nl": "voor twee",
"en": "for two",
"de": "für zwei",
"fr": "voor twee",
"es": "para dos"
},
"voudrais": {
"nl": "zou graag willen (van vouloir, beleefd)",
"en": "would like (from vouloir, polite)",
"de": "möchte (von vouloir, höflich)",
"fr": "zou graag willen (van vouloir, beleefd)",
"es": "quisiera (de vouloir, cortés)"
},
"de l'eau": {
"nl": "water (de l' = wat, een beetje)",
"en": "some water (de l' = some)",
"de": "Wasser (de l' = etwas)",
"fr": "water (de l' = wat, een beetje)",
"es": "agua (de l' = un poco de)"
},
"délicieux !": {
"nl": "heerlijk",
"en": "delicious",
"de": "köstlich",
"fr": "heerlijk",
"es": "delicioso"
},
"L'addition,": {
"nl": "de rekening (l'addition)",
"en": "the bill (l'addition)",
"de": "die Rechnung (l'addition)",
"fr": "de rekening (l'addition)",
"es": "la cuenta (l'addition)"
},
"Ça": {
"nl": "het, dat",
"en": "it, that",
"de": "das, es",
"fr": "het, dat",
"es": "eso"
},
"coûte": {
"nl": "kost (van coûter)",
"en": "costs (from coûter)",
"de": "kostet (von coûter)",
"fr": "kost (van coûter)",
"es": "cuesta (de coûter)"
},
"Par carte,": {
"nl": "met de (bank)kaart",
"en": "by card",
"de": "mit Karte",
"fr": "met de (bank)kaart",
"es": "con tarjeta"
},
"En espèces": {
"nl": "contant",
"en": "in cash",
"de": "bar",
"fr": "contant",
"es": "en efectivo"
},
"sac,": {
"nl": "tas, tasje (le sac)",
"en": "bag (le sac)",
"de": "Tüte (le sac)",
"fr": "tas, tasje (le sac)",
"es": "bolsa (le sac)"
},
"Bonjour": {
"nl": "goedendag, hallo",
"en": "hello, good morning",
"de": "guten Tag",
"fr": "goedendag, hallo",
"es": "buenos días"
},
"J'ai": {
"nl": "ik heb (van avoir)",
"en": "I have (from avoir)",
"de": "ich habe (von avoir)",
"fr": "ik heb (van avoir)",
"es": "tengo (de avoir)"
},
"réservation": {
"nl": "reservering (la réservation)",
"en": "booking (la réservation)",
"de": "Reservierung (la réservation)",
"fr": "reservering (la réservation)",
"es": "reserva (la réservation)"
},
"Voici": {
"nl": "hier is",
"en": "here is",
"de": "hier ist",
"fr": "hier is",
"es": "aquí tiene"
},
"mon passeport": {
"nl": "mijn paspoort",
"en": "my passport",
"de": "mein Pass",
"fr": "mijn paspoort",
"es": "mi pasaporte"
},
"Il y a": {
"nl": "er is, er zijn",
"en": "there is",
"de": "es gibt",
"fr": "er is, er zijn",
"es": "hay"
},
"du wifi ?": {
"nl": "wifi",
"en": "wifi",
"de": "WLAN",
"fr": "wifi",
"es": "wifi"
},
"Qu'est-ce qui": {
"nl": "wat",
"en": "what",
"de": "was",
"fr": "wat",
"es": "qué"
},
"ne va pas ?": {
"nl": "gaat niet goed (ne … pas = niet)",
"en": "is wrong (ne … pas = not)",
"de": "stimmt nicht (ne … pas = nicht)",
"fr": "gaat niet goed (ne … pas = niet)",
"es": "no va bien (ne … pas = no)"
},
"ne me sens pas": {
"nl": "voel me niet (van se sentir)",
"en": "don't feel (from se sentir)",
"de": "fühle mich nicht (von se sentir)",
"fr": "voel me niet (van se sentir)",
"es": "no me siento (de se sentir)"
},
"bien": {
"nl": "goed",
"en": "well",
"de": "gut",
"fr": "goed",
"es": "bien"
},
"J'ai mal": {
"nl": "ik heb pijn",
"en": "it hurts",
"de": "ich habe Schmerzen",
"fr": "ik heb pijn",
"es": "me duele"
},
"à la tête": {
"nl": "aan het hoofd",
"en": "in the head",
"de": "am Kopf",
"fr": "aan het hoofd",
"es": "la cabeza"
},
"de la fièvre": {
"nl": "koorts (de la = wat, een beetje)",
"en": "a fever",
"de": "Fieber",
"fr": "koorts (de la = wat, een beetje)",
"es": "fiebre"
},
"rendez-vous": {
"nl": "afspraak (le rendez-vous)",
"en": "appointment (le rendez-vous)",
"de": "Termin (le rendez-vous)",
"fr": "afspraak (le rendez-vous)",
"es": "cita (le rendez-vous)"
},
"Vous avez": {
"nl": "heeft u (vous = u, beleefd)",
"en": "do you have (vous = polite you)",
"de": "haben Sie (vous = Sie)",
"fr": "heeft u (vous = u, beleefd)",
"es": "tiene usted (vous = usted)"
},
"quelque chose": {
"nl": "iets",
"en": "something",
"de": "etwas",
"fr": "iets",
"es": "algo"
},
"lundi ?": {
"nl": "maandag",
"en": "Monday",
"de": "Montag",
"fr": "maandag",
"es": "lunes"
},
"Lundi,": {
"nl": "maandag",
"en": "on Monday",
"de": "am Montag",
"fr": "maandag",
"es": "el lunes"
},
"je ne peux pas": {
"nl": "ik kan niet (van pouvoir)",
"en": "I can't (from pouvoir)",
"de": "ich kann nicht (von pouvoir)",
"fr": "ik kan niet (van pouvoir)",
"es": "no puedo (de pouvoir)"
},
"Le matin": {
"nl": "'s ochtends",
"en": "in the morning",
"de": "am Morgen",
"fr": "'s ochtends",
"es": "por la mañana"
},
"Vous ouvrez": {
"nl": "gaat u open (van ouvrir)",
"en": "do you open (from ouvrir)",
"de": "öffnen Sie (von ouvrir)",
"fr": "gaat u open (van ouvrir)",
"es": "abren (de ouvrir)"
},
"à quelle heure ?": {
"nl": "hoe laat",
"en": "at what time",
"de": "um wie viel Uhr",
"fr": "hoe laat",
"es": "a qué hora"
},
"Vous fermez": {
"nl": "gaat u dicht (van fermer)",
"en": "do you close (from fermer)",
"de": "schließen Sie (von fermer)",
"fr": "gaat u dicht (van fermer)",
"es": "cierran (de fermer)"
},
"Aujourd'hui,": {
"nl": "vandaag",
"en": "today",
"de": "heute",
"fr": "vandaag",
"es": "hoy"
},
"c'est fermé": {
"nl": "het is gesloten",
"en": "it's closed",
"de": "es ist geschlossen",
"fr": "het is gesloten",
"es": "está cerrado"
},
"Demain": {
"nl": "morgen",
"en": "tomorrow",
"de": "morgen",
"fr": "morgen",
"es": "mañana"
},
"cherche": {
"nl": "zoek (van chercher, een -er-werkwoord)",
"en": "look for (from chercher, an -er verb)",
"de": "suche (von chercher, ein -er-Verb)",
"fr": "zoek (van chercher, een -er-werkwoord)",
"es": "busco (de chercher, un verbo en -er)"
},
"chambre": {
"nl": "kamer (la chambre)",
"en": "room (la chambre)",
"de": "Zimmer (la chambre)",
"fr": "kamer (la chambre)",
"es": "habitación (la chambre)"
},
"par mois ?": {
"nl": "per maand",
"en": "a month",
"de": "im Monat",
"fr": "per maand",
"es": "al mes"
},
"Je peux": {
"nl": "mag ik, kan ik (van pouvoir)",
"en": "can I (from pouvoir)",
"de": "kann ich (von pouvoir)",
"fr": "mag ik, kan ik (van pouvoir)",
"es": "puedo (de pouvoir)"
},
"la voir ?": {
"nl": "hem zien (la = la chambre)",
"en": "see it (la = the room)",
"de": "es sehen (la = das Zimmer)",
"fr": "hem zien (la = la chambre)",
"es": "verla (la = la habitación)"
},
"Tu viens": {
"nl": "kom jij (tu = jij, informeel)",
"en": "are you coming (tu = informal you)",
"de": "kommst du (tu = du)",
"fr": "kom jij (tu = jij, informeel)",
"es": "vienes (tu = tú)"
},
"samedi ?": {
"nl": "zaterdag",
"en": "on Saturday",
"de": "am Samstag",
"fr": "zaterdag",
"es": "el sábado"
},
"Oui,": {
"nl": "ja",
"en": "yes",
"de": "ja",
"fr": "ja",
"es": "sí"
},
"avec plaisir": {
"nl": "graag (letterlijk: met plezier)",
"en": "with pleasure",
"de": "gern",
"fr": "graag (letterlijk: met plezier)",
"es": "con mucho gusto"
},
"pour": {
"nl": "voor",
"en": "for",
"de": "für",
"fr": "voor",
"es": "por"
},
"l'invitation": {
"nl": "de uitnodiging",
"en": "the invitation",
"de": "die Einladung",
"fr": "de uitnodiging",
"es": "la invitación"
},
"en vacances": {
"nl": "op vakantie",
"en": "on holiday",
"de": "im Urlaub",
"fr": "op vakantie",
"es": "de vacaciones"
},
"ma première fois": {
"nl": "mijn eerste keer (ma: vrouwelijk)",
"en": "my first time (ma: feminine)",
"de": "mein erstes Mal (ma: weiblich)",
"fr": "mijn eerste keer (ma: vrouwelijk)",
"es": "mi primera vez (ma: femenino)"
},
"ici": {
"nl": "hier",
"en": "here",
"de": "hier",
"fr": "hier",
"es": "aquí"
},
"Tu me prends": {
"nl": "neem jij mij (van prendre)",
"en": "will you take me (from prendre)",
"de": "nimmst du mich (von prendre)",
"fr": "neem jij mij (van prendre)",
"es": "me tomas (de prendre)"
},
"en photo ?": {
"nl": "op de foto",
"en": "in a photo",
"de": "aufs Foto",
"fr": "op de foto",
"es": "en una foto"
},
"magnifique": {
"nl": "prachtig",
"en": "beautiful",
"de": "wunderschön",
"fr": "prachtig",
"es": "precioso"
},
"Ça va ?": {
"nl": "hoe gaat het? (letterlijk: het gaat?)",
"en": "how are you? (literally: it goes?)",
"de": "wie geht's? (wörtlich: es geht?)",
"fr": "hoe gaat het? (letterlijk: het gaat?)",
"es": "¿qué tal? (literalmente: ¿va?)"
},
"Il fait": {
"nl": "het is (bij het weer)",
"en": "it is (for the weather)",
"de": "es ist (beim Wetter)",
"fr": "het is (bij het weer)",
"es": "hace (para el tiempo)"
},
"chaud": {
"nl": "warm",
"en": "hot",
"de": "warm",
"fr": "warm",
"es": "calor"
},
"À plus tard": {
"nl": "tot straks",
"en": "see you later",
"de": "bis später",
"fr": "tot straks",
"es": "hasta luego"
},
"travaillé": {
"nl": "gewerkt (passé composé: avoir + travaillé)",
"en": "worked (passé composé: avoir + travaillé)",
"de": "gearbeitet (passé composé: avoir + travaillé)",
"fr": "gewerkt (passé composé: avoir + travaillé)",
"es": "trabajado (passé composé: avoir + travaillé)"
},
"dans un hôtel": {
"nl": "in een hotel",
"en": "in a hotel",
"de": "in einem Hotel",
"fr": "in een hotel",
"es": "en un hotel"
},
"J'aime": {
"nl": "ik vind het leuk, ik hou van",
"en": "I like",
"de": "ich mag",
"fr": "ik vind het leuk, ik hou van",
"es": "me gusta"
},
"travailler": {
"nl": "werken (het hele werkwoord)",
"en": "to work (the infinitive)",
"de": "arbeiten (die Grundform)",
"fr": "werken (het hele werkwoord)",
"es": "trabajar (el infinitivo)"
},
"avec des gens": {
"nl": "met mensen",
"en": "with people",
"de": "mit Menschen",
"fr": "met mensen",
"es": "con gente"
}
};
var LP_BASIS = {
"kennismaken": {
"r": [
2,
0,
5
],
"z": [
[
"Salut !",
{
"nl": "Hoi!",
"en": "Hi!",
"de": "Hallo!",
"fr": "Salut !",
"es": "¡Hola!"
},
"Salut !"
],
[
"Je suis Anna.",
{
"nl": "Ik ben Anna.",
"en": "I'm Anna.",
"de": "Ich bin Anna.",
"fr": "Je suis Anna.",
"es": "Soy Anna."
},
"Je|suis|Anna."
],
[
"Je m'appelle Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"Je m'appelle|Anna."
],
[
"Comment tu t'appelles ?",
{
"nl": "Hoe heet je?",
"en": "What's your name?",
"de": "Wie heißt du?",
"fr": "Comment tu t'appelles ?",
"es": "¿Cómo te llamas?"
},
"Comment|tu t'appelles ?"
],
[
"Je viens des Pays-Bas.",
{
"nl": "Ik kom uit Nederland.",
"en": "I'm from the Netherlands.",
"de": "Ich komme aus den Niederlanden.",
"fr": "Je viens des Pays-Bas.",
"es": "Soy de los Países Bajos."
},
"Je|viens|des Pays-Bas"
],
[
"C'est un plaisir.",
{
"nl": "Aangenaam.",
"en": "Nice to meet you.",
"de": "Freut mich.",
"fr": "C'est un plaisir.",
"es": "Mucho gusto."
},
"C'est|un plaisir"
]
]
},
"station": {
"r": [
0,
5
],
"z": [
[
"Un billet, s'il vous plaît.",
{
"nl": "Een kaartje, alstublieft.",
"en": "A ticket, please.",
"de": "Eine Fahrkarte, bitte.",
"fr": "Un billet, s'il vous plaît.",
"es": "Un billete, por favor."
},
"Un|billet,|s'il vous plaît"
],
[
"Un aller-retour.",
{
"nl": "Een retour.",
"en": "A return.",
"de": "Hin und zurück.",
"fr": "Un aller-retour.",
"es": "Ida y vuelta."
},
"Un|aller-retour"
],
[
"À quelle heure part le train ?",
{
"nl": "Hoe laat vertrekt de trein?",
"en": "What time does the train leave?",
"de": "Wann fährt der Zug ab?",
"fr": "À quelle heure part le train ?",
"es": "¿A qué hora sale el tren?"
},
"À quelle heure|part|le train ?"
],
[
"Merci beaucoup.",
{
"nl": "Heel erg bedankt.",
"en": "Thank you very much.",
"de": "Vielen Dank.",
"fr": "Merci beaucoup.",
"es": "Muchas gracias."
},
"Merci beaucoup"
]
]
},
"weg": {
"r": [
0,
5
],
"z": [
[
"Pardon, où est le musée ?",
{
"nl": "Pardon, waar is het museum?",
"en": "Excuse me, where is the museum?",
"de": "Entschuldigung, wo ist das Museum?",
"fr": "Pardon, où est le musée ?",
"es": "Perdone, ¿dónde está el museo?"
},
"Pardon,|où est|le musée ?"
],
[
"Tout droit.",
{
"nl": "Rechtdoor.",
"en": "Straight on.",
"de": "Geradeaus.",
"fr": "Tout droit.",
"es": "Todo recto."
},
"Tout droit"
],
[
"À gauche ou à droite.",
{
"nl": "Naar links of naar rechts.",
"en": "To the left or to the right.",
"de": "Nach links oder nach rechts.",
"fr": "À gauche ou à droite.",
"es": "A la izquierda o a la derecha."
},
"À gauche|ou|à droite"
],
[
"C'est loin ?",
{
"nl": "Is het ver?",
"en": "Is it far?",
"de": "Ist es weit?",
"fr": "C'est loin ?",
"es": "¿Está lejos?"
},
"C'est|loin ?"
]
]
},
"taxi": {
"r": [
4,
2
],
"z": [
[
"À l'hôtel, s'il vous plaît.",
{
"nl": "Naar het hotel, alstublieft.",
"en": "To the hotel, please.",
"de": "Zum Hotel, bitte.",
"fr": "À l'hôtel, s'il vous plaît.",
"es": "Al hotel, por favor."
},
"À l'hôtel,|s'il vous plaît"
],
[
"Ce n'est pas urgent.",
{
"nl": "Het heeft geen haast.",
"en": "It's not urgent.",
"de": "Es ist nicht eilig.",
"fr": "Ce n'est pas urgent.",
"es": "No es urgente."
},
"Ce n'est pas|urgent"
],
[
"C'est combien ?",
{
"nl": "Hoeveel is het?",
"en": "How much is it?",
"de": "Was macht das?",
"fr": "C'est combien ?",
"es": "¿Cuánto es?"
},
"C'est|combien ?"
],
[
"Merci. Au revoir !",
{
"nl": "Dank u. Tot ziens!",
"en": "Thanks. Goodbye!",
"de": "Danke. Auf Wiedersehen!",
"fr": "Merci. Au revoir !",
"es": "Gracias. ¡Adiós!"
},
"Merci.|Au revoir !"
]
]
},
"cafe": {
"r": [
0,
1
],
"z": [
[
"Un café, s'il vous plaît.",
{
"nl": "Een koffie, alstublieft.",
"en": "A coffee, please.",
"de": "Einen Kaffee, bitte.",
"fr": "Un café, s'il vous plaît.",
"es": "Un café, por favor."
},
"Un|café,|s'il vous plaît"
],
[
"Avec du lait.",
{
"nl": "Met melk.",
"en": "With milk.",
"de": "Mit Milch.",
"fr": "Avec du lait.",
"es": "Con leche."
},
"Avec|du lait"
],
[
"À emporter.",
{
"nl": "Om mee te nemen.",
"en": "To take away.",
"de": "Zum Mitnehmen.",
"fr": "À emporter.",
"es": "Para llevar."
},
"À emporter"
],
[
"Sur place.",
{
"nl": "Voor hier.",
"en": "To have here.",
"de": "Für hier.",
"fr": "Sur place.",
"es": "Para tomar aquí."
},
"Sur place"
]
]
},
"restaurant": {
"r": [
0,
7
],
"z": [
[
"Une table pour deux, s'il vous plaît.",
{
"nl": "Een tafel voor twee, alstublieft.",
"en": "A table for two, please.",
"de": "Einen Tisch für zwei, bitte.",
"fr": "Une table pour deux, s'il vous plaît.",
"es": "Una mesa para dos, por favor."
},
"Une|table|pour deux,|s'il vous plaît"
],
[
"Je voudrais de l'eau.",
{
"nl": "Ik wil graag water.",
"en": "I'd like some water.",
"de": "Ich möchte Wasser.",
"fr": "Je voudrais de l'eau.",
"es": "Quisiera agua."
},
"Je|voudrais|de l'eau"
],
[
"C'est délicieux !",
{
"nl": "Het is heerlijk!",
"en": "It's delicious!",
"de": "Es ist köstlich!",
"fr": "C'est délicieux !",
"es": "¡Está delicioso!"
},
"C'est|délicieux !"
],
[
"L'addition, s'il vous plaît.",
{
"nl": "De rekening, alstublieft.",
"en": "The bill, please.",
"de": "Die Rechnung, bitte.",
"fr": "L'addition, s'il vous plaît.",
"es": "La cuenta, por favor."
},
"L'addition,|s'il vous plaît"
]
]
},
"betalen": {
"r": [
0,
2
],
"z": [
[
"Ça coûte combien ?",
{
"nl": "Hoeveel kost het?",
"en": "How much does it cost?",
"de": "Was kostet das?",
"fr": "Ça coûte combien ?",
"es": "¿Cuánto cuesta?"
},
"Ça|coûte|combien ?"
],
[
"Par carte, s'il vous plaît.",
{
"nl": "Met de kaart, alstublieft.",
"en": "By card, please.",
"de": "Mit Karte, bitte.",
"fr": "Par carte, s'il vous plaît.",
"es": "Con tarjeta, por favor."
},
"Par carte,|s'il vous plaît"
],
[
"En espèces.",
{
"nl": "Contant.",
"en": "In cash.",
"de": "Bar.",
"fr": "En espèces.",
"es": "En efectivo."
},
"En espèces"
],
[
"Un sac, s'il vous plaît.",
{
"nl": "Een tasje, alstublieft.",
"en": "A bag, please.",
"de": "Eine Tüte, bitte.",
"fr": "Un sac, s'il vous plaît.",
"es": "Una bolsa, por favor."
},
"Un|sac,|s'il vous plaît"
]
]
},
"hotel": {
"r": [
2,
0,
5
],
"z": [
[
"Bonjour.",
{
"nl": "Goedendag.",
"en": "Hello.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenos días."
},
"Bonjour"
],
[
"J'ai une réservation.",
{
"nl": "Ik heb een reservering.",
"en": "I have a booking.",
"de": "Ich habe eine Reservierung.",
"fr": "J'ai une réservation.",
"es": "Tengo una reserva."
},
"J'ai|une|réservation"
],
[
"Voici mon passeport.",
{
"nl": "Hier is mijn paspoort.",
"en": "Here's my passport.",
"de": "Hier ist mein Pass.",
"fr": "Voici mon passeport.",
"es": "Aquí tiene mi pasaporte."
},
"Voici|mon passeport"
],
[
"Il y a du wifi ?",
{
"nl": "Is er wifi?",
"en": "Is there wifi?",
"de": "Gibt es WLAN?",
"fr": "Il y a du wifi ?",
"es": "¿Hay wifi?"
},
"Il y a|du wifi ?"
]
]
},
"dokter": {
"r": [
2,
4
],
"z": [
[
"Qu'est-ce qui ne va pas ?",
{
"nl": "Wat is er aan de hand?",
"en": "What's wrong?",
"de": "Was fehlt Ihnen?",
"fr": "Qu'est-ce qui ne va pas ?",
"es": "¿Qué le pasa?"
},
"Qu'est-ce qui|ne va pas ?"
],
[
"Je ne me sens pas bien.",
{
"nl": "Ik voel me niet goed.",
"en": "I don't feel well.",
"de": "Ich fühle mich nicht gut.",
"fr": "Je ne me sens pas bien.",
"es": "No me encuentro bien."
},
"Je|ne me sens pas|bien"
],
[
"J'ai mal à la tête.",
{
"nl": "Ik heb hoofdpijn.",
"en": "I have a headache.",
"de": "Ich habe Kopfschmerzen.",
"fr": "J'ai mal à la tête.",
"es": "Me duele la cabeza."
},
"J'ai mal|à la tête"
],
[
"J'ai de la fièvre.",
{
"nl": "Ik heb koorts.",
"en": "I have a fever.",
"de": "Ich habe Fieber.",
"fr": "J'ai de la fièvre.",
"es": "Tengo fiebre."
},
"J'ai|de la fièvre"
]
]
},
"afspraak": {
"r": [
4,
0,
5
],
"z": [
[
"Je voudrais un rendez-vous.",
{
"nl": "Ik wil graag een afspraak.",
"en": "I'd like an appointment.",
"de": "Ich hätte gern einen Termin.",
"fr": "Je voudrais un rendez-vous.",
"es": "Quisiera una cita."
},
"Je|voudrais|un|rendez-vous"
],
[
"Vous avez quelque chose lundi ?",
{
"nl": "Heeft u iets op maandag?",
"en": "Do you have anything on Monday?",
"de": "Haben Sie am Montag etwas?",
"fr": "Vous avez quelque chose lundi ?",
"es": "¿Tiene algo el lunes?"
},
"Vous avez|quelque chose|lundi ?"
],
[
"Lundi, je ne peux pas.",
{
"nl": "Maandag kan ik niet.",
"en": "I can't on Monday.",
"de": "Am Montag kann ich nicht.",
"fr": "Lundi, je ne peux pas.",
"es": "El lunes no puedo."
},
"Lundi,|je ne peux pas"
],
[
"Le matin.",
{
"nl": "'s Ochtends.",
"en": "In the morning.",
"de": "Am Vormittag.",
"fr": "Le matin.",
"es": "Por la mañana."
},
"Le matin"
]
]
},
"openingstijden": {
"r": [
5,
3
],
"z": [
[
"Vous ouvrez à quelle heure ?",
{
"nl": "Hoe laat gaat u open?",
"en": "What time do you open?",
"de": "Wann öffnen Sie?",
"fr": "Vous ouvrez à quelle heure ?",
"es": "¿A qué hora abren?"
},
"Vous ouvrez|à quelle heure ?"
],
[
"Vous fermez à quelle heure ?",
{
"nl": "Hoe laat gaat u dicht?",
"en": "What time do you close?",
"de": "Wann schließen Sie?",
"fr": "Vous fermez à quelle heure ?",
"es": "¿A qué hora cierran?"
},
"Vous fermez|à quelle heure ?"
],
[
"Aujourd'hui, c'est fermé.",
{
"nl": "Vandaag is het gesloten.",
"en": "It's closed today.",
"de": "Heute ist geschlossen.",
"fr": "Aujourd'hui, c'est fermé.",
"es": "Hoy está cerrado."
},
"Aujourd'hui,|c'est fermé"
],
[
"Demain.",
{
"nl": "Morgen.",
"en": "Tomorrow.",
"de": "Morgen.",
"fr": "Demain.",
"es": "Mañana."
},
"Demain"
]
]
},
"wonen": {
"r": [
3,
0,
5
],
"z": [
[
"Je cherche une chambre.",
{
"nl": "Ik zoek een kamer.",
"en": "I'm looking for a room.",
"de": "Ich suche ein Zimmer.",
"fr": "Je cherche une chambre.",
"es": "Busco una habitación."
},
"Je|cherche|une|chambre"
],
[
"Ça coûte combien par mois ?",
{
"nl": "Hoeveel kost het per maand?",
"en": "How much is it a month?",
"de": "Wie viel kostet es im Monat?",
"fr": "Ça coûte combien par mois ?",
"es": "¿Cuánto cuesta al mes?"
},
"Ça|coûte|combien|par mois ?"
],
[
"Je peux la voir ?",
{
"nl": "Mag ik hem zien?",
"en": "Can I see it?",
"de": "Kann ich es sehen?",
"fr": "Je peux la voir ?",
"es": "¿Puedo verla?"
},
"Je peux|la voir ?"
],
[
"C'est bien.",
{
"nl": "Dat is goed.",
"en": "That's fine.",
"de": "Das ist gut.",
"fr": "C'est bien.",
"es": "Está bien."
},
"C'est|bien"
]
]
},
"uitnodiging": {
"r": [
5,
2
],
"z": [
[
"Tu viens samedi ?",
{
"nl": "Kom je zaterdag?",
"en": "Are you coming on Saturday?",
"de": "Kommst du am Samstag?",
"fr": "Tu viens samedi ?",
"es": "¿Vienes el sábado?"
},
"Tu viens|samedi ?"
],
[
"Oui, avec plaisir.",
{
"nl": "Ja, graag.",
"en": "Yes, with pleasure.",
"de": "Ja, gern.",
"fr": "Oui, avec plaisir.",
"es": "Sí, con mucho gusto."
},
"Oui,|avec plaisir"
],
[
"À quelle heure ?",
{
"nl": "Hoe laat?",
"en": "What time?",
"de": "Um wie viel Uhr?",
"fr": "À quelle heure ?",
"es": "¿A qué hora?"
},
"À quelle heure"
],
[
"Merci pour l'invitation.",
{
"nl": "Bedankt voor de uitnodiging.",
"en": "Thanks for the invitation.",
"de": "Danke für die Einladung.",
"fr": "Merci pour l'invitation.",
"es": "Gracias por la invitación."
},
"Merci|pour|l'invitation"
]
]
},
"toerist": {
"r": [
2,
7
],
"z": [
[
"Je suis en vacances.",
{
"nl": "Ik ben op vakantie.",
"en": "I'm on holiday.",
"de": "Ich bin im Urlaub.",
"fr": "Je suis en vacances.",
"es": "Estoy de vacaciones."
},
"Je|suis|en vacances"
],
[
"C'est ma première fois ici.",
{
"nl": "Het is mijn eerste keer hier.",
"en": "It's my first time here.",
"de": "Es ist mein erstes Mal hier.",
"fr": "C'est ma première fois ici.",
"es": "Es mi primera vez aquí."
},
"C'est|ma première fois|ici"
],
[
"Tu me prends en photo ?",
{
"nl": "Maak je een foto van me?",
"en": "Will you take a photo of me?",
"de": "Machst du ein Foto von mir?",
"fr": "Tu me prends en photo ?",
"es": "¿Me haces una foto?"
},
"Tu me prends|en photo ?"
],
[
"C'est magnifique.",
{
"nl": "Het is prachtig.",
"en": "It's beautiful.",
"de": "Es ist wunderschön.",
"fr": "C'est magnifique.",
"es": "Es precioso."
},
"C'est|magnifique"
]
]
},
"praatjes": {
"r": [
2,
5
],
"z": [
[
"Bonjour !",
{
"nl": "Goedemorgen!",
"en": "Good morning!",
"de": "Guten Morgen!",
"fr": "Bonjour !",
"es": "¡Buenos días!"
},
"Bonjour"
],
[
"Ça va ?",
{
"nl": "Hoe gaat het?",
"en": "How are you?",
"de": "Wie geht's?",
"fr": "Ça va ?",
"es": "¿Qué tal?"
},
"Ça va ?"
],
[
"Il fait chaud.",
{
"nl": "Het is warm.",
"en": "It's hot.",
"de": "Es ist warm.",
"fr": "Il fait chaud.",
"es": "Hace calor."
},
"Il fait|chaud"
],
[
"À plus tard.",
{
"nl": "Tot straks.",
"en": "See you later.",
"de": "Bis später.",
"fr": "À plus tard.",
"es": "Hasta luego."
},
"À plus tard"
]
]
},
"sollicitatie": {
"r": [
2,
6
],
"z": [
[
"Bonjour.",
{
"nl": "Goedendag.",
"en": "Hello.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenos días."
},
"Bonjour"
],
[
"Je m'appelle Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"Je m'appelle|Anna."
],
[
"J'ai travaillé dans un hôtel.",
{
"nl": "Ik heb in een hotel gewerkt.",
"en": "I worked in a hotel.",
"de": "Ich habe in einem Hotel gearbeitet.",
"fr": "J'ai travaillé dans un hôtel.",
"es": "Trabajé en un hotel."
},
"J'ai|travaillé|dans un hôtel"
],
[
"J'aime travailler avec des gens.",
{
"nl": "Ik werk graag met mensen.",
"en": "I like working with people.",
"de": "Ich arbeite gern mit Menschen.",
"fr": "J'aime travailler avec des gens.",
"es": "Me gusta trabajar con gente."
},
"J'aime|travailler|avec des gens"
]
]
}
};
