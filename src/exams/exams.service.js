const Exams = require("./exams.model")

module.exports.createNewExam = async (examinfo) => {
  return await Exams.create(examinfo, { runvalidator: true });
};

module.exports.getAllExams = async () => {
  return await Exams.find();
};

module.exports.getExam = async (code) => {
  return await Exams.findOne({ code });
};

module.exports.updateExam = async (eid, code) => {
  return await Exams.findByIdAndUpdate(
    eid,
    { code },
    { runValidators: true, new: true }
  );
};
