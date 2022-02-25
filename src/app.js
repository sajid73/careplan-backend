const express = require("express");
const logger = require("morgan");
const cors = require("cors");
require("dotenv").config({ path: `${__dirname}/../.env` });

const usersRouter = require("./routes/users");
const patientRouter = require("./routes/patients");
const verifyController = require("./verify/verify.controller");
require("./db/db");

const app = express();

console.log("running server on 3005");
app.use(logger("dev"));
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/users", usersRouter);
app.use("/patients", patientRouter);
// app.use("/careplan", patientRouter);
// app.use("/insurence", patientRouter);
app.get("/verify/:token", verifyController.verifyUser);

module.exports = app;
