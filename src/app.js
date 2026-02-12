const express = require('express');

const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use("/api/auth", require("./modules/auth/auth.route"));
app.use("/api/tasks", require("./modules/task/task.route"));
app.use("/api/users", require("./modules/user/user.route"));


module.exports = app;
