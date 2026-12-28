# Plugin Obsidian "Study Manager"

Collega note (`.md`) e cheatsheet (`.pdf` e `.md`) del vault agli argomenti del programma di Study Manager (`program_items.obsidian_path` e `program_notes`).
Non fa parte del sito: Vite e il deploy non lo toccano.

- `npm install && npm run build` crea `dist/main.js`, `dist/manifest.json` e `dist/styles.css`.
- Copia i tre file in `<vault>/.obsidian/plugins/study-manager-bridge/` e attiva il plugin.
- Accesso con email e password dell'account del sito (Impostazioni → Study Manager).
  La password non viene salvata: il plugin tiene solo la sessione di Supabase, su quel PC e fuori dal vault: ogni PC fa il suo accesso una volta.

Comandi (`Ctrl+P`):
- **Collega questa nota a un argomento** (solo `.md`): imposta la nota principale dell'argomento (`program_items.obsidian_path`, icona ◆).
- **Collega questo file come nota o cheatsheet** (`.md` o `.pdf`): aggiunge un collegamento in `program_notes` (`cheatsheet` per i `.pdf`, `nota` per i `.md`, senza duplicati).
- **Scollega questa nota** (`.md` o `.pdf`): rimuove il file sia da `program_items.obsidian_path` sia da `program_notes`.
- **Apri l'argomento su Study Manager** (`.md` o `.pdf`): apre la materia collegata sul sito (cerca sia in `obsidian_path` sia in `program_notes`; se collegato in più posti apre il primo e avvisa).
- **Aggiorna i dati da Study Manager**: ricarica materie e argomenti.
- **Controlla i collegamenti rotti**: verifica che tutti i file collegati in `program_items.obsidian_path` e `program_notes.vault_path` esistano ancora nel vault. Mostra i mancanti raggruppati per materia (argomento, tipo e percorso); se trova un unico file con lo stesso nome in un'altra cartella (es. spostato o rinominato fuori da Obsidian), propone il pulsante **Usa questo** per aggiornare il percorso sul sito, oppure permette di rimuovere il collegamento con **Scollega** (previa conferma).

Se rinomini o sposti una nota, un PDF o un'intera cartella, il plugin aggiorna da solo i percorsi sul sito (in un colpo solo per le cartelle, senza aggiornamenti doppi sui singoli file).

## Argomenti del Piano

Il plugin porta da solo le note del vault nel piano di studio del sito (tabella `plan_notes`): un minuto dopo l'avvio di Obsidian e due minuti dopo l'ultima modifica a una nota. Funziona solo su PC e si spegne in Impostazioni → Study Manager. Il comando **Aggiorna gli argomenti del Piano** lo fa subito e mostra il risultato.

Le regole stanno in `plan-notes.js`:
- **Materia**: la cartella principale con lo stesso nome che la materia ha sul sito, per esempio `Fisica 1` (un numero davanti non conta). Se il nome non corrisponde, la materia si sceglie dalla finestra del comando.
- **Tipo**: la sottocartella di `Note`. `Teoria` = teoria, `Esercizi…` = esercizi, `Quesiti…` = quesiti, `Domande…` o `Teoria …` (es. `Teoria seconda parte`) = domande di teoria, `Codici` o `Laboratori` = codice, `Temi d'esame` o `Simulazioni…` = simulazioni. I numeri davanti non contano. Le note messe direttamente in `Note` sono teoria; in una cartella già nel piano vale il tipo delle sue note.
- **Fuori dal piano**: ogni altra cartella (es. `Ripasso`, `Immagini`), guide e indici (`00 …`, `0.0 …`), note con meno di 50 parole.
- **Sotto-argomenti**: i paragrafi `##` della nota.
- **Ordine**: il numero con cui comincia il nome della nota. Gli esercizi seguono la teoria con lo stesso numero (`E1.2` → `1.2`), oppure quella con il titolo più simile o più citata nella nota.

Livello, difficoltà, minuti fatti e spunte «so già» non cambiano mai. Una nota già finita resta finita anche se si allunga. Se una nota sparisce dal vault resta nel piano finché non la si toglie dalla finestra del comando.

## Cartelle delle materie nuove

Insieme al Piano, una materia aggiunta sul sito che non ha ancora una cartella nel vault ne riceve una con il numero successivo, per esempio `4 Fisica 1` (regole e modello in `subject-folders.js`): `Note` con `4.0 Teoria` (e `Cheatsheet`), `4.1 Esercizi per tipologia`, `4.2 Quesiti`, `4.3 Domande di teoria`, `4.4 Ripasso`, `4.5 Simulazioni d'esame`; `Materiale del corso` con `Lezioni`, `Esercitazioni`, `Esami`, `Libri`; una nota `00 Indice …` che dice cosa va dove.

- Una cartella vuota fatta a mano con il nome della materia viene completata; una che ha già `Note` o `Materiale del corso` non cambia.
- Le cartelle si preparano una volta sola (`foldersMade` nel `data.json`): se le togli non tornano.
- Funziona solo su PC e si spegne in Impostazioni → Study Manager.

## Peso degli argomenti nei temi d'esame

Insieme al Piano, il plugin legge i PDF dei temi d'esame (cartelle o nomi con «esami», «temi d'esame», «appello»… in `Materiale del corso`) e calcola quanto pesa ogni capitolo (`exam-weights.js`, colonna `plan_notes.exam_weight`). Vale da solo anche per le materie nuove; serve soltanto:
- almeno tre temi con il testo selezionabile. Scansioni, programmi e raccolte si saltano, le prove parziali contano solo se mancano gli appelli completi, e valgono gli ultimi due anni;
- le note di teoria divise in capitoli. Ogni quesito va al capitolo che usa le sue stesse parole, con i punti scritti accanto.

Senza temi il Piano segue l'ordine delle lezioni. I capitoli da studiare prima (`needs`) vengono dai collegamenti dopo «Prerequisiti:» in fondo alla nota, oppure da «Prima:» e «Usa:»; se la materia non ne ha, vale il capitolo precedente. I temi già letti restano in memoria sul PC: un PDF si rilegge solo se cambia.

## Flashcard di ogni argomento

Insieme al Piano, il plugin divide le flashcard di ogni nota di teoria fra i suoi argomenti del Programma (`topic-cards.js`, colonna `plan_notes.topic_cards`): confronta le parole del titolo con domanda, paragrafo e risposta di ogni carta. Vale da solo anche per mazzi e materie nuove. Una carta che non somiglia a nessun argomento resta solo nel ripasso della nota. Sul sito il link «Flashcard (n)» accanto a una lezione apre soltanto quelle carte.

## PDF del corso automatici

I PDF in `<Materia>/Materiale del corso` arrivano da soli sul sito (`program_files`, regole in `course-pdf.js`) e si aprono in Obsidian, quindi solo sul PC:
- **Lezioni**: i file nella cartella `Lezioni` o che si chiamano `Lezione N …`. Vanno sull'argomento «Lezione N» del Programma. Se il Programma non è diviso in lezioni conta il titolo. Finché l'argomento non c'è, il PDF sta nel Materiale d'esame e si sposta da solo quando compare.
- **Gli altri** vanno nel Materiale d'esame, divisi per cartella o nome: esercizi, esami, domande di teoria, formulari e guide.
- **Esclusi**: cartelle `Libri` e `Versione …`, raccolte `Lezioni …`, cheatsheet.

I PDF già collegati, anche con un link OneDrive, non cambiano. **Controlla i collegamenti rotti** trova anche i PDF spariti dal vault.

## Collegamento automatico del Programma

Insieme al Piano, e quando si torna su Obsidian dopo almeno dieci minuti, il plugin collega gli argomenti del Programma che non hanno una nota (né loro né il gruppo sopra) alla nota di teoria più adatta della stessa materia. Confronta il titolo dell'argomento con titolo, paragrafi e testo delle note e guarda anche gli argomenti vicini (`auto-link.js`).

- I collegamenti già fatti non cambiano, e un argomento scollegato a mano non viene ricollegato (`autoLinked` nel `data.json`).
- Se due note sono quasi alla pari l'argomento resta senza nota: si collega con **Collega questa nota a un argomento**.
- Provato sulle tre materie già collegate: abbina circa 86 argomenti su 100, con la nota giusta 95 volte su 100.
- Si spegne in Impostazioni → Study Manager.

## Flashcard

Serve il plugin **Spaced Repetition**. Le carte restano nei suoi mazzi e con le sue date: qui si sceglie solo quali aprire (`flashcards.js`).

- Una carta appartiene alla nota del suo ultimo collegamento `→ [[nota#Paragrafo|nota]]`. Il numero di carte di ogni nota arriva sul sito (`plan_notes.cards`) insieme al Piano, che ne ricava la durata dei ripassi.
- **Ripassa le flashcard di questa nota** (comando e icona nella barra laterale) apre solo le carte della nota aperta.
- Il sito apre le carte con `obsidian://study-manager-carte?vault=…&materia=<cartella>&note=1.2|1.3`. `note` contiene codici (`1.2`, `T03`) o nomi interi di note; `carte` è il numero massimo, `mescola=1` le mescola.
- Se nessuna carta è nuova o in scadenza si aprono tutte in modalità ripasso libero, senza cambiare le date.
- L'aspetto delle carte sta in `styles.css`.
