const mongoose = require("mongoose");

const workOrderSchema = new mongoose.Schema(
  {
    woNumber: { type: String, required: true, unique: true },
    proposalId: { type: mongoose.Schema.Types.ObjectId, ref: "Proposal", required: true },
    expRefNo: { type: String, required: true },
    workDesc: { type: String, required: true },
    value: { type: Number, required: true },
    agency: { type: String, required: true },
    period: { type: String, required: true },
    issuedDate: { type: Date, default: Date.now },
    status: { type: String, default: "ACTIVE" },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model("WorkOrder", workOrderSchema);
