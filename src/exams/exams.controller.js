const {
  createNewExam,
  getAllExams,
  getExam,
  updateExam,
  deleteExam,
} = require("./exams.service");

module.exports.createExam = async (req, res) => {
  try {
    const newExam = await createNewExam(req.body);

    res.status(201).json({
      status: "success",
      newExam,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't create exam!",
    });
  }
};

module.exports.getExamList = async (req, res) => {
  try {
    const examList = await getAllExams();

    res.status(200).json({
      status: "success",
      examList,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find exam list!",
    });
  }
};

module.exports.getaExam = async (req, res) => {
  try {
    const { code } = req.body;
    const exam = await getExam(code);

    res.status(200).json({
      status: "success",
      exam,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find exam!",
    });
  }
};

module.exports.examUpdate = async (req, res) => {
  try {
    const exam = await updateExam(req.params.id, req.body);

    res.status(200).json({
      status: "success",
      exam,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't update exam!",
    });
  }
};

module.exports.deleteAExam = async (req, res) => {
  try {
    const exam = await deleteExam(req.params.id);

    res.status(200).json({
      status: "success",
      exam,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't delete exam!",
    });
    console.log(err);
  }
};