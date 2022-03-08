const express = require("express");
const { getAllPatients, primaryInsurance, secondaryInsurance, addPatient } = require("../patient/patient.controller");
const {protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router.route("/").get(getAllPatients);

router.patch("/primaryinsurance/:pid", protectedTo("management"), primaryInsurance);
router.patch("/secondaryinsurance/:pid", protectedTo("management"), secondaryInsurance);

module.exports = router;
