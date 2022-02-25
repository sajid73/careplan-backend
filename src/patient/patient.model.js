const mongoose = require("mongoose");
const CarePlan = require("../carePlan/carePlan.model");
const FeeSchedule = require("../feeSchedule/feeSchedule.model");

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: ["true", "Patient name is requried"],
    trim: true,
  },
  carePlan: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
  feeSchedule: {
    type: mongoose.Schema.ObjectId,
    ref: "FeeSchedule",
  },
});

const Patient = mongoose.model("Patient", patientSchema);

module.exports = Patient;
