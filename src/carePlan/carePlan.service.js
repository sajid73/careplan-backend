const CarePlan = require("./carePlan.model");

module.exports.createAnewCarePlan = async (CarePlanInfo) => {
  return await CarePlan.create(CarePlanInfo);
};

module.exports.updatePlan = async (id, CarePlanInfo) => {
  return await CarePlan.findByIdAndUpdate(id, CarePlanInfo);
};

module.exports.findCarePlanByName = async (name) => {
  return await CarePlan.findOne({ planName: name });
};

module.exports.findAllCarePlan = async () => {
  return await CarePlan.find();
};

module.exports.findAllCarePlanTemplate = async () => {
  return await CarePlan.find({isTemplate: true});
};

module.exports.deletePlan = async (id) => {
  return await CarePlan.delete({_id: id});
};
