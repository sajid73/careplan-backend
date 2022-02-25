const mongoose = require("mongoose");

const feeScheduleSchema = new mongoose.Schema({
  scheduleName: {
    type: String,
    required: ["true", "A schedule must have name"]
  },
  description: {
    type: String,
    required: ["true", "A schedule description can not be empty"]
  },
  case: {
    type: String,
    required: ["true", "A schedule must have case type"]
  },
  amount: {
    type: Number,
    required: ["true", "A schedule must have amount"]
  },
  salesTax: {
    type: Boolean,
    default: false
  },
  disallow: {
    type: Boolean,
    default: false
  }
});

const FeeSchedule = mongoose.model("FeeSchedule", feeScheduleSchema);

module.exports = FeeSchedule;
