"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import DoodleText from "@/components/animations/DoodleText";
import SketchDoodles from "@/components/animations/SketchDoodles";
import WalkingMan from "@/components/animations/WalkingMan";
import FallingBoxes from "@/components/animations/FallingBoxes";

const features = [
  { icon: "📝", title: "Raise Proposal", desc: "EIC enters maintenance proposal details" },
  { icon: "✅", title: "HOD Clearance", desc: "Head of Department reviews & clears" },
  { icon: "👥", title: "Committee Approval", desc: "Committee finalizes recommendations" },
  { icon: "📋", title: "Work Orders", desc: "Generate & track work orders" },
];

export default function Home() {
  return (
    <div className="paper-bg">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 md:px-8 md:py-32">
        <SketchDoodles />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 font-doodle text-xl text-orange-500 md:text-2xl"
          >
            Rashtriya Ispat Nigam Limited
          </motion.p>

          <DoodleText text="Vizag Steel Plant" className="text-steel-900" />
          <DoodleText text="Maintenance Portal" className="mt-2 text-orange-600" delay={0.3} />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mx-auto mt-8 max-w-2xl text-lg text-steel-600"
          >
            From proposal to work order — manage maintenance contracts
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/maintenance"
              className="rounded-full bg-orange-500 px-8 py-3 font-doodle text-xl text-white shadow-lg transition hover:bg-orange-600 hover:shadow-xl"
            >
              Start Maintenance →
            </Link>
            <Link
              href="/story-time"
              className="rounded-full border-2 border-dashed border-steel-400 px-8 py-3 font-doodle text-xl text-steel-700 transition hover:border-orange-400 hover:text-orange-600"
            >
              Steel Story Time
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Walking man progress */}
      <section className="mx-auto max-w-5xl px-4 py-16 md:px-8">
        <h2 className="mb-8 text-center font-doodle text-3xl text-steel-800">
          Your <span className="doodle-underline">Workflow Journey</span>
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <WalkingMan progress={25} label="Proposal Submitted" />
          <WalkingMan progress={75} label="Near Completion" />
        </div>
      </section>

      {/* Features */}
      <section className="bg-gradient-to-b from-orange-50 to-white px-4 py-20 md:px-8">
        <h2 className="mb-12 text-center font-doodle text-4xl text-steel-900">
          Maintenance Modules
        </h2>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8, rotate: 2 }}
              className="rounded-2xl border-2 border-dashed border-orange-300 bg-white p-6 text-center shadow-sm"
            >
              <span className="text-4xl">{f.icon}</span>
              <h3 className="mt-3 font-doodle text-xl text-steel-800">{f.title}</h3>
              <p className="mt-2 text-sm text-steel-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive boxes */}
      <section className="mx-auto max-w-5xl px-4 py-20 md:px-8">
        <FallingBoxes />
      </section>
    </div>
  );
}
