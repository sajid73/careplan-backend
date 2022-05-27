const mongoose = require("mongoose");
const Code = require("../codes/codes.model");
const feeSchedule = require("../feeSchedule/feeSchedule.model");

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
    codes: [
      {
        code: {
          type: mongoose.Schema.ObjectId,
          ref: "Code",
        },
        quantity: Number,
      },
    ],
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
