const { findAllPatient } = require("./patient.service");

module.exports.getAllPatients = async (req, res, next) => {
  try {
    const patients = await findAllPatient();
    return res.status(200).json({
      patients,
    });
    next();
  } catch (error) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
};
