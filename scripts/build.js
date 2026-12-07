const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const nunjucks = require('nunjucks');
const sass = require('sass');
const mjml2html = require('mjml');

const LIMITE_KO = 80;
const GMAIL_KO = 102;

function genererCharte() {
  const charte = yaml.load(fs.readFileSync('src/charte.yaml', 'utf8'));
  const scss = Object.entries(charte).map(([nom, valeur]) => `$${nom}: ${valeur};`).join('\n');
  fs.writeFileSync('src/styles/_charte.scss', `// Fichier généré par scripts/build.js – ne pas modifier\n${scss}\n`);
  return charte;
}

function compilerStyles() {
  return {
    inline: sass.compile('src/styles/inline.scss').css,
    head: sass.compile('src/styles/head.scss').css,
  }
}

const env = nunjucks.configure('src', {autoescape: true, noCache: true });


// 4. Compile une newsletter
async function compilerNewsletter(nom, charte, styles) {
  const data = yaml.load(fs.readFileSync(`data/${nom}.yaml`, 'utf8'));
  const mjml = env.render(`newsletters/${nom}.njk`, { ...data, charte, styles });

  const { html, errors } = await mjml2html(mjml, { validationLevel: 'soft' });
  errors.forEach((e) => console.warn(`⚠️  ${nom} : ${e.formattedMessage}`));

  fs.writeFileSync(`dist/${nom}.html`, html);

  const ko = Buffer.byteLength(html, 'utf8') / 1024;
  const alerte = ko > GMAIL_KO ? '❌ tronqué par Gmail' : ko > LIMITE_KO ? '⚠️  au-delà de la cible' : '✅';
  console.log(`${nom}.html : ${ko.toFixed(1)} ko ${alerte}`);
}

// 5. Compile toutes les newsletters de src/newsletters
async function build() {
  fs.mkdirSync('dist', { recursive: true });
  const charte = genererCharte();
  const styles = compilerStyles();
  const noms = fs.readdirSync('src/newsletters')
    .filter((f) => f.endsWith('.njk'))
    .map((f) => path.basename(f, '.njk'));
  for (const nom of noms) await compilerNewsletter(nom, charte, styles);
}

module.exports = { build };

// Lancé directement (npm run build) : on compile une fois
if (require.main === module) {
  build().catch((err) => {
    console.error('❌', err.message);
    process.exit(1);
  });
}