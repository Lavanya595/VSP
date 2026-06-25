"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { proposalsApi } from "@/lib/api";
import type { Proposal } from "@/lib/types";
import StatusBadge from "@/components/maintenance/StatusBadge";
import { useAuth } from "@/lib/auth-context";

export default function ProposalsListPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      proposalsApi.list().then(setProposals).catch(() => {}).finally(() => setLoading(false));
    }
  }, [user]);

  if (!user) return <div className="p-12 text-center font-doodle text-xl">Please login first</div>;

  return (
    <div className="paper-bg min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-doodle text-4xl text-steel-900">All Proposals</h1>
        <p className="mt-2 text-steel-500">{proposals.length} proposal(s) found</p>

        {loading ? (
          <p className="mt-8 text-steel-400">Loading...</p>
        ) : proposals.length === 0 ? (
          <p className="mt-8 font-doodle text-xl text-steel-400">No proposals yet. Create one as EIC.</p>
        ) : (
          <div className="mt-8 space-y-4">
            {proposals.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={`/maintenance/proposals/${p.id}`}
                  className="block rounded-xl border-2 border-dashed border-steel-200 bg-white p-5 transition hover:border-orange-300 hover:shadow-md"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-doodle text-xl text-steel-800">{p.workDesc.slice(0, 80)}...</h3>
                      <p className="mt-1 text-sm text-steel-500">
                        {p.deptSect} · Notesheet: {p.notesheetNo} · ₹{p.proposedValue.toLocaleString("en-IN")}
                      </p>
                      {p.expRefNo && <p className="mt-1 text-xs text-blue-600">Ref: {p.expRefNo}</p>}
                    </div>
                    <StatusBadge status={p.status} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
