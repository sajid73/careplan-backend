const mongoose = require("mongoose");

const addonsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "A addon name is required"],
    },
    code: {
      type: Number,
      unique: true,
      required: [true, "A addon code is required"],
    },
    cost: {
      type: Number,
      required: [true, "A addon cost is required"],
    },
    companyCost: {
      type: {
        red: Number,
        blue: Number,
      }
    }
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const AddOns = mongoose.model("addon", addonsSchema);
module.exports = AddOns;
