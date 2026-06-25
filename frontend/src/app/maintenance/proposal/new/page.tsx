"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ProposalForm from "@/components/maintenance/ProposalForm";
import { proposalsApi } from "@/lib/api";
import type { ProposalFormData } from "@/lib/types";
import { useAuth } from "@/lib/auth-context";

export default function NewProposalPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  const { user } = useAuth();

  if (!user || !["EIC", "ADMIN"].includes(user.role)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-doodle text-2xl text-steel-500">EIC access required</p>
      </div>
    );
  }

  const handleSubmit = async (data: ProposalFormData, submit: boolean) => {
    setLoading(true);
    setMessage("");
    try {
      const proposal = await proposalsApi.create({ ...data, submit });
      setMessage(submit ? "Proposal submitted to HOD!" : "Draft saved successfully!");
      setTimeout(() => router.push(`/maintenance/proposals/${proposal.id}`), 1500);
    } catch {
      setMessage("Error saving proposal. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paper-bg min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="font-doodle text-4xl text-steel-900">Put-up Proposal for HOD</h1>
          <p className="mt-2 text-steel-500">EIC enters proposal details as per VSP workflow</p>
          {message && <p className="mt-4 font-doodle text-lg text-green-600">{message}</p>}
        </motion.div>
        <div className="mt-8 rounded-2xl border-2 border-dashed border-orange-300 bg-white p-6 md:p-8">
          <ProposalForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </div>
    </div>
  );
}
