const express = require("express");
const cors = require("cors");
const movieRoutes = require("./routes/movies");
const genreRoutes = require("./routes/genres");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/genres", genreRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ message: "CineApp API funcionando" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
