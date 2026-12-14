# Audit SEO et accessibilité

## Contrôles manuels réalisés

| Critère | Résultat |
|---------|----------|
| `<title>` unique sur chaque page | ✅ 4 titres différents (43 à 60 caractères) |
| `<meta name="description">` unique sur chaque page | ✅ 4 descriptions différentes (118 à 135 caractères) |
| Un seul `<h1>` par page, puis `<h2>` et `<h3>` dans l'ordre | ✅ vérifié sur les 4 pages |
| Attribut `alt` sur toutes les images | ✅ 4 pages vérifiées |
| `lang="fr"` et balise `viewport` | ✅ sur toutes les pages |
| Balises sémantiques (`header`, `nav`, `main`, `section`, `article`, `footer`) | ✅ |
| Champs du formulaire reliés à un `<label>` | ✅ |
| Liens internes valides | ✅ 33 liens testés, aucun lien mort |
| Contraste texte / fond | Texte gris foncé `#263238` sur fond clair, boutons orange foncé `#bf360c` avec texte blanc |

## Rapport Lighthouse

Audit du 13 décembre 2026, avec Chrome en mode mobile (le réglage par défaut), sur le site servi
par un serveur local. Scores sur 100 :

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | Rapport complet |
|------|-------------|---------------|------------------|-----|-----------------|
| index.html | 98 | 100 | 100 | 100 | [lighthouse/index.html](lighthouse/index.html) |
| services.html | 100 | 100 | 100 | 100 | [lighthouse/services.html](lighthouse/services.html) |
| contact.html | 100 | 100 | 100 | 100 | [lighthouse/contact.html](lighthouse/contact.html) |
| legal.html | 100 | 100 | 100 | 100 | [lighthouse/legal.html](lighthouse/legal.html) |

Pour lire un rapport complet, télécharger le fichier et l'ouvrir dans un navigateur.

**Pistes d'amélioration signalées par Lighthouse :**
- alléger la photo d'accueil `images/velo.jpg` (environ 215 Kio économisables) ;
- réduire (« minifier ») le CSS et le JavaScript : non fait, pour garder un code lisible et commenté.

**Pour refaire l'audit :** ouvrir une page avec Chrome ou Edge, F12 → onglet *Lighthouse* →
*Analyze page load*. Le score de performance peut varier un peu d'un essai à l'autre.
