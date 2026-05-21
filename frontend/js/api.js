const API_URL = 'http://localhost:3000/api'

// ── Películas ──────────────────────────────────────────

async function getMovies() {
  try {
    const res = await fetch(`${API_URL}/movies`)
    const data = await res.json()
    return data
  } catch (error) {
    console.error('Error al obtener películas:', error)
    return []
  }
}

async function getMovieById(id) {
  try {
    const res = await fetch(`${API_URL}/movies/${id}`)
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
      headers: { 'Content-Type': 'application/json' },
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
      headers: { 'Content-Type': 'application/json' },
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
    const res = await fetch(`${API_URL}/movies/${id}`, { method: 'DELETE' })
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
