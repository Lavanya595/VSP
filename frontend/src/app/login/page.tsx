"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";

const DEMO_USERS = [
  { email: "eic@vsp.com", role: "EIC", label: "Engineer In-charge" },
  { email: "hod@vsp.com", role: "HOD", label: "Head of Department" },
  { email: "committee@vsp.com", role: "COMMITTEE", label: "Committee Member" },
  { email: "admin@vsp.com", role: "ADMIN", label: "Administrator" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("vsp123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      router.push("/maintenance");
    } catch {
      setError("Invalid credentials. Use demo accounts below.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 paper-bg">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md rounded-3xl border-2 border-dashed border-orange-300 bg-white p-8 shadow-lg"
      >
        <div className="mb-8 text-center">
          <span className="text-5xl">🏭</span>
          <h1 className="mt-2 font-doodle text-3xl text-steel-900">VSP Login</h1>
          <p className="text-sm text-steel-500">Maintenance Portal Access</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border-2 border-dashed border-steel-300 px-4 py-2 focus:border-orange-400 focus:outline-none"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border-2 border-dashed border-steel-300 px-4 py-2 focus:border-orange-400 focus:outline-none"
            required
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-orange-500 py-2.5 font-doodle text-lg text-white hover:bg-orange-600 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-8">
          <p className="mb-3 text-center font-doodle text-sm text-steel-500">Demo Accounts (password: vsp123)</p>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_USERS.map((u) => (
              <button
                key={u.email}
                type="button"
                onClick={() => setEmail(u.email)}
                className="rounded-lg border border-steel-200 px-2 py-2 text-left text-xs hover:border-orange-300 hover:bg-orange-50"
              >
                <span className="font-semibold text-steel-700">{u.role}</span>
                <br />
                <span className="text-steel-400">{u.label}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
