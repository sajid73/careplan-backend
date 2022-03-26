const AddOns = require("./addons.model")

module.exports.createNewAddons = async (addonsinfo) => {
  return await AddOns.create(addonsinfo, { runvalidator: true });
};

module.exports.getAllAddons = async () => {
  return await AddOns.find();
};

module.exports.getAddons = async (code) => {
  return await AddOns.findOne({ code });
};

module.exports.updateAddons = async (aid, code) => {
  return await AddOns.findByIdAndUpdate(
    aid,
    { code },
    { runValidators: true, new: true }
  );
};
