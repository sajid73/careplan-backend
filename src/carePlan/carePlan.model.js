const mongoose = require("mongoose");
const feeSchedule = require("../feeSchedule/feeSchedule.model");
const CarePlanType = require("../carePlanType/carePlanType.model");

const carePlanSchema = new mongoose.Schema(
  {
    addons: {
      type: Map,
      of: Object,
    },
    // adjustments: {
    //   caseType: String,
    //   feeSchedule: {
    //     type: mongoose.Schema.ObjectId,
    //     ref: "feeSchedule",
    //   },
    //   qty: Number,
    //   total: Number,
    // },
    balance: {
      type: Number,
      required: [true, "Balance is required"]
    },
    carePlan : {
      type: String,
      unique: false,
      required: [true, "Care plan type is required"]
    },
    credit: {
      type: Number,
      required: [true, "Credit value is required"]
    },
    exams: {
      type: Map,
      of: Object,
    },
    insuranceCost: {
      type: Number,
      required: [true, "insurance cost is required"]
    },
    monthlyPay: {
      type: Number,
      required: [true, "monthly pay is required"]
    },
    phaseOfDegeneration: {
      type: String,
      required: [true, "Phase of degeneration is required"]
    },
    stageOfCare: {
      type: String,
      required: [true, "Stage of care is required"]
    },
    therapies: {
      type: Map,
      of: Object,
    },
    totalCost: {
      type: Number,
      required: [true, "Total cost is required"]
    },
    totalPay: {
      type: Number,
      required: [true, "Total pay is required"]
    },
    userCost: {
      type: Number,
      required: [true, "User cost is required"]
    },
    xrays: {
      type: Map,
      of: Object,
    },
  },
    // carePlanType: {
    //   type: mongoose.Schema.ObjectId,
    //   ref: "carePlanType",
    // },
    // insuranceVisits: {
    //   type: Number,
    // },
    // cptCode: {
    //   type: String,
    // },
    // diagnosisCodes: {
    //   // type: mongoose.Schema.ObjectId,
    //   type: String,
    // },
    // chargesPerVisits: {
    //   type: Number,
    // },
    // familyMember: {
    //   type: Number,
    // },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const CarePlan = mongoose.model("careplan", carePlanSchema);

module.exports = CarePlan;
