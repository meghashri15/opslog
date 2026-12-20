import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api";
import { SERVICES, SEVERITIES, STATUSES } from "../constants";
import { SeverityBadge, StatusBadge } from "../components/Badges";

function FilterSelect({ label, value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
    >
      <option value="">{label}</option>

      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export default function Incidents() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [incidents, setIncidents] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("");
  const [service, setService] = useState("");

  const status = searchParams.get("status") || "";

  useEffect(() => {
    api("/incidents")
      .then((res) => setIncidents(res.data.incidents))
      .catch((err) => setError(err.message));
  }, []);

  const handleStatusChange = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("status", value);
    } else {
      params.delete("status");
    }

    setSearchParams(params);
  };

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!incidents) {
    return <p className="text-slate-500">Loading...</p>;
  }

  const q = search.trim().toLowerCase();

  const filtered = incidents.filter(
    (i) =>
      (!q ||
        i.title.toLowerCase().includes(q) ||
        i.service.toLowerCase().includes(q)) &&
      (!status || i.status === status) &&
      (!severity || i.severity === severity) &&
      (!service || i.service === service),
  );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Incidents</h2>

        <Link
          to="/incidents/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + Create Incident
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or service"
          className="w-64 rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <FilterSelect
          label="All statuses"
          value={status}
          onChange={handleStatusChange}
          options={STATUSES}
        />

        <FilterSelect
          label="All severities"
          value={severity}
          onChange={setSeverity}
          options={SEVERITIES}
        />

        <FilterSelect
          label="All services"
          value={service}
          onChange={setService}
          options={SERVICES}
        />
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Severity</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((i) => (
              <tr
                key={i._id}
                className="border-b last:border-0 hover:bg-slate-50"
              >
                <td className="px-4 py-3">
                  <Link
                    to={`/incidents/${i._id}`}
                    className="font-medium text-indigo-600 hover:underline"
                  >
                    {i.title}
                  </Link>
                </td>

                <td className="px-4 py-3">{i.service}</td>

                <td className="px-4 py-3">
                  <SeverityBadge value={i.severity} />
                </td>

                <td className="px-4 py-3">
                  <StatusBadge value={i.status} />
                </td>

                <td className="px-4 py-3">
                  {new Date(i.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="p-6 text-center text-slate-500">
            {incidents.length === 0
              ? "No incidents yet. Create your first one."
              : "No incidents match your filters."}
          </p>
        )}
      </div>
    </div>
  );
}
