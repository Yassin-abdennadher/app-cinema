// Données des films (simulant une API)
const films = [
    {
        id: 1,
        title: "Inception",
        year: 2010,
        rating: 8.8,
        genre: "Sci-Fi",
        image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        description: "Un voleur qui s'introduit dans les rêves des gens doit planter une idée dans l'esprit d'un PDG."
    },
    {
        id: 2,
        title: "Le Parrain",
        year: 1972,
        rating: 9.2,
        genre: "Crime",
        image: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        description: "Le patriarche d'une dynastie du crime organise la succession de son empire."
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        rating: 8.6,
        genre: "Sci-Fi",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "Un groupe d'explorateurs voyage à travers un trou de ver dans l'espace."
    },
    {
        id: 4,
        title: "Pulp Fiction",
        year: 1994,
        rating: 8.9,
        genre: "Crime",
        image: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        description: "Les vies de deux tueurs à gages, d'un boxeur et de la femme d'un gangster s'entremêlent."
    },
    {
        id: 5,
        title: "La Ligne Verte",
        year: 1999,
        rating: 8.6,
        genre: "Drame",
        image: "https://image.tmdb.org/t/p/w500/ooZ9i2RZcBKYLBnELb0S7B6aRrd.jpg",
        description: "Un gardien de prison découvre qu'un condamné à mort possède un don surnaturel."
    },
    {
        id: 6,
        title: "Forrest Gump",
        year: 1994,
        rating: 8.8,
        genre: "Drame",
        image: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
        description: "L'histoire de Forrest Gump à travers l'histoire américaine du 20e siècle."
    }
];

// Fonction pour créer une carte de film
function creerCarteFilm(film) {
    return `
        <div class="film-card" onclick="afficherDetailsFilm(${film.id})">
            <img src="${film.image}" alt="${film.title}" class="film-image" onerror="this.src='https://via.placeholder.com/300x450?text=Film+Poster'">
            <div class="film-info">
                <h3 class="film-title">${film.title}</h3>
                <div class="film-meta">
                    <span>${film.year}</span>
                    <span>⭐ ${film.rating}</span>
                    <span>${film.genre}</span>
                </div>
                <p class="film-description">${film.description}</p>
            </div>
        </div>
    `;
}

// Fonction pour afficher tous les films
function afficherFilms() {
    const container = document.getElementById('films-container');
    container.innerHTML = films.map(film => creerCarteFilm(film)).join('');
}

// Fonction pour afficher les détails d'un film (simulée)
function afficherDetailsFilm(id) {
    const film = films.find(f => f.id === id);
    alert(`🎬 ${film.title}\n📅 Année: ${film.year}\n⭐ Note: ${film.rating}\n📝 ${film.description}`);
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', afficherFilms);