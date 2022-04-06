const mongoose = require("mongoose");

const diagnosisSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "A diagnosis name is required"],
  },
  code: {
    type: Number,
    unique: true,
    required: [true, "A diagnosis code is required"],
  },
  cost: {
    type: Number,
    required: [true, "A diagnosis cost is required"],
  },
  companyCost: {
    type: {
      red: Number,
      blue: Number,
    }
  }
});

const Diagnosis = mongoose.model("diagnosis", diagnosisSchema);
module.exports = Diagnosis;
