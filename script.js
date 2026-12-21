/* ============================================================
   Anthony Pereira — CV / Portfolio
   2027 · Un profil · Cinq territoires
   Data model + renderer + interaction layer
   ============================================================ */

(() => {
  'use strict';

  /* Motion preference is read live: a visitor can flip it while the page is open,
     and the JS motion branch must follow the CSS rather than stay stuck at load state. */
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = motionQuery.matches;
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;

  /* ============================================================
     0. PROJECT REGISTRY — verified names, contexts and public URLs
     ============================================================ */
  const PROJECTS = {
    "moodbase": {
      "name": "MoodBase",
      "url": "https://app.tonycreativedesign.fr/",
      "context": "Projet propriétaire",
      "kicker": "PRODUIT · APPLICATION WEB",
      "desc": "Application qui transforme une inspiration visuelle floue en pré-moodboard structuré et exploitable.",
      "tags": [
        "Produit",
        "UX/UI",
        "Interface"
      ],
      "mark": "layers",
      "glyph": "MB"
    },
    "mlmassage": {
      "name": "ML Massage",
      "url": "https://www.mlmassage.fr/",
      "context": "Projet client",
      "kicker": "IDENTITÉ ET SITE DE RÉSERVATION",
      "desc": "J’ai dessiné une silhouette dans le feuillage, puis décliné le signe sur les supports du salon. Sur le site, j’ai séparé les parcours pour réserver un soin ou l’offrir.",
      "facets": [
        {
          "k": "Mon rôle",
          "v": "Direction artistique et intégration web"
        },
        {
          "k": "Interface",
          "v": "Réservation et achat de cartes cadeaux"
        },
        {
          "k": "Développement",
          "v": "Module de cartes cadeaux avec paiement en ligne"
        }
      ],
      "tags": [
        "Identité",
        "UX/UI",
        "Intégration"
      ],
      "mark": "wave",
      "glyph": "ML"
    },
    "tcd": {
      "name": "Tony Creative Design",
      "url": "https://www.tonycreativedesign.fr/",
      "context": "Écosystème TCD",
      "kicker": "DIGITAL INTELLIGENCE",
      "desc": "J’ai réuni mon activité de direction artistique, de conseil et de formation en IA dans une même structure.",
      "tags": [
        "Conseil",
        "Formation",
        "Design"
      ],
      "mark": "orbit",
      "glyph": "TCD"
    },
    "graphikly": {
      "name": "Graphikly",
      "url": "https://www.tonycreativedesign.fr/graphikly/",
      "context": "Écosystème TCD",
      "kicker": "IMAGE DE MARQUE",
      "desc": "Je définis l’identité, les règles graphiques et les modèles qui permettent à une équipe de décliner sa marque sur papier et sur le web.",
      "tags": [
        "Identité",
        "Édition",
        "Webdesign"
      ],
      "mark": "hex",
      "glyph": "GR"
    },
    "iacd": {
      "name": "IA-CreativeDesign",
      "url": "https://www.tonycreativedesign.fr/iacd/",
      "context": "Écosystème TCD",
      "kicker": "IACD · SOLUTIONS MÉTIER",
      "desc": "Je conçois des applications, des assistants et des automatisations autour des outils et des règles de travail d’une équipe.",
      "tags": [
        "Interfaces",
        "IA",
        "Automatisation"
      ],
      "mark": "node",
      "glyph": "IACD"
    },
    "atelier": {
      "name": "L’Atelier de Tony",
      "url": "https://www.tonycreativedesign.fr/atelier/",
      "context": "Projet propriétaire",
      "kicker": "GALERIE ET COMMANDES",
      "desc": "J’ai conçu la galerie pour passer de l’ensemble d’une œuvre au détail du trait. Un espace distinct accueille les demandes de créations personnelles.",
      "tags": [
        "Peinture",
        "Dessin",
        "Illustration"
      ],
      "mark": "stroke",
      "glyph": "LAT"
    },
    "tmelec": {
      "name": "TMELEC",
      "url": "https://www.tm-elec.fr/",
      "context": "Projet client",
      "kicker": "IDENTITÉ ET PRÉSENCE NUMÉRIQUE",
      "desc": "J’ai organisé les prestations par besoin, de l’installation électrique au solaire. La charte relie le site vitrine et les publications sur les réseaux sociaux.",
      "facets": [
        {
          "k": "Mon rôle",
          "v": "Graphisme et webdesign"
        },
        {
          "k": "Supports",
          "v": "Site et formats pour Instagram"
        },
        {
          "k": "Parcours",
          "v": "Identifier une prestation et demander un devis"
        }
      ],
      "tags": [
        "Charte",
        "Webdesign",
        "Réseaux sociaux"
      ],
      "mark": "circuit",
      "glyph": "TM"
    },
    "studio341": {
      "name": "341STUDIO",
      "url": "https://www.341studio.com/",
      "context": "Projet culturel propriétaire",
      "kicker": "MUSIQUE ET IMAGE",
      "desc": "Mon projet culturel autour de la musique et de l’image. J’y travaille l’identité graphique d’un univers sonore, de la pochette aux supports numériques.",
      "tags": [
        "Musique",
        "Direction artistique"
      ],
      "mark": "peak",
      "glyph": "341"
    },
    "polybats": {
      "name": "Polybats",
      "url": "https://www.polybats.com/",
      "context": "Projet client",
      "kicker": "LOGO & SITE · RÉNOVATION DE FAÇADES",
      "desc": "Création du logo et du site pour présenter les chantiers et les prestations de rénovation.",
      "tags": [
        "Logo",
        "Site web"
      ],
      "mark": "lens",
      "glyph": "PB"
    },
    "alma": {
      "name": "ALMA",
      "url": "https://www.tonycreativedesign.fr/graphikly/travaux/#alma",
      "context": "Projet client",
      "kicker": "CRÉATION DE LOGOTYPE",
      "desc": "Création du logotype d’une marque de vêtements et travail de lisibilité du lettrage.",
      "tags": [
        "Logo",
        "Identité visuelle"
      ],
      "mark": "lens",
      "glyph": "AL"
    },
    "emna": {
      "name": "EMNA",
      "url": "https://emna.tpopsite.com/",
      "context": "Projet client",
      "kicker": "IDENTITÉ & SUPPORTS",
      "desc": "Déclinaison d’une identité graphique sur plusieurs supports de communication.",
      "tags": [
        "Identité",
        "Supports"
      ],
      "mark": "hex",
      "glyph": "EM",
      "status": "Boutique fermée"
    },
    "vnlab": {
      "name": "VN-LAB",
      "url": "https://vn-lab.fr/",
      "context": "Projet propriétaire",
      "kicker": "LABORATOIRE DE DESIGN",
      "desc": "Laboratoire où j’expérimente des mises en page et des interactions avant de les appliquer à un projet.",
      "tags": [
        "Laboratoire",
        "Direction artistique"
      ],
      "mark": "weave",
      "glyph": "VN",
      "status": "Site en maintenance"
    },
    "superofficiel": {
      "name": "SuperOfficiel",
      "url": "https://www.superofficiel.com/fr/2-accueil",
      "context": "Projet client",
      "kicker": "IDENTITÉ · SUPPORTS DIGITAUX",
      "desc": "Conception d’une identité visuelle et adaptation aux formats numériques.",
      "tags": [
        "Identité",
        "Digital"
      ],
      "mark": "hex",
      "glyph": "SO"
    },
    "chroma": {
      "name": "Chroma Studio",
      "url": "https://tonycreativedesign.github.io/ChromaStudio/",
      "context": "Projet propriétaire",
      "kicker": "APPLICATION · EXPLORATION D’INTERFACE",
      "desc": "J’ai conçu un éditeur qui extrait une palette à partir d’une image, permet d’ajuster les teintes et vérifie le contraste des couleurs avant l’export.",
      "tags": [
        "Application",
        "Design tool",
        "Interface"
      ],
      "mark": "spectrum",
      "glyph": "CS"
    },
    "moodpilot": {
      "name": "MoodPilot",
      "url": "https://app.tonycreativedesign.fr/",
      "context": "Projet personnel",
      "kicker": "PROLONGEMENT DE MOODBASE",
      "desc": "À partir des références annotées, j’explore une seconde étape pour préparer une palette, des typographies et des axes de direction artistique.",
      "tags": [
        "Produit",
        "Prototype"
      ],
      "glyph": "MP",
      "mark": "layers"
    },
    "mission": {
      "name": "Accompagnement B2B",
      "url": null,
      "tags": [
        "Conseil",
        "Direction artistique",
        "Formation"
      ],
      "glyph": "TCD",
      "mark": "orbit"
    }
  };

  /* ============================================================
     0b. SVG MARKS — one geometric signature per project family
     ============================================================ */
  const MARKS = {
    orbit: '<circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.55"/><circle cx="100" cy="100" r="36" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="22" x2="100" y2="178" stroke="currentColor" stroke-width="0.4" stroke-opacity="0.45"/><line x1="22" y1="100" x2="178" y2="100" stroke="currentColor" stroke-width="0.4" stroke-opacity="0.45"/><circle cx="100" cy="38" r="3" fill="currentColor"/>',
    layers: '<rect x="46" y="58" width="108" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="46" y="92" width="108" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.65"/><rect x="46" y="126" width="108" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.4"/><circle cx="62" cy="71" r="4" fill="currentColor"/>',
    wave: '<circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" stroke-width="0.4" stroke-dasharray="2 5" transform="rotate(45 100 100)"/><path d="M68 100 Q100 68 132 100 T100 132" fill="none" stroke="currentColor" stroke-width="1"/>',
    hex: '<polygon points="100,32 164,68 164,132 100,168 36,132 36,68" fill="none" stroke="currentColor" stroke-width="1.3"/><polygon points="100,62 138,82 138,118 100,138 62,118 62,82" fill="none" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.6"/><circle cx="100" cy="100" r="5" fill="currentColor"/>',
    node: '<rect x="38" y="64" width="42" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="120" y="64" width="42" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="79" y="122" width="42" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M80 80 H120 M59 96 V138 H79 M141 96 V138 H121" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round"/><circle cx="100" cy="80" r="3.5" fill="currentColor"/>',
    stroke: '<path d="M42 158 Q62 58 102 98 T 160 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M52 130 Q92 80 132 120 T 168 72" fill="none" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55"/><circle cx="42" cy="158" r="3" fill="currentColor"/><circle cx="160" cy="40" r="3" fill="currentColor"/>',
    circuit: '<polyline points="62 40, 62 108, 100 108, 100 160, 140 160" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62" cy="40" r="4" fill="currentColor"/><circle cx="140" cy="160" r="4" fill="currentColor"/>',
    peak: '<line x1="42" y1="160" x2="100" y2="42" stroke="currentColor" stroke-width="1.8"/><line x1="100" y1="42" x2="158" y2="160" stroke="currentColor" stroke-width="1.8"/><line x1="62" y1="122" x2="138" y2="122" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.6"/><circle cx="100" cy="42" r="3.5" fill="currentColor"/>',
    lens: '<circle cx="82" cy="100" r="34" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="118" cy="100" r="34" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="100" cy="100" r="13" fill="currentColor" fill-opacity="0.32"/>',
    grain: '<rect x="44" y="52" width="112" height="96" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M44 118 L84 88 L108 110 L136 78 L156 96" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="126" cy="74" r="6" fill="none" stroke="currentColor" stroke-width="1"/><path d="M44 134 H156" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3 5"/>',
    spectrum: '<rect x="44" y="70" width="28" height="60" fill="currentColor" fill-opacity="0.5"/><rect x="76" y="70" width="28" height="60" fill="currentColor" fill-opacity="0.34"/><rect x="108" y="70" width="28" height="60" fill="currentColor" fill-opacity="0.2"/><rect x="140" y="70" width="16" height="60" fill="none" stroke="currentColor" stroke-width="1"/>',
    /* A canvas still being woven — a new surface taking shape. */
    weave: '<path d="M52 62 H148 M52 84 H148 M52 106 H148 M52 128 H120" stroke="currentColor" stroke-width="1" stroke-opacity="0.45"/><path d="M68 48 V142 M92 48 V142 M116 48 V142 M140 48 V120" stroke="currentColor" stroke-width="1" stroke-opacity="0.45"/><rect x="52" y="48" width="96" height="94" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="140" cy="128" r="4.5" fill="currentColor"/>'
  };

  /* ============================================================
     0c. EXPERTISE FAMILIES — capability-first, tools stay secondary
     ============================================================ */
  const FAMILIES = {
    "creative": {
      "name": "Direction créative",
      "lead": "Donner une direction et la tenir du concept à l’exécution.",
      "items": [
        "Direction artistique",
        "Identité visuelle",
        "Systèmes de marque",
        "Typographie",
        "Composition éditoriale",
        "Production créative"
      ]
    },
    "digital": {
      "name": "Expérience numérique",
      "lead": "Concevoir des interfaces et des parcours qui se traversent sans effort.",
      "items": [
        "Webdesign",
        "UX/UI",
        "Interfaces numériques",
        "Design responsive",
        "Parcours de conversion",
        "Prototypage"
      ]
    },
    "ai": {
      "name": "IA appliquée",
      "lead": "Choisir les outils, organiser les données et définir les contrôles humains.",
      "items": [
        "IA générative",
        "Comparaison de modèles",
        "Conception d’assistants",
        "Automatisation",
        "Tests et contrôle des résultats"
      ]
    },
    "training": {
      "name": "Formation & transmission",
      "lead": "Construire une progression pédagogique et vérifier que chaque participant peut refaire le travail seul.",
      "items": [
        "Formation professionnelle",
        "Ateliers",
        "Adoption",
        "Cas d’usage",
        "Pédagogie",
        "Documentation",
        "Transfert de compétences"
      ]
    },
    "art": {
      "name": "Pratique artistique",
      "lead": "Le geste, la matière et la couleur — avant tout logiciel.",
      "items": [
        "Peinture",
        "Dessin",
        "Illustration",
        "Composition",
        "Couleur",
        "Œuvres sur commande"
      ]
    },
    "business": {
      "name": "Pilotage de projet",
      "lead": "Convenir des priorités et suivre le travail avec les équipes internes et les prestataires.",
      "items": [
        "Cadrage",
        "Planification",
        "Coordination",
        "Suivi des livrables",
        "Documentation"
      ]
    }
  };

  /* ============================================================
     0d. TERRITORIES — the five professional lenses
     ============================================================ */
  const TERRITORIES = [
    {
      "slug": "direction-creative",
      "role": "Directeur artistique digital · Designer UX/UI",
      "roleSub": "Fondateur de Tony Creative Design",
      "num": "01",
      "nav": "Direction créative",
      "navSub": "Identité · Webdesign · UX/UI",
      "docTitle": "Direction créative",
      "themeColor": "#0b0b0b",
      "idea": "Du premier croquis à l’interface.",
      "title": "Direction créative",
      "signature": "Tony Creative Design · Digital Intelligence",
      "heroMessage": "Je donne une identité aux marques et je conçois les interfaces qui les rendent utiles au quotidien.",
      "meta": [
        {
          "k": "Période",
          "v": "2021 → aujourd’hui"
        },
        {
          "k": "Champ",
          "v": "Design · Web · UX"
        },
        {
          "k": "Base",
          "v": "Bordeaux"
        }
      ],
      "manifesto": [
        "Un logo doit tenir sur une enseigne comme dans un écran de réservation. Je pars de ces usages pour choisir le signe, la typographie, les couleurs et les règles qui les relient.",
        "Je suis le projet jusqu’à la réalisation. Je dessine les parcours, prototype les écrans et prépare les fichiers que l’équipe pourra réutiliser."
      ],
      "careerNote": "Après mes premières missions de graphiste en 2021, je me suis formé à la conception d’interfaces avant de fonder Tony Creative Design en 2025.",
      "emphasis": [
        "tcd",
        "freelance",
        "edu-piscine",
        "edu-iscod"
      ],
      "families": [
        "creative",
        "digital",
        "ai",
        "business",
        "training",
        "art"
      ],
      "cta": {
        "title": "Un projet de direction artistique ?",
        "lead": "Parlons de votre marque, de ses publics et des supports à créer.",
        "primary": {
          "label": "Me contacter",
          "href": "#contact"
        },
        "ghost": {
          "label": "Voir mon parcours",
          "href": "#parcours",
          "external": false
        }
      },
      "blocks": [
        {
          "type": "feature",
          "kicker": "PRODUIT PHARE · CAS D’ÉTUDE",
          "project": "moodbase",
          "subtitle": "Transformer des références visuelles en brief de création",
          "lead": "Un client m’envoie cinq images. Il aime la couleur de la première, la matière de la deuxième et le cadrage de la dernière. J’ai conçu MoodBase pour retenir ces choix et les transmettre à la personne qui va créer.",
          "facets": [
            {
              "k": "Rôle",
              "v": "Conception produit · UX/UI · Direction créative"
            },
            {
              "k": "Nature",
              "v": "Application web"
            },
            {
              "k": "Écosystème",
              "v": "Tony Creative Design"
            },
            {
              "k": "Statut",
              "v": "En ligne"
            }
          ],
          "points": [
            {
              "n": "01",
              "t": "Cadrage du problème",
              "d": "Comprendre ce qu’une image seule laisse indécis dans un brief."
            },
            {
              "n": "02",
              "t": "Architecture de l’information",
              "d": "Réunir jusqu’à cinq références et les classer par intention."
            },
            {
              "n": "03",
              "t": "Design d’interface",
              "d": "Associer une note à chaque image pour désigner ce qu’il faut en retenir."
            },
            {
              "n": "04",
              "t": "Du prototype au produit",
              "d": "Tester le parcours de sélection et livrer un brief visuel à partager."
            }
          ]
        },
        {
          "type": "projects",
          "kicker": "PROJETS PERSONNELS",
          "title": "Marques et plateformes",
          "lead": "Les univers que j’ai créés et dont j’assure la direction artistique.",
          "variant": "owned",
          "items": [
            "tcd",
            "graphikly",
            "iacd",
            "atelier",
            "studio341"
          ]
        },
        {
          "type": "clients",
          "kicker": "SITES · IDENTITÉS · EXPÉRIENCES NUMÉRIQUES",
          "title": "Projets clients",
          "lead": "Deux projets en détail et une sélection de travaux graphiques pour des entreprises et des indépendants.",
          "featured": [
            "mlmassage",
            "tmelec"
          ],
          "secondary": [
            "polybats",
            "superofficiel",
            "emna",
            "alma"
          ]
        },
        {
          "type": "projects",
          "kicker": "RECHERCHE · PROTOTYPES · EN COURS",
          "title": "Explorations et prototypes",
          "lead": "Trois pistes de recherche autour des outils de création et de l’interface.",
          "variant": "minor",
          "items": [
            "moodpilot",
            "chroma",
            "vnlab"
          ]
        }
      ]
    },
    {
      "slug": "ia-formation",
      "role": "Consultant et formateur en intelligence artificielle",
      "roleSub": "Formation professionnelle · Conseil aux équipes",
      "num": "02",
      "nav": "IA & Formation",
      "navSub": "Conseil · Transmission",
      "docTitle": "IA & Formation",
      "themeColor": "#0b1b18",
      "idea": "Apprendre à faire, puis à vérifier.",
      "title": "IA & Formation",
      "signature": "Tony Creative Design · Conseil et formation IA",
      "heroMessage": "Je me forme à l’IA générative depuis le 30 novembre 2022, jour du lancement de ChatGPT. J’accompagne les équipes dans leurs usages quotidiens.",
      "meta": [
        {
          "k": "Pratique",
          "v": "Depuis 2022"
        },
        {
          "k": "Formation pro",
          "v": "Depuis 2026"
        },
        {
          "k": "Formats",
          "v": "Sur site · À distance"
        }
      ],
      "manifesto": [
        "Pour choisir un outil, je demande à l’équipe de me montrer une tâche qu’elle connaît bien. Nous comparons le résultat obtenu avec et sans IA, puis nous décidons où garder une validation humaine.",
        "Je prépare les exercices selon le métier et le niveau du groupe. Les participants repartent avec une méthode qu’ils ont testée sur un deuxième cas."
      ],
      "careerNote": "Mes années en logistique m’ont appris à repérer les informations qui se perdent entre deux postes. C’est souvent le point de départ de mes ateliers.",
      "emphasis": [
        "ia",
        "omega",
        "terrain",
        "tcd"
      ],
      "families": [
        "training",
        "ai",
        "business",
        "digital",
        "creative",
        "art"
      ],
      "cta": {
        "title": "Une équipe à former ?",
        "lead": "Indiquez-moi le métier du groupe et la tâche à travailler.",
        "primary": {
          "label": "Me contacter",
          "href": "#contact"
        },
        "ghost": {
          "label": "Voir mon parcours",
          "href": "#parcours",
          "external": false
        }
      },
      "blocks": [
        {
          "type": "pillars",
          "kicker": "TROIS PILIERS",
          "title": "Former, conseiller, intégrer",
          "items": [
            {
              "n": "01",
              "t": "Formation & transmission",
              "lead": "Rendre l’IA utilisable par des professionnels qui ne sont pas des spécialistes.",
              "list": [
                "Initiation et perfectionnement",
                "Exercices métier",
                "Ateliers en entreprise",
                "Évaluation des acquis",
                "Formation de référents"
              ]
            },
            {
              "n": "02",
              "t": "Orchestration & conseil",
              "lead": "Comprendre le métier avant de choisir le moindre outil.",
              "list": [
                "Observation du travail",
                "Comparaison des modèles",
                "Choix des données",
                "Contrôle des sources",
                "Documentation"
              ]
            },
            {
              "n": "03",
              "t": "Conception de solutions",
              "lead": "Matérialiser l’usage dans un objet réellement utilisable.",
              "list": [
                "Assistants métier",
                "Interfaces",
                "Automatisations",
                "Prototypes",
                "Tests et validation"
              ]
            }
          ]
        },
        {
          "type": "field",
          "kicker": "ORIGINE · PARCOURS",
          "title": "Avant l’IA, le terrain.",
          "paras": [
            "Sur un chantier puis en logistique, j’ai vu le coût d’une consigne mal transmise. Quand j’étudie un processus, je cherche qui saisit l’information, qui la vérifie et qui en dépend pour agir."
          ],
          "chain": [
            "Bâtiment",
            "Travaux publics",
            "Industrie / Logistique",
            "Design",
            "UX",
            "IA"
          ],
          "closing": "Cette expérience guide aussi ma pédagogie. Une consigne est claire quand une autre personne peut l’appliquer."
        },
        {
          "type": "process",
          "kicker": "MÉTHODE",
          "title": "De la tâche à l’autonomie",
          "lead": "Ma méthode pour intégrer un usage de l’IA et le transmettre.",
          "layout": "flow",
          "steps": [
            {
              "n": "01",
              "t": "Métier",
              "d": "Observer l’activité réelle."
            },
            {
              "n": "02",
              "t": "Besoin",
              "d": "Nommer ce qui coince."
            },
            {
              "n": "03",
              "t": "Cadrage",
              "d": "Délimiter ce qui vaut la peine."
            },
            {
              "n": "04",
              "t": "Outils / Modèles",
              "d": "Choisir ce qui est adapté."
            },
            {
              "n": "05",
              "t": "Conception",
              "d": "Dessiner l’outil autour de l’usage."
            },
            {
              "n": "06",
              "t": "Intégration",
              "d": "Le brancher au travail existant."
            },
            {
              "n": "07",
              "t": "Test",
              "d": "Confronter au réel, ajuster."
            },
            {
              "n": "08",
              "t": "Transmission",
              "d": "Rendre l’équipe autonome."
            }
          ]
        },
        {
          "type": "note",
          "kicker": "EXEMPLE PÉDAGOGIQUE · CAS FICTIF",
          "title": "Une réunion, deux informations à vérifier",
          "text": "La note indique une visite envisagée mardi matin. Le brouillon de l’IA la confirme à 9 h. Je demande aux participants de retrouver les deux écarts, de formuler une demande de confirmation et de refaire le contrôle sur un autre document.",
          "aside": {
            "label": "Référence externe",
            "text": "Profil formateur SENZA",
            "href": "https://senza-formations.com/formateur/profil-606-anthony"
          }
        }
      ]
    },
    {
      "slug": "business",
      "role": "Partenaire créatif et numérique B2B",
      "roleSub": "Tony Creative Design · Graphikly · IACD",
      "num": "03",
      "nav": "Business B2B",
      "navSub": "Graphikly · IACD",
      "docTitle": "Business B2B",
      "themeColor": "#1c1012",
      "idea": "Un interlocuteur dans la durée.",
      "title": "Business B2B",
      "signature": "Tony Creative Design · Missions en entreprise",
      "heroMessage": "Je réserve à votre équipe un nombre de jours défini ensemble, chaque semaine ou chaque mois. Je suis les projets sur douze mois.",
      "meta": [
        {
          "k": "Engagement",
          "v": "12 mois"
        },
        {
          "k": "Rythme",
          "v": "Semaine ou mois"
        },
        {
          "k": "Cadre",
          "v": "Entreprise"
        }
      ],
      "manifesto": [
        "J’interviens avec la direction, les équipes métier et les prestataires. Une journée peut servir à revoir une identité, à tester un outil ou à former les personnes qui vont s’en servir.",
        "Le temps réservé couvre mon accompagnement. Les projets qui demandent une production graphique ou un développement spécifique sont cadrés séparément avec Graphikly ou IACD."
      ],
      "careerNote": "De la gestion des flux en entreprise au pilotage de projets indépendants, j’ai appris à organiser le travail et à rendre les décisions faciles à reprendre.",
      "emphasis": [
        "tcd",
        "ia",
        "omega",
        "freelance"
      ],
      "families": [
        "business",
        "creative",
        "digital",
        "ai",
        "training",
        "art"
      ],
      "cta": {
        "title": "Un besoin régulier dans votre équipe ?",
        "lead": "Parlons de vos priorités et du rythme qui vous convient.",
        "primary": {
          "label": "Me contacter",
          "href": "#contact"
        },
        "ghost": {
          "label": "Voir mon parcours",
          "href": "#parcours",
          "external": false
        }
      },
      "blocks": [
        {
          "type": "feature",
          "kicker": "COLLABORATION PROFESSIONNELLE",
          "project": "mission",
          "subtitle": "Des journées réservées à vos équipes",
          "lead": "Nous fixons les objectifs, le volume de jours et les personnes à associer aux décisions. Le calendrier tient compte de vos temps forts.",
          "facets": [
            {
              "k": "Durée",
              "v": "Douze mois"
            },
            {
              "k": "Volume",
              "v": "Défini avec l’entreprise"
            },
            {
              "k": "Rythme",
              "v": "Hebdomadaire ou mensuel"
            },
            {
              "k": "Interlocuteur",
              "v": "Anthony Pereira"
            }
          ],
          "points": [
            {
              "n": "01",
              "t": "Cadrage",
              "d": "Choisir les sujets où mon intervention est utile."
            },
            {
              "n": "02",
              "t": "Priorités",
              "d": "Planifier les journées avec les responsables."
            },
            {
              "n": "03",
              "t": "Travail en équipe",
              "d": "Concevoir, arbitrer et tester avec les utilisateurs."
            },
            {
              "n": "04",
              "t": "Transmission",
              "d": "Remettre les fichiers, les choix et les méthodes."
            }
          ]
        },
        {
          "type": "projects",
          "variant": "services",
          "items": [
            "graphikly",
            "iacd"
          ],
          "kicker": "PRESTATIONS SUR PROJET",
          "title": "Graphikly et IACD",
          "lead": "Pour un même établissement, j’ai conçu l’identité et le parcours de réservation avec Graphikly, puis développé le module de cartes cadeaux avec IACD."
        },
        {
          "type": "process",
          "kicker": "MÉCANIQUE",
          "title": "Le cycle de production",
          "lead": "Chaque demande suit les mêmes étapes, de la première discussion à la livraison.",
          "layout": "line",
          "steps": [
            {
              "n": "01",
              "t": "Brief",
              "d": "Préciser le résultat attendu."
            },
            {
              "n": "02",
              "t": "Priorités",
              "d": "Fixer un ordre de travail."
            },
            {
              "n": "03",
              "t": "Production",
              "d": "Créer une première version."
            },
            {
              "n": "04",
              "t": "Révision",
              "d": "Tester avec les intéressés."
            },
            {
              "n": "05",
              "t": "Livraison",
              "d": "Transmettre les fichiers et les consignes."
            }
          ]
        },
        {
          "type": "levels",
          "kicker": "RELATION",
          "title": "Trois formats d’intervention",
          "lead": "Le rythme dépend du besoin et de la disponibilité de votre équipe.",
          "items": [
            {
              "n": "01",
              "t": "Expertise ponctuelle",
              "d": "Une consultation ou une journée consacrée à une décision précise."
            },
            {
              "n": "02",
              "t": "Accompagnement régulier",
              "d": "Un volume de jours réservé sur douze mois pour faire avancer plusieurs sujets."
            },
            {
              "n": "03",
              "t": "Projet sur mesure",
              "d": "Une identité, un site ou une application avec un périmètre et des livrables définis."
            }
          ],
          "note": "Les conditions sont établies avec l’entreprise avant le démarrage."
        }
      ]
    },
    {
      "slug": "atelier",
      "role": "Artiste peintre · Dessinateur · Illustrateur",
      "roleSub": "L’Atelier de Tony — œuvres originales et sur commande",
      "num": "04",
      "nav": "Atelier artistique",
      "navSub": "Peinture · Dessin · Commandes",
      "docTitle": "Atelier artistique",
      "themeColor": "#f3eee3",
      "idea": "Le trait, la couleur et la matière.",
      "title": "Atelier artistique",
      "signature": "L’Atelier de Tony — Artiste peintre · Dessin · Œuvres sur commande",
      "heroMessage": "Je peins, je dessine et je réalise des portraits sur commande. Depuis 2024, L’Atelier de Tony réunit ces différentes pratiques.",
      "meta": [
        {
          "k": "Pratique",
          "v": "Depuis l’enfance"
        },
        {
          "k": "Médiums",
          "v": "Peinture / Dessin"
        },
        {
          "k": "Nature",
          "v": "Œuvres uniques"
        }
      ],
      "manifesto": [
        "J’observe d’abord la silhouette et la lumière. Au crayon, je construis les volumes par couches. Sur toile, je cherche le contraste entre le contour et les aplats de couleur.",
        "Pour une commande, nous choisissons les références, le support et le format à partir de ce que la personne veut garder de son sujet."
      ],
      "careerNote": "Le dessin a précédé le graphisme dans mon parcours. J’ai ouvert L’Atelier de Tony en 2024 pour présenter mes œuvres et recevoir des commandes.",
      "emphasis": [
        "atelier"
      ],
      "families": [
        "art",
        "creative",
        "digital",
        "business",
        "ai",
        "training"
      ],
      "cta": {
        "title": "Un portrait ou une illustration ?",
        "lead": "Décrivez le sujet et le support que vous envisagez.",
        "primary": {
          "label": "Me contacter",
          "href": "#contact"
        },
        "ghost": {
          "label": "Visiter L’Atelier de Tony",
          "href": "https://www.tonycreativedesign.fr/atelier/",
          "external": true
        }
      },
      "blocks": [
        {
          "type": "branches",
          "kicker": "DEUX BRANCHES",
          "title": "L’œuvre personnelle et la commande",
          "items": [
            {
              "n": "01",
              "t": "Œuvre personnelle",
              "lead": "Le travail que je mène pour moi : c’est là que se fait la recherche.",
              "list": [
                "Peinture",
                "Dessin",
                "Recherche visuelle",
                "Matière",
                "Couleur",
                "Expression personnelle"
              ]
            },
            {
              "n": "02",
              "t": "Commandes",
              "lead": "Le travail que je mène pour quelqu’un : une intention précise, une pièce unique.",
              "list": [
                "Portraits",
                "Dessins",
                "Illustrations",
                "Pièces sur commande",
                "Œuvres personnalisées"
              ]
            }
          ]
        },
        {
          "type": "gallery",
          "kicker": "ŒUVRES",
          "title": "Un aperçu de l’atelier",
          "lead": "Peinture sur toile, travail au crayon et illustration numérique.",
          "items": [
            {
              "t": "Peinture n° 001",
              "cat": "Peinture sur toile",
              "src": "https://www.tonycreativedesign.fr/assets/art-p001-frontal.webp",
              "w": 1000,
              "h": 1356,
              "alt": "Visage aux yeux clos sur une toile peinte"
            },
            {
              "t": "Le visage",
              "cat": "Détail de la toile",
              "src": "https://www.tonycreativedesign.fr/assets/art-p001-detail-visage.webp",
              "w": 520,
              "h": 520,
              "alt": "Trait noir et ocres du visage"
            },
            {
              "t": "Egypt Girl",
              "cat": "Illustration numérique",
              "src": "https://www.tonycreativedesign.fr/assets/art-egypt.webp",
              "w": 741,
              "h": 1048,
              "alt": "Portrait illustré aux tons cuivrés"
            },
            {
              "t": "Aku Aku",
              "cat": "Crayons de couleur",
              "src": "https://www.tonycreativedesign.fr/assets/art-aku-aku.webp",
              "w": 1080,
              "h": 1440,
              "alt": "Dessin au crayon de couleur sur papier"
            },
            {
              "t": "La floraison",
              "cat": "Détail de la toile",
              "src": "https://www.tonycreativedesign.fr/assets/art-p001-detail-floraison.webp",
              "w": 560,
              "h": 560,
              "alt": "Rehauts de peinture blanche"
            }
          ]
        }
      ]
    },
    {
      "slug": "collaborations",
      "role": "Directeur créatif · Création de projets communs",
      "roleSub": "Design, culture et produits numériques",
      "num": "05",
      "nav": "Collaborations",
      "navSub": "Art · Design · Innovation",
      "docTitle": "Collaborations",
      "themeColor": "#121321",
      "idea": "Concevoir à plusieurs dès le début.",
      "title": "Collaborations",
      "signature": "Ouvert aux projets qui traversent les disciplines",
      "heroMessage": "Je travaille avec des artistes, des studios et des entrepreneurs dès la première idée. Ensemble, nous choisissons une direction et réalisons un premier prototype.",
      "meta": [
        {
          "k": "Croisements",
          "v": "Design × IA × Art × Business"
        },
        {
          "k": "Disponibilité",
          "v": "Ouvert aux projets"
        },
        {
          "k": "Format",
          "v": "Bordeaux · à distance"
        }
      ],
      "manifesto": [
        "Un morceau de musique peut appeler une pochette et un film. Une difficulté de terrain peut donner naissance à une application. Ce qui m’intéresse, c’est de chercher la forme du projet avec ceux qui le portent.",
        "Nous précisons les contributions, les décisions et les crédits de chacun, puis nous testons une première version avant de nous engager sur la suite."
      ],
      "careerNote": "Le dessin, la conception d’interfaces et la formation m’ont appris à travailler avec des personnes qui n’emploient pas le même vocabulaire.",
      "emphasis": [
        "terrain",
        "omega",
        "freelance",
        "atelier",
        "tcd"
      ],
      "families": [
        "creative",
        "ai",
        "art",
        "business",
        "digital",
        "training"
      ],
      "cta": {
        "title": "Une idée à développer ensemble ?",
        "lead": "Partagez le point de départ et ce que vous souhaitez construire.",
        "primary": {
          "label": "Me contacter",
          "href": "#contact"
        },
        "ghost": {
          "label": "Voir mon parcours",
          "href": "#parcours",
          "external": false
        }
      },
      "blocks": [
        {
          "type": "convergence",
          "kicker": "CONVERGENCE",
          "title": "Connecter les disciplines",
          "lead": "Chaque territoire apporte quelque chose que les autres n’ont pas. Une collaboration réussie en mobilise plusieurs à la fois.",
          "items": [
            {
              "n": "01",
              "t": "Direction créative",
              "d": "La grille, la précision, le système visuel."
            },
            {
              "n": "02",
              "t": "IA & Formation",
              "d": "Les flux, les connexions, la mise en système."
            },
            {
              "n": "03",
              "t": "Business",
              "d": "La structure, le cadre, la production tenable."
            },
            {
              "n": "04",
              "t": "Atelier",
              "d": "La matière, le geste, la charge émotionnelle."
            }
          ]
        },
        {
          "type": "openfield",
          "kicker": "CHAMP OUVERT",
          "title": "Ce qui m’intéresse",
          "cols": [
            {
              "t": "Territoires",
              "items": [
                "Direction créative",
                "Design",
                "Produits numériques",
                "IA & innovation",
                "Art",
                "Musique",
                "Culture",
                "Éditorial",
                "Entrepreneuriat",
                "Concepts expérimentaux",
                "Projets pluridisciplinaires"
              ]
            },
            {
              "t": "Interlocuteurs",
              "items": [
                "Artistes",
                "Studios",
                "Agences",
                "Entreprises",
                "Organismes de formation",
                "Entrepreneurs",
                "Collectifs",
                "Créateurs",
                "Porteurs de projet"
              ]
            }
          ]
        },
        {
          "type": "note",
          "kicker": "EXEMPLE",
          "title": "341STUDIO · NightFury · 341Records",
          "text": "Avec 341STUDIO, NightFury et 341Records, j’explore les liens entre musique et image. Je travaille la façon dont un univers sonore peut se prolonger dans une identité graphique et des supports de diffusion."
        }
      ]
    }
  ];

  const BY_SLUG = {};
  TERRITORIES.forEach(t => { BY_SLUG[t.slug] = t; });
  const DEFAULT_SLUG = 'direction-creative';

  /* ============================================================
     1. HTML HELPERS
     ============================================================ */
  const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function extAttrs(url) {
    return url ? ' target="_blank" rel="noopener noreferrer"' : '';
  }

  function markSvg(key) {
    return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">${MARKS[key] || MARKS.orbit}</svg>`;
  }

  // Les visuels du studio se superposent à une composition locale de secours.
  const covers = {
    moodbase: ['assets/mood.webp'],
    tcd: ['assets/core.webp'],
    graphikly: ['assets/atrium.webp'],
    iacd: ['assets/iacd-mark.webp'],
    atelier: ['assets/art-p001-detail-visage.webp'],
    mlmassage: ['dossiers/ml-sauge.png','dossiers/ml-salon.webp'],
    tmelec: ['assets/tm-large.webp','dossiers/tm.webp'],
    alma: ['assets/gk-alma.webp']
  };

  function workVisual(id) {
    const images = (covers[id] || []).map(src =>
      `<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="https://www.tonycreativedesign.fr/${src}">`).join('');
    const graphics = {
      chroma: ['#311d72','#574cff','#a5baff','#fbebd9','#ffaf22','#fe5836','#a40439'],
      moodpilot: ['#f7efdf','#b9ac95','#283831','#a0b0a1','#ef773e']
    };
    const bands = (graphics[id] || []).map(color => `<i style="--swatch:${color}"></i>`).join('');
    const letters = images ? `<b>${esc(PROJECTS[id].glyph)}</b>` : '';
    return `<div class="work-art art-${id}">${letters}${bands}${images}</div>`;
  }

  function projectCard(id, variant, index) {
    const p = PROJECTS[id];
    if (!p) return '';
    const isLink = Boolean(p.url) && !p.status;
    const tag = isLink ? 'a' : 'article';
    const href = isLink ? ` href="${esc(p.url)}"${extAttrs(p.url)}` : '';
    const label = isLink ? ` aria-label="${esc(p.name)} — ${esc(p.kicker.toLowerCase())} (nouvelle fenêtre)"` : '';
    const action = isLink
      ? '<span class="pcard-arrow" aria-hidden="true">↗</span>'
      : p.status
        ? `<a class="work-status" href="${esc(p.url)}"${extAttrs(p.url)} aria-label="${esc(p.name)} · ${esc(p.status)} (nouvelle fenêtre)">${esc(p.status)} <span aria-hidden="true">↗</span></a>`
        : '<span class="pcard-nolink"></span>';

    return `
      <${tag} class="pcard pcard--${variant}${isLink ? '' : ' pcard--static'}"${href}${label} style="--i:${index}">
        <div class="pcard-head">
          <span class="pcard-num">${String(index + 1).padStart(2, '0')}</span>
          <span class="pcard-context">${esc(p.context)}</span>
        </div>
        <div class="pcard-visual" aria-hidden="true">
          ${variant === 'services' ? markSvg(p.mark) + '<span class="pcard-glyph">' + esc(p.glyph) + '</span>' : workVisual(id)}
        </div>
        <div class="pcard-body">
          <span class="pcard-kicker">${esc(p.kicker)}</span>
          <h4 class="pcard-name">${esc(p.name)}</h4>
          <p class="pcard-desc">${esc(p.desc)}</p>
        </div>
        <div class="pcard-foot">
          <div class="pcard-tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
          ${action}
        </div>
      </${tag}>`;
  }

  /* A featured client case: bigger, with its facets exposed like a mini case study. */
  function clientFeatureCard(id, index) {
    const p = PROJECTS[id];
    if (!p) return '';
    const isLink = Boolean(p.url);
    const tag = isLink ? 'a' : 'article';
    const href = isLink ? ` href="${esc(p.url)}"${extAttrs(p.url)}` : '';
    const label = isLink ? ` aria-label="${esc(p.name)} — ${esc(p.kicker.toLowerCase())} (nouvelle fenêtre)"` : '';
    const facets = (p.facets || []).map(f => `
      <div class="cfeat-facet"><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('');

    return `
      <${tag} class="cfeat${isLink ? '' : ' cfeat--static'}"${href}${label} style="--i:${index}">
        <div class="cfeat-head">
          <span class="cfeat-num">${String(index + 1).padStart(2, '0')}</span>
          <span class="cfeat-context">${esc(p.context)}</span>
        </div>
        <div class="cfeat-visual" aria-hidden="true">
          ${workVisual(id)}
        </div>
        <div class="cfeat-body">
          <span class="cfeat-kicker">${esc(p.kicker)}</span>
          <h4 class="cfeat-name">${esc(p.name)}</h4>
          <p class="cfeat-desc">${esc(p.desc)}</p>
          ${facets ? `<dl class="cfeat-facets">${facets}</dl>` : ''}
        </div>
        <div class="cfeat-foot">
          <div class="cfeat-tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
          ${isLink
            ? '<span class="cfeat-cta">Voir le site <span aria-hidden="true">↗</span></span>'
            : '<span class="pcard-nolink">Projet client</span>'}
        </div>
      </${tag}>`;
  }

  function blockHead(b) {
    if (!b.kicker && !b.title) return '';
    return `
      <header class="block-head">
        ${b.kicker ? `<span class="block-kicker"><span class="block-kicker-mark" aria-hidden="true"></span>${esc(b.kicker)}</span>` : ''}
        ${b.title ? `<h3 class="block-title">${esc(b.title)}</h3>` : ''}
        ${b.lead ? `<p class="block-lead">${esc(b.lead)}</p>` : ''}
      </header>`;
  }

  /* ============================================================
     2. BLOCK RENDERERS
     ============================================================ */
  const RENDER = {
    feature(b) {
      const p = PROJECTS[b.project] || {};
      const link = p.url
        ? `<a class="btn btn-primary" href="${esc(p.url)}"${extAttrs(p.url)}>
             <span class="btn-label">Voir ${esc(p.name)}</span><span class="btn-arrow" aria-hidden="true">↗</span>
           </a>`
        : '';
      return `
        <section class="block block--feature reveal">
          <div class="feature">
            <div class="feature-main">
              <span class="block-kicker"><span class="block-kicker-mark" aria-hidden="true"></span>${esc(b.kicker)}</span>
              <h3 class="feature-name">${esc(p.name || '')}</h3>
              <p class="feature-subtitle">${esc(b.subtitle)}</p>
              <p class="feature-lead">${esc(b.lead)}</p>
              <ol class="feature-points">
                ${b.points.map(pt => `
                  <li class="feature-point">
                    <span class="feature-point-num">${esc(pt.n)}</span>
                    <div>
                      <h4 class="feature-point-title">${esc(pt.t)}</h4>
                      <p class="feature-point-desc">${esc(pt.d)}</p>
                    </div>
                  </li>`).join('')}
              </ol>
              ${link ? `<div class="feature-actions">${link}</div>` : ''}
            </div>
            <aside class="feature-side">
              <div class="feature-visual" aria-hidden="true">
                ${b.project === 'moodbase' ? workVisual(b.project) : markSvg(p.mark) + '<span class="feature-visual-glyph">' + esc(p.glyph || '') + '</span>'}
              </div>
              <dl class="feature-facets">
                ${b.facets.map(f => `<div class="feature-facet"><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}
              </dl>
              <div class="feature-tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
            </aside>
          </div>
        </section>`;
    },

    projects(b) {
      return `
        <section class="block block--projects reveal">
          ${blockHead(b)}
          <div class="pgrid pgrid--${b.variant} reveal-stagger">
            ${b.items.map((id, i) => projectCard(id, b.variant, i)).join('')}
          </div>
        </section>`;
    },

    /* Two tiers in one block: the two flagship client cases, then the rest. */
    clients(b) {
      return `
        <section class="block block--clients reveal">
          ${blockHead(b)}
          <div class="cgrid reveal-stagger">
            ${b.featured.map((id, i) => clientFeatureCard(id, i)).join('')}
          </div>
          <div class="pgrid pgrid--clients reveal-stagger">
            ${b.secondary.map((id, i) => projectCard(id, 'clients', i)).join('')}
          </div>
        </section>`;
    },

    pillars(b) {
      return `
        <section class="block block--pillars reveal">
          ${blockHead(b)}
          <div class="pillars reveal-stagger">
            ${b.items.map(it => `
              <article class="pillar">
                <span class="pillar-num">${esc(it.n)}</span>
                <h4 class="pillar-title">${esc(it.t)}</h4>
                <p class="pillar-lead">${esc(it.lead)}</p>
                <ul class="pillar-list">
                  ${it.list.map(l => `<li>${esc(l)}</li>`).join('')}
                </ul>
              </article>`).join('')}
          </div>
        </section>`;
    },

    field(b) {
      return `
        <section class="block block--field reveal">
          <div class="field">
            <div class="field-text">
              <span class="block-kicker"><span class="block-kicker-mark" aria-hidden="true"></span>${esc(b.kicker)}</span>
              <h3 class="field-title">${esc(b.title)}</h3>
              ${b.paras.map(p => `<p class="field-para">${esc(p)}</p>`).join('')}
              <p class="field-closing">${esc(b.closing)}</p>
            </div>
            <ol class="field-chain" aria-label="Progression du parcours, du terrain vers l’IA">
              ${b.chain.map((c, i) => `
                <li class="field-step" style="--i:${i}">
                  <span class="field-step-dot" aria-hidden="true"></span>
                  <span class="field-step-num">${String(i + 1).padStart(2, '0')}</span>
                  <span class="field-step-label">${esc(c)}</span>
                </li>`).join('')}
            </ol>
          </div>
        </section>`;
    },

    process(b) {
      return `
        <section class="block block--process reveal">
          ${blockHead(b)}
          <ol class="process process--${b.layout} reveal-stagger">
            ${b.steps.map((s, i) => `
              <li class="process-step" style="--i:${i}">
                <span class="process-step-num">${esc(s.n)}</span>
                <h4 class="process-step-title">${esc(s.t)}</h4>
                <p class="process-step-desc">${esc(s.d)}</p>
                <span class="process-step-link" aria-hidden="true"></span>
              </li>`).join('')}
          </ol>
        </section>`;
    },

    levels(b) {
      return `
        <section class="block block--levels reveal">
          ${blockHead(b)}
          <div class="levels reveal-stagger">
            ${b.items.map(it => `
              <article class="level">
                <span class="level-num">${esc(it.n)}</span>
                <h4 class="level-title">${esc(it.t)}</h4>
                <p class="level-desc">${esc(it.d)}</p>
              </article>`).join('')}
          </div>
          ${b.note ? `<p class="levels-note">${esc(b.note)}</p>` : ''}
        </section>`;
    },

    branches(b) {
      return `
        <section class="block block--branches reveal">
          ${blockHead(b)}
          <div class="branches reveal-stagger">
            ${b.items.map(it => `
              <article class="branch">
                <span class="branch-num">${esc(it.n)}</span>
                <h4 class="branch-title">${esc(it.t)}</h4>
                <p class="branch-lead">${esc(it.lead)}</p>
                <ul class="branch-list">${it.list.map(l => `<li>${esc(l)}</li>`).join('')}</ul>
              </article>`).join('')}
          </div>
        </section>`;
    },

    gallery(b) {
      return `
        <section class="block block--gallery reveal">
          ${blockHead(b)}
          <div class="gallery">
            ${b.items.map((it, i) => `
              <figure class="art" style="--i:${i}">
                <div class="art-frame">
                  <img src="${esc(it.src)}" referrerpolicy="no-referrer"
                       width="${it.w}" height="${it.h}"
                       alt="${esc(it.alt)}" loading="lazy" decoding="async">
                </div>
                <figcaption class="art-caption">
                  <span class="art-cat">${esc(it.cat)}</span>
                  <span class="art-title">${esc(it.t)}</span>
                </figcaption>
              </figure>`).join('')}
          </div>
          <a class="note-link" href="https://www.tonycreativedesign.fr/atelier/galerie/" target="_blank" rel="noopener noreferrer">Voir toute la galerie <span aria-hidden="true">↗</span></a>
        </section>`;
    },

    convergence(b) {
      return `
        <section class="block block--convergence reveal">
          ${blockHead(b)}
          <div class="converge reveal-stagger">
            ${b.items.map(it => `
              <article class="converge-cell converge-cell--${it.n}">
                <span class="converge-num">${esc(it.n)}</span>
                <h4 class="converge-title">${esc(it.t)}</h4>
                <p class="converge-desc">${esc(it.d)}</p>
              </article>`).join('')}
            <span class="converge-core" aria-hidden="true"></span>
          </div>
        </section>`;
    },

    openfield(b) {
      return `
        <section class="block block--openfield reveal">
          ${blockHead(b)}
          <div class="openfield">
            ${b.cols.map(c => `
              <div class="openfield-col">
                <h4 class="openfield-title">${esc(c.t)}</h4>
                <ul class="openfield-list">${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
              </div>`).join('')}
          </div>
        </section>`;
    },

    note(b) {
      const link = b.link
        ? `<a class="note-link" href="${esc(b.link.href)}"${b.link.external ? extAttrs(b.link.href) : ''}>
             <span>${esc(b.link.label)}</span><span aria-hidden="true">↗</span></a>`
        : '';
      const aside = b.aside
        ? `<p class="note-aside"><span>${esc(b.aside.label)}</span>
             <a href="${esc(b.aside.href)}" target="_blank" rel="noopener noreferrer">${esc(b.aside.text)} <span aria-hidden="true">↗</span></a></p>`
        : '';
      return `
        <section class="block block--note reveal">
          <div class="note">
            <div class="note-body">
              <span class="block-kicker"><span class="block-kicker-mark" aria-hidden="true"></span>${esc(b.kicker)}</span>
              <h3 class="note-title">${esc(b.title)}</h3>
              <p class="note-text">${esc(b.text)}</p>
              ${link}
              ${aside}
            </div>
          </div>
        </section>`;
    }
  };

  function renderCta(t) {
    const g = t.cta.ghost;
    return `
      <section class="block block--cta reveal">
        <div class="stage-cta">
          <div>
            <h3 class="stage-cta-title">${esc(t.cta.title)}</h3>
            <p class="stage-cta-lead">${esc(t.cta.lead)}</p>
          </div>
          <div class="stage-cta-actions">
            <a class="btn btn-primary" href="${esc(t.cta.primary.href)}" data-magnetic>
              <span class="btn-label">${esc(t.cta.primary.label)}</span><span class="btn-arrow" aria-hidden="true">↗</span>
            </a>
            <a class="btn btn-ghost" href="${esc(g.href)}"${g.external ? extAttrs(g.href) : ''} data-magnetic>
              <span class="btn-label">${esc(g.label)}</span>${g.external ? '<span class="btn-arrow" aria-hidden="true">↗</span>' : ''}
            </a>
          </div>
        </div>
      </section>`;
  }

  function renderStage(t) {
    return `
      <div class="stage-intro">
        <div class="stage-intro-head">
          <span class="stage-num">${esc(t.num)}</span>
          <span class="stage-rule" aria-hidden="true"></span>
          <span class="stage-signature">${esc(t.signature)}</span>
        </div>
        <h2 class="stage-title">${esc(t.title)}</h2>
        <p class="stage-idea">${esc(t.idea)}</p>
        <div class="stage-manifesto">
          ${t.manifesto.map(p => `<p>${esc(p)}</p>`).join('')}
        </div>
      </div>
      ${t.blocks.map(b => (RENDER[b.type] ? RENDER[b.type](b) : '')).join('')}
      ${renderCta(t)}`;
  }

  function renderFamilies(t) {
    return t.families.map((key, i) => {
      const f = FAMILIES[key];
      if (!f) return '';
      return `
        <article class="family" style="--i:${i}" data-family="${esc(key)}">
          <header class="family-head">
            <span class="family-num">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="family-name">${esc(f.name)}</h3>
          </header>
          <p class="family-lead">${esc(f.lead)}</p>
          <ul class="family-list">${f.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </article>`;
    }).join('');
  }

  /* ============================================================
     3. TERRITORY CONTROLLER
     ============================================================ */
  const state = { slug: null, transitioning: false };

  function initTerritories() {
    const root = document.documentElement;
    const body = document.body;
    const stage = document.getElementById('territory-stage');
    const familiesWrap = document.getElementById('families');
    const nav = document.querySelector('.tnav');
    const buttons = Array.from(document.querySelectorAll('.tnav-btn'));
    const marker = document.querySelector('.tnav-marker');
    const heroMsg = document.getElementById('hero-territory-message');
    const heroMeta = document.getElementById('hero-territory-meta');
    const heroRole = document.getElementById('hero-role');
    const heroRoleSub = document.getElementById('hero-role-sub');
    const careerNote = document.getElementById('career-note');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function positionMarker(btn) {
      if (!marker || !btn || !nav) return;
      const stacked = window.matchMedia('(max-width: 880px)').matches;
      const navRect = nav.getBoundingClientRect();
      const r = btn.getBoundingClientRect();
      if (stacked) {
        marker.style.transform = `translateY(${r.top - navRect.top}px)`;
        marker.style.width = '100%';
        marker.style.height = r.height + 'px';
      } else {
        marker.style.transform = `translateX(${r.left - navRect.left}px)`;
        marker.style.width = r.width + 'px';
        marker.style.height = '100%';
      }
    }

    function setActiveButton(slug) {
      buttons.forEach(b => {
        const active = b.dataset.territory === slug;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.setAttribute('tabindex', active ? '0' : '-1');
      });
      const active = buttons.find(b => b.dataset.territory === slug);
      requestAnimationFrame(() => positionMarker(active));
    }

    function paintHero(t) {
      if (heroRole) heroRole.textContent = t.role;
      if (heroRoleSub) heroRoleSub.textContent = t.roleSub;
      if (heroMsg) heroMsg.textContent = t.heroMessage;
      if (heroMeta) {
        heroMeta.innerHTML = t.meta.map(m => `
          <div class="hero-metric">
            <span class="hero-metric-k">${esc(m.k)}</span>
            <span class="hero-metric-v">${esc(m.v)}</span>
          </div>`).join('');
      }
      if (careerNote) careerNote.textContent = t.careerNote;
      if (themeMeta) themeMeta.setAttribute('content', t.themeColor);
      document.title = `${t.docTitle} — Anthony Pereira | CV 2027`;
      document.querySelectorAll('[data-career-key]').forEach(el => {
        el.classList.toggle('is-emphasis', t.emphasis.includes(el.dataset.careerKey));
      });
    }

    function paint(t) {
      if (stage) {
        stage.setAttribute('aria-labelledby', 'tab-' + t.slug);
        stage.innerHTML = renderStage(t);
        stage.querySelectorAll('.work-art img').forEach(image => {
          const unavailable = () => image.remove();
          image.addEventListener('error', unavailable, {once:true});
          if (image.complete && !image.naturalWidth) unavailable();
        });
        stage.querySelectorAll('.art-frame img').forEach(image => {
          const unavailable = () => { image.hidden = true; image.parentElement.hidden = true; };
          image.addEventListener('error', unavailable, {once:true});
          if (image.complete && !image.naturalWidth) unavailable();
        });
      }
      if (familiesWrap) familiesWrap.innerHTML = renderFamilies(t);
      paintHero(t);
      observeNew();
      bindMagneticButtons(document.querySelectorAll('[data-magnetic]'));
      bindInternalScroll(document.querySelectorAll('#territory-stage a[href^="#"]'));
    }

    let switchTimer, finishTimer;
    function apply(slug, opts) {
      const t = BY_SLUG[slug] || BY_SLUG[DEFAULT_SLUG];
      const options = opts || {};
      if (state.slug === t.slug && !options.force) {
        setActiveButton(t.slug);
        return;
      }
      window.clearTimeout(switchTimer);
      window.clearTimeout(finishTimer);
      body.classList.remove('is-switching', 'is-switched');
      state.slug = t.slug;
      root.dataset.territory = t.slug;
      body.dataset.territory = t.slug;
      setActiveButton(t.slug);

      if (options.instant || reduced) {
        paint(t);
        return;
      }

      state.transitioning = true;
      body.classList.add('is-switching');
      switchTimer = window.setTimeout(() => {
        paint(t);
        body.classList.remove('is-switching');
        body.classList.add('is-switched');
        finishTimer = window.setTimeout(() => {
          body.classList.remove('is-switched');
          state.transitioning = false;
        }, 520);
      }, 260);
    }

    function go(slug, push) {
      apply(slug);
      if (push !== false && window.history && window.history.pushState) {
        if (window.location.hash === '#' + slug) return;
        try { window.history.pushState({ territory: slug }, '', '#' + slug); }
        catch { window.location.hash = slug; }
      }
    }

    buttons.forEach((b, idx) => {
      b.addEventListener('click', () => go(b.dataset.territory));
      b.addEventListener('keydown', e => {
        const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
        if (!keys.includes(e.key)) return;
        e.preventDefault();
        const last = buttons.length - 1;
        let next = idx;
        if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = last;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = idx <= 0 ? last : idx - 1;
        else next = idx >= last ? 0 : idx + 1;
        buttons[next].focus();
        go(buttons[next].dataset.territory);
      });
    });

    window.addEventListener('hashchange', () => {
      const slug = (location.hash || '').replace('#', '');
      if (BY_SLUG[slug] || !slug) apply(BY_SLUG[slug] ? slug : DEFAULT_SLUG);
    });

    window.addEventListener('resize', () => {
      const active = buttons.find(b => b.classList.contains('is-active'));
      requestAnimationFrame(() => positionMarker(active));
    });

    // Initial paint — honour a shared territory URL, default otherwise.
    const initialSlug = (location.hash || '').replace('#', '');
    const startSlug = BY_SLUG[initialSlug] ? initialSlug : DEFAULT_SLUG;
    if (marker) marker.style.transition = 'none';
    apply(startSlug, { instant: true, force: true });
    requestAnimationFrame(() => {
      const active = buttons.find(b => b.classList.contains('is-active'));
      positionMarker(active);
      requestAnimationFrame(() => { if (marker) marker.style.transition = ''; });
    });
  }

  /* ============================================================
     4. SCROLL REVEAL
     ============================================================ */
  let revealObserver = null;
  let staggerObserver = null;

  function initRevealSystem() {
    if (reduced) {
      document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('is-visible'));
      return;
    }
    const staticTargets = [
      '.section-head', '.career-item', '.career-toggle-wrap',
      '.edu-card', '.education', '.tools-section-head', '.tools-cluster',
      '.contact-block > *', '.section-lead'
    ];
    staticTargets.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => el.classList.add('reveal'));
    });

    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -70px 0px' });

    staggerObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          staggerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.edu-grid, .family-grid, .tools-grid').forEach(g => g.classList.add('reveal-stagger'));
    observeNew();
  }

  /* Observe freshly rendered nodes; anything already on screen reveals at once. */
  function observeNew() {
    if (reduced || !revealObserver) {
      document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('is-visible'));
      return;
    }
    const vh = window.innerHeight || 0;
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
      if (el.dataset.observed === '1') return;
      el.dataset.observed = '1';
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add('is-visible');
      else revealObserver.observe(el);
    });
    document.querySelectorAll('.reveal-stagger:not(.is-visible)').forEach(el => {
      if (el.dataset.observedStagger === '1') return;
      el.dataset.observedStagger = '1';
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add('is-visible');
      else staggerObserver.observe(el);
    });
  }

  /* ============================================================
     5. CAREER — essentiel / complet
     ============================================================ */
  function initCareer() {
    const btn = document.querySelector('.career-toggle');
    const extra = document.getElementById('career-full');
    if (!btn || !extra) return;
    btn.addEventListener('click', () => {
      const open = extra.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      extra.hidden = !open;
      btn.querySelector('.career-toggle-label').textContent =
        open ? 'Masquer le parcours complet' : 'Voir le parcours complet';
      if (open) observeNew();
    });
  }

  /* ============================================================
     6. MOBILE NAV
     ============================================================ */
  function initNavToggle() {
    const burger = document.querySelector('.nav-burger');
    const nav = document.querySelector('.topnav');
    if (!burger || !nav) return;
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.classList.toggle('is-active', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('no-scroll', open);
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        burger.classList.remove('is-active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  /* ============================================================
     7. SMOOTH SCROLL — internal anchors keep the territory hash intact
     ============================================================ */
  function bindInternalScroll(nodes) {
    nodes.forEach(a => {
      if (a.dataset.scrollBound === '1') return;
      a.dataset.scrollBound = '1';
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (!id || id === '#' || id.length < 2) return;
        if (BY_SLUG[id.slice(1)]) return; // territory links are handled elsewhere
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.pageYOffset - 90;
        window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      });
    });
  }

  function initSmoothScroll() {
    bindInternalScroll(document.querySelectorAll('a[href^="#"]'));
  }

  /* ============================================================
     8. TOPBAR SCROLL
     ============================================================ */
  function initTopbarScroll() {
    const topbar = document.querySelector('.topbar');
    if (!topbar) return;
    let lastY = window.pageYOffset;
    let ticking = false;
    function update() {
      const y = window.pageYOffset;
      const delta = y - lastY;
      if (y < 80) topbar.classList.remove('is-hidden');
      else if (delta > 6) topbar.classList.add('is-hidden');
      else if (delta < -6) topbar.classList.remove('is-hidden');
      topbar.classList.toggle('is-scrolled', y > 40);
      lastY = y;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
  }

  /* ============================================================
     9. SCROLL SPY
     ============================================================ */
  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.topnav a');
    if (!sections.length || !links.length) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
      });
    }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
    sections.forEach(s => observer.observe(s));
  }

  /* ============================================================
     10. CURSOR LIGHT
     ============================================================ */
  function initCursorLight() {
    const light = document.getElementById('cursorLight');
    if (!light) return;
    let mx = 0, my = 0, lx = 0, ly = 0, raf = null;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      light.style.opacity = '1';
      if (!raf) raf = requestAnimationFrame(loop);
    });
    document.addEventListener('mouseleave', () => { light.style.opacity = '0'; });
    function loop() {
      lx += (mx - lx) * 0.12;
      ly += (my - ly) * 0.12;
      light.style.left = lx + 'px';
      light.style.top = ly + 'px';
      if (Math.abs(mx - lx) > 0.1 || Math.abs(my - ly) > 0.1) raf = requestAnimationFrame(loop);
      else raf = null;
    }
  }

  /* ============================================================
     11. MAGNETIC BUTTONS
     ============================================================ */
  function initMagneticButtons() {
    bindMagneticButtons(document.querySelectorAll('[data-magnetic]'));
  }

  function bindMagneticButtons(nodes) {
    if (reduced || isCoarse) return;
    nodes.forEach(el => {
      if (el.dataset.magneticBound === '1') return;
      el.dataset.magneticBound = '1';
      const strength = 0.16;
      const max = 12;
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        const tx = Math.max(Math.min(x * strength, max), -max);
        const ty = Math.max(Math.min(y * strength, max), -max);
        el.style.transform = `translate(${tx}px, ${ty}px)`;
        const label = el.querySelector('.btn-label, .contact-primary-email');
        if (label) label.style.transform = `translate(${tx * 0.35}px, ${ty * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
        const label = el.querySelector('.btn-label, .contact-primary-email');
        if (label) label.style.transform = '';
      });
    });
  }

  /* ============================================================
     12. PARALLAX
     ============================================================ */
  function initParallax() {
    const photo = document.querySelector('.hero-photo');
    const glowA = document.querySelector('.ambient-glow--a');
    const glowB = document.querySelector('.ambient-glow--b');
    if (photo) {
      const hero = photo.closest('.hero');
      if (hero) {
        hero.addEventListener('mousemove', e => {
          const r = hero.getBoundingClientRect();
          const cx = (e.clientX - r.left) / r.width - 0.5;
          const cy = (e.clientY - r.top) / r.height - 0.5;
          photo.style.transform = `translate3d(${cx * 10}px, ${cy * 7}px, 0)`;
        });
        hero.addEventListener('mouseleave', () => { photo.style.transform = ''; });
      }
    }
    let ticking = false;
    function onScroll() {
      const y = window.pageYOffset;
      if (glowA) glowA.style.transform = `translate3d(0, ${y * 0.07}px, 0)`;
      if (glowB) glowB.style.transform = `translate3d(0, ${y * -0.05}px, 0)`;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
  }

  /* ============================================================
     BOOT
     ============================================================ */
  document.addEventListener('DOMContentLoaded', () => {
    initRevealSystem();
    initTerritories();
    initCareer();
    initNavToggle();
    initSmoothScroll();
    initTopbarScroll();
    initScrollSpy();
    if (!isCoarse && !reduced) {
      initCursorLight();
      initMagneticButtons();
      initParallax();
    }
  });

  /* If the preference flips to "reduce" mid-visit, nothing may stay stranded at opacity 0. */
  motionQuery.addEventListener('change', e => {
    reduced = e.matches;
    if (reduced) {
      document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('is-visible'));
    } else {
      observeNew();
    }
  });

  window.__cv = {
    get reduced() { return reduced; },
    isCoarse,
    territories: TERRITORIES.map(t => t.slug)
  };
})();

