const express = require("express");
const {
  getAllPatients,
  primaryInsurance,
  secondaryInsurance,
  addNewPatient,
  addPrimaryInsurance,
} = require("../patient/patient.controller");
const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router.route("/").get(isAuthenticated, protectedTo("patient"), getAllPatients).post(isAuthenticated, protectedTo("patient"), addNewPatient);

router.patch(
  "/primaryinsurance/:pid",
  isAuthenticated,
  protectedTo("patient", "insurance-tab"),
  primaryInsurance
);

router.post('/primary-insurance', isAuthenticated, addPrimaryInsurance);

router.patch(
  "/secondaryinsurance/:pid",
  isAuthenticated,
  protectedTo("patient", "insurance-tab"),
  secondaryInsurance
);

module.exports = router;
