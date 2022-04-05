const mongoose = require("mongoose");

const carePlanTypeSchema = new mongoose.Schema(
  {
    planName: {
      type: String,
      required: [true, "Care plan name is requried"],
      trim: true,
      unique: true,
    },
    stage: {
      type: String,
      enum: ["Initial Intensive Care", "Corrective Care", "Wellness Care"],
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
      qty: Number,
    },
    exams: {
      code: Number,
      qty: Number,
    },
    xrays: {
      code: Number,
      qty: Number,
    },
    therapies: {
      code: Number,
      qty: Number,
    },
    addon: {
      name: String,
      qty: Number,
    },
    isTemplate: {
      type: Boolean,
      select: false,
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const CarePlanType = mongoose.model("careplantype", carePlanTypeSchema);

module.exports = CarePlanType;
