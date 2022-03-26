const Therapy = require("./therapies.model");

module.exports.createNewTherapy = async (therapyinfo) => {
  return await Therapy.create(therapyinfo, { runvalidator: true });
};

module.exports.getAllTherapy = async () => {
  return await Therapy.find();
};

module.exports.getTherapy = async (code) => {
  return await Therapy.findOne({ code });
};

module.exports.updateTherapy = async (tid, code) => {
  return await Therapy.findByIdAndUpdate(
    tid,
    { code },
    { runValidators: true, new: true }
  );
};
