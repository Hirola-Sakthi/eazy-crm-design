const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },

    location: { type: String, required: true },

    type: { type: String, required: true }, // Full-time, Part-time etc.

    remote: { type: Boolean, default: false },

    salary: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      currency: { type: String, default: "INR" },
      period: { type: String, default: "yearly" }, // yearly, monthly, hourly
    },

    experience: { type: String, required: true },

    description: { type: String, required: true },

    fullDescription: { type: String, required: true },

    responsibilities: [{ type: String }],

    requirements: [{ type: String }],

    benefits: [{ type: String }],

    skills: [{ type: String }],

    urgent: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },

    status: { type: String, enum: ["draft", "published", "closed"], default: "draft" },

    applicationDeadline: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", JobSchema);
