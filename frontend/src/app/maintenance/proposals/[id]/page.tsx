"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { proposalsApi } from "@/lib/api";
import type { Proposal } from "@/lib/types";
import StatusBadge from "@/components/maintenance/StatusBadge";

export default function ProposalDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [proposal, setProposal] = useState<Proposal | null>(null);

  useEffect(() => {
    if (id) proposalsApi.get(id).then(setProposal).catch(() => {});
  }, [id]);

  if (!proposal) return <div className="p-12 text-center">Loading...</div>;

  const fields = [
    ["Dept Section", proposal.deptSect],
    ["Notesheet No", proposal.notesheetNo],
    ["Notesheet Date", new Date(proposal.notesheetDate).toLocaleDateString()],
    ["Classification 1", proposal.clasif1],
    ["Classification 2", proposal.clasif2],
    ["Category", proposal.category],
    ["Award History", proposal.awardHistory],
    ["Proposed Period", proposal.proposedPeriod],
    ["Proposed Value", `₹${proposal.proposedValue.toLocaleString("en-IN")}`],
    ["Proposed Agency", proposal.proposedAgency],
    ["Exp Ref No", proposal.expRefNo || "—"],
    ["Status", proposal.status],
  ];

  return (
    <div className="paper-bg min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-doodle text-3xl text-steel-900">Proposal Details</h1>
            <StatusBadge status={proposal.status} />
          </div>
          <p className="mt-2 text-steel-500">Created by {proposal.createdBy?.name}</p>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {fields.map(([label, value]) => (
            <div key={label} className="rounded-lg border border-dashed border-steel-200 bg-white p-4">
              <p className="text-xs text-steel-400">{label}</p>
              <p className="font-medium text-steel-800">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-dashed border-steel-200 bg-white p-4">
          <p className="text-xs text-steel-400">Work Description</p>
          <p className="text-steel-800">{proposal.workDesc}</p>
        </div>

        <div className="mt-4 rounded-lg border border-dashed border-steel-200 bg-white p-4">
          <p className="text-xs text-steel-400">Justification</p>
          <p className="text-steel-800">{proposal.justification}</p>
        </div>

        {proposal.hodClearance && (
          <div className="mt-6 rounded-lg border-2 border-dashed border-blue-300 bg-blue-50 p-4">
            <h3 className="font-doodle text-lg text-blue-800">HOD Clearance</h3>
            <p>Status: {proposal.hodClearance.status}</p>
            <p>By: {proposal.hodClearance.clearedBy?.name}</p>
            {proposal.hodClearance.remarks && <p>Remarks: {proposal.hodClearance.remarks}</p>}
          </div>
        )}

        {proposal.committeeApproval && (
          <div className="mt-4 rounded-lg border-2 border-dashed border-green-300 bg-green-50 p-4">
            <h3 className="font-doodle text-lg text-green-800">Committee Approval</h3>
            <p>Status: {proposal.committeeApproval.status}</p>
            <p>Recommendation: {proposal.committeeApproval.recommendation}</p>
            <p>Report Generated: {proposal.committeeApproval.reportGenerated ? "Yes" : "No"}</p>
          </div>
        )}
      </div>
    </div>
  );
}
