const mongoose = require("mongoose");

const therapiesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "A therapy name is required"],
    },
    code: {
      type: Number,
      unique: true,
      required: [true, "A therapy code is required"],
    },
    cost: {
      type: Number,
      required: [true, "A therapy cost is required"],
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

const Therapy = mongoose.model("therapy", therapiesSchema);
module.exports = Therapy;
