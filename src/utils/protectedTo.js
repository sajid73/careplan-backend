const AppError = require("./appError");

module.exports.protectedTo = (permission) => {
  return (req, res, next) => {
    if (
      req.user.permissions.includes(permission) ||
      req.user.role === "administrator"
    ) {
      next();
    } else {
      console.log("checking condition");
      res.status(403).json({
        status: "unauthorized",
        message: "This action is not authorized!",
      });
    }
  };
};
