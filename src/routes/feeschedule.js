const express = require("express");
const {
  createFeeSchedule,
  updateFeeSchedule,
  getFeeSchedule,
  allFeeSchedule,
} = require("../feeSchedule/feeSchedule.controller");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

router.route("/").post(protectedTo("management"), createFeeSchedule).get(allFeeSchedule);
router
  .route("/:fid")
  .all(protectedTo("management"))
  .get(getFeeSchedule)
  .patch(updateFeeSchedule);

module.exports = router;
