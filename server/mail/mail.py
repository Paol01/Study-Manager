#!/usr/bin/env python3
"""Legge Gmail dal mini PC, divide le mail con regole fisse e le scrive nel database di Study Manager.

Solo libreria standard. Il testo delle mail è di altri: qui viene soltanto cercato e accorciato, mai eseguito.
Le mail si spostano nel Cestino di Gmail (30 giorni per recuperarle): non c'è nessuna eliminazione definitiva.

  mail.py            resta acceso: Gmail ogni 15 minuti, le richieste del sito ogni 5 secondi
  mail.py --collega  legge da stdin indirizzo e password per le app, le prova e le salva
"""
import email
import email.policy
import imaplib
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone
from email.utils import parseaddr
from html.parser import HTMLParser

API = os.environ.get('SUPABASE_URL', 'http://127.0.0.1:8085')
KEY = os.environ.get('SUPABASE_SERVICE_ROLE_KEY', '')
USER = os.environ.get('MAIL_USER_ID', '')
LOGIN_FILE = os.path.expanduser(os.environ.get('MAIL_LOGIN_FILE', '~/study-manager/secrets/gmail.json'))

GMAIL_EVERY = 15 * 60
SITE_EVERY = 5
DAYS = 30  # quanto indietro si guarda e quanto restano le righe nel database
MAX_BYTES = 256 * 1024  # di ogni mail si scarica al massimo questo: basta per il testo
SNIPPET = 260

imaplib.Commands.setdefault('MOVE', ('SELECTED',))

# --- Testo ---


class TextOnly(HTMLParser):
    SKIP = {'style', 'script', 'head', 'title'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in self.SKIP:
            self.skip += 1

    def handle_endtag(self, tag):
        if tag in self.SKIP and self.skip:
            self.skip -= 1
        self.parts.append(' ')

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


def clean(text):
    """Una riga sola, senza i caratteri invisibili con cui le newsletter riempiono l'anteprima."""
    text = ''.join(
        ' ' if c.isspace() else c for c in text if c.isspace() or (unicodedata.category(c)[0] != 'C' and c != '\u034f')
    )
    return re.sub(r' +', ' ', text).strip()


def body_text(msg):
    plain = html = ''
    for part in msg.walk():
        kind = part.get_content_type()
        if kind not in ('text/plain', 'text/html') or part.get_content_disposition() == 'attachment':
            continue
        try:
            raw = part.get_payload(decode=True) or b''
            text = raw.decode(part.get_content_charset() or 'utf-8', 'replace')
        except (LookupError, ValueError):
            text = raw.decode('utf-8', 'replace')
        if kind == 'text/plain':
            plain = plain or clean(text)
        elif not html:
            reader = TextOnly()
            reader.feed(text)
            html = clean(''.join(reader.parts))
    return plain if len(plain) > 20 else html or plain


def header(msg, name):
    try:
        return clean(str(msg.get(name) or ''))
    except Exception:  # intestazioni scritte male
        return ''


# --- Regole ---

I = re.IGNORECASE
CODE = re.compile(r'codice di (verifica|sicurezza|accesso|conferma)|verification code|security code|one.time|\botp\b|il tuo codice|your code', I)
SECRET = re.compile(r'password|passcode|\bpin\b|username|' + CODE.pattern, I)
ALERT = re.compile(r'avvis\w* di sicurezza|security alert|(nuovo|insolito|sospett\w*) (accesso|attivit)|accesso (sospett|insolit)|new (sign|log).?in|unusual (sign|activity)', I)
MONEY = re.compile(r'(pagamento|transazione|addebito|carta).{0,60}(rifiutat|non riuscit|fallit|scadut)|sollecito|insolut|payment.{0,40}(failed|declined)|(bolletta|fattura|rata|tasse|contribut\w+).{0,40}(scad|da pagare)', I)
ORDER = re.compile(r'(ordine|order)\s*(n\b|nr|num|#|:|\d)|(ordine|pacco|spedizione|consegna|order|package).{0,40}(confermat|spedit|consegnat|in arrivo|ricevut|annullat|shipped|delivered|confirmed)|ricevuta|fattura|receipt|invoice|rimborso|refund|pagamento|payment|abbonamento.{0,80}(annullat|rinnov|confermat)|bonifico', I)
ACTION = re.compile(r'da firmare|\bfirma\b|scadenza|\bentro (il|le|e non)\b|convocazion|colloquio|appuntamento|documenti? (richiest|mancant|da )|contratto|assunzione|iscrizione|immatricolazion|\bappello\b|esito|borsa di studio|richiesta di|action required|azione richiesta|importante', I)
ROBOT = re.compile(r'no.?reply|do.?not.?reply|non.?rispondere|notif|news|info|marketing|support|team|hello|mail|service|alert|privacy|account|admin|customer|update', I)

MONTHS = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']
DUE = re.compile(
    r'(?:entro(?: e non oltre)?|scad\w*|scadenza)\W{1,3}(?:(?:il|al|del|le ore [\d:.]+ del|giorno|prevista|per|è|fissata)\W{1,2}){0,4}'
    r'(?:\w+dì\W)?(\d{1,2})(?:[/.-](\d{1,2})(?:[/.-](\d{4}|\d{2})\b)?|°?\s+(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)\w*(?:\s+(\d{4}))?)', I)


def find_due(text, received):
    """La prima scadenza scritta in italiano («entro il 15 gennaio», «scade il 15/01/2027»), se non è già passata."""
    for m in DUE.finditer(text):
        day = int(m[1])
        month = int(m[2]) if m[2] else MONTHS.index(m[4].lower()) + 1
        year = m[3] or m[5]
        try:
            if year:
                found = date(int(year) + (2000 if len(year) == 2 else 0), month, day)
            else:
                # Senza anno vale la data più vicina: a gennaio «10 dicembre» è già passato
                near = [date(received.year + n, month, day) for n in (-1, 0, 1)]
                found = min(near, key=lambda d: abs(d - received))
        except ValueError:
            continue
        if received <= found <= received + timedelta(days=400):
            return found
    return None


def find_rule(mail, rules):
    """La regola più precisa: indirizzo intero, poi il dominio più lungo; a parità quella con l'oggetto."""
    address, domain = mail['sender_email'], mail['sender_email'].rpartition('@')[2]
    subject = mail['subject'].lower()
    found = [
        r for r in rules
        if (r['sender'] == address or domain == r['sender'] or domain.endswith('.' + r['sender']))
        and r['subject'].lower() in subject
    ]
    return max(found, key=lambda r: ('@' in r['sender'], len(r['sender']), len(r['subject'])), default=None)


def classify(mail, rules):
    """(sezione, motivo). Nel cestino da sole vanno solo le mail con una regola «trash»."""
    subject, bulk, promo = mail['subject'], mail['bulk'], mail['promo']
    rule = find_rule(mail, rules)
    wanted = rule['action'] if rule else None
    due = mail['due_on']
    if mail['starred']:
        return 'important', 'Le hai messo la stella'
    if mail['warn']:
        return 'other', 'Mittente non verificato: non aprire i link'
    if wanted == 'trash':
        if ALERT.search(subject) or MONEY.search(subject) or ORDER.search(subject) or CODE.search(subject):
            return 'proposed', 'Di solito la cestino, ma parla di un ordine, un pagamento o un accesso'
        return 'trashed', 'Mittente che cestini sempre'
    if wanted == 'important':
        return 'important', 'Mittente importante'
    if CODE.search(subject):
        return 'other', 'Codice temporaneo'
    if not promo:
        if ALERT.search(subject):
            return 'important', 'Sicurezza di un account'
        if MONEY.search(subject):
            return 'important', 'Riguarda un pagamento'
        if not bulk and ACTION.search(subject):
            return 'important', 'Ti chiede di fare qualcosa'
        if not bulk and due:
            return 'important', 'Ha una scadenza'
    if not bulk and mail['person'] and (mail['known'] or mail['gm_important']):
        return 'important', 'Persona a cui hai già scritto' if mail['known'] else 'Ti ha scritto una persona'
    if wanted == 'keep':
        return 'other', 'Mittente che tieni sempre'
    if ORDER.search(subject):
        return 'other', 'Ordini e pagamenti'
    if promo:
        return 'proposed', 'Pubblicità'
    if bulk:
        return 'proposed', 'Newsletter o avviso automatico'
    return 'other', 'Da una persona' if mail['person'] else ''


def read_mail(raw, received, starred=False, promo=False, gm_important=False):
    msg = email.message_from_bytes(raw, policy=email.policy.compat32)
    decoded = email.message_from_bytes(raw, policy=email.policy.default)
    name, address = parseaddr(header(decoded, 'From'))
    address = address.lower()
    subject = header(decoded, 'Subject')[:300]
    text = body_text(msg)
    bulk = bool(
        promo or msg.get('List-Unsubscribe') or msg.get('List-Id')
        or str(msg.get('Precedence') or '').strip().lower() in ('bulk', 'list', 'junk')
    )
    # La prima intestazione la scrive Gmail: quelle sotto potrebbero venire dal mittente
    checks = str(msg.get('Authentication-Results') or '')
    local = address.partition('@')[0]
    secret = SECRET.search(subject + ' ' + text)
    if CODE.search(subject):
        subject = re.sub(r'\d{4,8}', '••••', subject)
    due = find_due(subject + ' . ' + text[:4000], received.astimezone().date())
    return {
        'sender_name': (name or address)[:120],
        'sender_email': address[:200],
        'subject': subject or '(senza oggetto)',
        'snippet': '' if secret else text[:SNIPPET],
        'received_at': received.isoformat(),
        'due_on': None if bulk or not due else due.isoformat(),
        'warn': bool(re.search(r'\bdmarc=fail', checks, I)),
        'bulk': bulk,
        'promo': promo,
        'starred': starred,
        'gm_important': gm_important,
        'person': not bulk and not ROBOT.search(local) and 'Auto-Submitted' not in msg,
        'known': False,
    }


# --- Database ---


class Database:
    def call(self, method, path, body=None, prefer='return=minimal'):
        req = urllib.request.Request(
            f'{API}/rest/v1/{path}', method=method,
            data=None if body is None else json.dumps(body).encode(),
            headers={'apikey': KEY, 'Authorization': f'Bearer {KEY}', 'Content-Type': 'application/json', 'Prefer': prefer},
        )
        with urllib.request.urlopen(req, timeout=30) as res:
            data = res.read()
        return json.loads(data) if data else None

    def rows(self, table, query):
        out = []
        while True:  # PostgREST dà al massimo 1000 righe per volta
            page = self.call('GET', f'{table}?user_id=eq.{USER}&{query}&limit=1000&offset={len(out)}')
            out += page
            if len(page) < 1000:
                return out

    def add_message(self, row):
        self.call('POST', 'mail_messages?on_conflict=user_id,gm_id', {**row, 'user_id': USER}, 'resolution=ignore-duplicates,return=minimal')

    def patch(self, gm_id, patch):
        self.call('PATCH', f'mail_messages?user_id=eq.{USER}&gm_id=eq.{gm_id}', patch)

    def delete(self, query):
        self.call('DELETE', f'mail_messages?user_id=eq.{USER}&{query}')

    def state(self, **patch):
        self.call('POST', 'mail_state?on_conflict=user_id', {'user_id': USER, **patch}, 'resolution=merge-duplicates,return=minimal')


# --- Gmail ---


class Gmail:
    def __init__(self, login):
        self.im = imaplib.IMAP4_SSL('imap.gmail.com', 993, timeout=60)
        self.im.login(login['address'], login['password'])
        self.folders = {}
        for line in self.ok(self.im.list()):
            # I nomi delle cartelle cambiano con la lingua di Gmail: valgono le etichette speciali
            m = re.match(rb'\(([^)]*)\) "[^"]*" (.+)$', line or b'')
            for flag in re.findall(rb'\\(Trash|Sent|All)\b', m[1] if m else b''):
                self.folders[flag.decode()] = m[2].decode()

    @staticmethod
    def ok(reply):
        if reply[0] != 'OK':
            raise imaplib.IMAP4.error(f'Gmail ha risposto {reply[0]}')
        return reply[1]

    def close(self):
        try:
            self.im.logout()
        except (OSError, imaplib.IMAP4.error):
            pass

    def open(self, folder, readonly=False):
        self.ok(self.im.select(folder, readonly=readonly))

    def search(self, *criteria):
        return (self.ok(self.im.uid('SEARCH', *criteria))[0] or b'').split()

    def raw(self, query):
        return set(self.search('X-GM-RAW', f'"{query}"'))

    def ids(self, uids):
        """{uid: numero della mail}"""
        out = {}
        uids = list(uids)
        for i in range(0, len(uids), 200):
            for line in self.ok(self.im.uid('FETCH', b','.join(uids[i:i + 200]).decode(), '(X-GM-MSGID)')):
                gm, uid = re.search(rb'X-GM-MSGID (\d+)', line or b''), re.search(rb'UID (\d+)', line or b'')
                if gm and uid:
                    out[uid[1]] = gm[1].decode()
        return out

    def fetch(self, uid):
        """PEEK: la mail resta da leggere."""
        data = self.ok(self.im.uid('FETCH', uid.decode(), f'(FLAGS INTERNALDATE BODY.PEEK[]<0.{MAX_BYTES}>)'))
        raw = next((p[1] for p in data if isinstance(p, tuple)), None)
        if raw is None:
            return None
        info = b' '.join(p[0] if isinstance(p, tuple) else p for p in data if p)
        when = imaplib.Internaldate2tuple(info)
        received = datetime.fromtimestamp(time.mktime(when), timezone.utc) if when else datetime.now(timezone.utc)
        return raw, received, b'\\Flagged' in info

    def wrote_to(self, address):
        return bool(self.search('TO', '"' + re.sub(r'["\\\r\n]', '', address) + '"'))

    def move(self, gm_id, sources, target):
        """Sposta una mail; False se non c'è più."""
        for folder in sources:
            self.open(folder)
            uids = self.search('X-GM-MSGID', gm_id)
            if uids:
                self.ok(self.im.uid('MOVE', uids[0].decode(), target))
                return True
        return False

    def trash(self, gm_id):
        return self.move(gm_id, ['INBOX', self.folders['All']], self.folders['Trash'])

    def restore(self, gm_id):
        return self.move(gm_id, [self.folders['Trash']], 'INBOX')


# --- Giro ---


def now():
    return datetime.now(timezone.utc)


def sync(gmail, db):
    """Mail nuove, cestino automatico e allineamento con quello che si fa direttamente in Gmail."""
    rules = db.rows('mail_rules', 'select=sender,subject,action')
    known = {r['gm_id']: r for r in db.rows('mail_messages', 'select=gm_id,section,trashed_at&order=id')}
    window = f'newer_than:{DAYS}d'
    gmail.open('INBOX', readonly=True)
    inbox = gmail.ids(gmail.raw(window))
    promo, important = gmail.raw(f'category:promotions {window}'), gmail.raw(f'is:important {window}')

    fresh = []
    for uid, gm_id in inbox.items():
        if gm_id in known:
            continue
        found = gmail.fetch(uid)
        if found:
            raw, received, starred = found
            fresh.append((gm_id, read_mail(raw, received, starred, uid in promo, uid in important)))

    people = {m['sender_email'] for _, m in fresh if m['person'] and m['sender_email']}
    if people and 'Sent' in gmail.folders:
        gmail.open(gmail.folders['Sent'], readonly=True)
        people = {a for a in people if a.isascii() and gmail.wrote_to(a)}
        for _, m in fresh:
            m['known'] = m['sender_email'] in people

    columns = ('sender_name', 'sender_email', 'subject', 'snippet', 'received_at', 'due_on', 'warn')
    for gm_id, mail in fresh:
        section, reason = classify(mail, rules)
        row = {k: mail[k] for k in columns} | {'gm_id': gm_id, 'section': section, 'reason': reason}
        if section == 'trashed':
            # Prima la riga, poi lo spostamento: una mail cestinata si vede sempre nel sito
            db.add_message(row | {'section': 'proposed', 'action': 'trash'})
        else:
            db.add_message(row)

    # Quello che è cambiato in Gmail: recuperata a mano, oppure archiviata o eliminata a mano
    here = set(inbox.values())
    for gm_id, row in known.items():
        if row['section'] == 'trashed' and gm_id in here:
            db.patch(gm_id, {'section': 'other', 'reason': 'Recuperata', 'kept': True, 'trashed_at': None, 'action': None})
        elif row['section'] != 'trashed' and gm_id not in here:
            db.delete(f'gm_id=eq.{gm_id}&section=neq.trashed')

    old = urllib.parse.quote((now() - timedelta(days=DAYS)).isoformat())
    db.delete(f'section=neq.trashed&received_at=lt.{old}')
    db.delete(f'section=eq.trashed&trashed_at=lt.{old}')


def run_actions(gmail, db, rows):
    for row in rows:
        gm_id = row['gm_id']
        if row['action'] == 'trash':
            if gmail.trash(gm_id):
                db.patch(gm_id, {'section': 'trashed', 'action': None, 'trashed_at': now().isoformat()})
            else:
                db.delete(f'gm_id=eq.{gm_id}')
        elif gmail.restore(gm_id):
            db.patch(gm_id, {'section': 'other', 'reason': 'Recuperata', 'kept': True, 'action': None, 'trashed_at': None})
        else:
            db.delete(f'gm_id=eq.{gm_id}')  # non è più nel cestino


def waiting(db):
    return db.rows('mail_messages', 'action=not.is.null&select=gm_id,action&order=id')


def read_login():
    try:
        with open(LOGIN_FILE, encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        return None


def turn(db, login, full):
    gmail = Gmail(login)
    try:
        if full:
            sync(gmail, db)
        run_actions(gmail, db, waiting(db))
    finally:
        gmail.close()


def explain(err):
    if isinstance(err, imaplib.IMAP4.error) and re.search(r'AUTHENTICATIONFAILED|Invalid credentials|Application-specific', str(err), I):
        return 'Gmail non accetta più la password per le app: va ricollegato.'
    return 'Gmail non risponde: riprovo da solo.'


def main():
    db, last, wait_until, failures = Database(), 0.0, 0.0, 0
    while True:
        try:
            login = read_login()
            if not login:
                db.state(connected=False, error=None, refresh=False)
                time.sleep(30)
                last = 0
                continue
            state = db.rows('mail_state', 'select=refresh')
            asked = bool(state and state[0]['refresh'])
            full = asked or time.time() - last >= GMAIL_EVERY
            if time.time() >= wait_until and (full or waiting(db)):
                try:
                    turn(db, login, full)
                    failures = 0
                    if full:
                        last = time.time()
                        db.state(connected=True, error=None, refresh=False, checked_at=now().isoformat())
                        print('controllo fatto', flush=True)
                except (OSError, imaplib.IMAP4.error, KeyError) as err:
                    if isinstance(err, urllib.error.URLError):
                        raise
                    # Con gli errori si aspetta sempre di più, fino a un'ora: Gmail blocca chi insiste
                    failures += 1
                    wait_until = time.time() + min(3600, 60 * 2 ** failures)
                    db.state(connected=True, error=explain(err), refresh=False)
                    print('errore Gmail:', type(err).__name__, flush=True)
        except (OSError, ValueError) as err:  # database non raggiungibile
            print('errore database:', type(err).__name__, getattr(err, 'code', ''), flush=True)
            time.sleep(30)
        time.sleep(SITE_EVERY)


def connect():
    address, password = sys.stdin.readline().strip().lower(), re.sub(r'\s', '', sys.stdin.readline())
    if '@' not in address or not password:
        sys.exit('Mancano indirizzo o password.')
    login = {'address': address, 'password': password}
    try:
        gmail = Gmail(login)
    except imaplib.IMAP4.error:
        sys.exit('Gmail non ha accettato questi dati.')
    except OSError:
        sys.exit('Gmail non risponde, riprova fra poco.')
    missing = {'Trash', 'All', 'Sent'} - set(gmail.folders)
    gmail.close()
    if missing:
        sys.exit('In Gmail mancano delle cartelle: Impostazioni > Etichette > «Mostra in IMAP» per Cestino, Tutti i messaggi e Inviati.')
    with open(os.open(LOGIN_FILE, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), 'w', encoding='utf-8') as f:
        json.dump(login, f)
    print('COLLEGATO')


if __name__ == '__main__':
    connect() if sys.argv[1:] == ['--collega'] else main()
