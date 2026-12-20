import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { SERVICES } from "../constants";

const HEALTH_STYLES = {
  Healthy: { dot: "bg-green-500", text: "text-green-700" },
  Degraded: { dot: "bg-yellow-400", text: "text-yellow-700" },
  Unhealthy: { dot: "bg-red-500", text: "text-red-700" },
};

// Rules: active High/Critical = Unhealthy,
// other active incidents = Degraded, no active incidents = Healthy.
function getServiceHealth(incidents, service) {
  const active = incidents.filter(
    (i) => i.service === service && i.status !== "Resolved",
  );

  if (active.some((i) => i.severity === "High" || i.severity === "Critical")) {
    return { label: "Unhealthy", active: active.length };
  }

  if (active.length > 0) {
    return { label: "Degraded", active: active.length };
  }

  return { label: "Healthy", active: 0 };
}

export default function Dashboard() {
  const navigate = useNavigate();

  const [incidents, setIncidents] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/incidents")
      .then((res) => setIncidents(res.data.incidents))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="text-red-600">{error}</p>;

  if (!incidents) {
    return <p className="text-slate-500">Loading...</p>;
  }

  const count = (status) => incidents.filter((i) => i.status === status).length;

  const stats = [
    {
      label: "Total Incidents",
      value: incidents.length,
      color: "text-slate-900",
      path: "/incidents",
    },
    {
      label: "Open",
      value: count("Open"),
      color: "text-blue-600",
      path: "/incidents?status=Open",
    },
    {
      label: "Investigating",
      value: count("Investigating"),
      color: "text-purple-600",
      path: "/incidents?status=Investigating",
    },
    {
      label: "Resolved",
      value: count("Resolved"),
      color: "text-green-600",
      path: "/incidents?status=Resolved",
    },
  ];

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Dashboard</h2>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => navigate(s.path)}
            className="rounded-xl bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <p className="text-sm text-slate-500">{s.label}</p>

            <p className={`mt-1 text-3xl font-bold ${s.color}`}>{s.value}</p>

            <p className="mt-2 text-xs text-slate-400">View incidents →</p>
          </button>
        ))}
      </div>

      <h3 className="mb-1 mt-8 text-lg font-semibold text-slate-900">
        Service Health
      </h3>

      <p className="mb-4 text-sm text-slate-500">
        Based on incidents logged in OpsLog. This is not real-time
        infrastructure monitoring.
      </p>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {SERVICES.map((service) => {
          const health = getServiceHealth(incidents, service);
          const style = HEALTH_STYLES[health.label];

          return (
            <div
              key={service}
              className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
            >
              <span className={`h-3 w-3 rounded-full ${style.dot}`} />

              <div>
                <p className="font-medium text-slate-900">{service}</p>

                <p className={`text-sm ${style.text}`}>
                  {health.label}
                  {health.active > 0 && ` · ${health.active} active`}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
