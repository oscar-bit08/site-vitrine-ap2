# Site vitrine « Atelier Roue Libre » - Guide du code

Ce document explique **à quoi sert le projet**, **comment il est organisé** et **où trouver dans le code**
chaque fonctionnalité (SEO, RGPD, formulaire, responsive...). Les numéros de ligne correspondent à la version
actuelle des fichiers : si tu ajoutes du code au-dessus, ils se décalent, cherche alors le nom de la fonction
ou de l'identifiant.

---

## 1. But du projet

Le projet est un **site vitrine de 4 pages** pour une entreprise **fictive** : *Atelier Roue Libre*,
un atelier de réparation de vélos à Lyon. Il sert de support à la Réalisation 2 de l'épreuve E6
(BTS SIO SLAM) et doit démontrer trois compétences :

1. **Référencement naturel (SEO)** : le site est écrit pour être bien compris par Google
   (titres et descriptions uniques, un seul H1 par page, textes alternatifs, balises sémantiques).
2. **Conformité RGPD** : le site collecte peu de données, informe l'utilisateur, demande son consentement
   et publie une page légale.
3. **Responsive** : le site s'adapte au téléphone, à la tablette et à l'ordinateur.

Le code est volontairement simple : HTML, CSS et un seul fichier JavaScript, sans framework.
**L'envoi du formulaire est une simulation** : aucune donnée n'est transmise à un serveur.

---

## 2. Arborescence

```
SiteVitrine/
├── index.html          Accueil : titre principal, 3 arguments commerciaux
├── services.html       3 services avec prix (crevaison 15 €, freins/vitesses 25 €, révision 59 €)
├── contact.html        Formulaire de contact (validation + consentement RGPD) et coordonnées
├── legal.html          Mentions légales + politique de confidentialité (2 sections avec ancres)
├── style.css           Apparence de toutes les pages + responsive + bandeau RGPD
├── script.js           Bandeau RGPD + validation du formulaire
├── images/
│   ├── logo.svg        Logo (en-tête et icône d'onglet)
│   └── velo.jpg        Photo de la page d'accueil (Wikimedia Commons, licence CC0)
├── docs/
│   ├── audit-seo.md        Checklist SEO et scores Lighthouse
│   ├── lighthouse/           Rapports Lighthouse des 4 pages
│   ├── conformite-rgpd.md  Registre des données, base légale, durée de conservation
│   ├── captures/           Captures responsive (375, 768 et 1920 px)
│   └── guide-du-code.md    Ce fichier
└── README.md           Présentation, maquettes, jeu d'essai (9 tests)
```

Toutes les pages ont la **même structure** : `<header>` (logo + menu), `<main>` (contenu),
`<footer>` (liens légaux), puis `<script src="script.js">`.

---

## 3. Où trouver chaque fonctionnalité

### 3.1 Dans `script.js` (146 lignes, 2 blocs)

| Fonctionnalité | Fonction / élément | Lignes |
|---|---|---|
| Bandeau d'information RGPD (affiché à chaque chargement de page) | `afficherBandeauRGPD()` | 13-33 |
| Texte et bouton « J'ai compris » du bandeau | `bandeau.innerHTML = ...` | 20-23 |
| Fermer le bandeau (sans rien mémoriser) | écouteur `click` + `bandeau.remove()` | 29-32 |
| Lancement automatique du bandeau (toutes les pages) | appel `afficherBandeauRGPD()` | 36 |
| Récupérer le formulaire (existe seulement sur `contact.html`) | `const formulaire` | 45 |
| Afficher / effacer l'erreur d'un champ | `afficherErreur(idChamp, message)` | 50-63 |
| Vérifier tous les champs | `verifierFormulaire()` | 67-125 |
| Règle : nom d'au moins 2 caractères | dans `verifierFormulaire()` | 80-85 |
| Règle : e-mail non vide et au bon format | expression régulière `formatEmail` | 89-98 |
| Règle : un sujet doit être choisi | dans `verifierFormulaire()` | 101-106 |
| Règle : message d'au moins 10 caractères | dans `verifierFormulaire()` | 109-114 |
| Règle : consentement coché | dans `verifierFormulaire()` | 117-122 |
| Empêcher l'envoi réel + simuler le succès | écouteur `submit` | 128-145 |
| Message de succès, puis vidage du formulaire | `formulaire.reset()` | 138-139 |

Le script est **partagé par toutes les pages**. Le test `if (formulaire !== null)` (ligne 128)
évite une erreur sur les pages qui n'ont pas de formulaire.

### 3.2 Dans les pages HTML

| Fonctionnalité | Fichier | Lignes |
|---|---|---|
| Titre de page unique (SEO) | chaque page, balise `<title>` | index 10, services 8, contact 7, legal 7 |
| Description unique (SEO) | chaque page, `<meta name="description">` | index 12, services 9, contact 8, legal 8 |
| Un seul `<h1>` par page | `index.html` 42, `services.html` 31, `contact.html` 28, `legal.html` 33 | |
| Texte alternatif des images | `alt="..."` | `index.html` 24 et 47 |
| Langue de la page | `<html lang="fr">` | ligne 3 de chaque page |
| Viewport mobile | `<meta name="viewport">` | index.html 7 |
| Menu de navigation (balise `<nav>`) | `index.html` | 28-32 |
| Bandeau d'accueil (texte + image + bouton) | `index.html` `.hero` | 39-48 |
| Les 3 arguments de l'accueil | `index.html` `.grille` | 56-70 |
| Les 3 services et leur prix | `services.html` | 37-71 |
| Service mis en avant (révision complète) | classe `carte-vedette` | `services.html` 61 |
| Formulaire de contact | `<form id="formulaire-contact" novalidate>` | `contact.html` 38 |
| Champs : nom, e-mail, sujet, message | `id` `nom`, `email`, `sujet`, `message` | `contact.html` 41, 45, 49, 58 |
| Zone d'erreur sous chaque champ | `<span id="erreur-...">` | `contact.html` 42, 46, 55, 59, 76 |
| Information RGPD au moment de la collecte | `<p class="info-rgpd">` | `contact.html` 62-66 |
| Case de consentement, **non cochée par défaut** | `<input type="checkbox" id="consentement">` | `contact.html` 70 |
| Zone du message de succès | `<p id="message-succes">` | `contact.html` 81 |
| Mentions légales (éditeur, hébergeur, propriété intellectuelle) | `<section id="mentions">` | `legal.html` 36-67 |
| Politique de confidentialité RGPD | `<section id="confidentialite">` | `legal.html` 70-115 |
| Liens du pied de page vers les deux ancres | `footer` | toutes les pages (ex : `index.html` 79-80) |

### 3.3 Dans `style.css` (283 lignes)

| Ce que tu veux modifier | Sélecteur | Ligne |
|---|---|---|
| Calcul des tailles (`box-sizing: border-box` : le padding est inclus dans la largeur) | `*` | 9 |
| Police, couleur de fond du site | `body` | 13 |
| Images qui ne dépassent jamais l'écran | `img` | 22 |
| Tailles de titres (40 / 26 / 20 px) | `h1`, `h2`, `h3` | 28, 32, 36 |
| En-tête, logo, menu | `header`, `.logo`, `nav`, `nav a` | 45, 55, 65, 70 |
| Bandeau d'accueil (flex : texte à gauche, image à droite) | `.hero` | 88 |
| Photo principale (moitié de la largeur, coins arrondis) | `.hero img` | 101 |
| Bouton orange | `.bouton`, `.bouton:hover` | 107 et 119 |
| Grille de cartes (CSS Grid) | `.grille`, `.carte` | 124 et 131 |
| Carte mise en avant, prix | `.carte-vedette`, `.prix` | 139 et 143 |
| Formulaire | `form`, `label`, `textarea` | 151, 161, 168 |
| Champ en erreur (bordure rouge), message d'erreur | `.champ-invalide`, `.erreur` | 177 et 182 |
| Case à cocher + texte RGPD du formulaire | `.case-a-cocher`, `.info-rgpd` | 188 et 205 |
| Message de succès | `#message-succes` | 213 |
| Pages légales (texte lisible) | `.texte-legal` | 219 |
| Pied de page | `footer` | 224 |
| Bandeau RGPD fixé en bas de l'écran | `#bandeau-rgpd` | 235-256 |
| **Responsive** : règles pour écrans de 700 px ou moins | `@media (max-width: 700px)` | 262-283 |

Détail du responsive (lignes 262-283) : en dessous de 700 px, `.hero` passe en colonne (texte au-dessus,
image en dessous), le titre `.hero h1` descend à 28 px, la photo `.hero img` prend toute la largeur, et `header` centre logo et menu.
La grille `.grille` s'adapte seule grâce à `auto-fill` / `minmax`, sans règle supplémentaire.

---

## 4. Comment le SEO est réalisé

| Bonne pratique | Où la vérifier |
|---|---|
| Un `<title>` unique de 43 à 60 caractères par page | `<head>` de chaque page |
| Une `meta description` unique (118 à 135 caractères) | `<head>` de chaque page |
| Un seul `<h1>`, puis `<h2>`, `<h3>` dans l'ordre | corps de chaque page |
| Balises sémantiques : `header`, `nav`, `main`, `section`, `article`, `footer` | toutes les pages |
| Texte alternatif sur chaque image | attribut `alt` |
| Dimensions `width` / `height` sur les images (évite le décalage de mise en page) | `index.html` 24 et 47 |
| Liens internes explicites (menu, boutons, pied de page) | toutes les pages |
| Langue déclarée | `lang="fr"` |

La checklist complète et les scores Lighthouse sont dans `docs/audit-seo.md` (audit en mode mobile, sur un serveur
local) : performance 98 à 100, accessibilité, bonnes pratiques et SEO à 100. Les rapports sont dans `docs/lighthouse/`.

---

## 5. Comment le RGPD est réalisé

| Exigence | Réponse du site | Où |
|---|---|---|
| Minimisation des données | seuls nom, e-mail, sujet et message sont demandés (pas de téléphone) | `contact.html` 40-59 |
| Information à la collecte | paragraphe : finalité, responsable, durée (1 an), droits | `contact.html` 62-66 |
| Consentement libre et explicite | case **non pré-cochée**, obligatoire | `contact.html` 70 et `script.js` 117-122 |
| Pas de cookies de suivi | aucun cookie ni outil d'audience | `legal.html` 96-101 |
| Aucune donnée enregistrée dans le navigateur | le bandeau réapparaît à chaque chargement de page | `script.js` 13-33 ; `legal.html` 99-100 |
| Page légale accessible partout | liens dans le pied de page de chaque page | `footer` |
| Droits des personnes (accès, rectification, suppression, CNIL) | section « Vos droits » | `legal.html` 103-108 |
| Honnêteté sur la version de démonstration | section « Version de démonstration » | `legal.html` 110-114 |

Le registre détaillé (finalité, base légale, durée) est dans `docs/conformite-rgpd.md`.

---

## 6. Parcours du formulaire (pas à pas)

1. L'utilisateur clique sur **Envoyer** : l'événement `submit` se déclenche (`script.js` 130).
2. `evenement.preventDefault()` empêche le rechargement de la page (132).
3. `verifierFormulaire()` (67) lit les champs, applique les 5 règles et appelle `afficherErreur()` pour chacun :
   message sous le champ + bordure rouge s'il y a une erreur, sinon effacement.
4. Si la fonction renvoie `true` : message de succès (138) puis `formulaire.reset()` (139).
5. Sinon : le message de succès est effacé (142) et les erreurs restent affichées.

Le formulaire a l'attribut `novalidate` (`contact.html` 38) pour que ce soit **notre** validation qui s'affiche,
et non celle du navigateur.

---

## 7. Recettes pour modifier le projet

**Ajouter une page** : copier `services.html`, changer `<title>`, `meta description`, le `<h1>` et le contenu,
puis ajouter un lien dans le `<nav>` de **chaque** page. Penser à mettre à jour le pied de page si elle est légale.

**Changer un prix ou un service** : modifier directement le `<article class="carte">` dans `services.html`.

**Ajouter un champ au formulaire** : 1) ajouter `<label>`, `<input>` et `<span class="erreur" id="erreur-NOUVEAU">`
dans `contact.html` ; 2) ajouter une règle dans `verifierFormulaire()` (script.js) avec `afficherErreur("NOUVEAU", ...)`.
Si le champ collecte une nouvelle donnée personnelle, mettre à jour `legal.html` et `docs/conformite-rgpd.md`.

**Changer les couleurs** : la couleur d'accent orange est `#bf360c` et le fond sombre `#263238`,
à remplacer dans `style.css` (les chercher avec Ctrl+F).

**Revoir le bandeau RGPD** : il suffit de recharger la page (F5), rien n'est mémorisé.

**Changer le point de rupture du responsive** : modifier `700px` à la ligne 262 de `style.css`.

---

## 8. Lancer le site en local

Les pages sont statiques : on peut double-cliquer sur `index.html`.
Pour tester dans de bonnes conditions (liens, ancres), un petit serveur reste préférable.
Dans le dossier `SiteVitrine` :

```powershell
python -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

---

## 9. Limites assumées (utile à l'oral)

- **Entreprise, adresse, SIRET et e-mail fictifs** : indiqué dans le pied de page et dans `legal.html`.
- **Formulaire simulé** : pas de serveur, donc rien n'est stocké ni envoyé. Un vrai site demanderait un back-end
  (ou un service de formulaires) et une adaptation du registre RGPD.
- **Pas de `robots.txt` ni de `sitemap.xml`** : le projet n'est pas mis en ligne, ils n'auraient aucun effet.
- **Audit Lighthouse fait en local** : les temps de chargement ne sont pas ceux d'un vrai hébergement.
- **Hébergement** : aucun site en ligne, le code est seulement sur GitHub.
