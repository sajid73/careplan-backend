const express = require("express");
const {
  getAddonsList,
  createAddon,
  getaAddOn,
  addonsUpdate,
  deleteExistingAddon,
} = require("../addons/addons.controller");
const router = express.Router();

const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");

router.all(isAuthenticated).route("/").get(getAddonsList).post(createAddon);

router
  .route("/:id")
  .get(getaAddOn)
  .patch(addonsUpdate)
  .delete(deleteExistingAddon);

module.exports = router;
