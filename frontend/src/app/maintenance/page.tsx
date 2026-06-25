"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { proposalsApi } from "@/lib/api";
import WalkingMan from "@/components/animations/WalkingMan";

const modules = [
  {
    href: "/maintenance/proposal/new",
    icon: "📝",
    title: "Put-up Proposal",
    desc: "EIC enters proposal details for HOD clearance",
    roles: ["EIC", "ADMIN"],
    color: "#f97316",
  },
  {
    href: "/maintenance/hod",
    icon: "✅",
    title: "HOD Clearance",
    desc: "Review and clear submitted proposals",
    roles: ["HOD", "ADMIN"],
    color: "#3b82f6",
  },
  {
    href: "/maintenance/committee",
    icon: "👥",
    title: "Committee Approval",
    desc: "Committee sits and finalizes proposals",
    roles: ["COMMITTEE", "ADMIN"],
    color: "#22c55e",
  },
  {
    href: "/maintenance/work-orders/new",
    icon: "🔧",
    title: "Generate Work Order",
    desc: "Create work orders against exp ref no",
    roles: ["EIC", "ADMIN"],
    color: "#a855f7",
  },
  {
    href: "/maintenance/work-orders",
    icon: "📋",
    title: "List of Work Orders",
    desc: "View all generated work orders",
    roles: ["EIC", "HOD", "COMMITTEE", "ADMIN"],
    color: "#ef4444",
  },
  {
    href: "/maintenance/proposals",
    icon: "📂",
    title: "All Proposals",
    desc: "Browse all maintenance proposals",
    roles: ["EIC", "HOD", "COMMITTEE", "ADMIN"],
    color: "#06b6d4",
  },
];

export default function MaintenancePage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, submitted: 0, hodCleared: 0, committeeApproved: 0, workOrders: 0 });

  useEffect(() => {
    if (user) {
      proposalsApi.stats().then(setStats).catch(() => {});
    }
  }, [user]);

  const workflowProgress = stats.total > 0
    ? Math.round((stats.workOrders / Math.max(stats.total, 1)) * 100)
    : 0;

  return (
    <div className="paper-bg min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
          <h1 className="font-doodle text-4xl text-steel-900 md:text-5xl">
            Maintenance Hub
          </h1>
          <p className="mt-3 text-steel-600">
            Complete workflow: Proposal → HOD → Committee → Work Orders
          </p>
        </motion.div>

        {!user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 rounded-2xl border-2 border-dashed border-orange-400 bg-orange-50 p-6 text-center"
          >
            <p className="font-doodle text-xl text-orange-700">Please login to access maintenance modules</p>
            <Link href="/login" className="mt-4 inline-block rounded-full bg-orange-500 px-6 py-2 font-doodle text-white hover:bg-orange-600">
              Login Now
            </Link>
          </motion.div>
        )}

        {user && (
          <>
            <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { label: "Total Proposals", value: stats.total, icon: "📊" },
                { label: "Pending HOD", value: stats.submitted, icon: "⏳" },
                { label: "HOD Cleared", value: stats.hodCleared, icon: "✓" },
                { label: "Committee OK", value: stats.committeeApproved, icon: "👍" },
                { label: "Work Orders", value: stats.workOrders, icon: "📋" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border-2 border-dashed border-steel-200 bg-white p-4 text-center"
                >
                  <span className="text-2xl">{s.icon}</span>
                  <p className="mt-1 font-doodle text-2xl text-steel-900">{s.value}</p>
                  <p className="text-xs text-steel-500">{s.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="mb-12">
              <WalkingMan progress={workflowProgress} label="Overall Workflow Completion" />
            </div>
          </>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, i) => {
            const allowed = !user || mod.roles.includes(user.role);
            return (
              <motion.div
                key={mod.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={allowed ? { y: -6, rotate: 1 } : {}}
              >
                {allowed ? (
                  <Link
                    href={mod.href}
                    className="block h-full rounded-2xl border-2 border-dashed bg-white p-6 shadow-sm transition hover:shadow-md"
                    style={{ borderColor: mod.color }}
                  >
                    <span className="text-4xl">{mod.icon}</span>
                    <h3 className="mt-3 font-doodle text-2xl text-steel-800">{mod.title}</h3>
                    <p className="mt-2 text-sm text-steel-500">{mod.desc}</p>
                  </Link>
                ) : (
                  <div className="h-full rounded-2xl border-2 border-dashed border-steel-200 bg-steel-50 p-6 opacity-50">
                    <span className="text-4xl">{mod.icon}</span>
                    <h3 className="mt-3 font-doodle text-2xl text-steel-400">{mod.title}</h3>
                    <p className="mt-2 text-sm text-steel-400">{mod.desc}</p>
                    <p className="mt-2 text-xs text-steel-400">Login as {mod.roles.join("/")} to access</p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
