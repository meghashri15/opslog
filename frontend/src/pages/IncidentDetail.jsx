import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import { STATUSES } from "../constants";
import { SeverityBadge, StatusBadge } from "../components/Badges";

export default function IncidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api(`/incidents/${id}`)
      .then((res) => {
        setIncident(res.data.incident);
        setStatus(res.data.incident.status);
      })
      .catch((err) => setError(err.message));
  }, [id]);

  const handleUpdate = async () => {
    setError("");
    setSaving(true);
    try {
      const body = { status };
      if (status === "Resolved") body.resolutionNote = note;
      const res = await api(`/incidents/${id}`, { method: "PATCH", body });
      setIncident(res.data.incident);
      setNote("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this incident permanently?")) return;
    try {
      await api(`/incidents/${id}`, { method: "DELETE" });
      navigate("/incidents");
    } catch (err) {
      setError(err.message);
    }
  };

  if (!incident) {
    return error ? (
      <div>
        <p className="text-red-600">{error}</p>
        <Link to="/incidents" className="text-indigo-600">
          Back to incidents
        </Link>
      </div>
    ) : (
      <p className="text-slate-500">Loading...</p>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <Link to="/incidents" className="text-sm text-indigo-600">
        &larr; Back to incidents
      </Link>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
      )}

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {incident.title}
          </h2>
          <div className="flex gap-2">
            <SeverityBadge value={incident.severity} />
            <StatusBadge value={incident.status} />
          </div>
        </div>
        <p className="mt-3 whitespace-pre-wrap text-slate-700">
          {incident.description || "No description."}
        </p>
        <div className="mt-4 text-sm text-slate-500">
          <p>Service: {incident.service}</p>
          <p>Created: {new Date(incident.createdAt).toLocaleString()}</p>
          {incident.resolvedAt && (
            <p>Resolved: {new Date(incident.resolvedAt).toLocaleString()}</p>
          )}
        </div>
        {incident.status === "Resolved" && incident.resolutionNote && (
          <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">
            <p className="font-semibold">Resolution note</p>
            <p>{incident.resolutionNote}</p>
          </div>
        )}
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h3 className="mb-3 font-semibold text-slate-900">Update status</h3>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {status === "Resolved" && status !== incident.status && (
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Resolution note (at least 10 characters)"
            rows={3}
            className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        )}
        <div className="mt-3 flex gap-3">
          <button
            onClick={handleUpdate}
            disabled={saving || status === incident.status}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Update status"}
          </button>
          <button
            onClick={handleDelete}
            className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Delete incident
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h3 className="mb-3 font-semibold text-slate-900">Status history</h3>
        <ul className="space-y-2">
          {incident.statusHistory.map((h, index) => (
            <li key={index} className="flex items-center gap-3 text-sm">
              <StatusBadge value={h.status} />
              <span className="text-slate-500">
                {new Date(h.changedAt).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
