const API_URL = 'http://localhost:3000/api'

// ── Token helpers ──────────────────────────────────────

function getToken() {
  return localStorage.getItem('cineapp_token')
}

function saveToken(token) {
  localStorage.setItem('cineapp_token', token)
}

function removeToken() {
  localStorage.removeItem('cineapp_token')
  localStorage.removeItem('cineapp_user')
}

function getUser() {
  const raw = localStorage.getItem('cineapp_user')
  return raw ? JSON.parse(raw) : null
}

function saveUser(user) {
  localStorage.setItem('cineapp_user', JSON.stringify(user))
}

function isAuthenticated() {
  return !!getToken()
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
  }
}

// ── Auth ───────────────────────────────────────────────

async function loginUser(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Error al iniciar sesión')
  saveToken(data.token)
  saveUser(data.user)
  return data
}

async function registerUser(name, email, password) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Error al registrarse')
  return data
}

function logoutUser() {
  removeToken()
}

// ── Películas ──────────────────────────────────────────

async function getMovies() {
  try {
    const res = await fetch(`${API_URL}/movies`, { headers: authHeaders() })
    if (res.status === 401) { handleUnauthorized(); return [] }
    const data = await res.json()
    return data
  } catch (error) {
    console.error('Error al obtener películas:', error)
    return []
  }
}

async function getMovieById(id) {
  try {
    const res = await fetch(`${API_URL}/movies/${id}`, { headers: authHeaders() })
    return await res.json()
  } catch (error) {
    console.error('Error al obtener película:', error)
    return null
  }
}

async function postMovie(movie) {
  try {
    const res = await fetch(`${API_URL}/movies`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(movie)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    return data
  } catch (error) {
    console.error('Error al crear película:', error)
    alert('Error: ' + error.message)
    return null
  }
}

async function putMovie(id, movie) {
  try {
    const res = await fetch(`${API_URL}/movies/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(movie)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    return data
  } catch (error) {
    console.error('Error al actualizar película:', error)
    alert('Error: ' + error.message)
    return null
  }
}

async function deleteMovie(id) {
  try {
    const res = await fetch(`${API_URL}/movies/${id}`, {
      method: 'DELETE',
      headers: authHeaders()
    })
    if (!res.ok) throw new Error('No se pudo eliminar')
    return true
  } catch (error) {
    console.error('Error al eliminar película:', error)
    return false
  }
}

// ── Géneros ────────────────────────────────────────────

async function getGenres() {
  try {
    const res = await fetch(`${API_URL}/genres`)
    return await res.json()
  } catch (error) {
    console.error('Error al obtener géneros:', error)
    return []
  }
}

// ── Reviews ────────────────────────────────────────────

async function getReviews(movieId) {
  try {
    const res = await fetch(`${API_URL}/movies/${movieId}/reviews`, { headers: authHeaders() })
    if (res.status === 401) { handleUnauthorized(); return [] }
    return await res.json()
  } catch (error) {
    console.error('Error al obtener reseñas:', error)
    return []
  }
}

async function postReview(movieId, review) {
  try {
    const res = await fetch(`${API_URL}/movies/${movieId}/reviews`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(review)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    return data
  } catch (error) {
    console.error('Error al crear reseña:', error)
    alert('Error: ' + error.message)
    return null
  }
}

async function deleteReview(id) {
  try {
    const res = await fetch(`${API_URL}/reviews/${id}`, {
      method: 'DELETE',
      headers: authHeaders()
    })
    if (!res.ok) throw new Error('No se pudo eliminar la reseña')
    return true
  } catch (error) {
    console.error('Error al eliminar reseña:', error)
    return false
  }
}

// ── Token expirado ─────────────────────────────────────

function handleUnauthorized() {
  removeToken()
  mostrarVista('vista-login')
}
