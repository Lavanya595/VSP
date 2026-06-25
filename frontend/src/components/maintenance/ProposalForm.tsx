"use client";

import { useState } from "react";
import type { ProposalFormData } from "@/lib/types";

const CLASIF1 = ["OEM", "OEMA", "OES"];
const CLASIF2 = ["gov", "PSU", "PVT"];
const CATEGORIES = ["A", "E", "N", "O"];
const AWARD_HISTORY = ["First time", "Earlier awarded"];

interface ProposalFormProps {
  initial?: Partial<ProposalFormData>;
  onSubmit: (data: ProposalFormData, submit: boolean) => Promise<void>;
  loading?: boolean;
}

const emptyForm: ProposalFormData = {
  deptSect: "",
  notesheetNo: "",
  notesheetDate: new Date().toISOString().split("T")[0],
  workDesc: "",
  clasif1: "OEM",
  clasif2: "PSU",
  category: "A",
  awardHistory: "First time",
  proposedPeriod: "",
  proposedValue: "",
  proposedAgency: "",
  prevYear1Period: "",
  prevYear1Value: "",
  prevYear1Agency: "",
  prevYear2Period: "",
  prevYear2Value: "",
  prevYear2Agency: "",
  prevYear3Period: "",
  prevYear3Value: "",
  prevYear3Agency: "",
  justification: "",
};

export default function ProposalForm({ initial, onSubmit, loading }: ProposalFormProps) {
  const [form, setForm] = useState<ProposalFormData>({ ...emptyForm, ...initial });

  const update = (field: keyof ProposalFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const inputClass =
    "w-full rounded-lg border-2 border-dashed border-steel-300 bg-white px-3 py-2 text-steel-800 focus:border-orange-400 focus:outline-none";

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Dept Section</label>
          <input className={inputClass} value={form.deptSect} onChange={(e) => update("deptSect", e.target.value)} required />
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Notesheet No</label>
          <input className={inputClass} value={form.notesheetNo} onChange={(e) => update("notesheetNo", e.target.value)} required />
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Notesheet Date</label>
          <input type="date" className={inputClass} value={form.notesheetDate} onChange={(e) => update("notesheetDate", e.target.value)} required />
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Classification 1</label>
          <select className={inputClass} value={form.clasif1} onChange={(e) => update("clasif1", e.target.value)}>
            {CLASIF1.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Classification 2</label>
          <select className={inputClass} value={form.clasif2} onChange={(e) => update("clasif2", e.target.value)}>
            {CLASIF2.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Category</label>
          <select className={inputClass} value={form.category} onChange={(e) => update("category", e.target.value)}>
            {CATEGORIES.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Award History</label>
          <select className={inputClass} value={form.awardHistory} onChange={(e) => update("awardHistory", e.target.value)}>
            {AWARD_HISTORY.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block font-doodle text-sm text-steel-600">Work Description</label>
        <textarea className={`${inputClass} min-h-[100px]`} value={form.workDesc} onChange={(e) => update("workDesc", e.target.value)} required />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Proposed Period</label>
          <input className={inputClass} value={form.proposedPeriod} onChange={(e) => update("proposedPeriod", e.target.value)} placeholder="e.g. 12 months" required />
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Proposed Value (₹)</label>
          <input type="number" className={inputClass} value={form.proposedValue} onChange={(e) => update("proposedValue", e.target.value)} required />
        </div>
        <div>
          <label className="mb-1 block font-doodle text-sm text-steel-600">Proposed Agency</label>
          <input className={inputClass} value={form.proposedAgency} onChange={(e) => update("proposedAgency", e.target.value)} required />
        </div>
      </div>

      {[1, 2, 3].map((n) => (
        <fieldset key={n} className="rounded-xl border-2 border-dashed border-steel-200 p-4">
          <legend className="px-2 font-doodle text-steel-600">Previous Year {n}</legend>
          <div className="grid gap-4 md:grid-cols-3">
            <input className={inputClass} placeholder="Period" value={form[`prevYear${n}Period` as keyof ProposalFormData] as string} onChange={(e) => update(`prevYear${n}Period` as keyof ProposalFormData, e.target.value)} />
            <input type="number" className={inputClass} placeholder="Value (₹)" value={form[`prevYear${n}Value` as keyof ProposalFormData] as string} onChange={(e) => update(`prevYear${n}Value` as keyof ProposalFormData, e.target.value)} />
            <input className={inputClass} placeholder="Agency" value={form[`prevYear${n}Agency` as keyof ProposalFormData] as string} onChange={(e) => update(`prevYear${n}Agency` as keyof ProposalFormData, e.target.value)} />
          </div>
        </fieldset>
      ))}

      <div>
        <label className="mb-1 block font-doodle text-sm text-steel-600">Justification Details</label>
        <textarea className={`${inputClass} min-h-[120px]`} value={form.justification} onChange={(e) => update("justification", e.target.value)} required />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={loading}
          onClick={() => onSubmit(form, false)}
          className="rounded-full border-2 border-steel-400 px-6 py-2 font-doodle hover:bg-steel-100 disabled:opacity-50"
        >
          Save Draft
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => onSubmit(form, true)}
          className="rounded-full bg-orange-500 px-6 py-2 font-doodle text-white hover:bg-orange-600 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit to HOD"}
        </button>
      </div>
    </form>
  );
}
