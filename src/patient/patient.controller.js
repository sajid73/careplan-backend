const { findAllPatient, updatePrimaryInsurance, updateSecondaryInsurance, addPatient, findPatientByEmail } = require("./patient.service");

const insuranceService = require('../insurance/insurance.service');
const { updateUser, findUserById } = require("../user/user.service");

module.exports.getAllPatients = async (req, res, next) => {
  try {
    const patients = await findAllPatient();
    return res.status(200).json({
      patients,
    });
    next();
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
};

module.exports.addNewPatient = async (req, res, next) => {
  try {
    const existing = await findPatientByEmail(req.body.email);
    if (existing)
      return res
        .status(409)
        .json({ error: true, message: "Email already exists.." });
    delete req.body.role;
    delete req.body.permissions;
    const patient = await addPatient(req.body);
    delete patient.password;
    return res.status(200).json({
      patient,
    });
    next();
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      message: "something went wrong",
    });
  }
};

module.exports.addPrimaryInsurance = async (req, res) => {
  try {
    const { primary } = req.body
    const { primaryInsurance } = req.user;
    if (primaryInsurance) return res.status(401).json({
      message: "Already has a primary insurance",
    });
    const saveInsurance = await insuranceService.saveInsurance({ ...primary, userId: req.headers.id })
    return res.status(201).json({
      message: 'Insurance added',
      primary: saveInsurance,
    })
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      message: "request failed",
    });
  }
}

module.exports.primaryInsurance = async (req, res) => {
  try {
    const updates = req.body;
    delete updates.role;
    delete updates.password;
    delete updates.email;
    console.log(updates);
    const patient = await updatePrimaryInsurance(req.params.pid, updates.primaryInsurance);
    console.log(patient);
    res.status(200).json({
      patient
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
}

module.exports.secondaryInsurance = async (req, res, next) => {
  try {
    const updates = req.body;
    delete updates.role;
    delete updates.password;
    delete updates.email;
    const patient = await updateSecondaryInsurance(req.params.pid, updates.secondaryInsurance);
    res.status(200).json({
      patient
    })
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
}