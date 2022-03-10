const express = require("express");
const { getTeamMembers, addTeamMember, updateTeamMember, deleteTeamMember } = require("../user/team.controller");
const router = express.Router();

// add management authorization middleware
const demoAuthMiddleware = (next) => next();
router.get('/', demoAuthMiddleware, getTeamMembers);
// add administrator auth middleware
router.post('/', demoAuthMiddleware, addTeamMember);
router.patch('/:id', demoAuthMiddleware, updateTeamMember);
router.post('/:id', demoAuthMiddleware, deleteTeamMember);

module.exports = router;

// router
//   .route("/")
//   .all(demoAuthMiddleware)
//   .get(getTeamMemberList)
//   .post(addTeamMember);
// router
//   .route("/team-member/:tid")
//   .all(isAuthenticated)
//   .patch(updatePermissions)
//   .delete(deleteTeamMember);