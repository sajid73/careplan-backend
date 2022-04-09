const express = require("express");
const {
  createXray,
  getXrayList,
  getXray,
  XrayUpdate,
  deleteOneXray,
} = require("../xrays/xray.controller");

const router = express.Router();

const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");

router
  .all(isAuthenticated)
  .route("/")
  .get(getXrayList)
  .post(isAuthenticated, protectedTo(), createXray);

router
  .route("/:id")
  .get(getXray)
  .patch(XrayUpdate)
  .delete(deleteOneXray);

module.exports = router;
