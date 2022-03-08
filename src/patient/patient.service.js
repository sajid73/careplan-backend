const Patient = require("../user/user.model");

module.exports.findAllPatient = async () => {
  return await Patient.find({role: "patient"});
};

module.exports.updatePrimaryInsurance = async (pid, insuranceInfo) => {
  return await Patient.findOneAndUpdate({ _id: pid }, {primaryInsurence: insuranceInfo}, {new: true});
}

module.exports.updateSecondaryInsurance = async (pid, insuranceInfo) => {
  return await Patient.findOneAndUpdate({ _id: pid }, {secondaryInsurence: insuranceInfo}, {new: true});
}