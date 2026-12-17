---
name: verifica
description: Verifica una modifica a Study Manager con lint, build e controllo nel browser della sola pagina toccata. Da usare dopo aver modificato codice in src/ o quando si chiede di controllare che tutto funzioni.
---

1. Esegui `npm run -s lint && npm run -s build -- --logLevel warn`. Senza errori non stampa quasi nulla. Correggi solo i problemi causati dalla modifica e segnala gli altri.
2. Se è cambiato qualcosa di visibile o di interattivo, avvia il server di sviluppo e apri solo la pagina toccata: `http://localhost:5173/Study-Manager/#<rotta>`.
   - Guarda prima gli errori in console, poi il testo della pagina. Fai uno screenshot solo per modifiche grafiche.
   - Se compare il login, chiedi all'utente di accedere: non inserire credenziali.
   - L'app usa il database reale: non creare, modificare o eliminare dati senza il consenso dell'utente.
3. Ferma il server, se l'hai avviato tu.
4. Riferisci in poche righe cosa hai controllato e cosa no.

Non eseguire mai `npm run deploy`: pubblica il sito.
