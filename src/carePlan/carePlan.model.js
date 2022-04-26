const mongoose = require("mongoose");
const FeeSchedule = require("../feeSchedule/feeSchedule.model");

const carePlanSchema = new mongoose.Schema(
  {
    adjustments: {
      caseType: String,
      feeSchedule: {
        type: mongoose.Schema.ObjectId,
        ref: "FeeSchedule",
      },
      qty: Number,
      total: Number,
    },
    balance: {
      type: Number,
      required: [true, "Balance is required"],
    },
    credit: {
      type: Number,
      required: [true, "Credit is required"],
    },
    totalCost: {
      type: Number,
      required: [true, "Total cost is required"],
    },
    totalPay: {
      type: Number,
      required: [true, "Total pay is required"],
    },
    monthlyPay: {
      type: Number,
      required: [true, "Monthly pay is required"],
    },
    stageOfCare: {
      type: String,
      required: [true, "Stage of care is required"],
    },
    carePlan: {
      type: String,
      required: [true, "Care plan type name is required"],
    },
    phaseOfDegeneration: {
      type: String,
      required: [true, "Phase of degeneration is required"],
    },
    addons: {
      type: Map,
      of: Object,
    },
    exams: {
      type: Map,
      of: Object,
    },
    therapies: {
      type: Map,
      of: Object,
    },
    xrays: {
      type: Map,
      of: Object,
    },
    userCost: {
      type: Number,
      required: [true, "User cost is required"],
    },
    insuranceCost: {
      type: Number,
      required: [true, "Insurance cost is required"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

carePlanSchema.pre(/^find/, function (next) {
  this.populate({
    path: "adjustments",
    populate: {
      path: "feeSchedule",
      select: "scheduleName code",
    },
  });

  next();
});

const CarePlan = mongoose.model("careplan", carePlanSchema);
module.exports = CarePlan;
