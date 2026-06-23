const express = require("express");
const router = express.Router();

const usersControllers = require("../controllers/users.controllers");
const authMiddleware = require("../middlewares/authMiddleware");
const authorizeRoles = require("../middlewares/authorizeRoles");

router.use(authMiddleware);

// Solo admin y superadmin pueden ver el listado de usuarios
router.get("/", authorizeRoles("admin", "superadmin"), usersControllers.getUsers);

// Solo superadmin puede cambiar roles (es la acción más sensible del sistema)
router.patch("/:id/role", authorizeRoles("superadmin"), usersControllers.updateUserRole);

module.exports = router;
