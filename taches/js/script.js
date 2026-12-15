// ===== Exercice 2 — Une liste de tâches =====

const formulaire = document.querySelector(".ajout");
const champ = document.querySelector(".ajout__champ");
const compteur = document.querySelector(".compteur");
const liste = document.querySelector(".liste");

// 5. On récupère les tâches sauvegardées (ou un tableau vide)
let taches = JSON.parse(localStorage.getItem("taches")) || [];

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// 4. Compteur des tâches non terminées
function majCompteur() {
  const restantes = taches.filter((tache) => !tache.terminee).length;
  const s = restantes > 1 ? "s" : "";
  compteur.textContent = `${restantes} tâche${s} restante${s}`;
}

// 2. Crée le li (span + bouton Supprimer) d'une tâche
function afficherTache(tache) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = tache.texte;
  if (tache.terminee) {
    span.classList.add("terminee");
  }

  const btnSupprimer = document.createElement("button");
  btnSupprimer.textContent = "Supprimer";

  // 3. Clic sur le texte : terminée / pas terminée
  span.addEventListener("click", () => {
    tache.terminee = !tache.terminee;
    span.classList.toggle("terminee");
    sauvegarder();
    majCompteur();
  });

  // 2. Supprimer : retirer de la page ET du tableau
  btnSupprimer.addEventListener("click", () => {
    const index = taches.indexOf(tache);
    taches.splice(index, 1);
    li.remove();
    sauvegarder();
    majCompteur();
  });

  li.append(span, btnSupprimer);
  liste.append(li);
}

// 1. Ajout d'une tâche sans recharger la page
formulaire.addEventListener("submit", (e) => {
  e.preventDefault();
  const texte = champ.value.trim();
  if (texte === "") return; // refuse vide ou que des espaces

  const tache = { texte: texte, terminee: false };
  taches.push(tache);
  afficherTache(tache);
  sauvegarder();
  majCompteur();
  champ.value = "";
});

// 6. Échap vide le champ
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    champ.value = "";
  }
});

// 5. À l'ouverture : réafficher les tâches sauvegardées
taches.forEach(afficherTache);
majCompteur();
