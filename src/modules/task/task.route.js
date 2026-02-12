const express = require("express");
const router = express.Router();
const taskController = require("./task.controller");
const protect = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/role.middleware");

router.use(protect);

router.post("/", authorize("ADMIN"), taskController.createTask);

router.get("/", taskController.getTasks);

module.exports = router;
