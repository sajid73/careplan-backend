const express = require("express");
const {
  getAllCarePlan,
  createCarePlan,
  getCarePlan,
  deleteCarePlan,
  updateCarePlan,
} = require("../carePlan/carePlan.controller");
const { findAllCarePlanTemplate } = require("../carePlan/carePlan.service");
const router = express.Router();

router.route("/template").get(findAllCarePlanTemplate).post(createCarePlan);

router.route("/:careid").delete(deleteCarePlan).patch(updateCarePlan);

module.exports = router;
