/* ============================================================
   DADOS DOS FILMES
   ============================================================ */
const movies = [
  {
    id: 1,
    title: "Coraline e o Mundo Secreto",
    year: 2009,
    genre: "Animação",
    genreTag: "animacao",
    rating: 7.7,
    duration: "1h 40min",
    badge: "Destaque",
    description:
      "Uma menina chamada Coraline descobre uma porta secreta em sua nova casa que leva a um mundo paralelo aparentemente perfeito — mas com um segredo sombrio por trás dos olhos de botão de sua 'outra mãe'.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/3/3d/Coraline_poster.jpg",
    // Trailer oficial no YouTube (embed)
    iframeSrc: "https://www.youtube.com/embed/3qMGKqKMQgY?autoplay=1&rel=0",
    director: "Henry Selick",
    cast: "Dakota Fanning, Teri Hatcher, Jennifer Hale",
    country: "EUA",
  },
  {
    id: 2,
    title: "Spirited Away: A Viagem de Chihiro",
    year: 2001,
    genre: "Animação",
    genreTag: "animacao",
    rating: 8.6,
    duration: "2h 05min",
    badge: null,
    description:
      "Chihiro, uma menina de 10 anos, se vê presa em um mundo mágico habitado por deuses e espíritos após seus pais serem transformados em porcos.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png",
    iframeSrc: "https://www.youtube.com/embed/ByXuk9QqQkk?autoplay=1&rel=0",
    director: "Hayao Miyazaki",
    cast: "Daveigh Chase, Suzanne Pleshette",
    country: "Japão",
  },
  {
    id: 3,
    title: "O Labirinto do Fauno",
    year: 2006,
    genre: "Fantasia",
    genreTag: "fantasia",
    rating: 8.2,
    duration: "1h 58min",
    badge: null,
    description:
      "Na Espanha pós-guerra civil, uma menina foge da brutalidade do mundo real para um labirinto mágico onde encontra um fauno misterioso.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/5/5b/Pan%27s_Labyrinth.jpg",
    iframeSrc: "https://www.youtube.com/embed/CAtOOkGSOEA?autoplay=1&rel=0",
    director: "Guillermo del Toro",
    cast: "Ivana Baquero, Sergi López, Doug Jones",
    country: "Espanha / México",
  },
  {
    id: 4,
    title: "O Estranho Mundo de Jack",
    year: 1993,
    genre: "Animação",
    genreTag: "animacao",
    rating: 8.0,
    duration: "1h 16min",
    badge: null,
    description:
      "Jack Skellington, o rei do Halloween, descobre o mundo do Natal e decide sequestrar o Papai Noel para assumir o controle da data.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/9/9a/The_nightmare_before_christmas_poster.jpg",
    iframeSrc: "https://www.youtube.com/embed/wr6N_hZyBCk?autoplay=1&rel=0",
    director: "Henry Selick",
    cast: "Danny Elfman, Chris Sarandon, Catherine O'Hara",
    country: "EUA",
  },
  {
    id: 5,
    title: "Annabelle",
    year: 2014,
    genre: "Terror",
    genreTag: "terror",
    rating: 5.4,
    duration: "1h 38min",
    badge: null,
    description:
      "Um casal começa a experimentar eventos aterrorizantes após uma boneca de porcelana ser presenteada à esposa grávida.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/7/7f/Annabelle_poster.jpg",
    iframeSrc: "https://www.youtube.com/embed/xBaez8lMbRo?autoplay=1&rel=0",
    director: "John R. Leonetti",
    cast: "Annabelle Wallis, Ward Horton, Alfre Woodard",
    country: "EUA",
  },
  {
    id: 6,
    title: "Moana: Um Mar de Aventuras",
    year: 2016,
    genre: "Animação",
    genreTag: "animacao",
    rating: 7.6,
    duration: "1h 47min",
    badge: null,
    description:
      "A filha corajosa de um chefe polinésio parte em uma jornada épica para salvar seu povo, encontrando o semideus Maui pelo caminho.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/4/4e/Moana_%282016_film%29_poster.jpg",
    iframeSrc: "https://www.youtube.com/embed/LKFuXETZUsI?autoplay=1&rel=0",
    director: "Ron Clements, John Musker",
    cast: "Auli'i Cravalho, Dwayne Johnson",
    country: "EUA",
  },
  {
    id: 7,
    title: "Interstellar",
    year: 2014,
    genre: "Aventura",
    genreTag: "aventura",
    rating: 8.7,
    duration: "2h 49min",
    badge: null,
    description:
      "Um grupo de astronautas viaja por um buraco de minhoca em busca de um novo lar para a humanidade enquanto a Terra se torna inabitável.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    iframeSrc: "https://www.youtube.com/embed/zSWdZVtXT7E?autoplay=1&rel=0",
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    country: "EUA / Reino Unido",
  },
  {
    id: 8,
    title: "Coco",
    year: 2017,
    genre: "Animação",
    genreTag: "animacao",
    rating: 8.4,
    duration: "1h 45min",
    badge: null,
    description:
      "Miguel, um menino apaixonado por música, acidentalmente entra na Terra dos Mortos e embarca em uma jornada extraordinária para descobrir a história de sua família.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg",
    iframeSrc: "https://www.youtube.com/embed/Ga6RYejo6Hk?autoplay=1&rel=0",
    director: "Lee Unkrich, Adrian Molina",
    cast: "Anthony Gonzalez, Gael García Bernal",
    country: "EUA",
  },
  {
    id: 9,
    title: "Midsommar: O Mal Não Espera a Noite",
    year: 2019,
    genre: "Terror",
    genreTag: "terror",
    rating: 7.1,
    duration: "2h 27min",
    badge: null,
    description:
      "Um casal viaja para a Suécia para um festival de verão que acontece a cada 90 anos, mas o que parece idílico logo revela rituais perturbadores.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a0/Midsommar_film_poster.jpg/220px-Midsommar_film_poster.jpg",
    iframeSrc: "https://www.youtube.com/embed/1Vnghdsjmd0?autoplay=1&rel=0",
    director: "Ari Aster",
    cast: "Florence Pugh, Jack Reynor",
    country: "EUA / Suécia",
  },
  {
    id: 10,
    title: "Encanto",
    year: 2021,
    genre: "Animação",
    genreTag: "animacao",
    rating: 7.2,
    duration: "1h 39min",
    badge: null,
    description:
      "A família Madrigal vive numa casa mágica nas montanhas da Colômbia. Cada membro tem um dom especial — exceto Mirabel, que tenta salvar a magia da família.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/5/52/Encanto_%282021_film%29.jpg",
    iframeSrc: "https://www.youtube.com/embed/CaimKeDcudo?autoplay=1&rel=0",
    director: "Byron Howard, Jared Bush",
    cast: "Stephanie Beatriz, María Cecilia Botero",
    country: "EUA",
  },
  {
    id: 11,
    title: "O Senhor dos Anéis: A Sociedade do Anel",
    year: 2001,
    genre: "Fantasia",
    genreTag: "fantasia",
    rating: 8.8,
    duration: "3h 28min",
    badge: null,
    description:
      "O hobbit Frodo Bolseiro herda um anel mágico e parte em uma perigosa jornada para destruí-lo antes que o Senhor das Trevas o recupere.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg",
    iframeSrc: "https://www.youtube.com/embed/V75dMMIW2B4?autoplay=1&rel=0",
    director: "Peter Jackson",
    cast: "Elijah Wood, Ian McKellen, Viggo Mortensen",
    country: "Nova Zelândia / EUA",
  },
  {
    id: 12,
    title: "Mad Max: Estrada da Fúria",
    year: 2015,
    genre: "Ação",
    genreTag: "acao",
    rating: 8.1,
    duration: "2h 00min",
    badge: null,
    description:
      "Em um futuro pós-apocalíptico, Max se une à imperatriz Furiosa para escapar de um tirano que controla os recursos de água e combustível.",
    thumb: "https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg",
    iframeSrc: "https://www.youtube.com/embed/hEJnMQG9ev8?autoplay=1&rel=0",
    director: "George Miller",
    cast: "Tom Hardy, Charlize Theron",
    country: "Austrália / EUA",
  },
];

/* ============================================================
   ESTADO DA APLICAÇÃO
   ============================================================ */
let currentFilter = "todos";
let searchQuery = "";

/* ============================================================
   UTILITÁRIOS
   ============================================================ */
const $ = (id) => document.getElementById(id);

function starIcon() {
  return `<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
}

/* ============================================================
   RENDERIZAÇÃO DOS CARDS
   ============================================================ */
function renderMovies(list) {
  const grid = $("moviesGrid");
  const noResults = $("noResults");

  grid.innerHTML = "";

  if (list.length === 0) {
    noResults.classList.remove("hidden");
    return;
  }
  noResults.classList.add("hidden");

  list.forEach((movie) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.setAttribute("data-id", movie.id);
    card.setAttribute("data-genre", movie.genreTag);
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Assistir ${movie.title}`);

    card.innerHTML = `
      <div class="card__thumb">
        <img
          src="${movie.thumb}"
          alt="Poster de ${movie.title}"
          loading="lazy"
          onerror="this.src='https://via.placeholder.com/400x225/212121/aaaaaa?text=Sem+Imagem'"
        />
        <div class="card__play-overlay">
          <div class="card__play-btn">
            <svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg>
          </div>
        </div>
        ${movie.badge ? `<span class="card__badge">${movie.badge}</span>` : ""}
        <span class="card__duration">${movie.duration}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${movie.title}</h3>
        <div class="card__meta">
          <span class="card__year">${movie.year}</span>
          <span class="card__genre">${movie.genre}</span>
          <span class="card__rating">${starIcon()} ${movie.rating.toFixed(1)}</span>
        </div>
        <p class="card__desc">${movie.description}</p>
      </div>
    `;

    card.addEventListener("click", () => openModal(movie));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") openModal(movie);
    });

    grid.appendChild(card);
  });
}

/* ============================================================
   FILTRAGEM
   ============================================================ */
function getFilteredMovies() {
  return movies.filter((m) => {
    const matchFilter =
      currentFilter === "todos" || m.genreTag === currentFilter;
    const matchSearch =
      searchQuery === "" ||
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(m.year).includes(searchQuery);
    return matchFilter && matchSearch;
  });
}

function applyFilters() {
  renderMovies(getFilteredMovies());
}

/* ============================================================
   MODAL DO PLAYER
   ============================================================ */
function openModal(movie) {
  const overlay = $("modalOverlay");
  const iframe = $("movieIframe");
  const title = $("modalTitle");
  const desc = $("modalDescription");
  const meta = $("modalMeta");

  title.textContent = movie.title;
  desc.textContent = movie.description;
  iframe.src = movie.iframeSrc;

  meta.innerHTML = `
    <span class="meta-tag"><strong>Ano:</strong> ${movie.year}</span>
    <span class="meta-tag"><strong>Gênero:</strong> ${movie.genre}</span>
    <span class="meta-tag"><strong>Duração:</strong> ${movie.duration}</span>
    <span class="meta-tag"><strong>Diretor:</strong> ${movie.director}</span>
    <span class="meta-tag"><strong>Elenco:</strong> ${movie.cast}</span>
    <span class="meta-tag"><strong>País:</strong> ${movie.country}</span>
    <span class="meta-tag">${starIcon()} <strong>${movie.rating.toFixed(1)}</strong> / 10</span>
  `;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const overlay = $("modalOverlay");
  const iframe = $("movieIframe");

  overlay.classList.remove("active");
  iframe.src = "";
  document.body.style.overflow = "";
}

/* ============================================================
   HERO — BOTÃO ASSISTIR (abre Coraline diretamente)
   ============================================================ */
$("heroPlayBtn").addEventListener("click", () => {
  const coraline = movies.find((m) => m.id === 1);
  openModal(coraline);
});

/* ============================================================
   EVENTOS DE MODAL
   ============================================================ */
$("modalClose").addEventListener("click", closeModal);
$("modalOverlay").addEventListener("click", (e) => {
  if (e.target === $("modalOverlay")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ============================================================
   EVENTOS DE FILTRO (chips)
   ============================================================ */
document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach((c) =>
      c.classList.remove("active")
    );
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    applyFilters();
  });
});

/* ============================================================
   EVENTOS DE FILTRO (sidebar)
   ============================================================ */
document.querySelectorAll(".sidebar__item[data-filter]").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const filter = item.dataset.filter;
    currentFilter = filter;

    // Sincroniza chips
    document.querySelectorAll(".filter-chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.filter === filter);
    });

    applyFilters();

    // Scroll suave até a grade
    document
      .querySelector(".movies-section")
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* ============================================================
   PESQUISA
   ============================================================ */
$("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  applyFilters();
});

$("searchBtn").addEventListener("click", () => {
  searchQuery = $("searchInput").value.trim();
  applyFilters();
});

$("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchQuery = e.target.value.trim();
    applyFilters();
  }
});

/* ============================================================
   HAMBURGER — SIDEBAR MOBILE
   ============================================================ */
$("hamburgerBtn").addEventListener("click", () => {
  const sidebar = $("sidebar");
  sidebar.classList.toggle("open");
});

/* ============================================================
   INICIALIZAÇÃO
   ============================================================ */
renderMovies(movies);
