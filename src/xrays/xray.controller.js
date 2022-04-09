const {
  createNewXray,
  getAllXray,
  getXray,
  updateXray,
  deleteXray,
} = require("./xray.service");

module.exports.createXray = async (req, res) => {
  try {
    const newXray = await createNewXray(req.body);

    res.status(201).json({
      status: "success",
      newXray,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't create Xray!",
    });
  }
};

module.exports.getXrayList = async (req, res) => {
  try {
    const XrayList = await getAllXray();

    res.status(200).json({
      status: "success",
      XrayList,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find Xray list!",
    });
  }
};

module.exports.getXray = async (req, res) => {
  try {
    const { code } = req.body;
    const Xray = await getXray(code);

    res.status(200).json({
      status: "success",
      Xray,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find Xray!",
    });
  }
};

module.exports.XrayUpdate = async (req, res) => {
    try {
        const Xray = await updateXray(req.params.id, req.body);
    
        res.status(200).json({
          status: "success",
          Xray,
        });
      } catch (err) {
        res.status(404).json({
          error: err.message,
          data: null,
          message: "Cann't update Xray!",
        });
      }
}
module.exports.deleteOneXray = async (req, res) => {
  try {
    const Xray = await deleteXray(req.params.id);

    res.status(200).json({
      status: "success",
      Xray,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't delete Xray!",
    });
    console.log(err);
  }
};