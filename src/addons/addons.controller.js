const {
  createNewAddons,
  getAllAddons,
  getAddons,
  updateAddons,
  deleteAddons
} = require("./addons.service");

module.exports.createAddon = async (req, res) => {
  try {
    const newAddon = await createNewAddons(req.body);

    res.status(201).json({
      status: "success",
      newAddon,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't create addons!",
    });
    console.log(err)
  }
};

module.exports.getAddonsList = async (req, res) => {
  try {
    const addOnsList = await getAllAddons();

    res.status(200).json({
      status: "success",
      addOnsList,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find addOns list!",
    });
  }
};

module.exports.getaAddOn = async (req, res) => {
  try {
    const addOns = await getAddons(req.params.id);

    res.status(200).json({
      status: "success",
      addOns,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't find addOns!",
    });
  }
};

module.exports.addonsUpdate = async (req, res) => {
  try {
    const addons = await updateAddons(req.params.id, req.body);

    res.status(200).json({
      status: "success",
      addons,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't update addOns!",
    });
  }
};

module.exports.deleteExistingAddon = async (req, res) => {
  try {
    const addons = await deleteAddons(req.params.id);

    res.status(200).json({
      status: "success",
      addons,
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      message: "Cann't delete addOns!",
    });
    console.log(err);
  }
};