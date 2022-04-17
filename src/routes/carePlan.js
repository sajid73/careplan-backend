const express = require("express");
const {
  getAllCarePlan,
  createCarePlan,
  getCarePlan,
  deleteCarePlan,
  updateCarePlan,
} = require("../carePlan/carePlan.controller");
const {
  createCarePlanType,
  getAllCarePlanType,
  getCarePlanTypeBySOC,
  updateCarePlanType,
  deleteCarePlanType,
  getCarePlanTypeByID
} = require("../carePlanType/carePlanType.controller");
const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router
  .route("/type")
  .post(isAuthenticated, createCarePlanType)
  .get(isAuthenticated, getAllCarePlanType)
  .get(isAuthenticated, getCarePlanTypeBySOC)

router
  .route("/type/:careid")
  .get(isAuthenticated, getCarePlanTypeByID)
  .patch(isAuthenticated, updateCarePlanType)
  .delete(isAuthenticated, deleteCarePlanType)

router
  .route("/template")
  .get(isAuthenticated, protectedTo("build-care-plan"), getAllCarePlan)
  .post(isAuthenticated, createCarePlan);

router
  .route("/:careid")
  .get(isAuthenticated, protectedTo("build-care-plan"), getCarePlan)
  .delete(isAuthenticated, protectedTo("build-care-plan"), deleteCarePlan)
  .patch(isAuthenticated, protectedTo("build-care-plan"), updateCarePlan);

module.exports = router;
