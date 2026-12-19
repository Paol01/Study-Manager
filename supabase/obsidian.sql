-- Collegamento fra argomenti del programma e note del vault Obsidian.
-- obsidian_path: percorso della nota nel vault (es. '1.0 Teoria/1.8 Puntatori.md').
-- Vuoto = nessuna nota collegata: il sito non mostra l'icona.
alter table public.program_items add column if not exists obsidian_path text;
