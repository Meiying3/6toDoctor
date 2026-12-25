# 6toDoctor

Site de remise à niveau pour adultes : cours, questions et corrections de maths et de physique-chimie, de la 6ème à la 3ème.

Site statique : HTML, CSS et JavaScript, sans dépendance ni étape de build côté serveur. Ouvrir `index.html` suffit pour l'utiliser en local.

## Mise en ligne avec GitHub Pages
Settings, puis Pages, puis « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Fichiers
- `niveaux/*.js` : contenu de chaque niveau, généré à partir des sources Markdown.
- `verif.js` : comparaison des réponses.
- `app.js`, `style.css` : affichage.
- `polices/` : Source Sans 3 et Source Serif 4, licence SIL Open Font.

Les réponses saisies restent dans le navigateur (localStorage). Rien n'est envoyé.
