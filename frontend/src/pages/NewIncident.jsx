import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { SERVICES, SEVERITIES } from "../constants";

const inputClass = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm";

export default function NewIncident() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", service: SERVICES[0], severity: "Medium" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await api("/incidents", { method: "POST", body: form });
      navigate(`/incidents/${res.data.incident._id}`);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Create Incident</h2>

      {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Title</label>
          <input name="title" value={form.title} onChange={handleChange} required minLength={3} maxLength={100} className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} maxLength={2000} className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Service</label>
            <select name="service" value={form.service} onChange={handleChange} className={inputClass}>
              {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Severity</label>
            <select name="severity" value={form.severity} onChange={handleChange} className={inputClass}>
              {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {submitting ? "Creating..." : "Create Incident"}
        </button>
      </form>
    </div>
  );
}