# Fiche de conformité RGPD

Site : Atelier Roue Libre (entreprise fictive, projet BTS SIO).

| Obligation | Mise en œuvre sur le site | Où le vérifier |
|------------|---------------------------|----------------|
| Information sur l'éditeur | Mentions légales : éditeur, directeur de publication, hébergement | `legal.html#mentions` |
| Politique de confidentialité | Données collectées, finalité, base légale, durée, droits, CNIL | `legal.html#confidentialite` |
| Minimisation des données | Le formulaire ne demande que nom, e-mail, sujet et message (pas de téléphone) | `contact.html` |
| Consentement explicite | Case à cocher **non pré-cochée**, obligatoire pour envoyer | `contact.html`, contrôle dans `script.js` |
| Information au moment de la collecte | Encadré RGPD juste au-dessus du bouton « Envoyer » | `contact.html` |
| Durée de conservation | 1 an après le dernier échange (indiquée dans l'encadré et la politique) | `legal.html#confidentialite` |
| Droits des personnes | Accès, rectification, suppression sur demande + réclamation CNIL | `legal.html#confidentialite` |
| Cookies / traceurs | Aucun cookie publicitaire ni mesure d'audience. Rien n'est enregistré dans le navigateur : le bandeau s'affiche à chaque chargement de page | bandeau en bas de page, `script.js` |
| Accès aux pages légales | Liens dans le pied de page de toutes les pages | pied de page |

## Limites de cette version

Le formulaire est une **simulation** : les données ne sont envoyées nulle part et ne sont pas enregistrées.
Une version réelle devrait ajouter un envoi sécurisé (HTTPS), un registre des traitements
et une procédure pour répondre aux demandes de suppression.
