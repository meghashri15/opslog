const mongoose = require("mongoose");
const { SERVICES, SEVERITIES, STATUSES } = require("../utils/constants");

const statusHistorySchema = new mongoose.Schema(
  {
    status: { type: String, enum: STATUSES, required: true },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [100, "Title must be at most 100 characters"],
    },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    service: {
      type: String,
      enum: SERVICES,
      required: [true, "Service is required"],
    },
    severity: {
      type: String,
      enum: SEVERITIES,
      required: [true, "Severity is required"],
    },
    status: { type: String, enum: STATUSES, default: "Open" },
    resolutionNote: { type: String, trim: true, default: "" },
    resolvedAt: { type: Date, default: null },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    statusHistory: [statusHistorySchema],
  },
  { timestamps: true },
);

incidentSchema.index({ owner: 1, createdAt: -1 });

module.exports = mongoose.model("Incident", incidentSchema);
