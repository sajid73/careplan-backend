const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "A exam name is required"],
    },
    code: {
      type: String,
      unique: true,
      required: [true, "A exam code is required"],
    },
    cost: {
      type: Number,
      required: [true, "A exam cost is required"],
    },
    companyCost: {
      type: Map,
      of: Number,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Exams = mongoose.model("exam", examSchema);
module.exports = Exams;
