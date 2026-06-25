"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { workOrdersApi } from "@/lib/api";
import type { WorkOrder } from "@/lib/types";
import { useAuth } from "@/lib/auth-context";

export default function WorkOrdersListPage() {
  const [orders, setOrders] = useState<WorkOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      workOrdersApi.list().then(setOrders).catch(() => {}).finally(() => setLoading(false));
    }
  }, [user]);

  if (!user) return <div className="p-12 text-center font-doodle text-xl">Please login first</div>;

  return (
    <div className="paper-bg min-h-screen px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-doodle text-4xl text-steel-900">List of Work Orders</h1>
        <p className="mt-2 text-steel-500">All work orders generated against exp ref numbers</p>

        {loading ? (
          <p className="mt-8">Loading...</p>
        ) : orders.length === 0 ? (
          <p className="mt-12 font-doodle text-xl text-steel-400">No work orders generated yet</p>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full rounded-xl border-2 border-dashed border-steel-200 bg-white">
              <thead>
                <tr className="border-b border-dashed border-steel-200 bg-orange-50">
                  {["WO Number", "Exp Ref No", "Work Description", "Agency", "Value", "Period", "Issued Date", "Status"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-doodle text-sm text-steel-700">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((wo, i) => (
                  <motion.tr
                    key={wo.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-steel-100 hover:bg-orange-50/50"
                  >
                    <td className="px-4 py-3 font-mono text-sm text-purple-700">{wo.woNumber}</td>
                    <td className="px-4 py-3 font-mono text-sm text-blue-600">{wo.expRefNo}</td>
                    <td className="px-4 py-3 text-sm text-steel-700">{wo.workDesc.slice(0, 60)}...</td>
                    <td className="px-4 py-3 text-sm">{wo.agency}</td>
                    <td className="px-4 py-3 text-sm">₹{wo.value.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 text-sm">{wo.period}</td>
                    <td className="px-4 py-3 text-sm">{new Date(wo.issuedDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">{wo.status}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
