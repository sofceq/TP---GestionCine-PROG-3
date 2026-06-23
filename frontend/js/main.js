// ── Vista activa ────────────────────────────────────────
function mostrarVista(vistaId) {
  document.querySelectorAll('.vista').forEach(v => v.classList.add('hidden'))
  document.getElementById(vistaId)?.classList.remove('hidden')
}

function mostrarError(elementId, mensaje) {
  const el = document.getElementById(elementId)
  if (el) { el.textContent = mensaje; el.classList.remove('hidden') }
}

function ocultarError(elementId) {
  const el = document.getElementById(elementId)
  if (el) { el.textContent = ''; el.classList.add('hidden') }
}

// ── Login ───────────────────────────────────────────────
document.getElementById('form-login')?.addEventListener('submit', async (e) => {
  e.preventDefault()
  ocultarError('login-error')

  const email = document.getElementById('login-email').value.trim()
  const password = document.getElementById('login-password').value

  if (!email || !password) {
    mostrarError('login-error', 'Completá todos los campos')
    return
  }

  const btn = e.target.querySelector('button[type=submit]')
  btn.disabled = true
  btn.textContent = 'Ingresando...'

  try {
    await loginUser(email, password)
    await iniciarApp()
  } catch (err) {
    mostrarError('login-error', err.message)
  } finally {
    btn.disabled = false
    btn.textContent = 'Ingresar'
  }
})

// ── Register ────────────────────────────────────────────
document.getElementById('form-register')?.addEventListener('submit', async (e) => {
  e.preventDefault()
  ocultarError('register-error')

  const name = document.getElementById('register-name').value.trim()
  const email = document.getElementById('register-email').value.trim()
  const password = document.getElementById('register-password').value
  const confirm = document.getElementById('register-confirm').value

  if (!name || !email || !password) {
    mostrarError('register-error', 'Completá todos los campos')
    return
  }
  if (password.length < 6) {
    mostrarError('register-error', 'La contraseña debe tener al menos 6 caracteres')
    return
  }
  if (password !== confirm) {
    mostrarError('register-error', 'Las contraseñas no coinciden')
    return
  }

  const btn = e.target.querySelector('button[type=submit]')
  btn.disabled = true
  btn.textContent = 'Creando cuenta...'

  try {
    await registerUser(name, email, password)
    mostrarVista('vista-login')
    const ok = document.getElementById('login-success')
    if (ok) { ok.textContent = '¡Cuenta creada! Ingresá con tus datos.'; ok.classList.remove('hidden') }
  } catch (err) {
    mostrarError('register-error', err.message)
  } finally {
    btn.disabled = false
    btn.textContent = 'Crear cuenta'
  }
})

document.getElementById('ir-a-register')?.addEventListener('click', () => {
  ocultarError('login-error')
  mostrarVista('vista-register')
})

document.getElementById('ir-a-login')?.addEventListener('click', () => {
  ocultarError('register-error')
  mostrarVista('vista-login')
})

// ── Logout ──────────────────────────────────────────────
document.getElementById('btn-logout')?.addEventListener('click', () => {
  logoutUser()
  mostrarVista('vista-login')
})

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
      <div class="card-meta-reviews">⭐ ${movie._count?.reviews ?? 0} reseña${movie._count?.reviews === 1 ? "" : "s"}</div>
      <div class="card-actions">
        <button class="btn-reviews" data-id="${movie.id}">💬 Reseñas</button>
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

  if (btn.classList.contains("btn-reviews")) {
    abrirModalReviews(id);
  }
});

// ── Reviews ─────────────────────────────────────────────
let reviewingMovieId = null;

const reviewsModal = document.getElementById("reviews-modal");
const reviewsList = document.getElementById("reviews-list");
const reviewForm = document.getElementById("review-form");
const reviewsModalTitle = document.getElementById("reviews-modal-title");

async function abrirModalReviews(movieId) {
  reviewingMovieId = movieId;
  const movie = movies.find((m) => m.id === movieId);
  reviewsModalTitle.textContent = movie ? `Reseñas — ${movie.title}` : "Reseñas";

  reviewsList.innerHTML = '<div class="loading">Cargando reseñas...</div>';
  reviewsModal.classList.remove("hidden");

  const reviews = await getReviews(movieId);
  renderReviews(reviews);
}

function renderReviews(reviews) {
  const currentUser = getUser();

  if (reviews.length === 0) {
    reviewsList.innerHTML = `<p class="empty-reviews">Todavía no hay reseñas. ¡Sé el primero!</p>`;
  } else {
    reviewsList.innerHTML = reviews
      .map((r) => {
        const esPropia = currentUser && r.userId === currentUser.id;
        const esStaff = currentUser && (currentUser.role === "admin" || currentUser.role === "superadmin");
        const puedeBorrar = esPropia || esStaff;
        return `
        <div class="review-item">
          <div class="review-header">
            <span class="review-author">${r.user?.name || "Anónimo"}</span>
            <span class="review-stars">${"⭐".repeat(r.rating)}</span>
          </div>
          ${r.comment ? `<p class="review-comment">${r.comment}</p>` : ""}
          ${puedeBorrar ? `<button class="btn-delete-review" data-id="${r.id}">Eliminar</button>` : ""}
        </div>
      `;
      })
      .join("");
  }

  // ¿El usuario actual ya dejó una review en esta película?
  const yaReviewed = currentUser && reviews.some((r) => r.userId === currentUser.id);
  reviewForm.classList.toggle("hidden", yaReviewed);
}

reviewForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!reviewingMovieId) return;

  const rating = parseInt(document.getElementById("review-rating").value);
  const comment = document.getElementById("review-comment").value.trim();

  const resultado = await postReview(reviewingMovieId, { rating, comment });
  if (resultado) {
    reviewForm.reset();
    const movie = movies.find((m) => m.id === reviewingMovieId);
    if (movie && movie._count) movie._count.reviews++;
    renderMovies();
    const reviews = await getReviews(reviewingMovieId);
    renderReviews(reviews);
  }
});

reviewsList?.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-delete-review");
  if (!btn) return;

  if (!confirm("¿Eliminar esta reseña?")) return;

  const ok = await deleteReview(parseInt(btn.dataset.id));
  if (ok) {
    const movie = movies.find((m) => m.id === reviewingMovieId);
    if (movie && movie._count) movie._count.reviews--;
    renderMovies();
    const reviews = await getReviews(reviewingMovieId);
    renderReviews(reviews);
  }
});

document.getElementById("btn-close-reviews")?.addEventListener("click", () => {
  reviewsModal.classList.add("hidden");
  reviewingMovieId = null;
});

// ── Confirmar eliminación ─────────────────────────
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
async function iniciarApp() {
  if (!isAuthenticated()) {
    mostrarVista('vista-login')
    return
  }

  const user = getUser()
  const nameEl = document.getElementById('user-name')
  if (nameEl && user) nameEl.textContent = user.name

  mostrarVista('vista-app')
  await cargarGeneros()
  await cargarMovies()
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarApp()
})
