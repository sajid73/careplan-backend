const { findAllPatient, updatePrimaryInsurance, updateSecondaryInsurance, addPatient, findPatientByEmail } = require("./patient.service");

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
        .status(201)
        .json({ error: true, message: "Email already exists.." });
    delete req.body.role;
    delete req.body.permissions;
    const patients = await addPatient(req.body);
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

module.exports.primaryInsurance = async (req, res) => {
  try {
    const updates = req.body;
    delete updates.role;
    delete updates.password;
    delete updates.email;
    const patient = await updatePrimaryInsurance(req.params.pid, updates);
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
    const patient = await updateSecondaryInsurance(req.params.pid, updates);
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