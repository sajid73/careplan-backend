const FeeSchedule = require("./feeSchedule.model");

module.exports.allFeeSchedule = async (req, res, next) => {
  try {
    const schedules = await FeeSchedule.find();
    res.status(200).json({
        length: schedules.length,
      schedules,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong getting fee schedules",
    });
  }
};

module.exports.getFeeSchedule = async (req, res, next) => {
  try {
    const schedule = await FeeSchedule.findById(req.params.fid);
    res.status(200).json({
      schedule,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong getting fee schedule",
    });
  }
};

module.exports.createFeeSchedule = async (req, res, next) => {
  try {
    const schedule = await FeeSchedule.create(req.body);
    res.status(200).json({
      schedule,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong creating fee schedules",
    });
  }
};

module.exports.updateFeeSchedule = async (req, res, next) => {
  try {
    const schedule = await FeeSchedule.findByIdAndUpdate(
      req.params.sid,
      req.body,
      { new: true, runValidators: true }
    );
    res.status(200).json({
      schedule,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong updating fee schedules",
    });
  }
};
