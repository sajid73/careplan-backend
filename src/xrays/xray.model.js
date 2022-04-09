const mongoose = require("mongoose");

const xraySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "A xray name is required"],
    },
    code: {
      type: Number,
      unique: true,
      required: [true, "A xray code is required"],
    },
    cost: {
      type: Number,
      required: [true, "A xray cost is required"],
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

const Xray = mongoose.model("xray", xraySchema);
module.exports = Xray;
