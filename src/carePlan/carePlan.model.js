const mongoose = require('mongoose');

const carePlanSchema = new mongoose.Schema({
    planName: {
        type: String,
        required: ["true", "Patient name is requried"],
        trim: true
    },
    stage: {
        type: String,
        enum: ["Initial Intensive", "Corrective"],
        default: "Initial Intensive"
    },
    visits: {
        type: Number,
        required: ["true", "Total visits is requried"],
    },
    frequency: {
        fiveperweek: Number,
        fourperweek: Number,
        threeperweek: Number,
        twoperweek: Number,
        oneperweek: Number,
        everyperweek: Number
    },
    adjustments: {
        code: Number,
        qty: Number,
    },
    exams: {
        code: Number,
        qty: Number,
    },
    xrays: {
        code: Number,
        qty: Number,
    },
    therapies: {
        code: Number,
        qty: Number,
    },
    addon: {
        name: Number,
        qty: Number,
    },
})

const CarePlan = mongoose.model('care_plan', carePlanSchema);

module.exports = CarePlan