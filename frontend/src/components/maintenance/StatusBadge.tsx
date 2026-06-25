const STATUS_STYLES: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-700",
  SUBMITTED: "bg-yellow-100 text-yellow-800",
  HOD_CLEARED: "bg-blue-100 text-blue-800",
  HOD_REJECTED: "bg-red-100 text-red-800",
  COMMITTEE_APPROVED: "bg-green-100 text-green-800",
  COMMITTEE_REJECTED: "bg-red-100 text-red-800",
  WO_GENERATED: "bg-purple-100 text-purple-800",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`rounded-full px-3 py-0.5 font-doodle text-xs ${STATUS_STYLES[status] || "bg-gray-100"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}
