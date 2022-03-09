const User = require('./user.model');
const Refresh = require('./refresh.model');

module.exports.createUser = (userInfo) => {
  return User.create(userInfo);
};

module.exports.findUserByEmail = async(email) => {
  return (await User.findOne({ email: email }));
};
module.exports.verifyUserEmail = (email) => {
  return User.findOneAndUpdate({ email: email }, {isVerified: true}, {new: true});
};

module.exports.addToken = (token) => {
  return Refresh.create(token);
};

module.exports.findToken = (token) => {
  return Refresh.findOne({token});
};

module.exports.deleteToken = (token) => {
  return Refresh.findOneAndDelete({token});
};

module.exports.createTeamMember = (memberInfo) => {
  return User.create(memberInfo);
}

module.exports.getTeamMembers = async () => {
  return await User.find({role: "management"});
};

module.exports.givePermission = async (permission) => {
  return await User.findByIdAndUpdate({role: "management"}, {permissions: permission});
};

module.exports.deleteMember = async (permission) => {
  return await User.findByIdAndUpdate({role: "management"}, {permissions: permission});
};

// patient section
module.exports.findAllPatient = async () => {
  return await User.find({role: "patient"});
};

module.exports.findPatient = async (pid) => {
  return await User.findOne({_id: pid});
}

module.exports.updatePrimaryInsurance = async (pid, insuranceInfo) => {
  return await Patient.findOneAndUpdate({ _id: pid }, {primaryInsurence: insuranceInfo}, {new: true});
}

module.exports.updateSecondaryInsurance = async (pid, insuranceInfo) => {
  return await Patient.findOneAndUpdate({ _id: pid }, {secondaryInsurence: insuranceInfo}, {new: true});
}

module.exports.updatePassword = async (pid, pass) => {
  return await Patient.findOneAndUpdate({ _id: pid }, {password: pass}, {new: true});
}

module.exports.updateName = async (pid, firstName, lastName) => {
  return await Patient.findOneAndUpdate({ _id: pid }, {firstName: firstName, lastName: lastName}, {new: true});
}