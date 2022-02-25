const CarePlan = require("./CarePlan.model");

module.exports.createCarePlan = (CarePlanInfo) => {
  return CarePlan.create(CarePlanInfo);
};

module.exports.findCarePlanByEmail = async (name) => {
  return await CarePlan.findOne({ name: name });
};

module.exports.findAllCarePlan = async () => {
  return await CarePlan.find();
};
