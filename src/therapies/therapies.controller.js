const {
  createNewTherapy,
  getAllTherapy,
  getTherapy,
  updateTherapy,
  deleteTherapy,
} = require("./therapies.service");

module.exports.createTherapy = async (req, res) => {
  try {
    const newTherapy = await createNewTherapy(req.body);

    res.status(201).json({
      status: "success",
      newTherapy,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't create therapy!",
    });
  }
};

module.exports.getTherapyList = async (req, res) => {
  try {
    const therapyList = await getAllTherapy();

    res.status(200).json({
      status: "success",
      therapyList,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find therapy list!",
    });
  }
};

module.exports.getaTerapy = async (req, res) => {
  try {
    const therapy = await getTherapy(req.params.id);

    res.status(200).json({
      status: "success",
      therapy,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find therapy!",
    });
  }
};

module.exports.therapyUpdate = async (req, res) => {
  try {
    const therapy = await updateTherapy(req.params.id, req.body);

    res.status(200).json({
      status: "success",
      therapy,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't update therapy!",
    });
  }
};

module.exports.deleteATherapy = async (req, res) => {
  try {
    const therapy = await deleteTherapy(req.params.id);

    res.status(200).json({
      status: "success",
      therapy,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't delete therapy!",
    });
    console.log(err);
  }
};
