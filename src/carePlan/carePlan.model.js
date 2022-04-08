const mongoose = require("mongoose");
const feeSchedule = require("../feeSchedule/feeSchedule.model");
const CarePlanType = require("../carePlanType/carePlanType.model");

const carePlanSchema = new mongoose.Schema(
  {
    caseType: {
      type: String,
      required: [true],
    },
    feeSchedule: {
      type: mongoose.Schema.ObjectId,
      ref: "feeSchedule",
    },
    carePlanType: {
      type: mongoose.Schema.ObjectId,
      ref: "carePlanType",
    },
    insuranceVisits: {
      type: Number,
    },
    cptCode: {
      type: String,
    },
    diagnosisCodes: {
      // type: mongoose.Schema.ObjectId,
      type: String,
    },
    chargesPerVisits: {
      type: Number,
    },
    addOns: {
      type: String,
    },
    familyMember: {
      type: Number,
    },
    stageOfCare: {
      type: String,
    },
    phaseOfDegeneration: {
      type: Number,
    },
    credit: {
      type: Number,
    },
    balance: {
      type: Number,
    },
    totalCost: Number,
    totalPay: Number,
    monthlyPay: Number,
    insuranceCoverage: Number,
    userPayAmount: Number,
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const CarePlan = mongoose.model("careplan", carePlanSchema);

module.exports = CarePlan;
