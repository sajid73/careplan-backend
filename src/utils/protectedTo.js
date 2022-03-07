const AppError = require("./appError");

module.exports.protectedTo = (...roles) => {
    return (req, res, next) => {
        // if(!roles.include(req.user.role) || req.user.role !== 'administrator') {
        //     return next(new AppError("You don't have permission to this action", 403));
        // }
        next();
    }
}