// ===== Exercice 3 — Corriger un script =====

// Erreur 1 : "inscription" cherchait une balise <inscription>.
// Il faut le point pour sélectionner une classe : ".inscription".
const formulaire = document.querySelector(".inscription");
const champ = document.querySelector(".email");
const message = document.querySelector(".message");
const liste = document.querySelector(".liste");

// Erreur 2 : localStorage ne stocke que des chaînes. getItem renvoie un texte,
// pas un tableau → push() plantait. Il faut JSON.parse pour retrouver le tableau.
let inscrits = JSON.parse(localStorage.getItem("inscrits")) || [];

// Erreur 3 : le nom de l'événement est "submit", pas "onsubmit"
// ("onsubmit" est l'attribut HTML / la propriété, pas un type d'événement).
formulaire.addEventListener("submit", (e) => {
  // Erreur 4 : sans preventDefault(), le formulaire recharge la page
  // et tout ce qu'on affiche disparaît aussitôt.
  e.preventDefault();

  // Erreur 5 : un <input> n'a pas de textContent (toujours vide).
  // La saisie se lit avec .value.
  const email = champ.value;
  inscrits.push(email);

  // Erreur 6 : setItem avec un tableau le convertit en "a@x.com,b@y.com".
  // Il faut JSON.stringify pour le relire ensuite avec JSON.parse.
  localStorage.setItem("inscrits", JSON.stringify(inscrits));

  const li = document.createElement("li");
  // Erreur 7 : innerHTML interprète le HTML saisi par l'utilisateur (risque XSS).
  // Pour du texte venant de l'utilisateur, on utilise textContent.
  li.textContent = email;
  liste.append(li);
  message.textContent = `Merci ${email} !`;

  // Bonus (pas une des 8 erreurs) : vider le champ après l'inscription
  champ.value = "";
});

function effacer() {
  liste.replaceChildren();
  inscrits = [];
  localStorage.removeItem("inscrits");
}

// Erreur 8 : effacer() avec parenthèses APPELLE la fonction tout de suite
// (la liste était effacée au chargement) et passe undefined comme écouteur.
// Il faut passer la fonction elle-même : effacer.
document.querySelector(".effacer").addEventListener("click", effacer);

// Bonus (pas une des 8 erreurs) : réafficher la liste sauvegardée au chargement
inscrits.forEach((email) => {
  const li = document.createElement("li");
  li.textContent = email;
  liste.append(li);
});
