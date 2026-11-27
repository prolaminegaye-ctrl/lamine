# Mon Pass'BAC : refonte du site public

Site statique (HTML, CSS, un script), sans étape de build. Il remplace la page d'accueil
et ajoute les pages légales, le sitemap et l'image de partage.

## Contenu
- `index.html` : accueil, défi d'essai jouable (`app.js`), progression, sujets, IA responsable, orientation, communauté.
- `mentions-legales.html`, `confidentialite.html` : modèles à compléter (champs surlignés), droit sénégalais (loi n° 2008-12).
- `404.html`, `robots.txt`, `sitemap.xml`, `og-image.png` (1200×630), `favicon.svg`.

## Avant de mettre en ligne
1. Compléter tous les passages surlignés des deux pages légales, puis les faire relire par un juriste sénégalais.
2. Retirer l'encadré « À compléter avant publication » de chaque page légale.
3. Ajouter une adresse de contact (aucune n'est inventée ici) dans le pied de page.
4. Les boutons renvoient vers `https://monpassbac.online/auth`, l'application existante. Elle n'est pas touchée.
5. Si le site reste une application React, reprendre les composants et le CSS de ce dossier plutôt que les remplacer tels quels.
6. Déclarer le sitemap dans la Search Console.

## Charte
Orange `#FF5D2E` (accent), bleu nuit `#17133C`, crème `#FFFAF1`. Instrument Sans, Newsreader, JetBrains Mono.
Les dégradés violet et bleu, les teintes turquoise et violette, les emojis et les titres en gras ont été retirés.
