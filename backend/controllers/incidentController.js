const Incident = require("../models/Incident");
const {
  validateCreateIncident,
  validateUpdateIncident,
} = require("../utils/validators");

// POST /api/incidents
const createIncident = async (req, res) => {
  const errorMessage = validateCreateIncident(req.body);
  if (errorMessage) {
    return res.status(400).json({ success: false, message: errorMessage });
  }

  const { title, description, service, severity } = req.body;

  const incident = await Incident.create({
    title,
    description,
    service,
    severity,
    owner: req.user._id,
    status: "Open",
    statusHistory: [{ status: "Open" }],
  });

  res.status(201).json({ success: true, data: { incident } });
};

// GET /api/incidents  (only the logged-in user's incidents)
const getIncidents = async (req, res) => {
  const incidents = await Incident.find({ owner: req.user._id }).sort({
    createdAt: -1,
  });
  res
    .status(200)
    .json({ success: true, count: incidents.length, data: { incidents } });
};

// GET /api/incidents/:id
const getIncidentById = async (req, res) => {
  const incident = await Incident.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!incident) {
    return res
      .status(404)
      .json({ success: false, message: "Incident not found" });
  }
  res.status(200).json({ success: true, data: { incident } });
};
// PATCH /api/incidents/:id
const updateIncident = async (req, res) => {
  const errorMessage = validateUpdateIncident(req.body);
  if (errorMessage) {
    return res.status(400).json({ success: false, message: errorMessage });
  }

  const incident = await Incident.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!incident) {
    return res
      .status(404)
      .json({ success: false, message: "Incident not found" });
  }

  const { title, description, service, severity, status, resolutionNote } =
    req.body;

  // Plain fields: only change what was sent
  if (title !== undefined) incident.title = title;
  if (description !== undefined) incident.description = description;
  if (service !== undefined) incident.service = service;
  if (severity !== undefined) incident.severity = severity;

  // Status change: this is where the business rules live
  if (status !== undefined && status !== incident.status) {
    if (status === "Resolved") {
      const note =
        typeof resolutionNote === "string" ? resolutionNote.trim() : "";
      if (note.length < 10) {
        return res.status(400).json({
          success: false,
          message:
            "A resolution note of at least 10 characters is required to resolve an incident",
        });
      }
      incident.resolutionNote = note;
      incident.resolvedAt = new Date();
    } else if (incident.status === "Resolved") {
      incident.resolvedAt = null; // reopening
    }

    incident.status = status;
    incident.statusHistory.push({ status });
  }

  await incident.save();
  res.status(200).json({ success: true, data: { incident } });
};

// DELETE /api/incidents/:id
const deleteIncident = async (req, res) => {
  const incident = await Incident.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!incident) {
    return res
      .status(404)
      .json({ success: false, message: "Incident not found" });
  }
  res.status(200).json({ success: true, message: "Incident deleted" });
};
module.exports = {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
};
