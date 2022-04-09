const Xray = require("./xray.model");

module.exports.createNewXray = async (xrayinfo) => {
  return await Xray.create(xrayinfo);
};

module.exports.getAllXray = async () => {
  return await Xray.find();
};

module.exports.getXray = async (code) => {
  return await Xray.findOne(code);
};

module.exports.updateXray = async (id, code) => {
  return await Xray.findByIdAndUpdate(id, code, {
    runValidators: true,
    new: true,
  });
};

module.exports.deleteXray = async (id) => {
  return await Xray.findByIdAndDelete(id);
};
