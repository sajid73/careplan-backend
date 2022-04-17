const mongoose = require("mongoose");
const feeSchedule = require("../feeSchedule/feeSchedule.model");
const exam = require("../exams/exams.model");
const xray = require("../xrays/xray.model");
const therapies = require("../therapies/therapies.model");
const addons = require("../addons/addons.model");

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
      enum: [
        "Initial Intensive Care",
        "Corrective Care",
        "Wellness Care",
        "Maintenance Care",
      ],
      default: "Initial Intensive Care",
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
      caseType: String,
      feeSchedule: {
        type: mongoose.Schema.ObjectId,
        ref: "feeSchedule",
      },
      qty: Number,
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

  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const CarePlanType = mongoose.model("careplantype", carePlanTypeSchema);

module.exports = CarePlanType;
