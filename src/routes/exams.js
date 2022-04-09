const express = require("express");
const { getExamList, createExam, getaExam, examUpdate, deleteAExam } = require("../exams/exams.controller");

const router = express.Router();

const { isAuthenticated } = require("../user/user.controller");
const { protectedTo } = require("../utils/protectedTo");

router
  .all(isAuthenticated)
  .route("/")
  .get(getExamList)
  .post(isAuthenticated, protectedTo(), createExam);

router
  .route("/:id")
  .get(getaExam)
  .patch(examUpdate)
  .delete(deleteAExam);

module.exports = router;
