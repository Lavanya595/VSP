"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { proposalsApi } from "@/lib/api";
import type { Proposal } from "@/lib/types";
import StatusBadge from "@/components/maintenance/StatusBadge";
import { useAuth } from "@/lib/auth-context";

export default function CommitteePage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [recommendations, setRecommendations] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const { user } = useAuth();

  const load = () => proposalsApi.list({ role: "pending-committee" }).then(setProposals).catch(() => {});

  useEffect(() => {
    if (user && ["COMMITTEE", "ADMIN"].includes(user.role)) load();
  }, [user]);

  if (!user || !["COMMITTEE", "ADMIN"].includes(user.role)) {
    return <div className="p-12 text-center font-doodle text-xl text-steel-500">Committee access required</div>;
  }

  const handleAction = async (id: string, status: "APPROVED" | "REJECTED") => {
    const rec = recommendations[id];
    if (!rec) return alert("Please enter recommendation");
    setLoading((p) => ({ ...p, [id]: true }));
    try {
      await proposalsApi.committeeApproval(id, status, rec);
      load();
    } catch {
      alert("Action failed");
    } finally {
      setLoading((p) => ({ ...p, [id]: false }));
    }
  };

  return (
    <div className="paper-bg min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-doodle text-4xl text-steel-900">Committee Approval</h1>
        <p className="mt-2 text-steel-500">Committee sits, finalizes proposals & prints final report for EIC</p>

        {proposals.length === 0 ? (
          <p className="mt-12 font-doodle text-xl text-steel-400">No proposals pending committee review</p>
        ) : (
          <div className="mt-8 space-y-6">
            {proposals.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border-2 border-dashed border-green-300 bg-white p-6"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-doodle text-xl text-steel-800">{p.workDesc.slice(0, 100)}</h3>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-2 text-sm text-steel-500">
                  {p.deptSect} · ₹{p.proposedValue.toLocaleString("en-IN")}
                </p>
                {p.hodClearance && (
                  <p className="mt-1 text-sm text-blue-600">HOD Cleared by {p.hodClearance.clearedBy?.name}</p>
                )}
                <Link href={`/maintenance/proposals/${p.id}`} className="mt-2 inline-block text-sm text-green-600 hover:underline">
                  View full details →
                </Link>

                <textarea
                  placeholder="Committee recommendation & final report notes"
                  value={recommendations[p.id] || ""}
                  onChange={(e) => setRecommendations((r) => ({ ...r, [p.id]: e.target.value }))}
                  className="mt-4 w-full rounded-lg border-2 border-dashed border-steel-200 p-3 text-sm focus:border-green-400 focus:outline-none"
                  rows={3}
                />

                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => handleAction(p.id, "APPROVED")}
                    disabled={loading[p.id]}
                    className="rounded-full bg-green-500 px-5 py-2 font-doodle text-white hover:bg-green-600 disabled:opacity-50"
                  >
                    Approve & Print Report
                  </button>
                  <button
                    onClick={() => handleAction(p.id, "REJECTED")}
                    disabled={loading[p.id]}
                    className="rounded-full bg-red-500 px-5 py-2 font-doodle text-white hover:bg-red-600 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
