CECILE COUTURE — EXPORT STATIQUE AUTONOME

Dans Vercel :
- Root Directory : statique
- Framework Preset : Other
- Build Command : vide (Override activé)
- Install Command : vide (Override activé)
- Output Directory : .

Les pages, photos, image de partage, polices et animations sont locales.
Aucun serveur Node ni fonction serveur n’est nécessaire à l’hébergement.
Les liens WhatsApp et les sources CC0 sont volontairement externes.

Test local : python3 -m http.server 8000 --directory statique
Puis ouvrir http://localhost:8000 (ne pas ouvrir le HTML via file://).

Cet export est une copie figée du site. Après une modification :
1. Démarrer le site avec bun run dev.
2. Exécuter bun run export:statique.
Option : SITE_URL=https://votre-domaine bun run export:statique
pour rendre les adresses de l’image de partage absolues.

Documentation Vercel : https://vercel.com/docs/builds/configure-a-build
