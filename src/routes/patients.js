const express = require("express");
const { getAllPatients } = require("../patient/patient.controller");
const router = express.Router();

router.route("/").get(getAllPatients);

module.exports = router;
