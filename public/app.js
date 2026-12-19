const I18N = {
  tr: {
    locale: 'tr-TR',
    subtitle: 'Cuma futbolu · kayıt listesi',
    nextMatch: 'Sonraki maç', place: 'Yer:', seasonTitle: 'Gelecek maçlar',
    meet: 'Buluşma', kickoff: 'Maç', deadline: 'Kayıt son', deadlineVal: 'Cuma 16:00',
    nameLabel: 'Adın',
    nameHint: '(Grupta seninle aynı isimde biri varsa soyadını veya ikinci adını da ekle, ör. «Mert G».)',
    paidLabel: 'Yıllık aidatımı ödedim (adım aşağıdaki listede)',
    emailLabel: 'Yer açılınca haber almak istersen e-postan',
    emailHint: 'Sadece yedek listedeyken yer açılırsa e-posta gönderilir. Boş bırakabilirsin.',
    comeBtn: 'Geliyorum ⚽',
    closed: 'Bu haftanın kayıtları kapandı (Cuma 16:00).',
    squad: 'Kadro', waitlist: 'Yedek liste', empty: 'Henüz kimse yok',
    paid: 'Aidat', unpaid: 'Aidat', you: 'sen',
    paidListTitle: 'Yıllık aidatını ödeyenler',
    paidListNote: 'Kayıt listesindeki yeşil «Aidat» işaretlerini bu listeyle karşılaştırabilirsin.', offered: 'teklif bekliyor',
    withdraw: 'Gelemiyorum',
    confirmWithdraw: n => `${n} listeden çıkarılsın mı?`,
    confirmOther: n => `Sen ${n} misin?\n\nSadece kendi kaydını sil. Kimin ne zaman çıktığı listede görünür.`,
    acceptShort: 'Kabul et', outTitle: 'Çekilenler',
    out_withdrew: 'çekildi', out_withdrew_other: 'çekildi', out_declined: 'reddetti', out_expired: 'cevap vermedi', out_removed: 'organizatör çıkardı',
    restored: 'Geri eklendi.',
    offerText: (n, t) => `${n}, kadroda sana yer açıldı! ${t} saatine kadar cevap ver.`,
    accept: 'Kabul et', decline: 'Reddet',
    ok_going: 'Kadrodasın! Görüşmek üzere ⚽',
    ok_waiting: 'Kadro dolu, yedek listedesin. Yer açılırsa haber veririz.',
    ok_withdrawn: 'Listeden çıkarıldın.',
    ok_accepted: 'Harika, kadrodasın! ⚽',
    ok_declined: 'Tamam, yer sıradaki kişiye geçti.',
    err_closed: 'Kayıtlar kapandı.', err_bad_name: 'Lütfen geçerli bir isim yaz.',
    err_bad_email: 'E-posta adresi geçersiz.', err_duplicate: 'Bu isim zaten listede.',
    err_started: 'Maç başladı, artık değişiklik yapılamaz.', err_not_found: 'Kayıt bulunamadı.',
    err_offer_gone: 'Teklifin süresi dolmuş.', err_season_over: 'Sezon bitti.',
    seasonOver: 'Sezon bitti', seasonOverMsg: 'Bu sezonun maçları bitti. Yeni tarihler yakında burada olacak.', err_bad_pin: 'Yanlış PIN.', err_generic: 'Bir hata oluştu, tekrar dene.',
    rulesTitle: 'Nasıl çalışır?',
    rules: `<li>Kadroda <b>en fazla 20 kişi</b> var. Sonrası yedek listeye girer.</li>
      <li><b>Yıllık aidatını ödeyenler önceliklidir.</b> Kadro doluyken aidatlı biri kayıt olursa, aidatsız son kişi yedek listenin başına geçer.</li>
      <li>Biri çekilirse yedek listedeki ilk kişiye yer teklif edilir. Yer otomatik verilmez: <b>sayfaya girip «Kabul et»e basman gerekir.</b> Cevap süresi normalde <b>3 saat</b>, cuma günü <b>45 dakika</b> (en geç cuma 19:15). Süresinde kabul etmezsen yer sıradaki kişiye geçer.</li>
      <li>Yer açıldığında <b>bildirim istiyorsan kayıt olurken e-postanı da yaz.</b> Yazmazsan sayfayı kendin kontrol etmen gerekir.</li>
      <li>Gelemeyeceksen adının yanındaki <b>«Gelemiyorum»a bas.</b> Kolaylık olsun diye sayfa her telefon ve tarayıcıdan kullanılabiliyor, ama bu <b>başkalarının da seni çıkarabileceği</b> anlamına geliyor. Bu yüzden güven önemli: <b>sadece kendi kaydını sil!</b> Kimin ne zaman çıktığı «Çekilenler» listesinde görünür ve yanlışlıkla çıkarılan kişiyi organizatör geri ekleyebilir.</li>
      <li><b>Sistem güvene dayalıdır.</b> Aidat ödeyenler sayfanın altındaki listede. «Yıllık aidatımı ödedim» kutusunu <b>sadece adın o listedeyse işaretle</b> – herkes listeyi görüp kontrol edebilir. Ayrıca sadece kendin için kayıt ol, başkasını kaydetme ya da listeden çıkarma. Dürüst olalım 🤝</li>`,
  },
  no: {
    locale: 'nb-NO',
    subtitle: 'Fredagsfotball · påmeldingsliste',
    nextMatch: 'Neste kamp', place: 'Sted:', seasonTitle: 'Kommende kamper',
    meet: 'Oppmøte', kickoff: 'Kamp', deadline: 'Frist', deadlineVal: 'Fredag 16:00',
    nameLabel: 'Navn',
    nameHint: '(Har noen i gruppa samme navn som deg, legg til mellomnavn eller etternavn, f.eks. «Mert G».)',
    paidLabel: 'Jeg har betalt årsavgift (navnet mitt står på listen nederst)',
    emailLabel: 'E-post, hvis du vil få beskjed om ledig plass',
    emailHint: 'Brukes bare hvis du står på venteliste og det blir ledig plass. Kan stå tomt.',
    comeBtn: 'Kommer ⚽',
    closed: 'Påmeldingen for denne uken er stengt (fredag 16:00).',
    squad: 'Påmeldt', waitlist: 'Venteliste', empty: 'Ingen ennå',
    paid: 'Betalt', unpaid: 'Ikke betalt', you: 'deg',
    paidListTitle: 'Har betalt årsavgift',
    paidListNote: 'Sammenlign gjerne de grønne «Betalt»-merkene på påmeldingslisten med denne listen.', offered: 'venter på svar',
    withdraw: 'Meld av',
    confirmWithdraw: n => `Melde av ${n}?`,
    confirmOther: n => `Er du ${n}?\n\nMeld bare av deg selv. Det vises hvem som er meldt av og når.`,
    acceptShort: 'Takk ja', outTitle: 'Meldt av',
    out_withdrew: 'meldt av', out_withdrew_other: 'meldt av', out_declined: 'takket nei', out_expired: 'svarte ikke', out_removed: 'fjernet av arrangør',
    restored: 'Lagt til igjen.',
    offerText: (n, t) => `${n}, det har blitt ledig plass til deg! Svar innen ${t}.`,
    accept: 'Takk ja', decline: 'Takk nei',
    ok_going: 'Du er påmeldt! Sees ⚽',
    ok_waiting: 'Fullt – du står på ventelisten. Vi sier fra hvis det blir plass.',
    ok_withdrawn: 'Du er meldt av.',
    ok_accepted: 'Topp, du er med! ⚽',
    ok_declined: 'Ok, plassen går videre til nestemann.',
    err_closed: 'Påmeldingen er stengt.', err_bad_name: 'Skriv inn et gyldig navn.',
    err_bad_email: 'Ugyldig e-postadresse.', err_duplicate: 'Dette navnet står allerede på listen.',
    err_started: 'Kampen har startet, endringer er ikke mulig.', err_not_found: 'Fant ikke påmeldingen.',
    err_offer_gone: 'Tilbudet har gått ut.', err_season_over: 'Sesongen er over.',
    seasonOver: 'Sesongen er over', seasonOverMsg: 'Sesongens kamper er ferdige. Nye datoer kommer her snart.', err_bad_pin: 'Feil PIN.', err_generic: 'Noe gikk galt, prøv igjen.',
    rulesTitle: 'Slik fungerer det',
    rules: `<li><b>Maks 20 spillere.</b> Resten havner på venteliste.</li>
      <li><b>De som har betalt årsavgift har prioritet.</b> Melder en betalende seg på når det er fullt, flyttes sist påmeldte som ikke har betalt øverst på ventelisten.</li>
      <li>Melder noen seg av, får førstemann på ventelisten tilbud om plassen. Du får den ikke automatisk: <b>du må inn på siden og trykke «Takk ja».</b> Svarfristen er vanligvis <b>3 timer</b>, og <b>45 minutter</b> på fredager (senest fredag 19:15). Godtar du ikke i tide, går plassen videre til nestemann.</li>
      <li>Vil du ha <b>beskjed når du får tilbud om plass, skriv inn e-posten din</b> når du melder deg på. Ellers må du sjekke siden selv.</li>
      <li>Kan du ikke komme, <b>trykk «Meld av» ved navnet ditt.</b> For enkelhets skyld fungerer siden fra hvilken som helst telefon og nettleser, men det betyr også at <b>andre kan melde deg av.</b> Derfor er tillit viktig: <b>meld bare av deg selv!</b> Hvem som er meldt av og når, vises i listen «Meldt av», og arrangøren kan legge til igjen noen som er meldt av ved en feil.</li>
      <li><b>Systemet er tillitsbasert.</b> De som har betalt står på listen nederst på siden. Kryss <b>bare av for «Jeg har betalt årsavgift» hvis navnet ditt står der</b> – alle kan se og sjekke listen. Meld også bare på og av deg selv, ikke andre. Vær ærlig 🤝</li>`,
  },
};

let lang = localStorage.getItem('dgfk_lang') || 'tr';
let mine = JSON.parse(localStorage.getItem('dgfk_mine') || '{}');
let state = null;
const isAdmin = new URLSearchParams(location.search).has('admin');
const $ = s => document.querySelector(s);
const t = k => I18N[lang][k];

function saveMine() { localStorage.setItem('dgfk_mine', JSON.stringify(mine)); }

async function api(path, body) {
  const res = await fetch('/api/' + path, body
    ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }
    : { cache: 'no-store' });
  const data = await res.json().catch(() => ({ error: 'generic' }));
  if (!res.ok) throw new Error(data.error || 'generic');
  return data;
}

function flash(msg, err = false) {
  const el = $('#flash');
  el.textContent = msg; el.hidden = false; el.classList.toggle('err', err);
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  clearTimeout(flash.tm); flash.tm = setTimeout(() => (el.hidden = true), 7000);
}
const errMsg = e => t('err_' + e.message) || (e.message.startsWith('mail_') ? 'E-post: ' + e.message : t('err_generic'));

function applyLang() {
  document.documentElement.lang = lang === 'no' ? 'nb' : 'tr';
  document.querySelectorAll('[data-t]').forEach(el => (el.textContent = t(el.dataset.t)));
  document.querySelectorAll('[data-t-html]').forEach(el => (el.innerHTML = t(el.dataset.tHtml)));
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  render();
}

const fmtTime = ms => new Intl.DateTimeFormat(t('locale'), { timeZone: 'Europe/Oslo', weekday: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(ms));

function row(p) {
  const li = document.createElement('li');
  if (mine[p.id]) li.classList.add('me');
  const nm = document.createElement('span');
  nm.className = 'nm'; nm.textContent = p.name;
  li.append(nm);
  const badge = (cls, txt) => { const b = document.createElement('span'); b.className = 'badge ' + cls; b.textContent = txt; li.append(b); };
  badge(p.paid ? 'paid' : 'unpaid', t(p.paid ? 'paid' : 'unpaid'));
  if (p.status === 'offered') badge('offer', t('offered'));
  if (mine[p.id]) badge('you', t('you'));
  if (p.status === 'offered' && !mine[p.id]) {
    const a = document.createElement('button');
    a.className = 'mini ok'; a.textContent = t('acceptShort');
    a.onclick = () => confirm(t('confirmOther')(p.name)) && respond('accept', p.id);
    li.append(a);
  }
  const b = document.createElement('button');
  b.className = 'mini x'; b.textContent = t('withdraw');
  b.onclick = () => withdraw(p);
  li.append(b);
  if (isAdmin && sessionStorage.getItem('dgfk_pin')) {
    const tp = document.createElement('button');
    tp.className = 'mini'; tp.textContent = '€'; tp.title = 'toggle paid';
    tp.onclick = () => admin('togglePaid', p.id);
    const rm = document.createElement('button');
    rm.className = 'mini x'; rm.textContent = '✕'; rm.title = 'remove';
    rm.onclick = () => confirm(`Remove ${p.name}?`) && admin('remove', p.id);
    li.append(tp, rm);
  }
  return li;
}

function fill(list, people) {
  list.replaceChildren();
  if (!people.length) {
    const li = document.createElement('li'); li.className = 'empty'; li.textContent = t('empty'); list.append(li);
  } else people.forEach(p => list.append(row(p)));
}

function render() {
  if (!state) return;
  $('.times').hidden = !!state.seasonOver;
  $('.next-label').hidden = !!state.seasonOver;
  $('.place').hidden = !!state.seasonOver;
  const ol = $('#season');
  ol.replaceChildren();
  const upcoming = state.seasonOver ? [] : (state.season || []).filter(k => k >= state.week);
  $('.season').hidden = !upcoming.length;
  for (const k of upcoming) {
    const [y, m, d] = k.split('-').map(Number);
    const li = document.createElement('li');
    li.textContent = new Intl.DateTimeFormat(t('locale'), { timeZone: 'UTC', day: 'numeric', month: 'short' }).format(new Date(Date.UTC(y, m - 1, d)));
    if (k === state.week) li.className = 'cur';
    ol.append(li);
  }
  $('#closed').textContent = t(state.seasonOver ? 'seasonOverMsg' : 'closed');
  $('#matchDate').textContent = state.seasonOver ? t('seasonOver')
    : (s => s.charAt(0).toLocaleUpperCase(t('locale')) + s.slice(1))(new Intl.DateTimeFormat(t('locale'), { timeZone: 'Europe/Oslo', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(state.start)));
  $('#squadCount').textContent = `${state.squad.length}/${state.max}`;
  $('#waitCount').textContent = state.waiting.length ? `(${state.waiting.length})` : '';
  fill($('#squad'), state.squad);
  fill($('#waiting'), state.waiting);
  const outs = state.out || [];
  $('#outCard').hidden = !outs.length;
  const ol2 = $('#outList');
  ol2.replaceChildren();
  for (const o of outs) {
    const li = document.createElement('li');
    const nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = o.name;
    const info = document.createElement('span'); info.className = 'out-info';
    info.textContent = t('out_' + o.reason) + (o.outAt ? ' · ' + new Intl.DateTimeFormat(t('locale'), { timeZone: 'Europe/Oslo', weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(o.outAt)) : '');
    li.append(nm, info);
    if (isAdmin && sessionStorage.getItem('dgfk_pin')) {
      const r = document.createElement('button'); r.className = 'mini'; r.textContent = '↩'; r.title = 'restore';
      r.onclick = () => admin('restore', o.id);
      li.append(r);
    }
    ol2.append(li);
  }
  $('#signup').hidden = !state.open;
  $('#closed').hidden = state.open;

  const offers = $('#offers');
  offers.replaceChildren();
  for (const p of state.squad.filter(p => p.status === 'offered' && mine[p.id])) {
    const box = document.createElement('div');
    box.className = 'offer-box';
    const msg = document.createElement('p');
    msg.textContent = t('offerText')(p.name, fmtTime(p.offerExpires));
    const btns = document.createElement('div'); btns.className = 'btns';
    const y = document.createElement('button'); y.className = 'yes'; y.textContent = t('accept'); y.onclick = () => respond('accept', p.id, mine[p.id]);
    const n = document.createElement('button'); n.className = 'no'; n.textContent = t('decline'); n.onclick = () => respond('decline', p.id, mine[p.id]);
    btns.append(y, n); box.append(msg, btns); offers.append(box);
  }
}

async function load() {
  try { state = await api('state'); render(); } catch (e) { /* prøver igjen */ }
}

async function withdraw(p) {
  if (!confirm(t(mine[p.id] ? 'confirmWithdraw' : 'confirmOther')(p.name))) return;
  try {
    await api('withdraw', { id: p.id, token: mine[p.id] });
    delete mine[p.id]; saveMine();
    flash(t('ok_withdrawn')); load();
  } catch (e) { flash(errMsg(e), true); }
}

async function respond(action, id, token) {
  try {
    await api(action, { id, token });
    if (action === 'decline') { delete mine[id]; saveMine(); }
    flash(t(action === 'accept' ? 'ok_accepted' : 'ok_declined'));
  } catch (e) { flash(errMsg(e), true); }
  load();
}

async function admin(action, id) {
  try { await api('admin', { pin: sessionStorage.getItem('dgfk_pin'), action, id }); }
  catch (e) { flash(errMsg(e), true); if (e.message === 'bad_pin') sessionStorage.removeItem('dgfk_pin'); }
  load();
}

$('#signup').addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = ev.target, btn = f.querySelector('button');
  btn.disabled = true;
  try {
    const r = await api('signup', { name: f.name.value, paid: f.paid.checked, email: f.email.value, lang });
    mine[r.id] = r.token; saveMine();
    localStorage.setItem('dgfk_last', JSON.stringify({ name: f.name.value, email: f.email.value, paid: f.paid.checked }));
    flash(t(r.status === 'going' ? 'ok_going' : 'ok_waiting'));
    await load();
  } catch (e) { flash(errMsg(e), true); }
  btn.disabled = false;
});

document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang; localStorage.setItem('dgfk_lang', lang); applyLang();
}));

// Husk navn/e-post fra forrige uke
try {
  const last = JSON.parse(localStorage.getItem('dgfk_last') || 'null');
  if (last) { const f = $('#signup'); f.name.value = last.name || ''; f.email.value = last.email || ''; f.paid.checked = !!last.paid; }
} catch {}

if (isAdmin) {
  $('#adminBox').hidden = false;
  $('#pin').value = sessionStorage.getItem('dgfk_pin') || '';
  $('#pin').addEventListener('change', e => { sessionStorage.setItem('dgfk_pin', e.target.value); render(); });
  $('#testBtn').addEventListener('click', async () => {
    try {
      await api('admin', { pin: sessionStorage.getItem('dgfk_pin'), action: 'testEmail', to: $('#testTo').value });
      flash('✅ ' + $('#testTo').value);
    } catch (e) { flash(errMsg(e), true); }
  });
}

// Lenker fra e-post: /?a=accept&id=..&t=..
(async () => {
  const q = new URLSearchParams(location.search);
  const a = q.get('a'), id = q.get('id'), tok = q.get('t');
  if ((a === 'accept' || a === 'decline') && id && tok) {
    mine[id] = tok; saveMine();
    history.replaceState(null, '', location.pathname);
    await respond(a, Number(id), tok);
  }
})();

// Liste over hvem som har betalt årsavgift (public/paid.json)
fetch('/paid.json', { cache: 'no-store' }).then(r => r.json()).then(names => {
  const ul = $('#paidList');
  names.slice().sort((a, b) => a.localeCompare(b, 'tr')).forEach(n => {
    const li = document.createElement('li'); li.textContent = n; ul.append(li);
  });
  $('#paidCount').textContent = `(${names.length})`;
}).catch(() => {});

applyLang();
load();
setInterval(load, 20000);
