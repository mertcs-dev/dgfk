# DGFK – påmelding til fredagsfotball

Påmeldingsside for Drammen Gençliği Futbol Kulübü. Siden er på tyrkisk, og du kan bytte til norsk oppe i høyre hjørne.

## Regler (i koden)
- Maks 20 i troppen (`MAX` i `functions/api/[[path]].js`). Resten havner på venteliste.
- De som har betalt (krysser av selv, tillitsbasert) går foran. Er troppen full når en betalende melder seg på, flyttes den sist påmeldte som ikke har betalt øverst på ventelisten.
- Melder noen seg av, får førstemann på ventelisten tilbud om plassen. Svarfristen er 3 timer, men 45 min på fredager, og senest fredag 19:15. Svarer de ikke, går plassen videre.
- Spilledagene står i `config/schedule.js`. Siden viser alltid neste spilledag; listen bytter kl. 22:00 på spilledagen. Etter siste dato vises «sesongen er over».
- Påmeldingsfrist kl. 16:00 på spilledagen. Oppmøte 19:45, kamp 20:00–21:30.
- Alle kan melde av alle fra hvilken som helst enhet (tillitsbasert, med «Er du X?»-bekreftelse). Avmeldte vises i «Meldt av» med klokkeslett. Admin kan fjerne (✕) og legge til igjen (↩).
- Admin: åpne `https://<siden>/?admin` og skriv inn PIN. Da kan du fjerne spillere (✕) og endre betalt-status (€).

## Oppsett (Cloudflare Pages, gratis)
1. Gå til dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, og velg dette repoet.
   - Project name: `dgfk`. Det gir adressen `dgfk.pages.dev`.
   - Framework preset: *None*. Build command: tomt. Build output directory: `public`.
2. **Storage & Databases → D1** → Create database `dgfk`. Tabellen opprettes automatisk ved første besøk.
3. I Pages-prosjektet: **Settings → Bindings → Add → D1 database**. Variable name `DB`, database `dgfk`.
4. **Settings → Variables and Secrets**: legg til `ADMIN_PIN` (type *Secret*).
5. Kjør **Deployments → Retry deployment** slik at innstillingene trer i kraft.

### E-postvarsler med Gmail (anbefalt)
E-postene sendes fra Gmail-kontoen som eier skriptet. Grensen er rundt 100 e-poster per dag.
1. Logg inn på Google-kontoen e-postene skal sendes fra, og gå til script.google.com → **New project**.
2. Slett innholdet og lim inn alt fra `gmail-script/Code.gs`. Bytt `BYTT-MEG-UT` med en lang, tilfeldig tekst (det hemmelige ordet). Lagre.
3. Velg funksjonen `authorize` øverst og trykk **Run**. Gi tilgang (Advanced → Go to … → Allow).
4. **Deploy → New deployment →** tannhjul → **Web app**. Execute as: **Me**. Who has access: **Anyone**. Trykk **Deploy** og kopier URL-en (slutter på `/exec`).
5. I Cloudflare (dgfk → Settings → Variables and Secrets):
   - `GMAIL_SCRIPT_URL` = URL-en fra steg 4 (Secret)
   - `GMAIL_SCRIPT_SECRET` = det hemmelige ordet fra steg 2 (Secret)
   - `MAIL_FROM_NAME` = `DGFK` (Text, valgfritt)
6. **Deployments → … → Retry deployment.**
7. Test: åpne `https://dgfk.pages.dev/?admin`, skriv inn PIN, skriv en e-postadresse ved «Test e-post» og trykk på knappen.

Endrer du skriptet senere, må du gå til **Deploy → Manage deployments → Edit → New version**. Ellers brukes den gamle versjonen.

### E-postvarsler med Brevo (alternativ)
Brukes bare hvis Gmail-variablene ikke er satt. Krever en godkjent Brevo-konto:
`BREVO_API_KEY` (Secret) og `MAIL_FROM` (verifisert avsender).

### Tilbud som går ut i tide
I GitHub-repoet: Settings → Secrets and variables → Actions → **Variables** → `SITE_URL` = `https://dgfk.pages.dev`.

## Lokal testing
```bash
npx wrangler pages dev public --d1 DB=local --binding ADMIN_PIN=1234 --binding ALLOW_TEST_TIME=1
```
`ALLOW_TEST_TIME=1` lar headeren `x-test-now` overstyre klokka. Den skal aldri settes i produksjon.
