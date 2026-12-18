// DGFK – sender e-postvarsler fra Gmail-kontoen som eier dette skriptet.
// Oppsett: se README.md ("E-postvarsler med Gmail").
//
// Bytt ut verdien under med din egen hemmelige tekst (lang og tilfeldig),
// og legg inn nøyaktig samme tekst i Cloudflare som GMAIL_SCRIPT_SECRET.
const SECRET = 'BYTT-MEG-UT';

function doPost(e) {
  let out;
  try {
    const data = JSON.parse(e.postData.contents);
    if (SECRET.length < 12 || SECRET.indexOf(' ') >= 0 || data.secret !== SECRET) {
      out = { ok: false, error: 'bad_secret' };
    } else {
      MailApp.sendEmail({
        to: data.to,
        subject: data.subject,
        htmlBody: data.html,
        name: data.name || 'DGFK',
      });
      out = { ok: true, remaining: MailApp.getRemainingDailyQuota() };
    }
  } catch (err) {
    out = { ok: false, error: String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// Kjør denne én gang fra editoren for å gi skriptet lov til å sende e-post.
function authorize() {
  Logger.log('E-poster igjen i dag: ' + MailApp.getRemainingDailyQuota());
}
