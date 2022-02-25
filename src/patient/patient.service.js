const Patient = require("./patient.model");

module.exports.createPatient = (PatientInfo) => {
  return Patient.create(PatientInfo);
};

module.exports.findPatientByEmail = async (name) => {
  return await Patient.findOne({ name: name });
};

module.exports.findAllPatient = async () => {
  return await Patient.find();
};
