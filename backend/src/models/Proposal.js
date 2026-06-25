const mongoose = require("mongoose");

const hodClearanceSchema = new mongoose.Schema(
  {
    status: String,
    remarks: String,
    clearedById: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    clearedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const committeeApprovalSchema = new mongoose.Schema(
  {
    status: String,
    recommendation: String,
    approvedById: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    reportGenerated: { type: Boolean, default: false },
    approvedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const proposalSchema = new mongoose.Schema(
  {
    expRefNo: { type: String, unique: true, sparse: true },
    deptSect: { type: String, required: true },
    notesheetNo: { type: String, required: true },
    notesheetDate: { type: Date, required: true },
    workDesc: { type: String, required: true },
    clasif1: { type: String, required: true },
    clasif2: { type: String, required: true },
    category: { type: String, required: true },
    awardHistory: { type: String, required: true },
    proposedPeriod: { type: String, required: true },
    proposedValue: { type: Number, required: true },
    proposedAgency: { type: String, required: true },
    prevYear1Period: String,
    prevYear1Value: Number,
    prevYear1Agency: String,
    prevYear2Period: String,
    prevYear2Value: Number,
    prevYear2Agency: String,
    prevYear3Period: String,
    prevYear3Value: Number,
    prevYear3Agency: String,
    justification: { type: String, required: true },
    status: {
      type: String,
      enum: [
        "DRAFT",
        "SUBMITTED",
        "HOD_CLEARED",
        "HOD_REJECTED",
        "COMMITTEE_APPROVED",
        "COMMITTEE_REJECTED",
        "WO_GENERATED",
      ],
      default: "DRAFT",
    },
    createdById: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    hodClearance: hodClearanceSchema,
    committeeApproval: committeeApprovalSchema,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Proposal", proposalSchema);
