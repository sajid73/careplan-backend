const express = require("express");
const {
  getAllCarePlan,
  createCarePlan,
  getCarePlan,
  deleteCarePlan,
  updateCarePlan,
} = require("../carePlan/carePlan.controller");
const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router
  .route("/template")
  .get(isAuthenticated, protectedTo("build-care-plan"), getAllCarePlan)
  .post(isAuthenticated, protectedTo("build-care-plan"), createCarePlan);

router
  .route("/:careid")
  .get(isAuthenticated, protectedTo("build-care-plan"), getCarePlan)
  .delete(isAuthenticated, protectedTo("build-care-plan"), deleteCarePlan)
  .patch(isAuthenticated, protectedTo("build-care-plan"), updateCarePlan);

module.exports = router;
