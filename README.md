# Newsletter « Stratégie » — intégration MJML

Démonstration d'intégration d'une newsletter éditoriale en **MJML 5**, avec
gabarits **Nunjucks**, données de test en **YAML**, styles **SCSS** et outillage
**Node.js**.

L'exercice reproduit la structure de la newsletter « Stratégie » de Médianes
(textes et visuels © Médianes, utilisés à titre de démonstration).

| Gmail Android (mode sombre)                                           | Apple Mail macOS                          | Outlook 2016 (dégradé acceptable)         |
| --------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| ![Gmail Android, mode sombre](docs/android16_gmailapp_pixel10_dm.jpg) | ![Apple Mail macOS](docs/applemail16.jpg) | ![Outlook 2016](docs/outlook16_win10.jpg) |

## Lancer le projet

```bash
npm install
npm run dev     # serveur de développement : http://localhost:3000
npm run build   # génère dist/<newsletter>.html et affiche son poids
npm run send -- strategie   # envoie un email de test (voir .env.example)
```

## Structure

| Dossier / fichier      | Rôle                                                              |
| ---------------------- | ----------------------------------------------------------------- |
| `src/charte.yaml`      | charte graphique : source unique pour les gabarits et le SCSS     |
| `src/layouts/base.njk` | squelette commun : `mj-head`, attributs par défaut, `mj-class`    |
| `src/newsletters/`     | une newsletter par fichier `.njk`                                 |
| `src/styles/`          | `inline.scss` (inliné), `head.scss` (media queries, correctifs)   |
| `data/`                | données de test YAML, une par newsletter (même nom que le `.njk`) |
| `scripts/`             | build, serveur de développement, envoi de test                    |

## Choix techniques

- **Une seule source pour la charte** : `charte.yaml` alimente `mj-attributes`
  et génère les variables SCSS.
- **Des contenus typés** : chaque élément du YAML porte un `type` (texte, image,
  bouton, liste…), ce qui permet de composer librement chaque carte, sur le
  modèle d'un mail builder.
- **Le poids contrôlé à chaque build** : alerte au-delà de 80 ko (cible) et de
  102 ko (troncature Gmail). Édition type actuelle : **≈ 41 ko**.

## Conventions de texte riche (YAML)

- `<b>` : mise en évidence sans importance particulière (ex. nom dans une
  signature)
- `<i>` : titres de médias et d'œuvres
- `<a href="…">` : liens

## Tests de rendu

Testé avec Email on Acid (Mailgun Inspect), en mode clair et sombre :

| Client                                             | Résultat                           |
| -------------------------------------------------- | ---------------------------------- |
| Apple Mail iOS / macOS                             | ✅ fidèle                          |
| Gmail web / iOS / Android                          | ✅ fidèle                          |
| Outlook.com, nouvel Outlook, Outlook iOS / Android | ✅ fidèle                          |
| Outlook 2016 (Windows)                             | ⚠️ dégradé acceptable : [précisez] |

## Limites et suite

- Cartes non intégrées : « Nos dernières publications », « Brièvement », « Plus
  de Médianes », pied de page.
- Composants à extraire en macros Nunjucks pour la réutilisation entre
  newsletters.
- Formatage, lint et convention de commits à automatiser (Prettier, commitlint,
  hooks Git).
