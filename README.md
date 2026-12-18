# DGFK – påmelding til fredagsfotball

Påmeldingsside for Drammen Gençliği Futbol Kulübü. Siden er på tyrkisk, og du kan bytte til norsk oppe i høyre hjørne.

## Regler (i koden)
- Maks 20 i troppen (`MAX` i `functions/api/[[path]].js`). Resten havner på venteliste.
- De som har betalt (krysser av selv, tillitsbasert) går foran. Er troppen full når en betalende melder seg på, flyttes den sist påmeldte som ikke har betalt øverst på ventelisten.
- Melder noen seg av, får førstemann på ventelisten tilbud om plassen. Svarfristen er 3 timer, men 45 min på fredager, og senest fredag 19:15. Svarer de ikke, går plassen videre.
- Påmeldingsfrist fredag 16:00. Oppmøte 19:45, avspark 20:00. Listen nullstilles fredag kl. 22:00.
- Du kan bare melde av deg selv fra samme nettleser/telefon som du meldte deg på fra. Admin kan fjerne folk.
- Admin: åpne `https://<siden>/?admin` og skriv inn PIN. Da kan du fjerne spillere (✕) og endre betalt-status (€).

## Oppsett (Cloudflare Pages, gratis)
1. Gå til dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, og velg dette repoet.
   - Project name: `dgfk`. Det gir adressen `dgfk.pages.dev`.
   - Framework preset: *None*. Build command: tomt. Build output directory: `public`.
2. **Storage & Databases → D1** → Create database `dgfk`. Tabellen opprettes automatisk ved første besøk.
3. I Pages-prosjektet: **Settings → Bindings → Add → D1 database**. Variable name `DB`, database `dgfk`.
4. **Settings → Variables and Secrets**: legg til `ADMIN_PIN` (type *Secret*).
5. Kjør **Deployments → Retry deployment** slik at innstillingene trer i kraft.

### E-postvarsler (valgfritt)
1. Lag en gratis konto på brevo.com (300 e-poster per dag). Verifiser avsenderadressen under *Senders*, og lag en API-nøkkel.
2. Legg inn variablene i Pages: `BREVO_API_KEY` (Secret), `MAIL_FROM` (den verifiserte adressen) og eventuelt `MAIL_FROM_NAME`.
3. For at fristene skal gå ut i tide selv om ingen besøker siden: i GitHub-repoet, gå til Settings → Secrets and variables → Actions → **Variables** og legg til `SITE_URL` = `https://dgfk.pages.dev`.

## Lokal testing
```bash
npx wrangler pages dev public --d1 DB=local --binding ADMIN_PIN=1234 --binding ALLOW_TEST_TIME=1
```
`ALLOW_TEST_TIME=1` lar headeren `x-test-now` overstyre klokka. Den skal aldri settes i produksjon.
