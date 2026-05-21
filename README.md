# CineApp — CRUD Fullstack

Sistema de gestión de películas con Node.js, Express, Prisma y MySQL.
Realizado por: Cequi Sofía, Delgado Ojeda Agustín, Gordillo Oriana :D

---

## Estructura del proyecto

```
cineapp/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma     ← modelos de la base de datos
│   │   └── seed.js           ← carga los géneros iniciales
│   ├── src/
│   │   ├── index.js          ← servidor Express
│   │   └── routes/
│   │       ├── movies.js     ← CRUD de películas
│   │       └── genres.js     ← listado de géneros
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── index.html
    ├── css/style.css
    └── js/
        ├── api.js            ← funciones fetch a la API
        └── main.js           ← lógica del DOM
```

---

## Cómo levantar el proyecto

### 1. Configurar el backend

```bash
cd backend
npm install
```

### 2. Crear el archivo `.env`

Copia el archivo de ejemplo y completá tus datos de MySQL:

```bash
cp .env.example .env
```

Edita el `.env`:

```
DATABASE_URL="mysql://root:TU_PASSWORD@localhost:3306/cineapp"
PORT=3000
```

> Reemplaza `TU_PASSWORD` por tu contraseña de MySQL.

### 3. Crear la base de datos en MySQL

Abri MySQL y ejecuta:

```sql
CREATE DATABASE cineapp;
```

### 4. Correr las migraciones con Prisma

```bash
npx prisma migrate dev --name init
```

### 5. Cargar los géneros iniciales

```bash
node prisma/seed.js
```

### 6. Iniciar el servidor

```bash
npm run dev
```

El servidor queda en: `http://localhost:3000`

---

### 7. Abrir el frontend

Abri el archivo `frontend/index.html` directamente en el navegador,  
o usa la extensión **Live Server** de VS Code.

---

## Endpoints de la API

| Método | Ruta            | Descripción                |
| ------ | --------------- | -------------------------- |
| GET    | /api/movies     | Listar todas las películas |
| GET    | /api/movies/:id | Obtener una película       |
| POST   | /api/movies     | Crear una película         |
| PUT    | /api/movies/:id | Actualizar una película    |
| DELETE | /api/movies/:id | Eliminar una película      |
| GET    | /api/genres     | Listar todos los géneros   |
