const { findAllPatient, updatePrimaryInsurance, updateSecondaryInsurance, createPatient } = require("./patient.service");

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

module.exports.addPatient = async (req, res, next) => {
  try {
    const patient = await createPatient(req.body);
    return res.status(200).json({
      patient,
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

module.exports.primaryInsurance = async (req, res) => {
  try {
    console.log("Testing ", req.params.pid);
    const patient = await updatePrimaryInsurance(req.params.pid, req.body);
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
    const patient = await updateSecondaryInsurance(req.params.pid, req.body);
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