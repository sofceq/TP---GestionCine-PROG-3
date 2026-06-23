# CineApp — CRUD Fullstack

Sistema de gestión de películas con Node.js, Express, Prisma y MySQL.
Realizado por: Cequi Sofía, Delgado Ojeda Agustín, Gordillo Oriana.

---

## Estructura del proyecto

```
cineapp/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          ← modelos de la base de datos
│   │   ├── migrations/
│   │   └── seed.js                ← carga géneros + usuario demo (superadmin)
│   ├── src/
│   │   ├── auth/
│   │   │   ├── signToken.js       ← genera JWT
│   │   │   └── verifyToken.js     ← valida JWT
│   │   ├── controllers/
│   │   │   ├── auth.controllers.js
│   │   │   ├── movies.controllers.js
│   │   │   ├── genres.controllers.js
│   │   │   ├── reviews.controllers.js
│   │   │   └── users.controllers.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js  ← valida el JWT en cada request
│   │   │   ├── authorizeRoles.js  ← restringe rutas por rol
│   │   │   ├── validateFields.js  ← validación genérica de body
│   │   │   └── errorHandler.js    ← manejo centralizado de errores
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── movies.routes.js
│   │   │   ├── genres.routes.js
│   │   │   ├── reviews.routes.js
│   │   │   └── users.routes.js
│   │   ├── utils/
│   │   │   ├── AppError.js        ← clase de error con statusCode
│   │   │   ├── userErrors.js
│   │   │   ├── movieErrors.js
│   │   │   └── reviewErrors.js
│   │   ├── validators/
│   │   │   ├── auth.validators.js
│   │   │   ├── movie.validators.js
│   │   │   └── review.validators.js
│   │   ├── db.js                  ← instancia única de Prisma
│   │   └── index.js               ← servidor Express
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── index.html
    ├── css/style.css
    └── js/
        ├── api.js                 ← funciones fetch a la API
        └── main.js                ← lógica del DOM
```

---

## Roles de usuario

| Rol          | Permisos                                                            |
| ------------ | ------------------------------------------------------------------- |
| `user`       | Crea/edita/borra sus propias películas y reseñas                    |
| `admin`      | Además, puede ver y administrar las películas de todos los usuarios |
| `superadmin` | Además, puede listar usuarios y cambiar el rol de cualquiera        |

Todo usuario nuevo se crea con rol `user`. El usuario demo del seed se crea
como `superadmin` para poder probar la gestión de roles desde el arranque.

---

## Reseñas (reviews)

- Un usuario puede dejar **una sola reseña por película** (rating 1-5 + comentario opcional).
- Puede editar o borrar su propia reseña.
- `admin`/`superadmin` pueden borrar la reseña de cualquier usuario.

---

## Cómo levantar el proyecto

### 1. Configurar el backend

```bash
cd backend
npm install
```

### 2. Crear el archivo `.env`

```bash
cp .env.example .env
```

Edite el `.env`:

```
DATABASE_URL="mysql://root:TU_PASSWORD@localhost:3306/cineapp"
JWT_SECRET=un_secreto_largo_y_aleatorio
PORT=3000
```

### 3. Crear la base de datos en MySQL

```sql
CREATE DATABASE cineapp;
```

### 4. Correr las migraciones con Prisma

```bash
npx prisma migrate dev
```

### 5. Cargar géneros + usuario demo

```bash
npm run db:seed
```

Usuario demo: `demo@cineapp.com` / `demo1234` (rol `superadmin`)

### 6. Iniciar el servidor

```bash
npm run dev
```

El servidor queda en: `http://localhost:3000`

### 7. Abrir el frontend

Abra `frontend/index.html` directamente en el navegador, o use la extensión
**Live Server** de VS Code.

---

## Endpoints de la API

| Método | Ruta                         | Descripción                                    | Quién puede      |
| ------ | ---------------------------- | ---------------------------------------------- | ---------------- |
| POST   | /api/auth/register           | Crear cuenta                                   | Público          |
| POST   | /api/auth/login              | Iniciar sesión                                 | Público          |
| GET    | /api/movies                  | Listar películas (propias o todas si es staff) | Autenticado      |
| GET    | /api/movies/:id              | Obtener una película + sus reseñas             | Autenticado      |
| POST   | /api/movies                  | Crear una película                             | Autenticado      |
| PUT    | /api/movies/:id              | Actualizar una película                        | Dueño / staff    |
| DELETE | /api/movies/:id              | Eliminar una película                          | Dueño / staff    |
| GET    | /api/genres                  | Listar géneros                                 | Autenticado      |
| GET    | /api/movies/:movieId/reviews | Listar reseñas de una película                 | Autenticado      |
| POST   | /api/movies/:movieId/reviews | Crear una reseña                               | Autenticado      |
| PUT    | /api/reviews/:id             | Editar una reseña                              | Dueño / staff    |
| DELETE | /api/reviews/:id             | Eliminar una reseña                            | Dueño / staff    |
| GET    | /api/users                   | Listar usuarios                                | admin/superadmin |
| PATCH  | /api/users/:id/role          | Cambiar el rol de un usuario                   | superadmin       |
