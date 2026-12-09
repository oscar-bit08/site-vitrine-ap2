// =========================================================
// SITE VITRINE - script.js
// Ce fichier est chargé sur TOUTES les pages. Il fait 2 choses :
//   1. Afficher le bandeau d'information RGPD (une seule fois)
//   2. Vérifier le formulaire de contact (seulement sur contact.html)
// =========================================================


// ---------------------------------------------------------
// 1. BANDEAU D'INFORMATION RGPD
// ---------------------------------------------------------

function afficherBandeauRGPD() {
  // localStorage = petite mémoire du navigateur qui reste après fermeture de la page.
  // Si l'utilisateur a déjà cliqué sur "J'ai compris", on n'affiche plus le bandeau.
  if (localStorage.getItem("bandeauVu") === "oui") {
    return;   // On sort de la fonction : rien à faire
  }

  // On crée une nouvelle balise <div> pour le bandeau
  const bandeau = document.createElement("div");
  bandeau.id = "bandeau-rgpd";

  // Contenu du bandeau : un texte + un bouton
  bandeau.innerHTML =
    "<p>Ce site n'utilise aucun cookie publicitaire. Vos données ne servent qu'à répondre à vos messages. " +
    '<a href="legal.html#confidentialite">En savoir plus</a></p>' +
    '<button class="bouton" id="bouton-bandeau">J\'ai compris</button>';

  // On ajoute le bandeau à la fin de la page
  document.body.appendChild(bandeau);

  // Quand on clique sur le bouton : on mémorise le choix et on retire le bandeau
  document.getElementById("bouton-bandeau").addEventListener("click", function () {
    localStorage.setItem("bandeauVu", "oui");
    bandeau.remove();
  });
}

// On lance la fonction dès le chargement du script
afficherBandeauRGPD();


// ---------------------------------------------------------
// 2. VALIDATION DU FORMULAIRE DE CONTACT
// ---------------------------------------------------------

// On cherche le formulaire dans la page.
// Il n'existe que sur contact.html : sur les autres pages, "formulaire" vaudra null.
const formulaire = document.getElementById("formulaire-contact");

// Fonction outil : affiche (ou efface) le message d'erreur d'un champ.
//   idChamp : l'id du champ (ex : "nom")
//   message : le texte d'erreur, ou "" s'il n'y a pas d'erreur
function afficherErreur(idChamp, message) {
  const champ = document.getElementById(idChamp);
  const zoneErreur = document.getElementById("erreur-" + idChamp);

  zoneErreur.textContent = message;

  if (message === "") {
    // Pas d'erreur : on enlève la bordure rouge
    champ.classList.remove("champ-invalide");
  } else {
    // Erreur : on ajoute la bordure rouge
    champ.classList.add("champ-invalide");
  }
}

// Fonction qui vérifie tous les champs.
// Elle renvoie true si tout est correct, false sinon.
function verifierFormulaire() {
  // On suppose au départ que tout est bon
  let formulaireValide = true;

  // On récupère les valeurs saisies.
  // .trim() enlève les espaces au début et à la fin (" Jean " devient "Jean").
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const sujet = document.getElementById("sujet").value;
  const message = document.getElementById("message").value.trim();
  const consentement = document.getElementById("consentement").checked;   // true ou false

  // --- Nom : obligatoire, au moins 2 caractères ---
  if (nom.length < 2) {
    afficherErreur("nom", "Veuillez indiquer votre nom (2 caractères minimum).");
    formulaireValide = false;
  } else {
    afficherErreur("nom", "");
  }

  // --- E-mail : obligatoire et au bon format ---
  // Expression régulière simple : du texte, un @, du texte, un point, du texte
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    afficherErreur("email", "Veuillez indiquer votre adresse e-mail.");
    formulaireValide = false;
  } else if (!formatEmail.test(email)) {
    afficherErreur("email", "L'adresse e-mail n'est pas valide (exemple : nom@domaine.fr).");
    formulaireValide = false;
  } else {
    afficherErreur("email", "");
  }

  // --- Sujet : une option doit être choisie ---
  if (sujet === "") {
    afficherErreur("sujet", "Veuillez choisir un sujet.");
    formulaireValide = false;
  } else {
    afficherErreur("sujet", "");
  }

  // --- Message : obligatoire, au moins 10 caractères ---
  if (message.length < 10) {
    afficherErreur("message", "Votre message doit contenir au moins 10 caractères.");
    formulaireValide = false;
  } else {
    afficherErreur("message", "");
  }

  // --- Consentement RGPD : la case doit être cochée ---
  if (!consentement) {
    afficherErreur("consentement", "Vous devez accepter l'utilisation de vos données pour envoyer le formulaire.");
    formulaireValide = false;
  } else {
    afficherErreur("consentement", "");
  }

  return formulaireValide;
}

// On ajoute l'écouteur seulement si le formulaire existe (donc sur contact.html)
if (formulaire !== null) {
  // "submit" se déclenche quand on clique sur le bouton "Envoyer"
  formulaire.addEventListener("submit", function (evenement) {
    // On empêche l'envoi réel du formulaire (sinon la page se recharge)
    evenement.preventDefault();

    const zoneSucces = document.getElementById("message-succes");

    if (verifierFormulaire()) {
      // Tout est correct : SIMULATION d'envoi (aucune donnée n'est envoyée à un serveur)
      zoneSucces.textContent = "✅ Merci ! Votre message a bien été envoyé (simulation). Nous vous répondrons sous 24 h.";
      formulaire.reset();   // On vide tous les champs
    } else {
      // Il reste des erreurs : on efface un éventuel ancien message de succès
      zoneSucces.textContent = "";
    }
  });
}
