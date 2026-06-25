function formatUser(user) {
  if (!user) return undefined;
  const id = user._id?.toString() || user.id;
  return {
    id,
    email: user.email,
    name: user.name,
    role: user.role,
    deptSect: user.deptSect,
  };
}

function formatWorkOrder(doc) {
  const obj = doc.toObject ? doc.toObject() : doc;
  const formatted = {
    id: obj._id.toString(),
    woNumber: obj.woNumber,
    proposalId: obj.proposalId?._id?.toString() || obj.proposalId?.toString(),
    expRefNo: obj.expRefNo,
    workDesc: obj.workDesc,
    value: obj.value,
    agency: obj.agency,
    period: obj.period,
    issuedDate: obj.issuedDate,
    status: obj.status,
    createdAt: obj.createdAt,
  };

  if (obj.proposalId && typeof obj.proposalId === "object" && obj.proposalId._id) {
    formatted.proposal = formatProposal(obj.proposalId);
  }

  return formatted;
}

function formatProposal(doc, workOrders = []) {
  const obj = doc.toObject ? doc.toObject() : doc;

  const formatted = {
    id: obj._id.toString(),
    expRefNo: obj.expRefNo,
    deptSect: obj.deptSect,
    notesheetNo: obj.notesheetNo,
    notesheetDate: obj.notesheetDate,
    workDesc: obj.workDesc,
    clasif1: obj.clasif1,
    clasif2: obj.clasif2,
    category: obj.category,
    awardHistory: obj.awardHistory,
    proposedPeriod: obj.proposedPeriod,
    proposedValue: obj.proposedValue,
    proposedAgency: obj.proposedAgency,
    prevYear1Period: obj.prevYear1Period,
    prevYear1Value: obj.prevYear1Value,
    prevYear1Agency: obj.prevYear1Agency,
    prevYear2Period: obj.prevYear2Period,
    prevYear2Value: obj.prevYear2Value,
    prevYear2Agency: obj.prevYear2Agency,
    prevYear3Period: obj.prevYear3Period,
    prevYear3Value: obj.prevYear3Value,
    prevYear3Agency: obj.prevYear3Agency,
    justification: obj.justification,
    status: obj.status,
    createdAt: obj.createdAt,
    updatedAt: obj.updatedAt,
  };

  if (obj.createdById) {
    formatted.createdBy = formatUser(obj.createdById);
  }

  if (obj.hodClearance?.status) {
    formatted.hodClearance = {
      status: obj.hodClearance.status,
      remarks: obj.hodClearance.remarks,
      clearedAt: obj.hodClearance.clearedAt,
      clearedBy: obj.hodClearance.clearedById?.name
        ? { name: obj.hodClearance.clearedById.name }
        : undefined,
    };
  }

  if (obj.committeeApproval?.status) {
    formatted.committeeApproval = {
      status: obj.committeeApproval.status,
      recommendation: obj.committeeApproval.recommendation,
      reportGenerated: obj.committeeApproval.reportGenerated,
      approvedAt: obj.committeeApproval.approvedAt,
      approvedBy: obj.committeeApproval.approvedById?.name
        ? { name: obj.committeeApproval.approvedById.name }
        : undefined,
    };
  }

  if (workOrders.length > 0) {
    formatted.workOrders = workOrders.map((wo) => formatWorkOrder(wo));
  }

  return formatted;
}

const POPULATE_PATHS = [
  { path: "createdById", select: "email name role deptSect" },
  { path: "hodClearance.clearedById", select: "name" },
  { path: "committeeApproval.approvedById", select: "name" },
];

module.exports = { formatUser, formatWorkOrder, formatProposal, POPULATE_PATHS };
