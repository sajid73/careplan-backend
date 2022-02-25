const mongoose = require('mongoose');

const insuranceSchema = new mongoose.Schema({
    company: {
        type: String,
        required: ["true", "Company name is required"],
        trim: true
    },
    effective_date: {
        type: Date,
        required: ["true", "Effective date is required"]
    },
    expiration_date: {
        type: Date,
        required: ["true", "Effective date is required"]
    },
    individual_deductable: {
        type: Number,
        required: ["true", "individual deductable is required"]
    },
    individual_deductable_Met: {
        type: Number,
        required: ["true", "individual deductable is required"]
    },
    family_deductable: {
        type: Number,
        required: ["true", "individual deductable is required"]
    },
    family_deductable_Met: {
        type: Number,
        required: ["true", "individual deductable is required"]
    },

})

const Insurence = mongoose.model('Insurence', insuranceSchema);

module.exports = Insurence