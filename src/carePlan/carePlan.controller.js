const {
  findAllCarePlan,
  findCarePlanByName,
  createAnewCarePlan,
  updatePlan,
} = require("./carePlan.service");

module.exports.getAllCarePlan = async (req, res) => {
  try {
    const plans = await findAllCarePlan();
    res.status(200).json({
      total: plans.length,
      data: {
        plans,
      },
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
};

module.exports.getAllCarePlanTemplate = async (req, res) => {
  try {
    const plans = await findAllCarePlanTemplate();
    res.status(200).json({
      total: plans.length,
      data: {
        plans,
      },
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
};

module.exports.getCarePlan = async (req, res) => {
  try {
    const plan = await findCarePlanByName(req.body);
    res.status(200).json({
      data: {
        plan,
      },
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      token: null,
      message: "Not found",
    });
  }
};

module.exports.createCarePlan = async (req, res) => {
  try {
    console.log(req.body);
    const newPlan = await createAnewCarePlan(req.body);

    res.status(201).json({
      status: "success",
      newPlan
    });
  } catch (err) {
    console.log(err);
    res.status(404).json({
      error: err.message,
      data: null,
      token: null,
      message: "Cann't create!",
    });
  }
};

module.exports.updateCarePlan = async (req, res) => {
  try {
    const newPlan = await updatePlan(req.params.careid, req.body);

    res.status(201).json({
      status: "success",
      newPlan
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      token: null,
      message: "Cann't update!",
    });
  }
};

module.exports.deleteCarePlan = async (req, res) => {
  try {
    const newPlan = await deletePlan(req.params.careid);

    res.status(200).json({
      status: "success",
      newPlan
    });
  } catch (err) {
    res.status(404).json({
      error: err.message,
      data: null,
      token: null,
      message: "Cann't delete!",
    });
  }
};