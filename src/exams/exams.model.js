const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "A exam name is required"],
        },
        code: {
            type: String,
            required: [true, "A exam code is required"],
        },
        cost: {
            type: String,
            required: [true, "A exam cost is required"],
        }
    }
);

const Exams = mongoose.model("exam", examSchema);
module.exports = Exams;