const mongoose = require("mongoose");
const FeeSchedule = require("../feeSchedule/feeSchedule.model");

const carePlanSchema = new mongoose.Schema(
  {
    carePlan: {
      AddOns: {
        type: Map,
        of: {
          code: Number,
          id: {
            type: mongoose.Schema.ObjectId,
            ref: "Code",
          },
          visits: [Number],
          _id: String,
        },
      },
      Adjustments: {
        type: Map,
        of: {
          code: Number,
          id: {
            type: mongoose.Schema.ObjectId,
            ref: "Code",
          },
          visits: [Number],
          _id: String,
        },
      },
      Exams: {
        type: Map,
        of: {
          code: Number,
          id: {
            type: mongoose.Schema.ObjectId,
            ref: "Code",
          },
          visits: [Number],
          _id: String,
        },
      },
      Therapies: {
        type: Map,
        of: {
          code: Number,
          id: {
            type: mongoose.Schema.ObjectId,
            ref: "Code",
          },
          visits: [Number],
          _id: String,
        },
      },
      XRays: {
        type: Map,
        of: {
          code: Number,
          id: {
            type: mongoose.Schema.ObjectId,
            ref: "Code",
          },
          visits: [Number],
          _id: String,
        },
      },
      frequency: {
        fiveperweek: Number,
        fourperweek: Number,
        threeperweek: Number,
        twoperweek: Number,
        oneperweek: Number,
        everyperweek: Number,
      },
      months: Number,
      visits: Number,
    },
    caseType: String,
    cost: {
      insuranceCoverage: Number,
      monthlyCost: Number,
      totalCost: Number,
      userCost: Number,
    },
    feeSchedule: {
      type: mongoose.Schema.ObjectId,
      ref: "FeeSchedule",
    },
    phaseOfDegenration: String,
    stageOfCare: String,
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const CarePlan = mongoose.model("careplan", carePlanSchema);
module.exports = CarePlan;
