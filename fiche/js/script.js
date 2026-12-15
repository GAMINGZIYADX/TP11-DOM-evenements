// ===== Exercice 1 — Manipuler une fiche étudiant =====

// 1. Sélection des éléments
const carte = document.querySelector(".carte");
const photo = document.querySelector(".photo");
const nom = document.querySelector(".nom");
const filiere = document.querySelector(".filiere");
const competences = document.querySelector(".competences");
const details = document.querySelector(".details");
const btnVoir = document.querySelector(".voir");
const btnActiver = document.querySelector(".activer");

// 2. Mes informations
nom.textContent = "Ziyad Noucair";
filiere.textContent = "Intelligence Artificielle — CMC Rabat";

// 3. Texte alternatif + largeur de l'image
photo.alt = "Photo de profil de Ziyad Noucair";
photo.style.width = "80px";

// 4. Un li par compétence
const mesCompetences = ["HTML", "CSS", "JavaScript", "Python"];
mesCompetences.forEach((competence) => {
  const li = document.createElement("li");
  li.textContent = competence;
  competences.append(li);
});

// 5. Afficher / masquer les détails
btnVoir.addEventListener("click", () => {
  details.classList.toggle("masque");
  if (details.classList.contains("masque")) {
    btnVoir.textContent = "Voir les détails";
  } else {
    btnVoir.textContent = "Masquer les détails";
  }
});

// 6. Activer / désactiver la carte
btnActiver.addEventListener("click", () => {
  carte.classList.toggle("carte--active");
});

// 7. Clic sur une compétence = suppression (délégation sur la liste)
competences.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.remove();
  }
});
