const mongoose = require("mongoose");
const CarePlan = require("../carePlan/carePlan.model");
const { Schema } = mongoose;
mongoose.Promise = global.Promise;

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, "An email address is required"],
      unique: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
      select: false
    },
    currentCarePlan: {
      type: mongoose.Schema.ObjectId,
      ref: "CarePlan"
    },
    previousCarePlans: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "CarePlan",
      },
    ],
    primaryInsurence: {
      type: {
        company: {
          type: String,
          required: [true, "Company name is required"],
          trim: true,
        },
        effective_date: {
          type: Date,
          required: [true, "Effective date is required"],
        },
        expiration_date: {
          type: Date,
          required: [true, "Effective date is required"],
        },
        individual_deductable: {
          type: Number,
          required: [true, "individual deductable is required"],
        },
        individual_deductable_Met: {
          type: Number,
          required: [true, "individual deductable met is required"],
        },
        family_deductable: {
          type: Number,
          required: [true, "family deductable is required"],
        },
        family_deductable_Met: {
          type: Number,
          required: [true, "family deductable met is required"],
        },
      },
    },
    secondaryInsurence: {
      type: {
        company: {
          type: String,
          required: [true, "Company name is required"],
          trim: true,
        },
        effective_date: {
          type: Date,
          required: [true, "Effective date is required"],
        },
        expiration_date: {
          type: Date,
          required: [true, "Effective date is required"],
        },
        individual_deductable: {
          type: Number,
          required: [true, "individual deductable is required"],
        },
        individual_deductable_Met: {
          type: Number,
          required: [true, "individual deductable met is required"],
        },
        family_deductable: {
          type: Number,
          required: [true, "family deductable is required"],
        },
        family_deductable_Met: {
          type: Number,
          required: [true, "family deductable met is required"],
        },
      },
    },
    dob: Date,
    permission: [
      {
        type: String,
        enum: ["administrator", "management", "patient"]
      }
    ],
    role:
      {
        type: String,
        enum: [
          "insurance_tab",
          "build_care_plan",
          "fee_schedules",
          "care_plans",
          "administrator",
          "patient"
        ],
        default: "patient"
      },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("User", userSchema);
