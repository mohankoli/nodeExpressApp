const express = require("express");
const logger = require("./middlewares/logger.middleware");
const userRoutes = require("./routes/user.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

/* Global Middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(logger);

/* Routes */
app.use("/api/users", userRoutes);

/* Error Middleware (LAST) */
app.use(errorHandler);

module.exports = app;