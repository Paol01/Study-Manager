# Plugin Obsidian "Study Manager"

Collega note (`.md`) e cheatsheet (`.pdf` e `.md`) del vault agli argomenti del programma di Study Manager (`program_items.obsidian_path` e `program_notes`).
Non fa parte del sito: Vite e il deploy non lo toccano.

- `npm install && npm run build` crea `dist/main.js` e `dist/manifest.json`.
- Copia i due file in `<vault>/.obsidian/plugins/study-manager-bridge/` e attiva il plugin.
- Accesso con email e password dell'account del sito (Impostazioni → Study Manager).
  La password non viene salvata: il plugin tiene solo la sessione di Supabase nel suo `data.json`.

Comandi (`Ctrl+P`):
- **Collega questa nota a un argomento** (solo `.md`): imposta la nota principale dell'argomento (`program_items.obsidian_path`, icona ◆).
- **Collega questo file come nota o cheatsheet** (`.md` o `.pdf`): aggiunge un collegamento in `program_notes` (`cheatsheet` per i `.pdf`, `nota` per i `.md`, senza duplicati).
- **Scollega questa nota** (`.md` o `.pdf`): rimuove il file sia da `program_items.obsidian_path` sia da `program_notes`.
- **Apri l'argomento su Study Manager** (`.md` o `.pdf`): apre la materia collegata sul sito (cerca sia in `obsidian_path` sia in `program_notes`; se collegato in più posti apre il primo e avvisa).
- **Aggiorna i dati da Study Manager**: ricarica materie e argomenti.
- **Controlla i collegamenti rotti**: verifica che tutti i file collegati in `program_items.obsidian_path` e `program_notes.vault_path` esistano ancora nel vault. Mostra i mancanti raggruppati per materia (argomento, tipo e percorso); se trova un unico file con lo stesso nome in un'altra cartella (es. spostato o rinominato fuori da Obsidian), propone il pulsante **Usa questo** per aggiornare il percorso sul sito, oppure permette di rimuovere il collegamento con **Scollega** (previa conferma).

Se rinomini o sposti una nota, un PDF o un'intera cartella, il plugin aggiorna da solo i percorsi sul sito (in un colpo solo per le cartelle, senza aggiornamenti doppi sui singoli file).
