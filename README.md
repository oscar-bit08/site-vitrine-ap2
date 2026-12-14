# 🚲 Atelier Roue Libre — Site vitrine

Site vitrine d'un atelier de réparation de vélos (**entreprise fictive**) : présentation de l'activité,
catalogue des services, formulaire de contact / demande de devis contrôlé en JavaScript,
conformité RGPD et optimisation SEO.

Réalisation professionnelle n°2 — BTS SIO option SLAM (épreuve E6), BTS blanc 12/2026.

**Accès unique aux productions : ce dépôt GitHub** (code source, historique de commits, documentation, jeu d'essai, captures).

## Arborescence du site

```
[Accueil (index.html)] <---> [Services (services.html)] <---> [Contact (contact.html)]
                       + [Mentions légales et RGPD (legal.html)]
```

`legal.html` contient deux parties : `#mentions` (mentions légales) et `#confidentialite` (politique RGPD).
Elles sont accessibles depuis le pied de page de chaque page.

## Structure des fichiers

```
site-vitrine-ap2/
├── index.html, services.html, contact.html, legal.html
├── style.css      → mise en forme responsive (Flexbox + Grid + media query)
├── script.js      → bandeau RGPD + validation du formulaire
├── images/        → logo (SVG) et photo de l'accueil (JPG, licence CC0)
└── docs/
    ├── conformite-rgpd.md   → fiche de conformité RGPD
    ├── audit-seo.md         → audit SEO / accessibilité
    ├── lighthouse/          → rapports Lighthouse des 4 pages
    └── captures/            → captures d'écran des tests responsive
```

## Maquettes basses fidélité (wireframes de l'accueil)

Desktop :

```
+-----------------------------------------------------+
| [LOGO] Atelier Roue Libre   Accueil Services Contact|
+-----------------------------------------------------+
|  TITRE H1                     |                     |
|  Texte de présentation        |   [    PHOTO     ]  |
|  [ Voir nos services ]        |                     |
+-----------------------------------------------------+
|  H2 Pourquoi choisir notre atelier ?                |
|  [ Rapide ]   [ Devis gratuit ]   [ Local ]         |
+-----------------------------------------------------+
|  © 2026 - Mentions légales | Confidentialité        |
+-----------------------------------------------------+
|  Bandeau RGPD                       [ J'ai compris ]|
+-----------------------------------------------------+
```

Mobile (les blocs passent les uns sous les autres) :

```
+-------------------+
| [LOGO] Atelier    |
| Accueil Services  |
|      Contact      |
+-------------------+
| TITRE H1          |
| Texte             |
| [Voir nos services]|
| [    PHOTO     ]  |
+-------------------+
| [ Rapide ]        |
| [ Devis gratuit ] |
| [ Local ]         |
+-------------------+
| Mentions | RGPD   |
| Bandeau RGPD      |
+-------------------+
```

## Technologies

- **HTML sémantique** : `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **CSS** : Flexbox (en-tête, menu, bandeau d'accueil), CSS Grid (cartes), media query `max-width: 700px`
- **JavaScript** : bandeau d'information RGPD (affiché à chaque chargement de page) et contrôle des champs du formulaire

## Récupérer et ouvrir le site

```
git clone https://github.com/oscar-bit08/site-vitrine-ap2.git
```

Puis ouvrir `index.html` dans le navigateur (double-clic) : aucun serveur n'est nécessaire.
Le bandeau RGPD réapparaît à chaque chargement de page : rien n'est mémorisé dans le navigateur.

## Jeu d'essai et recette

| N° | Scénario | Action | Résultat attendu | Résultat obtenu |
|----|----------|--------|------------------|-----------------|
| 1 | Responsive mobile 375 px | Ouvrir l'accueil à 375 px de large | Texte puis photo, cartes empilées, pas de défilement horizontal | ✅ conforme |
| 2 | Responsive tablette 768 px | Ouvrir l'accueil à 768 px | Texte et photo côte à côte, cartes sur 2 colonnes | ✅ conforme |
| 3 | Responsive bureau 1920 px | Ouvrir l'accueil à 1920 px | Contenu centré (largeur max 1000 px) | ✅ conforme |
| 4 | Champs vides | Cliquer sur « Envoyer » sans rien remplir | 5 messages d'erreur (nom, e-mail, sujet, message, consentement) | ✅ conforme |
| 5 | E-mail invalide | Saisir `jean.dupont` | « L'adresse e-mail n'est pas valide » | ✅ conforme |
| 6 | Consentement manquant | Tout remplir correctement sauf la case RGPD | Erreur sur la case, pas d'envoi | ✅ conforme |
| 7 | Formulaire correct | Tout remplir + cocher la case | Message vert de confirmation (simulation), champs vidés | ✅ conforme |
| 8 | Liens internes | Tester tous les liens du menu et du pied de page sur les 4 pages | Aucun lien mort, ancres `#mentions` et `#confidentialite` trouvées | ✅ conforme (33 liens testés) |
| 9 | Bandeau RGPD | Cliquer sur « J'ai compris » puis recharger la page | Le bandeau se ferme, puis réapparaît au rechargement | ✅ conforme |

Captures d'écran : dossier [docs/captures](docs/captures).

## Audit

- [docs/conformite-rgpd.md](docs/conformite-rgpd.md) : fiche de conformité RGPD
- [docs/audit-seo.md](docs/audit-seo.md) : audit SEO et accessibilité, avec les scores Lighthouse (rapports dans [docs/lighthouse](docs/lighthouse))

## Notice de maintenance

- **Modifier un tarif** : ouvrir `services.html`, changer le nombre dans la balise `<p class="prix">`.
- **Ajouter un service** : copier un bloc `<article class="carte">…</article>` dans `services.html` et l'adapter.
- **Changer les couleurs** : dans `style.css`, remplacer `#bf360c` (orange) ou `#263238` (gris foncé).
- **Ajouter une page** : copier une page existante (pour garder l'en-tête et le pied de page), changer le
  `<title>`, la `<meta description>` et le `<h1>`, puis ajouter le lien dans le `<nav>` de chaque page.
- **Enregistrer une modification** : `git add .` → `git commit -m "description"` → `git push`.
