// Movie data
const movies = [
    {
        id: 1,
        title: "Mean Girls",
        poster: "images/poster1.jpg",
        tags: ["Teen Comedy", "Coming-of-Age"],
        synopsis: "A homeschooled teen enters public school and gets tangled in high school drama when she joins a popular girl clique.",
        trailerUrl: "https://www.youtube.com/watch?v=oDU84nmSDZY"
    },
    {
        id: 2,
        title: "Fight Club",
        poster: "images/poster2.jpg",
        tags: ["Psychological Thriller", "Drama"],
        synopsis: "A disillusioned man forms a secret fight club, only to uncover a shocking truth about his identity and reality.",
        trailerUrl: "https://www.youtube.com/watch?v=SUXWAEX2jlg"
    },
    {
        id: 3,
        title: "Zindagi Na Milegi Dobara",
        poster: "images/poster3.jpg",
        tags: ["Road Trip Drama", "Coming-of-Age"],
        synopsis: "Three friends take a life-changing road trip in Spain that helps them heal, grow, and rediscover joy.",
        trailerUrl: "https://www.youtube.com/watch?v=FJrpcDgC3zU"
    },
    {
        id: 4,
        title: "La La Land",
        poster: "images/poster4.jpg",
        tags: ["Romantic", "Musical Drama"],
        synopsis: "Two dreamers fall in love while chasing careers in LA, but ambition and reality pull them in different directions.",
        trailerUrl: "https://www.youtube.com/watch?v=0pdqf4P9MB8"
    },
    {
        id: 5,
        title: "Five Feet Apart",
        poster: "images/poster5.jpg",
        tags: ["Romantic", "Teen", "Medical"],
        synopsis: "Two teens with cystic fibrosis fall for each other but must stay physically apart due to their illness.",
        trailerUrl: "https://www.youtube.com/watch?v=XtgCqMZofqM"
    },
    {
        id: 6,
        title: "Tangled",
        poster: "images/poster6.jpg",
        tags: ["Animated Fantasy", "Musical Adventure"],
        synopsis: "A curious girl with magical hair escapes her tower and discovers freedom, love, and her true identity.",
        trailerUrl: "https://www.youtube.com/watch?v=pyOyBVXDJ9Q"
    },
    {
        id: 7,
        title: "K-Pop: Demon Hunters",
        poster: "images/poster7.jpg",
        tags: ["Animated", "Action-Fantasy", "K-pop", "Comedy"],
        synopsis: "By day, they're K-pop stars. By night, they secretly slay demons in a high-energy futuristic Seoul.",
        trailerUrl: "https://www.youtube.com/results?search_query=kpop+demon+hunters+trailer"
    },
    {
        id: 8,
        title: "Euphoria",
        poster: "images/poster8.jpg",
        tags: ["Teen Drama", "Psychological"],
        synopsis: "A troubled teen and her peers navigate drugs, love, trauma, and identity in an intense, raw high school world.",
        trailerUrl: "https://www.youtube.com/watch?v=vuAzkZIiGxI"
    },
    {
        id: 9,
        title: "Barbie",
        poster: "images/poster9.jpg",
        tags: ["Fantasy", "Comedy", "Satire"],
        synopsis: "Barbie leaves her perfect world, questions her purpose, and takes a bold journey through feminism and self-discovery.",
        trailerUrl: "https://www.youtube.com/watch?v=pBk4NYhWNMM"
    }
];

// DOM Elements
const gallery = document.getElementById('gallery');
const modal = document.getElementById('modal');
const modalPoster = document.getElementById('modal-poster');
const modalTitle = document.getElementById('modal-title');
const modalTags = document.getElementById('modal-tags');
const modalSynopsis = document.getElementById('modal-synopsis');
const closeModalBtn = document.getElementById('close-modal');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const trailerBtn = document.getElementById('trailer-btn');
const favoriteBtn = document.getElementById('favorite-btn');
const searchInput = document.getElementById('search');
const themeToggle = document.getElementById('theme-toggle');

// State variables
let currentMovieIndex = 0;
let filteredMovies = [...movies];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Render Gallery
function renderGallery() {
    gallery.innerHTML = filteredMovies.map(movie => `
        <div class="movie-card" data-id="${movie.id}">
            <img class="movie-poster" src="${movie.poster}" alt="${movie.title}">
            <div class="movie-title">${movie.title}</div>
            ${favorites.includes(movie.id) ? '<div class="favorite-badge"><i class="fas fa-heart"></i></div>' : ''}
        </div>
    `).join('');
}

// Modal Functions
function openModal(movieId) {
    currentMovieIndex = filteredMovies.findIndex(movie => movie.id === movieId);
    updateModal();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateModal() {
    const movie = filteredMovies[currentMovieIndex];
    const isFavorited = favorites.includes(movie.id);

    modalPoster.src = movie.poster;
    modalTitle.textContent = movie.title;
    modalSynopsis.textContent = movie.synopsis;
    modalTags.innerHTML = movie.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    trailerBtn.dataset.url = movie.trailerUrl;
    
    favoriteBtn.innerHTML = `<i class="${isFavorited ? 'fas' : 'far'} fa-heart"></i> ${
        isFavorited ? 'Remove from Watchlist' : 'Add to Watchlist'
    }`;
    favoriteBtn.classList.toggle('favorited', isFavorited);
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event Handlers
function handleMovieClick(e) {
    const card = e.target.closest('.movie-card');
    if (card) openModal(parseInt(card.dataset.id));
}

function handleFavorite() {
    const movieId = filteredMovies[currentMovieIndex].id;
    const index = favorites.indexOf(movieId);
    
    if (index === -1) {
        favorites.push(movieId);
    } else {
        favorites.splice(index, 1);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateModal();
    renderGallery();
}

function handleSearch() {
    const term = searchInput.value.toLowerCase();
    filteredMovies = term ? movies.filter(movie => 
        movie.title.toLowerCase().includes(term) || 
        movie.tags.some(tag => tag.toLowerCase().includes(term))
    ) : [...movies];
    renderGallery();
}

function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const icon = themeToggle.querySelector('i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
}

function handleKeyDown(e) {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'ArrowRight') nextBtn.click();
}

function navigateModal(direction) {
    if (direction === 'prev') {
        currentMovieIndex = (currentMovieIndex - 1 + filteredMovies.length) % filteredMovies.length;
    } else {
        currentMovieIndex = (currentMovieIndex + 1) % filteredMovies.length;
    }
    updateModal();
}

// Initialize
function init() {
    renderGallery();

    // Event Listeners
    gallery.addEventListener('click', handleMovieClick);
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => e.target === modal && closeModal());
    
    prevBtn.addEventListener('click', () => navigateModal('prev'));
    nextBtn.addEventListener('click', () => navigateModal('next'));
    
    trailerBtn.addEventListener('click', () => window.open(trailerBtn.dataset.url, '_blank'));
    favoriteBtn.addEventListener('click', handleFavorite);
    
    searchInput.addEventListener('input', handleSearch);
    themeToggle.addEventListener('click', toggleTheme);
    document.addEventListener('keydown', handleKeyDown);
}

document.addEventListener('DOMContentLoaded', init);