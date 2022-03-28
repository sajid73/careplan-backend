const {
  createNewDiagnosis,
  getAllDiagnosis,
  getDiagnosis,
  updateDiagnosis,
  deleteDiagnosis,
} = require("./diagnosis.service");

module.exports.createDiagnosis = async (req, res) => {
  try {
    const newDiagnosis = await createNewDiagnosis(req.body);

    res.status(201).json({
      status: "success",
      newDiagnosis,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't create diagnosis!",
    });
  }
};

module.exports.getDiagnosisList = async (req, res) => {
  try {
    const diagnosisList = await getAllDiagnosis();

    res.status(200).json({
      status: "success",
      diagnosisList,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find diagnosis list!",
    });
  }
};

module.exports.getDiagnosis = async (req, res) => {
  try {
    const { code } = req.body;
    const diagnosis = await getDiagnosis(code);

    res.status(200).json({
      status: "success",
      diagnosis,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find diagnosis!",
    });
  }
};

module.exports.diagnosisUpdate = async (req, res) => {
    try {
        const diagnosis = await updateDiagnosis(req.params.id, req.body);
    
        res.status(200).json({
          status: "success",
          diagnosis,
        });
      } catch (err) {
        res.status(404).json({
          error: err.message,
          data: null,
          message: "Cann't update diagnosis!",
        });
      }
}
module.exports.deleteOneDiagnosis = async (req, res) => {
  try {
    const diagnosis = await deleteDiagnosis(req.params.id);

    res.status(200).json({
      status: "success",
      diagnosis,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't delete Diagnosis!",
    });
    console.log(err);
  }
};