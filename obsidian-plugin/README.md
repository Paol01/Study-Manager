# Plugin Obsidian "Study Manager"

Collega le note del vault agli argomenti del programma (colonna `program_items.obsidian_path`).
Non fa parte del sito: Vite e il deploy non lo toccano.

- `npm install && npm run build` crea `dist/main.js` e `dist/manifest.json`.
- Copia i due file in `<vault>/.obsidian/plugins/study-manager-bridge/` e attiva il plugin.
- Accesso con email e password dell'account del sito (Impostazioni → Study Manager).
  La password non viene salvata: il plugin tiene solo la sessione di Supabase nel suo `data.json`.

Comandi (Ctrl+P):
- **Collega questa nota a un argomento**: scegli l'argomento, il sito mostrerà l'icona ◆ per aprirla.
- **Scollega questa nota**
- **Apri l'argomento su Study Manager**
- **Aggiorna i dati da Study Manager**

Se rinomini o sposti una nota collegata, il plugin aggiorna da solo il percorso sul sito.
