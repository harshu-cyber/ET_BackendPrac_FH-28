const express = require("express");
const routes = express.Router();
const controller = require("../controllers/studentController");
const { checkBody } = require("../middlewares/studentMiddleware");

routes.get("/", controller.allStudents);
routes.get("/:id", controller.getStudent);

routes.post("/", checkBody, controller.createStudent);
routes.put("/:id", checkBody, controller.updateStudent);

routes.delete("/:id", controller.delete);

module.exports = routes;