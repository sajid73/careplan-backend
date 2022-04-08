const mongoose = require("mongoose");

const carePlanTypeSchema = new mongoose.Schema(
  {
    planName: {
      type: String,
      required: [true, "Care plan name is requried"],
      trim: true,
      unique: true,
    },
    stageOfCare: {
      type: String,
      enum: [
        "Initial Intensive Care",
        "Corrective Care",
        "Wellness Care",
        "Maintenance Care",
      ],
      default: "Initial Intensive",
    },
    visits: {
      type: Number,
      required: [true, "Total visits is requried"],
    },
    months: {
      type: Number,
      required: [true, "Total months is requried"],
    },
    frequency: {
      fiveperweek: Number,
      fourperweek: Number,
      threeperweek: Number,
      twoperweek: Number,
      oneperweek: Number,
      everyperweek: Number,
    },
    adjustments: {
      code: Number,
      cost: Number,
      qty: Number,
      companyCost: {
        type: Map,
        of: Number,
      },
    },
    exams: {
      code: Number,
      cost: Number,
      qty: Number,
      companyCost: {
        type: Map,
        of: Number,
      },
    },
    xrays: {
      code: Number,
      cost: Number,
      qty: Number,
      companyCost: {
        type: Map,
        of: Number,
      },
    },
    therapies: {
      code: Number,
      cost: Number,
      qty: Number,
      companyCost: {
        type: Map,
        of: Number,
      },
    },
    addon: {
      code: Number,
      cost: Number,
      qty: Number,
      companyCost: {
        type: Map,
        of: Number,
      },
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const CarePlanType = mongoose.model("careplantype", carePlanTypeSchema);

module.exports = CarePlanType;
