const Diagnosis = require("./diagnosis.model");

module.exports.createNewDiagnosis = async (diagnosisInfo) => {
  return await Diagnosis.create(diagnosisInfo, { runvalidator: true });
};

module.exports.getAllDiagnosis = async () => {
  return await Diagnosis.find();
};

module.exports.getDiagnosis = async (code) => {
  return await Diagnosis.findOne({ code });
};

module.exports.updateDiagnosis = async (id, code) => {
  return await Diagnosis.findByIdAndUpdate(
    id,
    { code },
    { runValidators: true, new: true }
  );
};

module.exports.deleteDiagnosis = async (id) => {
  return await Diagnosis.findByIdAndDelete(id);
};