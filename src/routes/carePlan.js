const express = require("express");
const {
  getAllCarePlan,
  createCarePlan,
  getCarePlan,
} = require("../carePlan/carePlan.controller");
const router = express.Router();

router.route("/").get(getAllCarePlan).post(createCarePlan);
router.route("/:careid").get(getCarePlan)

module.exports = router;
