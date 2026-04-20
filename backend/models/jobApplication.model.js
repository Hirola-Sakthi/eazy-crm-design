const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    portfolio: { type: String },
    coverLetter: { type: String },
    experienceYears: { type: Number, default: 0 },
    experienceDetails: { type: String },
    skills: { type: String },
    education: { type: String },
    notes: { type: String },
    resume: { type: String }, // Cloud URL or file path
    status: {
      type: String,
      enum: ["new", "reviewing", "shortlisted", "rejected", "hired"],
      default: "new",
    },
  },
  { timestamps: true }
);

// Index for better query performance
ApplicationSchema.index({ jobId: 1, createdAt: -1 });
ApplicationSchema.index({ email: 1 });
ApplicationSchema.index({ status: 1 });
ApplicationSchema.index({ name: "text", email: "text", skills: "text" });

module.exports = mongoose.model("Application", ApplicationSchema);
