const express = require("express");
const router = express.Router();
const {
  register,
  login,
  logout,
  refreshToken,
  isAuthenticated,
  updateName,
  getTeamMemberList,
  addTeamMember,
  updatePermissions,
  deleteTeamMember,
  getCurrentUser,
  changePassword,
} = require("../user/user.controller");

router.get("/ping", (req, res) => res.send("Server is running"));
router.post("/register", register);
router.post("/login", login);
router.delete("/logout", logout);
router.get("/refresh", refreshToken);
router.patch("/changepassword", isAuthenticated, changePassword);
router.patch("/updatename", isAuthenticated, updateName);

router
  .route("/team-member")
  .all(isAuthenticated)
  .get(getTeamMemberList)
  .post(addTeamMember);
router
  .route("/team-member/:tid")
  .all(isAuthenticated)
  .patch(updatePermissions)
  .delete(deleteTeamMember);

router.get("/me", isAuthenticated, getCurrentUser);
module.exports = router;
