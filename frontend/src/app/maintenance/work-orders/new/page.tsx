"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { proposalsApi, workOrdersApi } from "@/lib/api";
import type { Proposal } from "@/lib/types";
import StatusBadge from "@/components/maintenance/StatusBadge";
import { useAuth } from "@/lib/auth-context";

export default function NewWorkOrderPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [generated, setGenerated] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user && ["EIC", "ADMIN"].includes(user.role)) {
      proposalsApi.list({ role: "ready-wo" }).then(setProposals).catch(() => {});
    }
  }, [user]);

  if (!user || !["EIC", "ADMIN"].includes(user.role)) {
    return <div className="p-12 text-center font-doodle text-xl text-steel-500">EIC access required</div>;
  }

  const generate = async (proposalId: string) => {
    setLoading((p) => ({ ...p, [proposalId]: true }));
    try {
      const wo = await workOrdersApi.create(proposalId);
      setGenerated(wo.woNumber);
      setProposals((prev) => prev.filter((p) => p.id !== proposalId));
    } catch {
      alert("Failed to generate work order");
    } finally {
      setLoading((p) => ({ ...p, [proposalId]: false }));
    }
  };

  return (
    <div className="paper-bg min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-doodle text-4xl text-steel-900">Generation of Work Orders</h1>
        <p className="mt-2 text-steel-500">Generate work orders against approved exp ref numbers</p>

        {generated && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-6 rounded-xl border-2 border-dashed border-purple-400 bg-purple-50 p-4 text-center"
          >
            <p className="font-doodle text-xl text-purple-800">Work Order Generated!</p>
            <p className="font-mono text-lg">{generated}</p>
          </motion.div>
        )}

        {proposals.length === 0 ? (
          <p className="mt-12 font-doodle text-xl text-steel-400">
            No committee-approved proposals ready for work order generation
          </p>
        ) : (
          <div className="mt-8 space-y-6">
            {proposals.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border-2 border-dashed border-purple-300 bg-white p-6"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-mono text-sm text-blue-600">{p.expRefNo}</p>
                    <h3 className="font-doodle text-xl text-steel-800">{p.workDesc.slice(0, 100)}</h3>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <div className="mt-3 grid gap-2 text-sm text-steel-600 sm:grid-cols-3">
                  <span>Agency: {p.proposedAgency}</span>
                  <span>Value: ₹{p.proposedValue.toLocaleString("en-IN")}</span>
                  <span>Period: {p.proposedPeriod}</span>
                </div>
                <button
                  onClick={() => generate(p.id)}
                  disabled={loading[p.id]}
                  className="mt-4 rounded-full bg-purple-500 px-6 py-2 font-doodle text-white hover:bg-purple-600 disabled:opacity-50"
                >
                  {loading[p.id] ? "Generating..." : "Generate Work Order"}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
