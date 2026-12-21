# Anthony Pereira — CV interactif 2027

Le CV reprend le moteur du site d’origine et les cinq territoires. Le sélecteur adapte le profil, les études de cas, l’ordre des compétences, les expériences mises en avant et les couleurs. Utiliser les flèches du clavier sur les onglets pour changer de profil.

| Fragment | Contenu |
|---|---|
| `#direction-creative` | Étude de cas MoodBase, marques, commandes et prototypes |
| `#ia-formation` | Formation professionnelle, conseil et intégration de l’IA |
| `#business` | Accompagnement sur douze mois, missions Graphikly et IACD |
| `#atelier` | Travaux personnels, créations sur commande et galerie |
| `#collaborations` | Conception de projets communs et création culturelle |

## Maintenance

Ouvrir `index.html` ou lancer un serveur statique à la racine du dépôt. Le projet fonctionne sans compilation. Le contenu partagé est dans `index.html`. Les fiches, les cinq profils et leurs interactions sont dans `script.js`. Les thèmes et les animations sont dans `style.css`, avec prise en charge de la réduction des animations.

Le portrait et les polices sont locaux dans `assets/cv/`. Licences SIL OFL dans `assets/cv/LICENCES.txt`. La galerie utilise les images publiques de l’Atelier. Conserver les chemins existants dans `assets/signature-2027/` utilisés par les signatures Mail et le CV. Le lien CV / PDF donne accès à la synthèse A4 `Anthony-Pereira-CV-2027.pdf`.

## Portfolio

Les images de projets proviennent des dossiers publics de Tony Creative Design. Un lettrage local prend le relais si le serveur ne répond pas. Les couvertures de 341STUDIO, Polybats, EMNA et SuperOfficiel sont des illustrations d’ambiance générées pour le CV, réunies dans `assets/cv/illustrations.webp`. Chroma Studio, MoodPilot et VN-LAB utilisent des compositions CSS. Les liens EMNA et VN-LAB restent accessibles par leur libellé de statut. Vérifier ces deux sites avant de retirer le champ `status`.

Les cinq fonds du portrait se règlent dans `style.css`. Le filtre SVG de la page isole le bleu du fond de studio à l’affichage. En cas de remplacement de la photo, adapter ce filtre ou le retirer.
