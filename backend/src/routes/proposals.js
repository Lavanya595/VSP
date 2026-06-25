const express = require("express");
const Proposal = require("../models/Proposal");
const WorkOrder = require("../models/WorkOrder");
const { auth, requireRole } = require("../middleware/auth");
const { formatProposal, POPULATE_PATHS } = require("../utils/formatters");

const router = express.Router();

function generateExpRefNo() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `VSP/EXP/${year}/${rand}`;
}

function buildFilter(req) {
  const { status, role } = req.query;
  const filter = {};

  if (status) filter.status = status;

  if (req.user.role === "EIC") {
    filter.createdById = req.user.id;
  } else if (role === "pending-hod") {
    filter.status = "SUBMITTED";
  } else if (role === "pending-committee") {
    filter.status = "HOD_CLEARED";
  } else if (role === "ready-wo") {
    filter.status = "COMMITTEE_APPROVED";
  }

  return filter;
}

function proposalFields(data) {
  return {
    deptSect: data.deptSect,
    notesheetNo: data.notesheetNo,
    notesheetDate: new Date(data.notesheetDate),
    workDesc: data.workDesc,
    clasif1: data.clasif1,
    clasif2: data.clasif2,
    category: data.category,
    awardHistory: data.awardHistory,
    proposedPeriod: data.proposedPeriod,
    proposedValue: parseFloat(data.proposedValue),
    proposedAgency: data.proposedAgency,
    prevYear1Period: data.prevYear1Period || undefined,
    prevYear1Value: data.prevYear1Value ? parseFloat(data.prevYear1Value) : undefined,
    prevYear1Agency: data.prevYear1Agency || undefined,
    prevYear2Period: data.prevYear2Period || undefined,
    prevYear2Value: data.prevYear2Value ? parseFloat(data.prevYear2Value) : undefined,
    prevYear2Agency: data.prevYear2Agency || undefined,
    prevYear3Period: data.prevYear3Period || undefined,
    prevYear3Value: data.prevYear3Value ? parseFloat(data.prevYear3Value) : undefined,
    prevYear3Agency: data.prevYear3Agency || undefined,
    justification: data.justification,
  };
}

async function attachWorkOrders(proposals) {
  const ids = proposals.map((p) => p._id);
  const workOrders = await WorkOrder.find({ proposalId: { $in: ids } });
  const byProposal = workOrders.reduce((acc, wo) => {
    const key = wo.proposalId.toString();
    if (!acc[key]) acc[key] = [];
    acc[key].push(wo);
    return acc;
  }, {});

  return proposals.map((p) => formatProposal(p, byProposal[p._id.toString()] || []));
}

router.get("/", auth, async (req, res) => {
  const proposals = await Proposal.find(buildFilter(req))
    .populate(POPULATE_PATHS)
    .sort({ createdAt: -1 });

  res.json(await attachWorkOrders(proposals));
});

router.get("/stats/dashboard", auth, async (_req, res) => {
  const [total, submitted, hodCleared, committeeApproved, workOrders] = await Promise.all([
    Proposal.countDocuments(),
    Proposal.countDocuments({ status: "SUBMITTED" }),
    Proposal.countDocuments({ status: "HOD_CLEARED" }),
    Proposal.countDocuments({ status: "COMMITTEE_APPROVED" }),
    WorkOrder.countDocuments(),
  ]);

  res.json({ total, submitted, hodCleared, committeeApproved, workOrders });
});

router.get("/:id", auth, async (req, res) => {
  const proposal = await Proposal.findById(req.params.id).populate(POPULATE_PATHS);
  if (!proposal) return res.status(404).json({ error: "Proposal not found" });

  const workOrders = await WorkOrder.find({ proposalId: proposal._id });
  res.json(formatProposal(proposal, workOrders));
});

router.post("/", auth, requireRole("EIC", "ADMIN"), async (req, res) => {
  const data = req.body;

  const proposal = await Proposal.create({
    ...proposalFields(data),
    status: data.submit ? "SUBMITTED" : "DRAFT",
    createdById: req.user.id,
  });

  await proposal.populate(POPULATE_PATHS);
  res.status(201).json(formatProposal(proposal));
});

router.put("/:id", auth, requireRole("EIC", "ADMIN"), async (req, res) => {
  const existing = await Proposal.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: "Proposal not found" });
  if (existing.createdById.toString() !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Forbidden" });
  }
  if (!["DRAFT", "HOD_REJECTED"].includes(existing.status)) {
    return res.status(400).json({ error: "Cannot edit proposal in current status" });
  }

  const data = req.body;
  Object.assign(existing, proposalFields(data));
  if (data.submit) existing.status = "SUBMITTED";
  await existing.save();
  await existing.populate(POPULATE_PATHS);

  res.json(formatProposal(existing));
});

router.post("/:id/submit", auth, requireRole("EIC", "ADMIN"), async (req, res) => {
  const proposal = await Proposal.findById(req.params.id);
  if (!proposal) return res.status(404).json({ error: "Proposal not found" });

  proposal.status = "SUBMITTED";
  await proposal.save();
  await proposal.populate(POPULATE_PATHS);

  res.json(formatProposal(proposal));
});

router.post("/:id/hod-clearance", auth, requireRole("HOD", "ADMIN"), async (req, res) => {
  const { status, remarks } = req.body;
  if (!["CLEARED", "REJECTED"].includes(status)) {
    return res.status(400).json({ error: "Status must be CLEARED or REJECTED" });
  }

  const proposal = await Proposal.findById(req.params.id);
  if (!proposal || proposal.status !== "SUBMITTED") {
    return res.status(400).json({ error: "Proposal not pending HOD clearance" });
  }

  const proposalStatus = status === "CLEARED" ? "HOD_CLEARED" : "HOD_REJECTED";

  proposal.hodClearance = {
    status,
    remarks: remarks || undefined,
    clearedById: req.user.id,
    clearedAt: new Date(),
  };
  proposal.status = proposalStatus;
  await proposal.save();
  await proposal.populate(POPULATE_PATHS);

  res.json({
    clearance: proposal.hodClearance,
    proposal: formatProposal(proposal),
  });
});

router.post("/:id/committee-approval", auth, requireRole("COMMITTEE", "ADMIN"), async (req, res) => {
  const { status, recommendation } = req.body;
  if (!["APPROVED", "REJECTED"].includes(status)) {
    return res.status(400).json({ error: "Status must be APPROVED or REJECTED" });
  }

  const proposal = await Proposal.findById(req.params.id);
  if (!proposal || proposal.status !== "HOD_CLEARED") {
    return res.status(400).json({ error: "Proposal not pending committee approval" });
  }

  const proposalStatus = status === "APPROVED" ? "COMMITTEE_APPROVED" : "COMMITTEE_REJECTED";
  const expRefNo = status === "APPROVED" ? generateExpRefNo() : proposal.expRefNo;

  proposal.committeeApproval = {
    status,
    recommendation,
    approvedById: req.user.id,
    reportGenerated: status === "APPROVED",
    approvedAt: new Date(),
  };
  proposal.status = proposalStatus;
  if (expRefNo) proposal.expRefNo = expRefNo;
  await proposal.save();
  await proposal.populate(POPULATE_PATHS);

  res.json({
    approval: proposal.committeeApproval,
    proposal: formatProposal(proposal),
  });
});

module.exports = router;
