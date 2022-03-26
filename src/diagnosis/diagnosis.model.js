const mongoose = require("mongoose");

const diagnosisSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "A diagnosis name is required"],
        },
        code: {
            type: String,
            required: [true, "A diagnosis code is required"],
        },
        cost: {
            type: String,
            required: [true, "A diagnosis cost is required"],
        }
    }
);

const Diagnosis = mongoose.model("diagnosis", diagnosisSchema);
module.exports = Diagnosis;