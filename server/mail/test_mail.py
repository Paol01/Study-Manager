"""Prove delle regole con mail inventate: python -m unittest server/mail/test_mail.py"""
import os
import sys
import unittest
from datetime import date, datetime, timezone

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mail as m  # noqa: E402

WHEN = datetime(2027, 1, 2, 9, 0, tzinfo=timezone.utc)
RULES = [
    {'sender': 'offerte.negozio.test', 'subject': '', 'action': 'trash'},
    {'sender': 'avvisi@annunci.test', 'subject': 'annunci', 'action': 'trash'},
    {'sender': 'giornale.test', 'subject': '', 'action': 'keep'},
    {'sender': 'ateneo.test', 'subject': '', 'action': 'important'},
]


def make(sender, subject, body='Testo della mail di prova, abbastanza lungo.', headers='', **flags):
    raw = f'From: {sender}\r\nSubject: {subject}\r\n{headers}Content-Type: text/plain; charset=utf-8\r\n\r\n{body}'
    return m.read_mail(raw.encode(), WHEN, **flags)


UNSUB = 'List-Unsubscribe: <https://x.test>\r\n'


class Rules(unittest.TestCase):
    def check(self, section, mail):
        got = m.classify(mail, RULES)
        self.assertEqual(got[0], section, f"{mail['subject']}: {got}")

    def test_trash(self):
        self.check('trashed', make('Negozio <a1@offerte.negozio.test>', 'Che fortuna! Un regalo'))
        self.check('trashed', make('avvisi@annunci.test', 'ELETTRONICA ha 10 nuovi annunci per te', headers=UNSUB))
        # coupon «in scadenza»: resta pubblicità
        self.check('trashed', make('b@offerte.negozio.test', 'I coupon sono in scadenza!', headers=UNSUB, promo=True))

    def test_trash_never(self):
        self.check('proposed', make('a@offerte.negozio.test', 'Il tuo ordine 12345 è stato spedito'))
        self.check('proposed', make('a@offerte.negozio.test', 'Pagamento rifiutato'))
        self.check('important', make('a@offerte.negozio.test', 'Sconti', starred=True))
        self.check('other', make('avvisi@annunci.test', 'Hai un nuovo messaggio'))
        # un dominio che finisce uguale non è lo stesso mittente
        self.check('other', make('a@finteofferte.negozio.test.altro.test', 'Ciao'))
        self.check('other', make('a@xofferte.negozio.test', 'Ciao'))

    def test_important(self):
        self.check('important', make('noreply@lavoro.test', 'Documento da firmare'))
        self.check('important', make('no-reply@accounts.test', 'Avviso di sicurezza'))
        self.check('important', make('noreply@negozio.test', "Pagamento dell'abbonamento a Lingue rifiutato"))
        self.check('important', make('segreteria@mail.ateneo.test', 'Avviso agli studenti', headers=UNSUB))
        self.check('important', make('noreply@ente.test', 'Comunicazione', 'Rispondi entro il 15 gennaio, grazie.'))
        self.check('important', make('Anna Rossi <anna.rossi@posta.test>', 'Ciao', gm_important=True))

    def test_proposed_and_other(self):
        self.check('proposed', make('x@sito.test', 'Novità di gennaio', headers=UNSUB))
        self.check('proposed', make('x@sito.test', 'Ultima occasione', promo=True))
        self.check('other', make('mail@giornale.test', 'La nuova generazione', headers=UNSUB))
        self.check('other', make('noreply@negozio.test', 'Il tuo ordine 99 è confermato', headers=UNSUB))

    def test_forged(self):
        mail = make('segreteria@ateneo.test', 'Scadenza tasse', headers='Authentication-Results: mx.google.com; dkim=none; dmarc=fail (p=NONE)\r\n')
        self.assertTrue(mail['warn'])
        self.check('other', mail)

    def test_secrets(self):
        mail = make('noreply@sito.test', 'Codice di verifica 558392', 'Il codice è 558392')
        self.assertNotIn('558392', mail['subject'] + mail['snippet'])
        self.assertEqual(make('a@b.test', 'Benvenuto', 'Username: io Password: segreta1')['snippet'], '')


class Text(unittest.TestCase):
    def test_due(self):
        day = date(2027, 1, 2)
        for text, want in [
            ('da consegnare entro il 15 gennaio', date(2027, 1, 15)),
            ('entro e non oltre il 3/2/2027', date(2027, 2, 3)),
            ('Scadenza: 31.01.27', date(2027, 1, 31)),
            ('scade venerdì 8 gennaio 2027', date(2027, 1, 8)),
            ('scadeva il 10 dicembre', None),
            ('entro 5 giorni', None),
            ('entro il 45 gennaio', None),
        ]:
            self.assertEqual(m.find_due(text, day), want, text)

    def test_html(self):
        raw = 'From: a@b.test\r\nSubject: =?utf-8?q?Perch=C3=A9?=\r\nContent-Type: text/html; charset=utf-8\r\n\r\n<style>p{}</style><p>Ciao\u034f \u200b<b>mondo</b></p><script>x()</script>'
        got = m.read_mail(raw.encode(), WHEN)
        self.assertEqual((got['subject'], got['snippet']), ('Perché', 'Ciao mondo'))

    def test_broken(self):
        for raw in (b'', b'\xff\xfe\x00', b'From: \xe8 <\xff@x>\r\nSubject: =?bad?b?!!?=\r\nContent-Type: text/plain; charset=boh\r\nContent-Transfer-Encoding: base64\r\n\r\nabc'):
            m.classify(m.read_mail(raw, WHEN), RULES)


class FakeDb:
    def __init__(self, rows=()):
        self.messages = {r['gm_id']: r for r in rows}

    def rows(self, table, query):
        if table == 'mail_rules':
            return RULES
        return [r for r in self.messages.values() if 'action=not' not in query or r.get('action')]

    def add_message(self, row):
        self.messages.setdefault(row['gm_id'], dict(row))

    def patch(self, gm_id, patch):
        self.messages[gm_id].update(patch)

    def delete(self, query):
        if query.startswith('gm_id=eq.'):
            self.messages.pop(query[9:].split('&')[0])


class FakeGmail:
    folders = {'Sent': 's'}

    def __init__(self, inbox, bin_=()):
        self.inbox, self.bin = dict(inbox), dict(bin_)

    def open(self, *a, **k): pass
    def raw(self, query): return set() if ':' in query.split()[0] and 'newer' not in query.split()[0] else set(self.inbox)
    def ids(self, uids): return {u: u for u in uids}
    def fetch(self, uid): return self.inbox[uid], WHEN, False
    def wrote_to(self, a): return False

    def trash(self, gm):
        if gm not in self.inbox:
            return False
        self.bin[gm] = self.inbox.pop(gm)
        return True

    def restore(self, gm):
        if gm not in self.bin:
            return False
        self.inbox[gm] = self.bin.pop(gm)
        return True


class Turn(unittest.TestCase):
    def go(self, gmail, db):
        m.sync(gmail, db)
        m.run_actions(gmail, db, m.waiting(db))

    def test_turn(self):
        ad = b'From: a@offerte.negozio.test\r\nSubject: Sconti\r\n\r\nx'
        gmail, db = FakeGmail({'1': ad, '2': b'From: noreply@l.test\r\nSubject: Documento da firmare\r\n\r\nx'}), FakeDb()
        self.go(gmail, db)
        self.assertEqual((list(gmail.inbox), list(gmail.bin)), (['2'], ['1']))
        self.assertEqual((db.messages['1']['section'], db.messages['2']['section']), ('trashed', 'important'))
        # recuperata dal sito: torna in arrivo e non viene più ricestinata
        db.messages['1']['action'] = 'restore'
        self.go(gmail, db)
        self.go(gmail, db)
        self.assertIn('1', gmail.inbox)
        self.assertEqual(db.messages['1']['section'], 'other')
        # recuperata direttamente in Gmail
        db.messages['1'].update(action='trash')
        self.go(gmail, db)
        gmail.restore('1')
        self.go(gmail, db)
        self.assertIn('1', gmail.inbox)
        # archiviata in Gmail: sparisce dal sito
        gmail.inbox.pop('2')
        self.go(gmail, db)
        self.assertNotIn('2', db.messages)


if __name__ == '__main__':
    unittest.main()
