# Altair — site vitrine

Site one-page en HTML, CSS et JavaScript, sans framework. Il suffit de déposer le dossier chez n'importe quel hébergeur.

## Contenu

```
index.html             la page d'accueil
mentions-legales.html  mentions légales (champs À COMPLÉTER surlignés)
confidentialite.html   politique de confidentialité (champs À COMPLÉTER surlignés)
styles.css             tous les styles (couleurs et police de la charte Altair)
main.js                étoile, mot qui change, vidéos, carrousel, cartes empilées, process, menu mobile
vercel.json            réglages d'hébergement Vercel (cache, sécurité)
assets/
  fonts/               police Sora (licence OFL)
  logo/                logos de la charte (clair pour fond clair, sombre pour fond nuit)
  video/               vidéo de l’équipe (À propos) et vidéos du carrousel Video editing
  img/                 images d'attente des vidéos, image de partage (og-altair.jpg)
```

Aucune bibliothèque externe : tout tient dans `main.js`. L'ancienne version du site est gardée dans le dossier `altair-ancienne-version` à côté.

## Ajouter une vidéo

Dans `index.html`, section « VIDEO EDITING », copiez un bloc `<article class="flow__item" …>` et changez `data-title`, `data-type`, la vidéo (`src`) et son image (`poster`). Vidéo conseillée : verticale 9:16, 720 × 1280, MP4 H.264 (moins de 8 Mo).

## Ajouter une réalisation

Dans la section « RÉALISATIONS », remplacez un bloc `<li class="slot">` par votre projet (image ou vidéo, nom, type).

## Mettre le site en ligne avec Vercel (sans rien installer)

1. Décompressez `altair-site.zip`.
2. Sur https://github.com, connectez-vous puis **New repository** : nom `altair-site`, puis **Create repository**.
3. Sur la page du dépôt, cliquez sur **uploading an existing file**. Ouvrez le dossier `altair` et glissez **son contenu** (`index.html`, `styles.css`, `main.js`, `vercel.json`, `README.md` et le dossier `assets`), puis **Commit changes**.
4. Sur https://vercel.com, **Continue with GitHub**, puis **Add New… → Project** et **Import** à côté de `altair-site`.
5. Laissez les réglages par défaut (Framework Preset : *Other*, aucune commande de build) et cliquez sur **Deploy**.
6. Au bout d'environ 30 secondes, le site est en ligne à une adresse du type `https://altair-site.vercel.app`.

Pour modifier le site plus tard : envoyez les fichiers modifiés sur GitHub (**Add file → Upload files**), Vercel remet le site à jour tout seul.

Nom de domaine (par exemple `altair.dz`) : sur Vercel, **Settings → Domains → Add**, puis suivez les indications DNS.

Une fois l'adresse définitive connue, dans `index.html` :

1. remplacez `assets/og-square.png` dans la balise `og:image` par l'adresse complète, par exemple `https://altair-site.vercel.app/assets/og-square.png` (Facebook, WhatsApp et LinkedIn exigent une adresse complète) ;
2. ajoutez `<link rel="canonical" href="https://altair-site.vercel.app/">` dans le `<head>`.

`vercel.json` règle la mise en cache (police et scripts gardés un an par les navigateurs) et quelques en-têtes de sécurité.

## Contact

Le site n'a plus de formulaire : tout passe par WhatsApp (0776700620, lien `https://wa.me/213776700620` avec un message pré-rempli). La section Contact affiche aussi le téléphone, Instagram (@altair.agency.dz) et Gmail (altairagencyy@gmail.com).

## Animations

- Accueil : l'étoile d'Altair arrive en volant avec sa traînée, ses deux moitiés se rejoignent, puis elle flotte ; une petite formation d'étoiles traverse régulièrement. Le dernier mot du titre change : entreprise, projet, événement.
- À propos : le bloc sombre s'ouvre au défilement.
- Vidéos : carrousel (touchez la vidéo pour passer à la suivante, flèches du clavier).
- Services : cartes qui s'empilent, illustrations qui s'animent quand elles apparaissent.
- Points forts : les 7 jours de la semaine s'allument un par un.
- Process : la ligne se remplit au défilement et chaque étape s'allume.
- Si « réduire les animations » est activé sur l'appareil, rien ne bouge et les vidéos ne se lancent pas toutes seules.

## Licences

- Sora : SIL Open Font License (`assets/fonts/OFL.txt`)
