const mongoose = require("mongoose");

const addonsSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "A therapy name is required"],
        },
        code: {
            type: String,
            required: [true, "A therapy code is required"],
        },
        cost: {
            type: String,
            required: [true, "A therapy cost is required"],
        }
    }
);

const AddOns = mongoose.model("addon", addonsSchema);
module.exports = AddOns;