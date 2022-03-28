const express = require("express");
const {
  deleteATherapy,
  getTherapyList,
  createTherapy,
  getaTerapy,
  therapyUpdate,
} = require("../therapies/therapies.controller");

const router = express.Router();

const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");

router.all(isAuthenticated).route("/").get(getTherapyList).post(createTherapy);

router
  .route("/:id")
  .get(getaTerapy)
  .patch(therapyUpdate)
  .delete(deleteATherapy);

module.exports = router;
