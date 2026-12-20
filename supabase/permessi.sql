-- Permessi minimi dei ruoli pubblici (applicato il 20/12/2026, da eseguire a mano nell'SQL editor).
-- Le policy RLS proteggono già i dati; questi permessi non servono al sito e TRUNCATE
-- ignorerebbe le policy, quindi si tolgono. Si può rieseguire senza problemi.
revoke truncate, trigger, references on all tables in schema public from anon;
revoke truncate, trigger on all tables in schema public from authenticated;
-- Anche per le tabelle create in futuro
alter default privileges for role postgres in schema public revoke truncate, trigger, references on tables from anon;
alter default privileges for role postgres in schema public revoke truncate, trigger on tables from authenticated;
