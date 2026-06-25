const express = require("express");
const Proposal = require("../models/Proposal");
const WorkOrder = require("../models/WorkOrder");
const { auth, requireRole } = require("../middleware/auth");
const { formatWorkOrder, POPULATE_PATHS } = require("../utils/formatters");

const router = express.Router();

function generateWoNumber() {
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `VSP/WO/${year}/${rand}`;
}

const PROPOSAL_POPULATE = [
  { path: "createdById", select: "name deptSect" },
  ...POPULATE_PATHS.filter((p) => p.path !== "createdById"),
];

router.get("/", auth, async (_req, res) => {
  const workOrders = await WorkOrder.find()
    .populate({ path: "proposalId", populate: PROPOSAL_POPULATE })
    .sort({ createdAt: -1 });

  res.json(workOrders.map(formatWorkOrder));
});

router.get("/:id", auth, async (req, res) => {
  const workOrder = await WorkOrder.findById(req.params.id).populate({
    path: "proposalId",
    populate: PROPOSAL_POPULATE,
  });

  if (!workOrder) return res.status(404).json({ error: "Work order not found" });
  res.json(formatWorkOrder(workOrder));
});

router.post("/", auth, requireRole("EIC", "ADMIN"), async (req, res) => {
  const { proposalId } = req.body;
  const proposal = await Proposal.findById(proposalId);

  if (!proposal) return res.status(404).json({ error: "Proposal not found" });
  if (proposal.status !== "COMMITTEE_APPROVED") {
    return res.status(400).json({ error: "Proposal must be committee approved" });
  }
  if (!proposal.expRefNo) {
    return res.status(400).json({ error: "Proposal missing exp ref no" });
  }

  const workOrder = await WorkOrder.create({
    woNumber: generateWoNumber(),
    proposalId: proposal._id,
    expRefNo: proposal.expRefNo,
    workDesc: proposal.workDesc,
    value: proposal.proposedValue,
    agency: proposal.proposedAgency,
    period: proposal.proposedPeriod,
  });

  proposal.status = "WO_GENERATED";
  await proposal.save();

  res.status(201).json(formatWorkOrder(workOrder));
});

module.exports = router;
