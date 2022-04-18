const express = require("express");
const {
  createFeeSchedule,
  updateFeeSchedule,
  getFeeSchedule,
  allFeeSchedule,
  getFeeScheduleByName,
} = require("../feeSchedule/feeSchedule.controller");
const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router
  .route("/")
  .post(isAuthenticated, protectedTo("fee-schedules"), createFeeSchedule)
  .get(isAuthenticated, allFeeSchedule);

router.route("/byschedulename").get(isAuthenticated, getFeeScheduleByName);

router
  .route("/:fid")
  .get(isAuthenticated, protectedTo("fee-schedules"), getFeeSchedule)
  .patch(isAuthenticated, protectedTo("fee-schedules"), updateFeeSchedule);

module.exports = router;
