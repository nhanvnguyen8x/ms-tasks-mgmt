const express = require("express");
const router = express.Router();
const userController = require("./user.controller");
const protect = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/role.middleware");

router.use(protect);
router.use(authorize("ADMIN"));

router.get("/", userController.getUsers);
router.patch("/:id/role", userController.updateRole);

module.exports = router;
