module.exports.getAllCarePlan = async (req, res, next) => {
  try {
    const plans = await findAllCarePlan();
    return res.status(200).json({
      plans,
    });
    next();
  } catch (error) {
    console.error(e);
    return res.status(500).json({
      error: e.message,
      data: null,
      token: null,
      message: "something went wrong",
    });
  }
};
