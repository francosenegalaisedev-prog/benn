# benn · ajouter ou retirer des photos et des vidéos

Toutes les photos et vidéos modifiables du site sont listées dans **`medias.json`**, à la racine.
Vous modifiez ce fichier et déposez vos fichiers : le site suit, sans reconstruction.

## Où vont les fichiers

| Dossier | Contenu |
|---|---|
| `realisations/` | photos et vidéos des réalisations (carrousel de l'accueil, page Réalisations, page Audiovisuel) |
| `img/` | visuels des pages (pôles, démonstrations, agence, grands comptes), motif arcades |

Formats conseillés :
- **Photo** : `.webp`, 1600 px de large, 300 Ko au plus.
- **Vidéo** : `.mp4` (H.264), 1080p au plus, 15 Mo au plus, avec une **image d'affiche** `.webp` (l'image montrée avant la lecture).

Noms de fichiers : minuscules, sans espace ni accent (`chantier-diamniadio.webp`).

## Ajouter une réalisation

1. Déposez le fichier dans `realisations/` (pour une vidéo : la vidéo et son affiche).
2. Ajoutez un bloc dans la liste `"realisations"` de `medias.json` :

```json
{
 "type": "photo",
 "fichier": "chantier-diamniadio.webp",
 "titre": "Bâche de chantier à Diamniadio",
 "categorie": "Chantier",
 "texte": "Bâche grand format avec QR code, posée par notre équipe.",
 "accueil": 2
}
```

Pour une vidéo : `"type": "video"`, `"fichier": "visite.mp4"`, `"affiche": "visite.webp"`.

- `titre` : la légende, reprise comme texte alternatif (ajoutez `"alt"` pour un texte différent).
- `categorie` : les filtres de la page Réalisations se construisent seuls à partir des catégories.
- `texte` : la phrase sous l'image agrandie.
- `accueil` (facultatif) : la place dans le carrousel de l'accueil, 1 pour la première. Sans `accueil`, la réalisation apparaît seulement sur la page Réalisations, et sur la page Audiovisuel si elle fait partie des six premières de la liste.

L'ordre de la liste est l'ordre de la page Réalisations.

## Retirer une réalisation

Supprimez son bloc dans `medias.json`, ou ajoutez `"masquer": true` pour la garder en réserve. Supprimez ensuite le fichier s'il est inutilisé ailleurs.
Attention aux virgules entre les blocs : la dernière entrée d'une liste s'en passe.

## Changer une image de page

Chaque image des pages porte un identifiant (`data-media="agence/atelier-supports"` dans le HTML), repris dans `"emplacements"` :

```json
"agence/atelier-supports": {
 "page": "agence.html",
 "fichier": "img/atelier-supports.webp",
 "alt": "Des supports connectés sur une table d’atelier, un téléphone les scanne"
}
```

Changez `fichier`, et `alt` (une phrase qui décrit l'image). Autre solution : remplacer le fichier lui-même en gardant son nom.

## Le motif arcades

Ajoutez la classe `motif` à une section pour afficher le motif en fond (il suit le mode sombre ou clair) ; retirez la classe pour l'enlever.
Fichiers : `img/motif-arcades-sombre.svg` et `img/motif-arcades-clair.svg`.

## Fonctionnement

- Le HTML publié contient déjà tous les médias de `medias.json` : la page est complète même sans le script.
- `medias.js` lit `medias.json` et compare son empreinte à celle de la publication (attribut `data-sig`). Tant que le fichier est identique, la page reste telle quelle. Dès qu'il change, le script réécrit les listes de réalisations et les images concernées.
- Testez avec un serveur web (`python3 -m http.server` dans le dossier du site, puis http://localhost:8000). En ouvrant les fichiers directement (file://), le navigateur bloque la lecture de `medias.json` : le site garde alors ses médias d'origine.
- Un `medias.json` mal formé est ignoré : le site garde ses médias d'origine et la console affiche « benn · medias.json ignoré ». Un validateur JSON en ligne indique la ligne fautive.
- Les démonstrations sont des projets fictifs, signalées comme telles : une marque cliente réelle y figure seulement avec son accord.
