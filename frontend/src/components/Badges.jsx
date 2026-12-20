const severityColors = {
  Low: "bg-slate-100 text-slate-700",
  Medium: "bg-yellow-100 text-yellow-800",
  High: "bg-orange-100 text-orange-800",
  Critical: "bg-red-100 text-red-800",
};

const statusColors = {
  Open: "bg-blue-100 text-blue-800",
  Investigating: "bg-purple-100 text-purple-800",
  Resolved: "bg-green-100 text-green-800",
};

const Badge = ({ text, colors }) => (
  <span
    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[text] || ""}`}
  >
    {text}
  </span>
);

export const SeverityBadge = ({ value }) => (
  <Badge text={value} colors={severityColors} />
);
export const StatusBadge = ({ value }) => (
  <Badge text={value} colors={statusColors} />
);
