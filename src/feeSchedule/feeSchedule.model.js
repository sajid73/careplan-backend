const mongoose = require("mongoose");
const Code = require("../codes/codes.model");

const feeScheduleSchema = new mongoose.Schema(
  {
    scheduleName: {
      type: String,
      required: [true, "A schedule must have name"],
    },
    discount: {
      type: Number,
    },
    caseType: {
      type: String,
      required: [true, "A schedule must have case type"],
    },
    code: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "Code",
      },
    ],
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const FeeSchedule = mongoose.model("FeeSchedule", feeScheduleSchema);

module.exports = FeeSchedule;
