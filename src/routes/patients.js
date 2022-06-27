const express = require("express");
const {
  getAllPatients,
  primaryInsurance,
  secondaryInsurance,
  addNewPatient,
  addPrimaryInsurance,
  findAPatient,
  addSecondaryInsurance,
  updateInsurance,
} = require("../patient/patient.controller");
const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router.route("/").get(isAuthenticated, protectedTo("patient"), getAllPatients).post(isAuthenticated, protectedTo("patient"), addNewPatient);

router.route("/:pid").get(isAuthenticated, protectedTo("patient"), findAPatient);

router.post(
  "/primaryinsurance/:pid",
  isAuthenticated,
  protectedTo("patient", "insurance-tab"),
  addPrimaryInsurance
);

// router.post('/primary-insurance', isAuthenticated, addPrimaryInsurance);

router.post(
  "/secondaryinsurance/:pid",
  isAuthenticated,
  protectedTo("patient", "insurance-tab"),
  addSecondaryInsurance
);
router.patch(
  "insurance/:iid",
  isAuthenticated,
  protectedTo("patient", "insurance-tab"),
  updateInsurance
)

module.exports = router;
