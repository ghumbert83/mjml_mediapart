// scripts/send.js – envoie une newsletter compilée aux adresses de test
// Usage : npm run send -- strategie
const fs = require('fs');
const nodemailer = require('nodemailer');

const nom = process.argv[2] || 'strategie';
const fichier = `dist/${nom}.html`;

if (!fs.existsSync(fichier)) {
  console.error(`❌ ${fichier} introuvable : lancez d'abord npm run build`);
  process.exit(1);
}

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

(async () => {
  const html = fs.readFileSync(fichier, 'utf8');
  const date = new Date().toLocaleString('fr-FR');

  const info = await transport.sendMail({
    from: process.env.EXPEDITEUR || process.env.SMTP_USER,
    to: process.env.TEST_DESTINATAIRES,
    subject: `[TEST] ${nom} – ${date}`,
    html,
  });

  console.log(`✅ Envoyé à ${process.env.TEST_DESTINATAIRES} (${info.messageId})`);
})().catch((err) => {
  console.error('❌', err.message);
  process.exit(1);
});