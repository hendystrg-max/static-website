const boutons = document.querySelectorAll(".filtre");
const films = document.querySelectorAll(".film");
const champRecherche = document.getElementById("recherche");

let genreActuel = "tous";

function afficherFilms() {
  const texte = champRecherche.value.toLowerCase().trim();

  films.forEach((film) => {
    const titre = film.querySelector("h2").textContent.toLowerCase();
    const bonGenre = genreActuel === "tous" || film.dataset.genre === genreActuel;
    const bonTitre = titre.includes(texte);

    film.hidden = !(bonGenre && bonTitre);
  });
}

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    genreActuel = bouton.dataset.genre;

    boutons.forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");

    afficherFilms();
  });
});

champRecherche.addEventListener("input", afficherFilms);