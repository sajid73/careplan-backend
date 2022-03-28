const express = require("express");
const {
  getDiagnosisList,
  createDiagnosis,
  getDiagnosis,
  diagnosisUpdate,
  deleteOneDiagnosis,
} = require("../diagnosis/diagnosis.controller");

const router = express.Router();

const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");

router
  .all(isAuthenticated)
  .route("/")
  .get(getDiagnosisList)
  .post(isAuthenticated, protectedTo(), createDiagnosis);

router
  .route("/:id")
  .get(getDiagnosis)
  .patch(diagnosisUpdate)
  .delete(deleteOneDiagnosis);

module.exports = router;
