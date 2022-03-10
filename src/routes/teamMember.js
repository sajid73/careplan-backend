const express = require("express");
const {
  getTeamMembers,
  addTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = require("../user/team.controller");
const { isAuthenticated } = require("../user/user.controller");
const { isLoggedIn } = require("../utils/auth");
const { protectedTo } = require("../utils/protectedTo");
const router = express.Router();

// add management authorization middleware
// router.get("/", getTeamMembers);
// add administrator auth middleware
// router.post("/", addTeamMember);
// router.patch("/:id", updateTeamMember);
// router.post("/:id", deleteTeamMember);

router
  .route("/")
  .get(isAuthenticated, protectedTo("team-member"), getTeamMembers)
  .post(addTeamMember);
router
  .route("/:tid")
  .patch(isAuthenticated, protectedTo("team-member"), updateTeamMember)
  .delete(isAuthenticated, protectedTo("team-member"), deleteTeamMember);

  module.exports = router;