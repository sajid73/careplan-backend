const mongoose = require("mongoose");

const feeScheduleSchema = new mongoose.Schema(
  {
    scheduleName: {
      type: String,
      required: [true, "A schedule must have name"],
    },
    code: {
      type: String,
    },
    description: {
      type: String,
      required: [true, "A schedule description can not be empty"],
    },
    category: {
      type: String,
    },
    discount: {
      type: Number,
    },
    caseType: {
      type: String,
      required: [true, "A schedule must have case type"],
    },
    cost: {
      type: Number,
      required: [true, "A schedule must have cost"],
    },
    companyCost: {
      type: Map,
      of: Number,
    },
    salesTax: {
      type: Boolean,
      default: false,
    },
    disallow: {
      type: Boolean,
      default: false,
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const FeeSchedule = mongoose.model("FeeSchedule", feeScheduleSchema);

module.exports = FeeSchedule;
