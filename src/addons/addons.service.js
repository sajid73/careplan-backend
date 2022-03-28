const AddOns = require("./addons.model");

module.exports.createNewAddons = async (addonsinfo) => {
  return await AddOns.create(addonsinfo);
};

module.exports.getAllAddons = async () => {
  return await AddOns.find();
};

module.exports.getAddons = async (code) => {
  return await AddOns.findById(code);
};

module.exports.updateAddons = async (aid, code) => {
  return await AddOns.findByIdAndUpdate(aid, code, { runValidators: true, new: true });
};

module.exports.deleteAddons = async (aid) => {
  return await AddOns.findByIdAndDelete(aid);
};
