// Drammen Gençliği Futbol Kulübü – påmeldings-API (Cloudflare Pages Functions + D1)

import { SESSIONS } from '../../config/schedule.js';

const MAX = 20;                       // plasser i troppen
const OFFER_MS = 3 * 3600e3;          // svarfrist på tilbud om plass (vanlig): 3 timer
const OFFER_MS_FRIDAY = 45 * 60e3;    // svarfrist på selve fredagen: 45 minutter

const SCHEMA = `CREATE TABLE IF NOT EXISTS entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  week TEXT NOT NULL,
  name TEXT NOT NULL,
  paid INTEGER NOT NULL DEFAULT 0,
  email TEXT,
  lang TEXT NOT NULL DEFAULT 'tr',
  token TEXT NOT NULL,
  status TEXT NOT NULL,
  out_reason TEXT,
  created_at INTEGER NOT NULL,
  offer_expires INTEGER
)`;
let schemaReady = false;

// ---------- tid (Europe/Oslo) ----------
function osloParts(ms) {
  const f = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Oslo', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23', weekday: 'short',
  });
  const o = {};
  for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value;
  const wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday];
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour, min: +o.minute, wd };
}
function osloToUtc(y, m, d, h, min) {
  const guess = Date.UTC(y, m - 1, d, h, min);
  const p = osloParts(guess);
  return guess - (Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - guess);
}
// Neste spilledag fra config/schedule.js. Listen bytter kl. 22:00 på spilledagen.
// Returnerer null når sesongen er over.
function currentWeek(now) {
  const key = [...SESSIONS].sort().find(k => {
    const [y, m, d] = k.split('-').map(Number);
    return now < osloToUtc(y, m, d, 22, 0);
  });
  if (!key) return null;
  const [y, m, d] = key.split('-').map(Number);
  return {
    key,
    dayStart: osloToUtc(y, m, d, 0, 0),
    deadline: osloToUtc(y, m, d, 16, 0),
    offerCutoff: osloToUtc(y, m, d, 19, 15),
    meet: osloToUtc(y, m, d, 19, 45),
    start: osloToUtc(y, m, d, 20, 0),
  };
}

// ---------- hjelpere ----------
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const fail = (code, status = 400) => json({ error: code }, status);
const order = (a, b) => (b.paid - a.paid) || (a.created_at - b.created_at) || (a.id - b.id);

async function rowsFor(env, week) {
  const r = await env.DB.prepare('SELECT * FROM entries WHERE week = ?').bind(week).all();
  return r.results;
}
const setStatus = (env, id, status, reason = null, expires = null) =>
  env.DB.prepare('UPDATE entries SET status = ?, out_reason = ?, offer_expires = ?, out_at = ? WHERE id = ?')
    .bind(status, reason, expires, status === 'out' ? Date.now() : null, id).run();

// Utløpte tilbud går videre, og ledige plasser tilbys nestemann på ventelisten.
async function settle(env, wk, now, mails) {
  const exp = await env.DB.prepare("SELECT * FROM entries WHERE week = ? AND status = 'offered' AND offer_expires < ?")
    .bind(wk.key, now).all();
  for (const e of exp.results) {
    await setStatus(env, e.id, 'out', 'expired');
    mails.push({ kind: 'expired', e });
  }
  await fill(env, wk, now, mails);
}
async function fill(env, wk, now, mails) {
  if (now >= wk.offerCutoff) return;
  const rows = await rowsFor(env, wk.key);
  let taken = rows.filter(r => r.status === 'going' || r.status === 'offered').length;
  const waiting = rows.filter(r => r.status === 'waiting').sort(order);
  const win = now >= wk.dayStart ? OFFER_MS_FRIDAY : OFFER_MS;
  const expires = Math.min(now + win, wk.offerCutoff);
  for (const w of waiting) {
    if (taken >= MAX) break;
    await setStatus(env, w.id, 'offered', null, expires);
    mails.push({ kind: 'offer', e: { ...w, offer_expires: expires } });
    taken++;
  }
}

// ---------- e-post (valgfritt, via Brevo) ----------
const T = {
  tr: {
    offerSubj: '⚽ Kadroda yer açıldı!',
    offer: (e, until, acc, dec) => `<p>Merhaba ${esc(e.name)},</p><p>Cuma maçı için kadroda yer açıldı. Lütfen <b>${until}</b> saatine kadar cevap ver, yoksa yer sıradaki kişiye geçer.</p><p><a href="${acc}">✅ Kabul et</a> &nbsp; <a href="${dec}">❌ Reddet</a></p>`,
    bumpedSubj: 'Yedek listeye alındın',
    bumped: (e, site) => `<p>Merhaba ${esc(e.name)},</p><p>Aidatını ödemiş biri kayıt oldu, bu yüzden yedek listenin başına alındın. Yer açılırsa sana haber vereceğiz.</p><p><a href="${site}">Listeyi gör</a></p>`,
    expiredSubj: 'Yer teklifinin süresi doldu',
    expired: (e, site) => `<p>Merhaba ${esc(e.name)},</p><p>Zamanında cevap gelmediği için yer sıradaki kişiye verildi.</p><p><a href="${site}">Listeyi gör</a></p>`,
    locale: 'tr-TR',
  },
  no: {
    offerSubj: '⚽ Det har blitt ledig plass!',
    offer: (e, until, acc, dec) => `<p>Hei ${esc(e.name)},</p><p>Det har blitt ledig plass på fredagsfotballen. Svar innen <b>${until}</b>, ellers går plassen videre til nestemann.</p><p><a href="${acc}">✅ Takk ja</a> &nbsp; <a href="${dec}">❌ Takk nei</a></p>`,
    bumpedSubj: 'Du er flyttet til ventelisten',
    bumped: (e, site) => `<p>Hei ${esc(e.name)},</p><p>En som har betalt årsavgift meldte seg på, så du er flyttet øverst på ventelisten. Vi sier fra hvis det blir ledig plass.</p><p><a href="${site}">Se listen</a></p>`,
    expiredSubj: 'Tilbudet om plass har gått ut',
    expired: (e, site) => `<p>Hei ${esc(e.name)},</p><p>Du svarte ikke i tide, så plassen gikk videre til nestemann.</p><p><a href="${site}">Se listen</a></p>`,
    locale: 'nb-NO',
  },
};
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

// Sender én e-post. Gmail (Google Apps Script) brukes hvis det er satt opp, ellers Brevo.
async function sendOne(env, to, toName, subject, html) {
  try {
    if (env.GMAIL_SCRIPT_URL && env.GMAIL_SCRIPT_SECRET) {
      const r = await fetch(env.GMAIL_SCRIPT_URL, {
        method: 'POST',
        headers: { 'content-type': 'text/plain' },
        body: JSON.stringify({ secret: env.GMAIL_SCRIPT_SECRET, to, subject, html, name: env.MAIL_FROM_NAME || 'DGFK' }),
      });
      const out = await r.json().catch(() => ({}));
      return { ok: !!out.ok, error: out.error || (r.ok ? null : 'http_' + r.status) };
    }
    if (env.BREVO_API_KEY && env.MAIL_FROM) {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json' },
        body: JSON.stringify({
          sender: { name: env.MAIL_FROM_NAME || 'DGFK', email: env.MAIL_FROM },
          to: [{ email: to, name: toName }],
          subject, htmlContent: html,
        }),
      });
      return { ok: r.ok, error: r.ok ? null : 'http_' + r.status };
    }
    return { ok: false, error: 'not_configured' };
  } catch (err) {
    console.log('mail error', err);
    return { ok: false, error: 'exception' };
  }
}

async function sendMails(env, origin, mails) {
  for (const { kind, e } of mails) {
    if (!e.email) continue;
    const t = T[e.lang] || T.tr;
    const link = (a) => `${origin}/?a=${a}&id=${e.id}&t=${e.token}`;
    let subject, html;
    if (kind === 'offer') {
      const until = new Intl.DateTimeFormat(t.locale, { timeZone: 'Europe/Oslo', weekday: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(e.offer_expires));
      subject = t.offerSubj; html = t.offer(e, until, link('accept'), link('decline'));
    } else if (kind === 'bumped') {
      subject = t.bumpedSubj; html = t.bumped(e, origin);
    } else {
      subject = t.expiredSubj; html = t.expired(e, origin);
    }
    await sendOne(env, e.email, e.name, subject, html);
  }
}

// ---------- ruter ----------
export async function onRequest(ctx) {
  const { request, env } = ctx;
  if (!env.DB) return fail('no_database', 500);
  if (!schemaReady) {
    await env.DB.prepare(SCHEMA).run();
    try { await env.DB.prepare('ALTER TABLE entries ADD COLUMN out_at INTEGER').run(); } catch (_) { /* finnes allerede */ }
    schemaReady = true;
  }

  const url = new URL(request.url);
  const route = (ctx.params.path || []).join('/');
  // Kun for lokal testing: ALLOW_TEST_TIME=1 lar X-Test-Now overstyre klokka.
  const now = env.ALLOW_TEST_TIME && request.headers.get('x-test-now') ? Number(request.headers.get('x-test-now')) : Date.now();
  const wk = currentWeek(now);
  if (!wk) {
    if (request.method === 'GET') return json({ seasonOver: true, season: [...SESSIONS].sort(), max: MAX, squad: [], waiting: [], open: false });
    return fail('season_over');
  }
  const mails = [];
  const body = request.method === 'POST' ? await request.json().catch(() => ({})) : {};

  await settle(env, wk, now, mails);
  let res;

  const findEntry = async (id) => {
    const e = await env.DB.prepare('SELECT * FROM entries WHERE id = ?').bind(Number(id) || 0).first();
    return e && e.week === wk.key ? e : null;
  };

  switch (`${request.method} ${route}`) {
    case 'GET state':
    case 'GET tick':
      break;

    case 'POST signup': {
      if (now >= wk.deadline) { res = fail('closed'); break; }
      const name = String(body.name || '').replace(/\s+/g, ' ').trim();
      if (name.length < 2 || name.length > 40) { res = fail('bad_name'); break; }
      const email = String(body.email || '').trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { res = fail('bad_email'); break; }
      const paid = body.paid ? 1 : 0;
      const lang = body.lang === 'no' ? 'no' : 'tr';
      const rows = await rowsFor(env, wk.key);
      const active = rows.filter(r => r.status !== 'out');
      if (active.some(r => r.name.toLocaleLowerCase('tr') === name.toLocaleLowerCase('tr'))) { res = fail('duplicate'); break; }

      const taken = active.filter(r => r.status === 'going' || r.status === 'offered').length;
      let status = 'waiting';
      if (taken < MAX) status = 'going';
      else if (paid) {
        // Betalt spiller tar plassen til den sist påmeldte som ikke har betalt.
        const victim = active.filter(r => r.status === 'going' && !r.paid).sort((a, b) => b.created_at - a.created_at || b.id - a.id)[0];
        if (victim) {
          await setStatus(env, victim.id, 'waiting');
          mails.push({ kind: 'bumped', e: victim });
          status = 'going';
        }
      }
      const token = crypto.randomUUID();
      const r = await env.DB.prepare('INSERT INTO entries (week, name, paid, email, lang, token, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(wk.key, name, paid, email || null, lang, token, status, now).run();
      res = { id: r.meta.last_row_id, token, status };
      break;
    }

    case 'POST withdraw': {
      if (now >= wk.start) { res = fail('started'); break; }
      // Tillitsbasert: alle kan melde av alle. Det logges og vises hvem som er meldt av og når.
      const e = await findEntry(body.id);
      if (!e || e.status === 'out') { res = fail('not_found', 404); break; }
      const self = !!body.token && body.token === e.token;
      await setStatus(env, e.id, 'out', e.status === 'offered' ? 'declined' : (self ? 'withdrew' : 'withdrew_other'));
      await fill(env, wk, now, mails);
      res = { ok: true };
      break;
    }

    case 'POST accept': {
      const e = await findEntry(body.id);
      if (!e) { res = fail('not_found', 404); break; }
      if (e.status === 'going') { res = { ok: true, already: true }; break; }
      if (e.status !== 'offered') { res = fail('offer_gone'); break; }
      await setStatus(env, e.id, 'going');
      res = { ok: true };
      break;
    }

    case 'POST decline': {
      const e = await findEntry(body.id);
      if (!e) { res = fail('not_found', 404); break; }
      if (e.status === 'out') { res = { ok: true, already: true }; break; }
      await setStatus(env, e.id, 'out', 'declined');
      await fill(env, wk, now, mails);
      res = { ok: true };
      break;
    }

    case 'POST admin': {
      if (!env.ADMIN_PIN || String(body.pin) !== String(env.ADMIN_PIN)) { res = fail('bad_pin', 403); break; }
      const id = Number(body.id) || 0;
      if (body.action === 'remove') {
        await setStatus(env, id, 'out', 'removed');
        await fill(env, wk, now, mails);
      } else if (body.action === 'restore') {
        const e = await findEntry(id);
        if (!e || e.status !== 'out') { res = fail('not_found', 404); break; }
        const active = (await rowsFor(env, wk.key)).filter(r => r.status === 'going' || r.status === 'offered');
        await setStatus(env, id, active.length < MAX ? 'going' : 'waiting');
      } else if (body.action === 'testEmail') {
        const to = String(body.to || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) { res = fail('bad_email'); break; }
        const r = await sendOne(env, to, 'DGFK', '⚽ DGFK test',
          `<p>Test OK ✅ – e-postvarsler fra ${esc(url.origin)} fungerer.</p>`);
        res = r.ok ? { ok: true } : fail('mail_' + (r.error || 'failed'), 502);
        break;
      } else if (body.action === 'togglePaid') {
        await env.DB.prepare('UPDATE entries SET paid = 1 - paid WHERE id = ?').bind(id).run();
      }
      res = { ok: true };
      break;
    }

    default:
      res = fail('not_found', 404);
  }

  if (mails.length) ctx.waitUntil(sendMails(env, url.origin, mails));
  if (res instanceof Response) return res;
  if (res) return json(res);

  // Offentlig visning: ingen e-post eller tokens.
  const all = await rowsFor(env, wk.key);
  const rows = all.filter(r => r.status !== 'out').sort(order);
  const outList = all.filter(r => r.status === 'out').sort((a, b) => (b.out_at || 0) - (a.out_at || 0))
    .map(r => ({ id: r.id, name: r.name, paid: !!r.paid, reason: r.out_reason, outAt: r.out_at }));
  const pub = r => ({ id: r.id, name: r.name, paid: !!r.paid, status: r.status, offerExpires: r.offer_expires });
  return json({
    week: wk.key, season: [...SESSIONS].sort(), max: MAX, now,
    deadline: wk.deadline, meet: wk.meet, start: wk.start,
    open: now < wk.deadline,
    squad: rows.filter(r => r.status === 'going' || r.status === 'offered').map(pub),
    waiting: rows.filter(r => r.status === 'waiting').map(pub),
    out: outList,
  });
}
