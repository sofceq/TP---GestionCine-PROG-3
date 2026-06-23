const express = require('express')
const cors = require('cors')

const authRoutes = require('./routes/auth.routes')
const movieRoutes = require('./routes/movies.routes')
const genreRoutes = require('./routes/genres.routes')
const reviewRoutes = require('./routes/reviews.routes')
const userRoutes = require('./routes/users.routes')
const errorHandler = require('./middlewares/errorHandler')

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(express.json())

// Rutas
app.use('/api/auth', authRoutes)
app.use('/api/movies', movieRoutes)
app.use('/api/genres', genreRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/users', userRoutes)

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'CineApp API funcionando 🎬' })
})

// Manejo de errores (siempre al final)
app.use(errorHandler)

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
