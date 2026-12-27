# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Progetto

Study Manager: web app per organizzare lo studio universitario (orario, programma delle materie, sessioni di studio, cose da fare, ripassi, esami, annotazioni, statistiche, attività giornaliere). JavaScript vanilla (ES modules, nessun framework, niente TypeScript) + Vite + Supabase. Interfaccia, testi, commenti e nomi delle rotte sono in **italiano**: mantieni la stessa lingua.

## Comandi

```
npm run dev       # server di sviluppo Vite (http://localhost:5173/Study-Manager/)
npm run build     # build in dist/
npm run lint      # ESLint, stampa solo gli errori
npm run preview   # anteprima della build
npm run deploy    # build + pubblicazione su GitHub Pages (gh-pages -d dist)
```

Non ci sono test né formatter. Per verificare una modifica usa la skill `verifica` (lint, build, browser); per aggiungere una sezione o una tabella usa la skill `nuova-sezione`.

`npm run deploy` pubblica il sito: eseguilo solo se richiesto esplicitamente.

## Configurazione

- Variabili d'ambiente richieste da `src/config/supabase.js`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`. Stanno in `.env.local`, che esiste in locale ed è ignorato da git: non leggerlo né stamparne il contenuto.
- `vite.config.js` imposta `base: '/Study-Manager/'` per GitHub Pages. Il redirect del magic link usa `import.meta.env.BASE_URL`.

## Architettura

**Entry point e routing** — `src/main.js` ascolta `onAuthChange` di Supabase. Senza sessione mostra il login; con la sessione crea la shell (`#app-navbar` + `#app-view`) e instrada in base a `location.hash` (`#pagina` o `#pagina/id`, es. `#programma/<subjectId>`). Ogni pagina si carica con un `import()` dinamico dall'oggetto `PAGES` (rotta → funzione di render), così Vite la mette in un file a parte. Per aggiungere una sezione bisogna toccare `PAGES`, l'array `NAV_SECTIONS` (voce di menu e colore) e, se il render vuole argomenti diversi da `view`, il ramo in `route()`. Alcune rotte (`#impostazioni`, `#attivita-giornaliere`, `#palestra`) non hanno una voce in `NAV_SECTIONS`: `#impostazioni` e `#palestra` hanno un pulsantino nella navbar.

**Moduli pagina** — `src/modules/<sezione>/<sezione>.js` esporta una funzione `renderXxx(root, ...)` asincrona che:
1. scrive l'HTML scheletro in `root.innerHTML` (topbar + `#xx-status` "Caricamento…" + corpo);
2. carica i dati da `services/database.js` in un oggetto `state` locale;
3. ri-renderizza il corpo con template string e ricollega gli event listener dopo ogni cambio.

Non c'è uno stato globale né un virtual DOM: ogni navigazione rifà il render da zero. Escapa sempre i dati utente interpolati nell'HTML con `esc()` di `src/utils/html.js`. `home.js` è la dashboard e riusa `modules/calendar/calendar.js` e quasi tutti gli helper. `modules/shared/placeholder.js` serve per le sezioni ancora da fare.

**Accesso ai dati** — Tutte le query Supabase passano da `src/services/database.js`, mai direttamente dai moduli. Ogni funzione avvolge la risposta in `check()`, che lancia un errore se `error` è valorizzato: i moduli usano `try/catch` e mostrano il messaggio nell'elemento di stato. `src/services/auth.js` gestisce magic link, password e logout. `exportAllData` / `importBackupData` gestiscono backup e ripristino: aggiornali quando aggiungi una tabella.

**Modello dati** — Gerarchia: `academic_years` (uno solo con `is_current`) → `semesters` → `subjects` → `program_items`. Gli item formano un albero tramite `parent_id`, hanno `kind`, `status` e `position`. `utils/calculations.js` (`buildTree`, `subjectProgress`, `nodeProgress`, `STATUSES`, `KINDS`) calcola l'avanzamento. Sessioni, ripassi, cose da fare e annotazioni puntano a `program_items`. Un ripasso viene generato quando un item passa a uno stato in `REVIEW_ELIGIBLE_STATUSES` (`maybeGenerateFirstReview`).

**Elenchi del programma** — Le voci degli elenchi di un argomento (es. le definizioni) stanno nella tabella `program_points` (`supabase/program_points.sql`), ordinate per `position` e cancellate a cascata con il loro argomento. Leggile e modificale con `listProgramPoints` / `addProgramPoints` / `updateProgramPoint` / `deleteProgramPoints` e con gli helper di `utils/points.js`. Prima stavano in `annotations` con il prefisso `• `: `importBackupData` converte ancora i vecchi backup.

**PDF, note e cheatsheet** — `program_files` contiene i PDF (📄): link OneDrive (`url`) oppure, con `url` nullo, il percorso nel vault aggiunto da solo dal plugin (`obsidian-plugin/course-pdf.js`); `program_notes` i percorsi nel vault Obsidian di note (◆) e cheatsheet (🗒), aperti con `obsidianUrl()` (solo PC). Con `program_item_id` nullo stanno nel Materiale d'esame della materia. Il Programma legge entrambe solo per le materie aperte (`subjectIds`), per non toccare il limite di 1000 righe.

**Orario** — `timetable_weeks` sono le settimane tipo (es. "Lezioni"), `timetable_plan` dice quale vale in ogni settimana del calendario (`week_start` = lunedì), `timetable_days` i giorni personalizzati. Nell'interfaccia le settimane tipo si chiamano «modelli»: la pagina apre sempre una settimana vera e `modules/timetable/actions.js` applica le modifiche al modello o al solo giorno (`state.scope`). Ogni blocco di `timetable_blocks` appartiene a una settimana tipo (`week_id`) oppure a un giorno personalizzato (`day_id`); `is_study` segna le ore di studio. Per sapere cosa c'è in una data usa sempre `buildSchedule()` di `utils/timetable.js` (`blocksOn`, `studyMinutesOn`), mai `day_of_week` da solo. Con `events` (i periodi di `calendar_events`) nei giorni di vacanza toglie lezioni e studio: lo passano Home, Piano e Sessioni, non l'Orario, che li mostra per modificarli e scrive «vacanza». `recurrence` non è più usata. Script: `supabase/timetable_weeks.sql`; `widget_payload()` ripete la stessa regola in SQL per i prossimi 7 giorni.

**Piano di studio** — `#piano` (`modules/plan/plan.js`) calcola cosa studiare fino agli esami con `buildPlan()` di `utils/plan.js` (funzioni pure: tempi, quota di esercizi, simulazioni, ripassi). `plan_notes` ha una riga per nota del vault (parole, livello, difficoltà, minuti fatti), separata da `program_items`; `sections` ne elenca i sotto-argomenti (paragrafi della nota), distribuiti nelle voci del piano in base alle parole ed esclusi se `known`; `plan_days` conserva il piano di oggi, che resta fisso finché non si preme «Ricalcola» o non si cambiano gli esami o un suo argomento nel Programma. L'appello scelto sta in `exams.plan_appointment_id` (vuoto = il prossimo) e `exams.plan_excluded`: si scelgono in cima al Piano e ogni cambio rifà anche oggi. Dopo un appello, Esami e Piano chiedono l'esito con `modules/exams/outcome.js`: «Non superato» rimette nel piano il lavoro della materia (`retakePatches`). La pratica è alternata (`DRILLS_IN_ROW`, `SECOND_ROUND`): ogni due voci di esercizi una di quesiti o domande su un capitolo già esercitato; le materie con l'esame più lontano aprono il secondo blocco del giorno. Con tre o più esami ogni materia ha un po' di tempo ogni giorno (`FAR_SHARE`, `FAR_MIN`) e, se non entra tutto, il riepilogo dice cosa cambierebbe con più ore (`planWithMoreTime`). Dopo ogni simulazione 45 minuti sono per correggerla (voce `correzione`, `CORRECTION_MINUTES`; fatta = `reviews_done` della simulazione). `buildPlan()` prova più piani e tiene quello che costa meno (`planCost()`: teoria fuori, simulazioni senza posto o prima di aver finito la teoria, esercizi tagliati, con un peso maggiore all'esame più vicino); se le simulazioni cadrebbero prima dell'85% della teoria le raccoglie negli ultimi giorni (`CLOSE_SIMULATION_DAYS`), il tempo che resterebbe vuoto va agli esercizi tagliati (`fill`), le pause si spostano fino a 15 minuti per non spezzare un argomento (`moveBreak`), la teoria si ripassa dopo 2, 7 e 18 giorni e il ripasso finale elenca le note, dalle più deboli (`finalReview`). Quello che il piano lascia fuori per arrivare al 100% lo divide `extraPlan()` fra i giorni: sono gli extra, nel colore del tema e senza orario; quelli di oggi stanno in `plan_days.extras`, separati da `items` così i widget non li mostrano. Le ore vengono da `buildSchedule()`. Se oggi è vacanza `clearToday()` tiene solo le voci fatte e mette `extras` a null: da lì il giorno si riconosce e si rifà se la vacanza si toglie. Le durate seguono i tempi veri (`utils/pace.js`): le voci fatte con una sessione conservano `real` e `base`, e dai giorni passati (`listPlanDays`) esce un ritmo per materia e tipo di nota, dopo almeno 3 voci e fra 0,6 e 1,6. In memoria `note.pace` e `minutes_done` seguono il ritmo, nel database `minutes_done` resta ai minuti della stima: salva sempre con `saveNote()`. `modules/plan/state.js` apre il piano, lo salva e segna le voci fatte: lo usano la pagina e il riquadro della Home (`home-card.js`). Le voci di teoria elencano gli argomenti del Programma, non i paragrafi della nota: `followProgram()` li ricava ogni volta dai collegamenti (`note.program`, solo in memoria), i paragrafi danno solo tempo e titolo da aprire; le spunte «so già» e lo stato all'ultimo salvataggio stanno in `plan_notes.topics`. Una nota di teoria senza argomenti nel Programma, con gli esercizi del suo capitolo, resta fuori (`note.outside`); una materia senza nessun collegamento segue ancora i paragrafi. In `utils/plan.js` leggi sempre i sotto-argomenti con `topicsOf()`. La teoria è collegata al Programma nei due sensi (`utils/plan-program.js`): ogni argomento conta secondo il suo stato (`missing`: Padroneggiato esce, Studiato è un ripasso veloce); un livello della nota diverso da `program_level`, l'ultimo letto dal Programma, vale per tutti i suoi argomenti; se un argomento del piano di oggi cambia stato, oggi si rifà da solo (`isOutdated`), e in una nota già cominciata `topicsPatch()` tiene contato il resto; un argomento senza una nota sua vale per la nota del gruppo più vicino, e una nota finita nel Piano segna «Studiato» sui suoi argomenti. Dopo una simulazione `results.js` chiede il voto (`plan_notes.result`) e rimette nel piano gli argomenti andati male (`weakPatches`). I 7 giorni dopo oggi sono salvati in `plan_days` come bozze (`draft`) solo per i widget: quando si apre il sito il giorno si fissa. Le righe di `plan_notes` le crea e le aggiorna il plugin Obsidian (`obsidian-plugin/plan-notes.js`), il sito ne cambia solo livello, difficoltà, avanzamento, `known` e `topics`. Il plugin collega anche gli argomenti del Programma senza nota alla nota di teoria più adatta (`obsidian-plugin/auto-link.js`). Script: `supabase/study_plan.sql`.

**Sessioni e Piano** — In Sessioni «Segui il Piano» avvia il timer su una voce di oggi (`modules/sessions/plan-link.js`: le voci di fila sulla stessa nota insieme, come nel Piano). `active.plan` (`modules/sessions/timer.js`) contiene i tratti con la pausa che li segue: `watchPauses()`, avviato da `main.js`, ferma il timer dopo i minuti studiati (non all'orario del Piano) in qualunque pagina, prima controlla che un widget non l'abbia già cambiato, e non lo fa ripartire da solo. Se il sito era chiuso i minuti si fermano comunque al momento della pausa e «Ho continuato a studiare» li rimette. Nel riepilogo «Segna fatto nel Piano» chiama `setItemDone()`, prima dei voti degli argomenti.

**Schema SQL** — `supabase/*.sql` sono script da eseguire a mano nell'SQL editor di Supabase (non migrazioni automatiche). Tutte le tabelle hanno `user_id uuid default auth.uid()`, RLS attiva e una policy `user_id = auth.uid()`: le insert non passano `user_id`. Le tabelle base (`academic_years`, `semesters`, `subjects`, `program_items`, `profiles`) non hanno uno script nel repo. Per vederne la struttura, usa il loro uso in `database.js` o il database reale.

**Stato nel browser** — `localStorage` contiene solo preferenze UI: colore (`sm-theme`, `data-theme` su `<html>`), stile (`sm-stile`, `data-stile`), nodi aperti del programma (`sm-open-<materia>`) e il timer della sessione in corso (`sessions.js`).

**Widget** — I widget (telefono e bacheca di Windows) leggono i dati dalla funzione Supabase `widget` (`supabase/functions/widget/index.ts`), che chiama `widget_payload()` con un token segreto di `widget_feed` (`supabase/widget_feed.sql`). Il token non va mai scritto nel repo, che è pubblico. `src/services/widget.js` registra `public/sw.js` (solo Edge su Windows, solo per il widget: nessuna cache delle pagine) e tiene allineato il timer in corso con `widget_feed.timer` nei due sensi (`pushTimer` / `pullTimer`), perché i widget del telefono possono avviarlo, metterlo in pausa e salvarlo (`widget_action()`, solo con `write_token`). I widget di Windows sono tre (esami, studio, oggi): Adaptive Card in `public/widgets/`, disegni creati in `sw.js`. `widget_feed` è fuori dal backup di proposito.

**Stili** — `src/styles/main.css` ha tutte le regole di base, le variabili CSS per i sei colori (`[data-theme=...]`) e le classi "bento" (`bento-*`). `src/styles/sobrio.css` è lo stile predefinito (`html[data-stile='sobrio']`): ridefinisce colori, riquadri, carattere (IBM Plex Sans in `src/assets/fonts/`) e menu (barra in basso fino a 1060 px, colonna a sinistra sul PC; le voci senza `tab` in `NAV_SECTIONS` stanno nella pagina `#altro`). In Impostazioni si può tornare allo stile classico (`sm-stile`), quindi ogni modifica di layout va provata in tutti e due; `liquid-glass.css` vale solo nel classico. Per i colori usa le variabili, non valori fissi. `--navbar-h` viene aggiornata da `main.js` con un `ResizeObserver`.

## Delega ai sub-agenti

Regole per Claude principale. Gli agenti in `.claude/agents/` usano Haiku e servono a ridurre i token. Questa sezione è una richiesta esplicita e permanente dell'utente di usarli: quando un compito rientra qui sotto e richiederebbe più di tre chiamate dirette, delegalo subito, senza chiedere conferma e senza iniziare prima la ricerca da solo.

- `code-reader`: ricerche circoscritte su più file. Preferiscilo a `Explore`, che usa un modello più costoso.
- `code-checker`: convenzioni del progetto che ESLint non copre, dopo modifiche a più moduli o a `database.js`. Indica i file da controllare.
- `repetitive-editor`: modifiche meccaniche e documentazione ordinaria. Indica sempre i file modificabili e la trasformazione esatta o, per la documentazione, cosa aggiornare. Se segnala altri file da toccare, decidi tu o chiedi all'utente.

Non delegare a questi agenti progettazione, debugging complesso, architettura, sicurezza e modifiche al database o alle sue query: occupatene direttamente, oppure usa un agente più capace solo se c'è un vantaggio concreto. Esegui da solo anche ciò che si risolve con un comando (lint, build, un Grep) o con poche modifiche.

- Un solo agente per problema; in parallelo solo compiti indipendenti, mai sugli stessi file.
- Nell'incarico scrivi ciò che sai già (file, righe, nomi), così l'agente non lo cerca di nuovo, e chiedi una risposta breve.
- Aspetta il risultato e non rifare la stessa ricerca. Verifica a campione, aprendo solo le due o tre righe citate da cui dipende la risposta; approfondisci solo se qualcosa non torna. Dopo `repetitive-editor` confronta `git status` e il diff con i file autorizzati.

## Note

- `.agent/workflows/` contiene il framework generico "GSD" per l'agente Antigravity, non documentazione del progetto: non serve leggerlo.
- I file pagina sono grandi (home.js ~1400 righe, timetable/statistics ~1000): leggi solo le parti che servono con `Grep`/offset invece del file intero.
