const Patient = require("../user/user.model");

module.exports.addPatient = async (patientData) => {
  return await Patient.create(patientData);
};

module.exports.findPatientByEmail = async (email) => {
  return await Patient.findOne({ email: email });
};

module.exports.findAllPatient = async () => {
  return await Patient.find({ role: "patient" }, { password: 0, createdAt: 0, updatedAt: 0, role: 0, permissions: 0 });
};

module.exports.updatePrimaryInsurance = async (pid, insuranceInfo) => {
  return await Patient.findOneAndUpdate(
    { _id: pid },
    { primaryInsurence: insuranceInfo },
    { new: true }
  );
};

module.exports.updateSecondaryInsurance = async (pid, insuranceInfo) => {
  return await Patient.findOneAndUpdate(
    { _id: pid },
    { secondaryInsurence: insuranceInfo },
    { new: true }
  );
};
