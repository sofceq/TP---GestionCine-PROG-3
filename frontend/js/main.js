// ── Estado ─────────────────────────────────────────────
let movies = [];
let editingId = null;
let pendingDeleteId = null;

// ── Referencias al DOM ─────────────────────────────────
const movieForm = document.getElementById("movie-form");
const moviesGrid = document.getElementById("movies-grid");
const moviesCount = document.getElementById("movies-count");
const btnSubmit = document.getElementById("btn-submit");
const btnCancel = document.getElementById("btn-cancel");
const editingIdInput = document.getElementById("editing-id");
const modalOverlay = document.getElementById("modal-overlay");
const modalConfirm = document.getElementById("modal-confirm");
const modalCancel = document.getElementById("modal-cancel");

// ── Render ─────────────────────────────────────────────
function renderMovies() {
  moviesGrid.innerHTML = "";

  if (movies.length === 0) {
    moviesCount.textContent = "";
    moviesGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🎞️✮⋆˙</div>
        <p>No hay películas registradas todavía.<br>¡Agregá la primera!</p>
      </div>`;
    return;
  }

  moviesCount.textContent = `${movies.length} película${movies.length !== 1 ? "s" : ""} en el catálogo`;

  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <div class="card-genre">${movie.genre?.name || "Sin género"}</div>
      <div class="card-title">${movie.title}</div>
      <div class="card-director">dir. ${movie.director}</div>
      <div class="card-meta">
        <span> ${movie.year}</span>
        <span>⏱ ${movie.duration} min</span>
      </div>
      <div class="card-synopsis">${movie.synopsis}</div>
      <div class="card-actions">
        <button class="btn-edit" data-id="${movie.id}">✏ Editar</button>
        <button class="btn-delete" data-id="${movie.id}">✕ Eliminar</button>
      </div>
    `;
    moviesGrid.appendChild(card);
  });
}

// ── Cargar géneros en el select ─────────────────────────
async function cargarGeneros() {
  const genres = await getGenres();
  const select = document.getElementById("movie-genre");
  genres.forEach((g) => {
    const option = document.createElement("option");
    option.value = g.id;
    option.textContent = g.name;
    select.appendChild(option);
  });
}

// ── Cargar películas ────────────────────────────────────
async function cargarMovies() {
  moviesGrid.innerHTML = '<div class="loading">Cargando películas...</div>';
  movies = await getMovies();
  renderMovies();
}

// ── Formulario submit ──────────────────────────────────
movieForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const movieData = {
    title: document.getElementById("movie-title").value.trim(),
    director: document.getElementById("movie-director").value.trim(),
    year: parseInt(document.getElementById("movie-year").value),
    duration: parseInt(document.getElementById("movie-duration").value),
    synopsis: document.getElementById("movie-synopsis").value.trim(),
    genreId: parseInt(document.getElementById("movie-genre").value),
  };

  let resultado;

  if (editingId) {
    resultado = await putMovie(editingId, movieData);
    if (resultado) {
      movies = movies.map((m) => (m.id === editingId ? resultado : m));
    }
  } else {
    resultado = await postMovie(movieData);
    if (resultado) {
      movies.unshift(resultado);
    }
  }

  if (resultado) {
    resetFormulario();
    renderMovies();
  }
});

// ── Reset formulario ────────────────────────────────────
function resetFormulario() {
  movieForm.reset();
  editingId = null;
  editingIdInput.value = "";
  btnSubmit.textContent = "Agregar Película";
  btnCancel.classList.add("hidden");
}

btnCancel.addEventListener("click", resetFormulario);

// ── Clicks (editar / eliminar) ─────────────
moviesGrid.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = parseInt(btn.dataset.id);

  if (btn.classList.contains("btn-edit")) {
    const movie = movies.find((m) => m.id === id);
    if (!movie) return;

    document.getElementById("movie-title").value = movie.title;
    document.getElementById("movie-director").value = movie.director;
    document.getElementById("movie-year").value = movie.year;
    document.getElementById("movie-duration").value = movie.duration;
    document.getElementById("movie-synopsis").value = movie.synopsis;
    document.getElementById("movie-genre").value = movie.genreId;

    editingId = id;
    editingIdInput.value = id;
    btnSubmit.textContent = "Guardar Cambios";
    btnCancel.classList.remove("hidden");
  }

  if (btn.classList.contains("btn-delete")) {
    pendingDeleteId = id;
    modalOverlay.classList.remove("hidden");
  }
});

// ── confirmar eliminación ─────────────────────────
modalConfirm.addEventListener("click", async () => {
  if (!pendingDeleteId) return;

  const ok = await deleteMovie(pendingDeleteId);
  if (ok) {
    movies = movies.filter((m) => m.id !== pendingDeleteId);
    renderMovies();
  }

  pendingDeleteId = null;
  modalOverlay.classList.add("hidden");
});

modalCancel.addEventListener("click", () => {
  pendingDeleteId = null;
  modalOverlay.classList.add("hidden");
});

// ── Init ────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", async () => {
  await cargarGeneros();
  await cargarMovies();
});
