// scripts/dev.js – serveur de développement avec rechargement automatique
const browserSync = require('browser-sync').create();
const { build } = require('./build');

async function rebuild() {
  try {
    await build();
    browserSync.reload();
  } catch (err) {
    // On affiche l'erreur sans arrêter le serveur
    console.error('❌', err.message);
  }
}

(async () => {
  await rebuild();

  browserSync.init({
    server: { baseDir: 'dist', directory: true },  // liste des newsletters à l'accueil
    serveStatic: ['.'],                              // pour servir le dossier images/
    open: false,
    notify: false,
  });

  // Recompile à chaque modification (sauf le fichier généré, pour éviter une boucle)
  browserSync.watch(['src/**/*', 'data/**/*.yaml', '!src/styles/_charte.scss'], { ignoreInitial: true }, rebuild);
})();