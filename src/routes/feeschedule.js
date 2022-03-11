const express = require("express");
const {
  createFeeSchedule,
  updateFeeSchedule,
  getFeeSchedule,
  allFeeSchedule,
} = require("../feeSchedule/feeSchedule.controller");
const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router
  .route("/")
  .post(isAuthenticated, protectedTo("fee-schedules"), createFeeSchedule)
  .get(isAuthenticated, protectedTo("fee-schedules"), allFeeSchedule);
router
  .route("/:fid")
  .get(isAuthenticated, protectedTo("fee-schedules"), getFeeSchedule)
  .patch(isAuthenticated, protectedTo("fee-schedules"), updateFeeSchedule);

module.exports = router;
